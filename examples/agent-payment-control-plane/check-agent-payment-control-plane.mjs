const controlPlaneUrl = process.env.CONTROL_PLANE_URL || 'https://gpt55.558686.xyz/x402/agent-payment-control-plane.json';
const routeId = process.env.ROUTE_ID || 'wallet-signing-safety-pack';

const controlPlane = await fetchJson(controlPlaneUrl);
const route = selectRoute(controlPlane, routeId);
const quote = await fetchQuote(buildQuoteRequest(route));
const policy = controlPlane.buyerPolicy || controlPlane.paymentPolicy || {};
const decision = evaluateQuote({ policy, route, quote });

console.log(JSON.stringify({
  ok: true,
  paymentSent: false,
  controlPlaneUrl,
  routeId: route.id,
  paidUrl: route.paidUrl,
  quote,
  decision,
  nextAction: decision.safeToConsiderPayment
    ? 'Use a buyer-owned x402 client only if you intentionally want to pay this live quote.'
    : 'Do not pay. Review quote mismatches first.',
}, null, 2));

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.json();
}

function selectRoute(controlPlane, id) {
  const routeGroups = [
    controlPlane.firstPurchaseRoutes,
    controlPlane.firstPurchaseProducts,
    controlPlane.routes,
    controlPlane.checkoutRoutes,
    controlPlane.recommendedRoutes,
  ].filter(Array.isArray);
  const routes = routeGroups.flat();
  const route = routes.find((item) => item.id === id);
  if (!route) throw new Error(`Unknown ROUTE_ID=${id}. Available: ${routes.map((item) => item.id).join(', ')}`);
  return route;
}

function buildQuoteRequest(route) {
  if (route.quoteOnlyCurl) return { url: curlUrl(route.quoteOnlyCurl), options: { method: 'GET' } };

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

  if (route.id === 'mcp-integration-kit') {
    const url = new URL(route.paidUrl);
    url.searchParams.set('base_url', 'https://gpt55.558686.xyz');
    url.searchParams.set('service_name', 'GPT55 x402 Gateway');
    url.searchParams.set('max_usdc_per_call', '0.01');
    return { url: url.toString(), options: { method: 'GET' } };
  }

  return { url: route.paidUrl, options: { method: route.method === 'POST' ? 'POST' : 'GET' } };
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

function evaluateQuote({ policy, route, quote }) {
  const expectedNetwork = route.expectedNetwork || policy.expectedNetwork || 'eip155:8453';
  const expectedPayTo = route.expectedPayTo || route.payTo || policy.expectedPayTo || '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
  const expectedAmount = route.amountAtomic || route.amount || '';
  const maxUsd = Number(route.maxUsdc || policy.firstPurchaseCapUsd || policy.maxUsdcPerCall || 0.02);
  const checks = {
    statusIs402: quote.status === 402,
    networkMatches: quote.network === expectedNetwork,
    payToMatches: String(quote.payTo || '').toLowerCase() === String(expectedPayTo).toLowerCase(),
    amountMatchesRoute: expectedAmount ? String(quote.amountAtomic || '') === String(expectedAmount) : true,
    withinSpendCap: typeof quote.amountUsd === 'number' && quote.amountUsd <= maxUsd,
  };
  return {
    safeToConsiderPayment: Object.values(checks).every(Boolean),
    checks,
    expectedNetwork,
    expectedPayTo,
    expectedAmountAtomic: expectedAmount || null,
    maxUsd,
  };
}

function curlUrl(value) {
  const text = String(value || '').trim();
  const match = text.match(/curl\s+-i\s+"([^"]+)"/) || text.match(/curl\s+-i\s+'([^']+)'/);
  return match ? match[1] : text;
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
