const routerUrl = process.env.ROUTER_URL || 'https://gpt55.558686.xyz/x402/first-purchase-router.json';
const routeId = process.env.ROUTE_ID || '';
const spendCapUsd = Number(process.env.MAX_USDC || '0.01');

const router = await fetchJson(routerUrl);
const routes = Array.isArray(router.routes) ? router.routes : [];
const selectedRoutes = routeId ? routes.filter((route) => route.id === routeId) : routes;

if (routeId && selectedRoutes.length === 0) {
  throw new Error(`Unknown ROUTE_ID=${routeId}. Available: ${routes.map((route) => route.id).join(', ')}`);
}

const results = [];
for (const route of selectedRoutes) {
  const quote = await fetchQuote(route.paidUrl);
  results.push({
    id: route.id,
    buyerQuestion: route.buyerQuestion,
    paidUrl: route.paidUrl,
    freeGuide: route.freeGuide,
    advertisedPrice: route.price,
    advertisedAmountAtomic: route.amountAtomic,
    quote,
    checks: evaluate(route, quote),
    quoteOnlyCurl: route.quoteOnlyCurl,
    quoteOnlyClientCommand: route.quoteOnlyClientCommand,
    optInPaymentCommand: route.optInPaymentCommand,
    paidResultShape: route.paidResultShape,
  });
}

console.log(JSON.stringify({
  router: routerUrl,
  generatedAt: new Date().toISOString(),
  paymentSent: false,
  policy: {
    maxUsdc: spendCapUsd,
    expectedNetwork: router.paymentPolicy?.expectedNetwork || 'eip155:8453',
    expectedPayTo: router.paymentPolicy?.expectedPayTo || '0x1f0130669ca6fd02e025a984cc038f139df19a2f',
    quoteFirst: true,
  },
  results,
}, null, 2));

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
  const accept = Array.isArray(decoded.accepts) ? decoded.accepts.find((item) => item.scheme === 'exact') || decoded.accepts[0] : decoded;
  const amountAtomic = String(accept?.amount || accept?.maxAmountRequired || '');
  return {
    status: response.status,
    amountAtomic,
    amountUsd: amountAtomic ? Number(amountAtomic) / 1_000_000 : null,
    scheme: accept?.scheme || null,
    network: accept?.network || null,
    asset: accept?.asset || null,
    payTo: accept?.payTo || accept?.pay_to || null,
  };
}

function evaluate(route, quote) {
  const expectedPayTo = route.expectedPayTo || '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
  const checks = {
    statusIs402: quote.status === 402,
    amountMatchesRoute: String(quote.amountAtomic || '') === String(route.amountAtomic || ''),
    withinSpendCap: typeof quote.amountUsd === 'number' && quote.amountUsd <= spendCapUsd,
    networkMatches: quote.network === (route.expectedNetwork || 'eip155:8453'),
    payToMatches: String(quote.payTo || '').toLowerCase() === String(expectedPayTo).toLowerCase(),
  };
  return {
    safeToPay: Object.values(checks).every(Boolean),
    checks,
    recommendation: Object.values(checks).every(Boolean)
      ? 'quote-ok: buyer-owned x402 client may run the opt-in payment command'
      : 'manual-review: fix quote mismatch before paying',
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
