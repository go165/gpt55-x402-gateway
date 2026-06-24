const paidUrl = 'https://gpt55.558686.xyz/v1/tools/x402-directory-compliance-repair-pack';
const expectedPayTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const expectedNetwork = 'eip155:8453';
const expectedAsset = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
const expectedAmount = '12000';

const query = new URLSearchParams({
  service_url: 'https://gpt55.558686.xyz',
  listing_url: 'https://x402gle.com/resources/a369e5cb-3158-4599-b0fd-e1321868629a',
  issue: 'Inconsistent 0/4 recent graded runs passed',
  expected_pay_to: expectedPayTo,
  expected_network: expectedNetwork,
  expected_price_usd: '0.006',
  target_buyer: 'agent wallet and MCP buyers',
  public_pages_url: 'https://go165.github.io/gpt55-x402-gateway/',
  github_repo: 'https://github.com/go165/gpt55-x402-gateway',
  quote_count: '621',
  buyer_intent_quotes: '206',
  monitor_quotes: '190',
  internal_quotes: '0',
  payment_header_count: '0',
  verify_success_count: '0',
  settle_success_count: '0',
  top_user_agents: 'wallet-client/1.0,directory-grader-bot/1.0',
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
  'status',
  'complianceScore',
  'checks',
  'blockers',
  'warnings',
  'repairActions',
  'metadataPatch',
  'checkoutSourceClassifier',
  'sourceQualitySummary',
  'trafficActionPlan',
  'directorySubmissionCopy',
  'retestPlan',
  'nextPurchasePolicy',
];

const summary = {
  checkedAt: new Date().toISOString(),
  product: 'x402 Directory Compliance Repair Pack',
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
  repeatTrigger: 'Buy again after every directory grading failure, metadata drift, payTo/network/price change, new public channel, or promoted paid route change.',
  sellerOwnedPaymentRequiredForRealCall: true,
};

console.log(JSON.stringify(summary, null, 2));

if (!summary.safeToConsiderPayment) {
  process.exitCode = 1;
}
