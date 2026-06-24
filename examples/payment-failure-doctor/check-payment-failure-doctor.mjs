const paidUrl = 'https://gpt55.558686.xyz/v1/tools/x402-payment-failure-doctor';
const expectedPayTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const expectedNetwork = 'eip155:8453';
const expectedAsset = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
const expectedAmount = '6000';

const diagnosisRequest = {
  target_url: 'https://gpt55.558686.xyz/v1/tools/translate',
  method: 'POST',
  observed_status: 402,
  client: 'quote-only',
  failure_stage: 'quote-only-no-payment-header',
  has_payment_header: false,
  verify_status: 0,
  settle_status: 0,
  expected_pay_to: expectedPayTo,
  expected_network: expectedNetwork,
  expected_amount_atomic: '100',
  body: {
    text: 'Hello, x402 buyer.',
    target_language: 'Spanish',
  },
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

const quoteResponse = await fetch(paidUrl, {
  method: 'POST',
  headers: { accept: 'application/json', 'content-type': 'application/json' },
  body: JSON.stringify(diagnosisRequest),
});
const quoteBody = await quoteResponse.json().catch(() => ({}));
const quote = extractQuotePaymentRequirements(quoteBody)[0] || {};

const checks = {
  statusIs402: quoteResponse.status === 402,
  amountMatches: quote.amount === expectedAmount || quote.maxAmountRequired === expectedAmount,
  networkMatches: quote.network === expectedNetwork,
  assetMatches: String(quote.asset || quote.assetAddress || '').toLowerCase() === expectedAsset.toLowerCase(),
  payToMatches: String(quote.payTo || '').toLowerCase() === expectedPayTo.toLowerCase(),
};

const expectedPaidResultFields = [
  'paymentRecoveryPack',
  'buyerSupportPacket',
  'recoveryRunbook',
  'repeatPurchaseContract',
  'quoteOnlyCurl',
  'sameRequestRetryTemplate',
  'officialClientRecipe',
  'firstPaymentClientRecipe',
  'facilitatorRecovery',
  'receiptEvidenceRequired',
  'stopConditions',
];

const summary = {
  checkedAt: new Date().toISOString(),
  product: 'x402 Payment Failure Doctor',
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
  expectedRecoveryRunbook: ['collect fresh quote', 'select payment requirement', 'create X-PAYMENT locally', 'retry same request', 'verify receipt evidence'],
  repeatTrigger: 'Buy again when the target route, amount, network, payTo, facilitator, wallet client, verify result, settle result, or payment response evidence changes.',
  buyerOwnedPaymentRequiredForRealCall: true,
};

console.log(JSON.stringify(summary, null, 2));

if (!summary.safeToConsiderPayment) {
  process.exitCode = 1;
}
