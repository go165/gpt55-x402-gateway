const productUrl = 'https://gpt55.558686.xyz/x402/wallet-funding-readiness-doctor.json';
const paidUrl = 'https://gpt55.558686.xyz/v1/tools/x402-wallet-funding-readiness-doctor';
const expectedPayTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const expectedNetwork = 'eip155:8453';
const expectedAsset = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
const expectedAmount = '6000';

const readinessRequest = {
  url: 'https://gpt55.558686.xyz/v1/x402-ping',
  method: 'GET',
  wallet_address: '0x2f71C92945cA36cFC10c4c1d19A8d0389dC20e8F',
  usdc_available: 0.01,
  max_usdc: 0.001,
  expected_pay_to: expectedPayTo,
  expected_network: expectedNetwork,
  expected_asset: 'USDC',
  has_payment_client: true,
  can_sign_typed_data: true,
  same_request_retry_supported: true,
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
  body: JSON.stringify(readinessRequest),
});
const quoteBody = await quoteResponse.json().catch(() => ({}));
const quote = extractQuotePaymentRequirements(quoteBody)[0] || {};

const requiredPaidResultFields = [
  'decision',
  'readinessScore',
  'walletChecks',
  'quoteChecks',
  'fundingChecks',
  'paymentHeaderReadiness',
  'officialClientHandoff',
  'sameRequestRetry',
  'mcpGuardConfig',
  'flowiseGuardConfig',
  'repeatPurchaseContract',
];
const advertisedPaidResultFields = [
  ...(product.outputContract?.requiredFields || []),
  ...Object.keys(product.paidOutputExample || {}),
];

const checks = {
  statusIs402: quoteResponse.status === 402,
  amountMatches: quote.amount === expectedAmount || quote.maxAmountRequired === expectedAmount,
  networkMatches: quote.network === expectedNetwork,
  assetMatches: String(quote.asset || quote.assetAddress || '').toLowerCase() === expectedAsset.toLowerCase(),
  payToMatches: String(quote.payTo || '').toLowerCase() === expectedPayTo.toLowerCase(),
  productNamesFundingReadiness: product.title === 'x402 Wallet Funding Readiness Doctor',
  quoteCurlIsNoPayment: String(product.firstPaidEndpoint?.quoteOnlyCurl || '').includes('wallet_address='),
  paidResultShapeAdvertised: requiredPaidResultFields.every((field) => advertisedPaidResultFields.includes(field)),
};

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
  expectedPaidResultFields: requiredPaidResultFields,
  balanceToPaymentHeaderGap: 'Use this before a buyer-owned wallet creates X-PAYMENT from a live quote.',
  officialClientHandoff: product.paidOutputExample?.officialClientHandoff || null,
  repeatPurchaseContract: product.paidOutputExample?.repeatPurchaseContract || null,
  buyerOwnedPaymentRequiredForRealCall: true,
};

console.log(JSON.stringify(summary, null, 2));

if (!summary.safeToConsiderPayment) {
  process.exitCode = 1;
}
