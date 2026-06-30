const productUrl = 'https://gpt55.558686.xyz/x402/seller-price-ladder-optimizer.json';
const paidUrl = 'https://gpt55.558686.xyz/v1/paid/x402-seller-price-ladder-optimizer';
const expectedPayTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const expectedNetwork = 'eip155:8453';
const expectedAsset = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
const expectedAmount = '4900000';

const optimizerRequest = {
  current_routes: [
    { id: 'translate-first-purchase', price_usd: 0.0001, observed_external_settles_24h: 1, observed_external_revenue_24h_usd: 0.0001 },
    { id: 'payment-failure-doctor', price_usd: 0.006, observed_external_settles_24h: 0, observed_external_revenue_24h_usd: 0 },
    { id: 'mcp-first-purchase-kit', price_usd: 0.006, observed_external_settles_24h: 0, observed_external_revenue_24h_usd: 0 },
    { id: 'buyer-client-adapter-pack', price_usd: 0.012, observed_external_settles_24h: 0, observed_external_revenue_24h_usd: 0 },
  ],
  target_goal: 'increase external settled revenue without using LLM output',
  price_floor_usd: 0.0001,
  price_ceiling_usd: 0.02,
  keep_translate_as_first_entry: true,
  require_deterministic_output: true,
  expected_pay_to: expectedPayTo,
  expected_network: expectedNetwork,
  expected_asset: expectedAsset,
};

function extractQuotePaymentRequirements(body) {
  if (Array.isArray(body?.accepts)) return body.accepts;
  if (Array.isArray(body?.paymentRequirements)) return body.paymentRequirements;
  if (Array.isArray(body?.x402?.accepts)) return body.x402.accepts;
  return [];
}

function atomicToUsdc(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric / 1_000_000 : null;
}

const productResponse = await fetch(productUrl, { headers: { accept: 'application/json' } });
if (!productResponse.ok) throw new Error(`GET ${productUrl} failed: HTTP ${productResponse.status}`);
const product = await productResponse.json();

const quoteResponse = await fetch(paidUrl, {
  method: 'POST',
  headers: { accept: 'application/json', 'content-type': 'application/json' },
  body: JSON.stringify(optimizerRequest),
});
const quoteBody = await quoteResponse.json().catch(() => ({}));
const quote = extractQuotePaymentRequirements(quoteBody)[0] || {};

const checks = {
  statusIs402: quoteResponse.status === 402,
  amountMatches: quote.amount === expectedAmount || quote.maxAmountRequired === expectedAmount,
  networkMatches: quote.network === expectedNetwork,
  assetMatches: String(quote.asset || quote.assetAddress || '').toLowerCase() === expectedAsset.toLowerCase(),
  payToMatches: String(quote.payTo || '').toLowerCase() === expectedPayTo.toLowerCase(),
  paidUrlMatchesProduct: product.paidUrl === paidUrl,
};

const expectedPaidResultFields = product.firstPurchase?.expectedOutput || [
  'routePriceLadder',
  'abTestPlan',
  'upgradePath',
  'rollbackRules',
  'copyPasteSnippet',
  'purchaseResultCard',
];

const summary = {
  checkedAt: new Date().toISOString(),
  product: product.title,
  paidUrl,
  paymentSent: false,
  safeToConsiderPayment: Object.values(checks).every(Boolean),
  checks,
  quote: {
    status: quoteResponse.status,
    scheme: quote.scheme || null,
    amountAtomic: quote.amount || quote.maxAmountRequired || null,
    amountUsdc: atomicToUsdc(quote.amount || quote.maxAmountRequired),
    network: quote.network || null,
    asset: quote.asset || quote.assetAddress || null,
    payTo: quote.payTo || null,
  },
  expectedPaidResultFields,
  repeatTrigger: product.repeatTrigger,
  buyerOwnedPaymentRequiredForRealCall: true,
};

console.log(JSON.stringify(summary, null, 2));

if (!summary.safeToConsiderPayment) {
  process.exitCode = 1;
}
