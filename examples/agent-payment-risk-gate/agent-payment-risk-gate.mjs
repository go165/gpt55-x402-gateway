const gateUrl = process.env.GATE_URL || 'https://gpt55.558686.xyz/x402/agent-payment-risk-gate.json';
const routeId = process.env.ROUTE_ID || 'wallet-signing-safety-pack';

const gate = await fetchJson(gateUrl);
const route = selectRoute(gate, routeId);
const quote = await fetchQuote(buildQuoteRequest(route));
const decision = evaluateQuote({ gate, route, quote });

console.log(JSON.stringify({
  ok: true,
  paymentSent: false,
  gateUrl,
  routeId: route.id,
  paidUrl: route.paidUrl,
  quote,
  decision,
  receiptEvidenceRequiredAfterPayment: gate.receiptEvidenceRequiredAfterPayment,
  nextAction: decision.safeToPay
    ? 'Safe to consider a buyer-owned x402 payment. Use the first-payment client only after intentional approval.'
    : 'Do not pay. Fix quote, payTo, network, amount, or receipt-evidence mismatch first.',
}, null, 2));

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.json();
}

function selectRoute(gate, id) {
  const routes = [
    gate.primaryPaidRoute,
    gate.fallbackPaidRoute,
  ].filter(Boolean);
  const route = routes.find((item) => item.id === id);
  if (!route) throw new Error(`Unknown ROUTE_ID=${id}. Available: ${routes.map((item) => item.id).join(', ')}`);
  return route;
}

function buildQuoteRequest(route) {
  if (route.id === 'wallet-signing-safety-pack') {
    const typedData = {
      domain: { chainId: 8453 },
      primaryType: 'Permit',
      message: {
        spender: '0x1111111111111111111111111111111111111111',
        value: '115792089237316195423570985008687907853269984665640564039457584007913129639935',
      },
      types: { Permit: [{ name: 'spender', type: 'address' }] },
    };
    const url = new URL(route.paidUrl);
    url.searchParams.set('typed_data', JSON.stringify(typedData));
    url.searchParams.set('data', '0x095ea7b30000000000000000000000001111111111111111111111111111111111111111ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff');
    url.searchParams.set('chain', 'base');
    url.searchParams.set('expected_chain_id', '8453');
    url.searchParams.set('max_usdc_per_call', '0.02');
    return { url: url.toString(), options: { method: 'GET' } };
  }

  if (route.id === 'x402-mcp-integration-kit') {
    const url = new URL(route.paidUrl);
    url.searchParams.set('base_url', 'https://gpt55.558686.xyz');
    url.searchParams.set('service_name', 'GPT55 x402 Gateway');
    url.searchParams.set('max_usdc_per_call', '0.02');
    return { url: url.toString(), options: { method: 'GET' } };
  }

  return { url: route.paidUrl, options: { method: 'GET' } };
}

async function fetchQuote(request) {
  const response = await fetch(request.url, {
    ...request.options,
    headers: {
      ...(request.options.headers || {}),
      accept: 'application/json',
    },
  });
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  const text = await response.text();
  const decoded = decodePaymentRequired(header) || parseJson(text) || {};
  const accepts = Array.isArray(decoded.accepts) ? decoded.accepts : [];
  const exact = accepts.find((item) => item.scheme === 'exact') || accepts[0] || decoded;
  const amountAtomic = String(exact.amount || exact.maxAmountRequired || '');
  return {
    status: response.status,
    url: request.url,
    amountAtomic,
    amountUsd: amountAtomic ? Number(amountAtomic) / 1_000_000 : null,
    scheme: exact.scheme || null,
    network: exact.network || null,
    asset: exact.asset || null,
    payTo: exact.payTo || exact.pay_to || null,
  };
}

function evaluateQuote({ gate, route, quote }) {
  const policy = gate.gatePolicy || {};
  const expectedNetwork = route.network || policy.expectedNetwork;
  const expectedPayTo = route.payTo || policy.expectedPayTo;
  const expectedAmount = route.amountAtomic || '';
  const maxUsd = Number(policy.maxFirstPurchaseUsdc || 0.02);
  const checks = {
    statusIs402: quote.status === Number(policy.expectedStatus || 402),
    withinSpendCap: typeof quote.amountUsd === 'number' && quote.amountUsd <= maxUsd,
    networkMatches: quote.network === expectedNetwork,
    payToMatches: String(quote.payTo || '').toLowerCase() === String(expectedPayTo || '').toLowerCase(),
    amountMatchesRoute: expectedAmount ? String(quote.amountAtomic || '') === String(expectedAmount) : true,
    hasReceiptPlan: Boolean(gate.receiptEvidenceRequiredAfterPayment?.verifierCommand),
  };
  return {
    safeToPay: Object.values(checks).every(Boolean),
    checks,
    expectedNetwork,
    expectedPayTo,
    expectedAmountAtomic: expectedAmount || null,
    maxFirstPurchaseUsdc: maxUsd,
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
