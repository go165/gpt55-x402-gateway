const centerUrl = process.env.CENTER_URL || 'https://gpt55.558686.xyz/x402/wallet-prepay-first-purchase.json';

const center = await fetchJson(centerUrl);
const policy = center.paymentPolicy || {};
const routes = Array.isArray(center.firstPurchaseRoutes) ? center.firstPurchaseRoutes : [];

const results = [];
for (const route of routes) {
  const quote = await fetchQuote(route.quoteOnlyCurl || route.paidUrl);
  const checks = {
    statusIs402: quote.status === 402,
    networkMatches: quote.network === policy.expectedNetwork,
    payToMatches: String(quote.payTo || '').toLowerCase() === String(policy.expectedPayTo || '').toLowerCase(),
    amountMatchesRoute: String(quote.amountAtomic || '') === String(route.amountAtomic || ''),
    withinSpendCap: typeof quote.amountUsd === 'number' && quote.amountUsd <= Number(policy.firstPurchaseCapUsd || 0.01),
  };
  results.push({
    id: route.id,
    paidUrl: route.paidUrl,
    advertisedPrice: route.price,
    advertisedAmountAtomic: route.amountAtomic,
    quote,
    checks,
    safeToConsiderPayment: Object.values(checks).every(Boolean),
    paidResultShape: route.paidResultShape,
    buyWhen: route.buyWhen,
  });
}

console.log(JSON.stringify({
  ok: true,
  centerUrl,
  generatedAt: new Date().toISOString(),
  policy: {
    paymentSent: false,
    expectedNetwork: policy.expectedNetwork,
    expectedAsset: policy.expectedAsset,
    expectedPayTo: policy.expectedPayTo,
    firstPurchaseCapUsd: policy.firstPurchaseCapUsd,
    noPrivateKeys: center.noPrivateKeys,
    noBroadcast: center.noBroadcast,
  },
  results,
  nextAction: results.some((item) => item.safeToConsiderPayment)
    ? 'A wallet-capable buyer can choose one safe route and create a real x402 payment with their own client.'
    : 'Do not pay automatically. Review quote mismatches first.',
}, null, 2));

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.json();
}

async function fetchQuote(source) {
  const url = curlUrl(source);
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
