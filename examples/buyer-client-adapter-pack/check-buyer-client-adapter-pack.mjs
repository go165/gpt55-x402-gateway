const paidUrl = 'https://gpt55.558686.xyz/v1/tools/x402-buyer-client-adapter-pack';
const productJsonUrl = 'https://gpt55.558686.xyz/x402/buyer-client-adapter-pack.json';
const expectedPayTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const expectedNetwork = 'eip155:8453';
const expectedAsset = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
const expectedAmount = '12000';

const requestBody = {
  paid_route: 'https://gpt55.558686.xyz/v1/tools/translate',
  method: 'POST',
  buyer_runtime: 'node',
  wallet_env_var: 'X402_PRIVATE_KEY',
  max_usdc_per_call: 0.02,
  expected_pay_to: expectedPayTo,
  expected_network: expectedNetwork,
  require_receipt_evidence: true,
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

const product = await fetchJson(productJsonUrl);
const quoteResponse = await fetch(paidUrl, {
  method: 'POST',
  headers: {
    accept: 'application/json',
    'content-type': 'application/json',
  },
  body: JSON.stringify(requestBody),
});
const quoteBody = await quoteResponse.json().catch(() => ({}));
const quote = extractQuotePaymentRequirements(quoteBody)[0] || {};
const amountAtomic = String(quote.amount || quote.maxAmountRequired || '');

const checks = {
  productJsonOk: product?.title === 'x402 Buyer Client Adapter Pack',
  productSaysPrivateKeyNotSent: product?.privateKeySentToService === false,
  productSaysNoServicePayment: product?.paymentSentByThisService === false,
  statusIs402: quoteResponse.status === 402,
  amountMatches: amountAtomic === expectedAmount,
  networkMatches: quote.network === expectedNetwork,
  assetMatches: String(quote.asset || quote.assetAddress || '').toLowerCase() === expectedAsset.toLowerCase(),
  payToMatches: String(quote.payTo || '').toLowerCase() === expectedPayTo.toLowerCase(),
};

const expectedPaidResultFields = [
  'quoteValidationPolicy',
  'environmentContract',
  'nodeFetchClient',
  'pythonHttpxOutline',
  'mcpWrapperConfig',
  'sameRequestRetryChecklist',
  'receiptCapturePolicy',
  'failureStopConditions',
];

const summary = {
  checkedAt: new Date().toISOString(),
  product: 'x402 Buyer Client Adapter Pack',
  productJsonUrl,
  paidUrl,
  paymentSent: false,
  privateKeySentToService: false,
  safeToConsiderPayment: Object.values(checks).every(Boolean),
  checks,
  quote: {
    status: quoteResponse.status,
    scheme: quote.scheme || null,
    amountAtomic,
    amountUsdc: atomicToUsdc(amountAtomic),
    network: quote.network || null,
    asset: quote.asset || quote.assetAddress || null,
    payTo: quote.payTo || null,
  },
  expectedPaidResultFields,
  publicSampleHasFields: Object.fromEntries(
    expectedPaidResultFields.map((field) => [field, product?.sampleOutput?.[field] !== undefined]),
  ),
  repeatTrigger: product?.repeatTrigger || 'Buy again when route, method, body, wallet runtime, payTo, network, amount cap, or receipt policy changes.',
  buyerOwnedPaymentRequiredForRealCall: true,
};

console.log(JSON.stringify(summary, null, 2));

if (!summary.safeToConsiderPayment || Object.values(summary.publicSampleHasFields).some((ok) => !ok)) {
  process.exitCode = 1;
}

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.json();
}
