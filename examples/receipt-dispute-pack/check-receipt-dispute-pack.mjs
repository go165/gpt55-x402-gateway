const paidUrl = 'https://gpt55.558686.xyz/v1/tools/x402-receipt-dispute-pack';
const expectedPayTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const expectedNetwork = 'eip155:8453';
const expectedAsset = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
const expectedAmount = '6000';

const query = new URLSearchParams({
  receipt_url: 'https://gpt55.558686.xyz/x402/receipts/example',
  route: '/v1/tools/translate',
  method: 'POST',
  status_code: '200',
  amount_atomic: '100',
  pay_to: expectedPayTo,
  network: expectedNetwork,
  transaction: '0x0000000000000000000000000000000000000000000000000000000000000000',
  payment_response_header_present: 'true',
  receipt_header_present: 'true',
  paid_json_present: 'true',
  response_fields: 'text,paidExperienceSummary,x402NextPurchase',
  dispute_reason: 'verify paid response evidence before repeat agent payment',
});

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

const quoteUrl = `${paidUrl}?${query.toString()}`;
const quoteResponse = await fetch(quoteUrl, {
  method: 'GET',
  headers: { accept: 'application/json' },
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
  'readiness',
  'evidenceScore',
  'blockers',
  'missingEvidence',
  'auditRecord',
  'disputePacket',
  'nextPaymentPolicy',
];

const summary = {
  checkedAt: new Date().toISOString(),
  product: 'x402 Receipt Dispute Pack',
  paidUrl,
  quoteUrl,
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
  repeatTrigger: 'Buy again when the receipt URL, transaction hash, paid route, response fields, amount, network, payTo, dispute reason, or repeat-payment policy changes.',
  buyerOwnedPaymentRequiredForRealCall: true,
};

console.log(JSON.stringify(summary, null, 2));

if (!summary.safeToConsiderPayment) {
  process.exitCode = 1;
}
