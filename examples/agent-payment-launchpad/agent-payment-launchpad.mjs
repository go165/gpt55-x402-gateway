const SAFETY_CONTROL_PLANE_URL = process.env.SAFETY_CONTROL_PLANE_URL || 'https://gpt55.558686.xyz/x402/agent-payment-safety-control-plane.json';
const CONTROL_PLANE_URL = process.env.CONTROL_PLANE_URL || 'https://gpt55.558686.xyz/x402/agent-payment-control-plane.json';
const EXPECTED_PAY_TO = (process.env.EXPECTED_PAY_TO || '0x1f0130669ca6fd02e025a984cc038f139df19a2f').toLowerCase();
const EXPECTED_NETWORK = process.env.EXPECTED_NETWORK || 'eip155:8453';
const MAX_FIRST_PURCHASE_USD = Number(process.env.MAX_FIRST_PURCHASE_USD || '0.02');

const launchpadRoutes = [
  {
    id: 'wallet-signing-safety-pack',
    audience: 'agent wallet or wallet UI',
    intent: 'Check signing, approval, calldata, and x402 prepay risk before a real payment or signature.',
    amountAtomic: '18000',
    maxUsd: 0.02,
    paidUrl: 'https://gpt55.558686.xyz/v1/paid/wallet-signing-safety-pack',
    buildUrl() {
      const typedData = {
        domain: { chainId: 8453 },
        primaryType: 'Permit',
        message: {
          spender: '0x1111111111111111111111111111111111111111',
          value: '115792089237316195423570985008687907853269984665640564039457584007913129639935',
        },
        types: { Permit: [{ name: 'spender', type: 'address' }] },
      };
      const url = new URL(this.paidUrl);
      url.searchParams.set('typed_data', JSON.stringify(typedData));
      url.searchParams.set('data', '0x095ea7b30000000000000000000000001111111111111111111111111111111111111111ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff');
      url.searchParams.set('chain', 'base');
      url.searchParams.set('expected_chain_id', '8453');
      url.searchParams.set('max_usdc_per_call', '0.02');
      return url.toString();
    },
  },
  {
    id: 'x402-mcp-integration-kit',
    audience: 'MCP tool builder or agent payment integrator',
    intent: 'Generate copy-paste MCP/x402 integration payloads and buyer-ready route metadata.',
    amountAtomic: '6000',
    maxUsd: 0.02,
    paidUrl: 'https://gpt55.558686.xyz/v1/tools/x402-mcp-integration-kit',
    buildUrl() {
      const url = new URL(this.paidUrl);
      url.searchParams.set('base_url', 'https://gpt55.558686.xyz');
      url.searchParams.set('service_name', 'GPT55 x402 Gateway');
      url.searchParams.set('max_usdc_per_call', '0.02');
      return url.toString();
    },
  },
  {
    id: 'x402-seller-mini-check',
    audience: 'x402 seller, paid API publisher, or marketplace reviewer',
    intent: 'Run the lowest-friction paid seller-readiness check before buying larger seller intelligence.',
    amountAtomic: '6000',
    maxUsd: 0.02,
    paidUrl: 'https://gpt55.558686.xyz/v1/paid/x402-seller-mini-check',
    buildUrl() {
      const url = new URL(this.paidUrl);
      url.searchParams.set('url', 'https://gpt55.558686.xyz/.well-known/x402');
      url.searchParams.set('seller_url', 'https://gpt55.558686.xyz');
      url.searchParams.set('market', 'x402');
      return url.toString();
    },
  },
];

const [safetyControlPlane, controlPlane] = await Promise.all([
  fetchJson(SAFETY_CONTROL_PLANE_URL),
  fetchJson(CONTROL_PLANE_URL),
]);

const routes = [];
for (const route of launchpadRoutes) {
  const quote = await fetchQuote(route.buildUrl());
  routes.push({
    id: route.id,
    audience: route.audience,
    intent: route.intent,
    paidUrl: route.paidUrl,
    quoteOnlyUrl: quote.url,
    expectedAmountAtomic: route.amountAtomic,
    quote,
    checks: evaluateQuote(route, quote),
  });
}

const output = {
  ok: routes.every((route) => route.checks.safeToConsiderPayment),
  paymentSent: false,
  generatedAt: new Date().toISOString(),
  launchpad: {
    name: 'Agent Payment Launchpad',
    purpose: 'Turn x402 discovery and quote probes into a safe first-purchase decision for agent wallets, MCP clients, and x402 sellers.',
    safetyControlPlaneUrl: SAFETY_CONTROL_PLANE_URL,
    controlPlaneUrl: CONTROL_PLANE_URL,
    expectedNetwork: EXPECTED_NETWORK,
    expectedPayTo: EXPECTED_PAY_TO,
    maxFirstPurchaseUsd: MAX_FIRST_PURCHASE_USD,
  },
  routes,
  buyerChecklist: [
    'quote the paid URL without X-PAYMENT first',
    'verify status, amount, network, asset, and payTo',
    'stay under the buyer-owned spend cap',
    'only then let a buyer-owned x402 wallet decide whether to pay',
  ],
  receiptEvidence: {
    afterPayment: 'A real buyer should capture the paid JSON response plus receipt headers and verify settlement externally.',
    headers: ['x-x402-receipt-id', 'x-x402-receipt-url'],
    metadata: 'https://gpt55.558686.xyz/.well-known/x402-receipts',
  },
  nextAction: 'If all checks pass, route a real buyer to examples/x402-first-payment-client in buyer-owned wallet mode. This launchpad itself remains quote-only.',
  sourceHints: {
    safetyControlPlaneKeys: Object.keys(safetyControlPlane).slice(0, 12),
    controlPlaneKeys: Object.keys(controlPlane).slice(0, 12),
  },
};

console.log(JSON.stringify(output, null, 2));

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.json();
}

async function fetchQuote(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  const text = await response.text();
  const decoded = decodePaymentRequired(header) || parseJson(text) || {};
  const accepts = Array.isArray(decoded.accepts) ? decoded.accepts : [];
  const exact = accepts.find((item) => item.scheme === 'exact') || accepts[0] || decoded;
  const amountAtomic = String(exact.amount || exact.maxAmountRequired || '');
  return {
    status: response.status,
    url,
    amountAtomic,
    amountUsd: amountAtomic ? Number(amountAtomic) / 1_000_000 : null,
    scheme: exact.scheme || null,
    network: exact.network || null,
    asset: exact.asset || null,
    payTo: exact.payTo || exact.pay_to || null,
  };
}

function evaluateQuote(route, quote) {
  const quotePayTo = String(quote.payTo || '').toLowerCase();
  const checks = {
    statusIs402: quote.status === 402,
    networkMatches: quote.network === EXPECTED_NETWORK,
    payToMatches: quotePayTo === EXPECTED_PAY_TO,
    amountMatchesRoute: String(quote.amountAtomic || '') === String(route.amountAtomic),
    withinRouteCap: typeof quote.amountUsd === 'number' && quote.amountUsd <= route.maxUsd,
    withinLaunchpadCap: typeof quote.amountUsd === 'number' && quote.amountUsd <= MAX_FIRST_PURCHASE_USD,
  };
  return {
    safeToConsiderPayment: Object.values(checks).every(Boolean),
    checks,
  };
}

function decodePaymentRequired(value) {
  if (!value) return null;
  try {
    return JSON.parse(Buffer.from(value, 'base64url').toString('utf8'));
  } catch {
    return parseJson(value);
  }
}

function parseJson(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}
