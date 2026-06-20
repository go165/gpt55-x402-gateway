const suiteUrl = 'https://gpt55.558686.xyz/x402/agent-commerce-suite.json';
const expected = {
  payTo: '0x1f0130669ca6fd02e025a984cc038f139df19a2f',
  network: 'eip155:8453',
  maxAmountAtomic: 6000,
};

const suite = await fetchJson(suiteUrl);
const buyerPath = suite.buyerPaths.find((item) => item.id === 'prepay-risk-decision');
if (!buyerPath?.paidEntry) {
  throw new Error('prepay-risk-decision buyer path missing from suite JSON');
}

const quoteUrl = new URL(buyerPath.paidEntry);
quoteUrl.searchParams.set('url', 'https://gpt55.558686.xyz/v1/x402-ping');
quoteUrl.searchParams.set('method', 'GET');
quoteUrl.searchParams.set('expected_pay_to', expected.payTo);
quoteUrl.searchParams.set('expected_network', expected.network);
quoteUrl.searchParams.set('max_price_usd', '0.001');
quoteUrl.searchParams.set('include_site_audit', 'true');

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
  payToMatches: String(exact.payTo || '').toLowerCase() === expected.payTo.toLowerCase(),
  networkMatches: exact.network === expected.network,
  amountWithinBudget: Number.isFinite(amountAtomic) && amountAtomic <= expected.maxAmountAtomic,
};

console.log(JSON.stringify({
  safeToConsiderPayment: Object.values(policyChecks).every(Boolean),
  policyChecks,
  quote: {
    endpoint: buyerPath.paidEntry,
    quotedResource: paymentRequired.resource?.url || paymentRequired.resource || null,
    amountAtomic: exact.amount || null,
    priceUsd: Number.isFinite(amountAtomic) ? amountAtomic / 1_000_000 : null,
    scheme: exact.scheme || null,
    network: exact.network || null,
    asset: exact.asset || null,
    payTo: exact.payTo || null,
    maxTimeoutSeconds: exact.maxTimeoutSeconds || null,
  },
  nextAction: 'If safeToConsiderPayment is true, hand this quote to your own x402 wallet/client. This script does not pay.',
}, null, 2));

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(`GET ${url} failed: ${response.status}`);
  }
  return response.json();
}
