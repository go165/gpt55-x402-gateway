const productUrl = 'https://gpt55.558686.xyz/x402/agent-payment-policy-compiler.json';
const paidUrl = 'https://gpt55.558686.xyz/v1/tools/x402-agent-payment-policy-compiler';
const expectedPayTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const expectedNetwork = 'eip155:8453';
const expectedAsset = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
const expectedAmount = '12000';

const policyRequest = {
  allowed_services: ['https://gpt55.558686.xyz/v1/x402-ping'],
  max_usdc_per_call: 0.02,
  daily_budget_usdc: 1,
  expected_pay_to: expectedPayTo,
  expected_network: expectedNetwork,
  expected_asset: expectedAsset,
  consecutive_failures_before_pause: 2,
  allow_automatic_repurchase: false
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
  body: JSON.stringify(policyRequest)
});
const quoteBody = await quoteResponse.json().catch(() => ({}));
const quote = extractQuotePaymentRequirements(quoteBody)[0] || {};

const checks = {
  statusIs402: quoteResponse.status === 402,
  amountMatches: quote.amount === expectedAmount || quote.maxAmountRequired === expectedAmount,
  networkMatches: quote.network === expectedNetwork,
  assetMatches: String(quote.asset || quote.assetAddress || '').toLowerCase() === expectedAsset.toLowerCase(),
  payToMatches: String(quote.payTo || '').toLowerCase() === expectedPayTo.toLowerCase(),
  paidUrlMatchesProduct: product.paidUrl === paidUrl
};

const expectedPaidResultFields = product.firstPurchase?.expectedOutput || [
  'policyJson',
  'mcpGuardConfig',
  'flowiseGuardConfig',
  'x402PaymentChecklist',
  'denyExamples',
  'auditLogSchema'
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
    payTo: quote.payTo || null
  },
  expectedPaidResultFields,
  repeatTrigger: product.repeatTrigger,
  buyerOwnedPaymentRequiredForRealCall: true
};

console.log(JSON.stringify(summary, null, 2));

if (!summary.safeToConsiderPayment) {
  process.exitCode = 1;
}
