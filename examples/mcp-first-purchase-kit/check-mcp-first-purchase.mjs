const kitUrl = 'https://gpt55.558686.xyz/x402/mcp-first-purchase-kit.json';

const kit = await fetchJson(kitUrl);
const endpoint = kit.firstPaidEndpoint || {};
const expected = {
  payTo: endpoint.payTo,
  network: endpoint.network,
  amountAtomic: String(endpoint.amountAtomic || ''),
  maxAmountAtomic: 6000,
};

const quoteUrl = new URL(endpoint.url);
quoteUrl.searchParams.set('base_url', 'https://gpt55.558686.xyz');
quoteUrl.searchParams.set('service_name', 'GPT-5.5 x402 Gateway');
quoteUrl.searchParams.set('max_usdc_per_call', '0.01');
quoteUrl.searchParams.set('preferred_endpoint', 'https://gpt55.558686.xyz/v1/paid/x402-seller-mini-check');

const response = await fetch(quoteUrl, { headers: { accept: 'application/json' } });
const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
if (!header) {
  throw new Error(`No x402 quote header returned; status=${response.status}`);
}

const paymentRequired = JSON.parse(Buffer.from(header, 'base64url').toString('utf8'));
const accepts = Array.isArray(paymentRequired.accepts) ? paymentRequired.accepts : [];
const exact = accepts.find((item) => item.scheme === 'exact') || accepts[0] || {};
const amountAtomic = Number(exact.amount);
const policyChecks = {
  statusIs402: response.status === 402,
  hasAccepts: accepts.length > 0,
  payToMatches: String(exact.payTo || '').toLowerCase() === String(expected.payTo || '').toLowerCase(),
  networkMatches: exact.network === expected.network,
  amountMatchesKit: String(exact.amount || '') === expected.amountAtomic,
  amountWithinBudget: Number.isFinite(amountAtomic) && amountAtomic <= expected.maxAmountAtomic,
};

console.log(JSON.stringify({
  safeToConsiderPayment: Object.values(policyChecks).every(Boolean),
  policyChecks,
  sourceKit: kitUrl,
  quote: {
    endpoint: endpoint.url,
    quotedResource: paymentRequired.resource?.url || paymentRequired.resource || null,
    amountAtomic: exact.amount || null,
    priceUsd: Number.isFinite(amountAtomic) ? amountAtomic / 1_000_000 : null,
    scheme: exact.scheme || null,
    network: exact.network || null,
    asset: exact.asset || null,
    payTo: exact.payTo || null,
    maxTimeoutSeconds: exact.maxTimeoutSeconds || null,
  },
  paidResultShapeUrl: 'https://github.com/go165/gpt55-x402-gateway/blob/main/examples/mcp-first-purchase-kit/paid-result-shape.json',
  nextAction: 'If safeToConsiderPayment is true, hand this quote to your own x402 wallet/client. This script does not pay.',
}, null, 2));

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(`GET ${url} failed: ${response.status}`);
  }
  return response.json();
}
