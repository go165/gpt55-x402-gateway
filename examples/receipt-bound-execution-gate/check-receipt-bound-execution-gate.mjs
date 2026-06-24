const productUrl = 'https://gpt55.558686.xyz/x402/receipt-bound-execution-gate.json';
const paidUrl = 'https://gpt55.558686.xyz/v1/tools/x402-receipt-bound-execution-gate';
const expectedPayTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const expectedNetwork = 'eip155:8453';
const expectedAsset = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
const expectedAmountAtomic = '12000';

const gateRequest = {
  receipt_url: 'https://gpt55.558686.xyz/x402/receipts/example',
  paid_route: '/v1/tools/x402-mcp-integration-kit',
  expected_pay_to: expectedPayTo,
  expected_network: expectedNetwork,
  expected_amount_atomic: '6000',
  action_ref: 'mcp-install',
  tool_call_id: 'toolcall_123',
  result_hash: 'sha256:example',
  max_age_seconds: 3600,
  paid_result_summary: 'MCP paid tool onboarding package generated for one buyer runtime'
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
  body: JSON.stringify(gateRequest)
});
const quoteBody = await quoteResponse.json().catch(() => ({}));
const quote = extractQuotePaymentRequirements(quoteBody)[0] || {};

const requiredPaidResultFields = [
  'receiptBinding',
  'reuseDecision',
  'mcpGateConfig',
  'flowiseGateConfig',
  'auditRecord',
  'nextPurchaseRequired'
];
const expectedPaidResultFields = product.outputContract?.requiredFields || [];

const checks = {
  statusIs402: quoteResponse.status === 402,
  amountMatches: quote.amount === expectedAmountAtomic || quote.maxAmountRequired === expectedAmountAtomic,
  networkMatches: quote.network === expectedNetwork,
  assetMatches: String(quote.asset || quote.assetAddress || '').toLowerCase() === expectedAsset.toLowerCase(),
  payToMatches: String(quote.payTo || '').toLowerCase() === expectedPayTo.toLowerCase(),
  paidUrlMatchesProduct: product.firstPaidEndpoint?.url === paidUrl,
  paidResultShapeAdvertised: requiredPaidResultFields.every((field) => expectedPaidResultFields.includes(field))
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
    payTo: quote.payTo || null
  },
  requiredPaidResultFields,
  repeatTrigger: product.repeatTrigger,
  buyerOwnedPaymentRequiredForRealCall: true
};

console.log(JSON.stringify(summary, null, 2));

if (!summary.safeToConsiderPayment) {
  process.exitCode = 1;
}
