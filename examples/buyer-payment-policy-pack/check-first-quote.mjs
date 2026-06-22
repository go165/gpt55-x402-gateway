const policyUrl = process.env.POLICY_URL || 'https://gpt55.558686.xyz/x402/buyer-payment-policy-pack.json';

const policyResponse = await fetch(policyUrl, { headers: { accept: 'application/json' } });
if (!policyResponse.ok) {
  throw new Error(`Policy fetch failed: HTTP ${policyResponse.status}`);
}

const policy = await policyResponse.json();
const endpoint = policy.firstPaidDecisionEndpoint;
const paidResultExecutionContract = policy.paidResultExecutionContract || {};
const expectedPaidResultShape = policy.expectedPaidResultShape || {};

const quoteResponse = await fetch(endpoint.url, {
  method: endpoint.method || 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({
    url: 'https://gpt55.558686.xyz/v1/x402-ping',
    method: 'GET',
    expected_pay_to: policy.buyerPolicy.expectedPayTo,
    expected_network: policy.buyerPolicy.expectedNetwork,
    max_price_usd: Number(policy.buyerPolicy.maxPriceUsd),
    include_site_audit: true,
  }),
});

const quote = await readQuote(quoteResponse);
const firstAccept = Array.isArray(quote.accepts) ? quote.accepts[0] : null;
const amountAtomic = String(firstAccept?.maxAmountRequired || firstAccept?.amount || '');
const network = String(firstAccept?.network || '');
const payTo = String(firstAccept?.payTo || firstAccept?.pay_to || '');

const checks = {
  statusIs402: quoteResponse.status === 402,
  amountMatches: amountAtomic === policy.buyerPolicy.expectedAmountAtomic,
  networkMatches: network === policy.buyerPolicy.expectedNetwork,
  payToMatches: payTo.toLowerCase() === policy.buyerPolicy.expectedPayTo.toLowerCase(),
};

const safeToConsiderPayment = Object.values(checks).every(Boolean);

console.log(JSON.stringify({
  ok: true,
  policyUrl,
  quoteUrl: endpoint.url,
  safeToConsiderPayment,
  checks,
  amountAtomic,
  priceUsd: Number(amountAtomic) / 1_000_000,
  network,
  payTo,
  paymentSent: false,
  paidResultExecutionContract,
  expectedPaidResultShape,
  buyerAgentPaymentDecisionPreview: expectedPaidResultShape.buyerAgentPaymentDecision || {
    allowPayment: 'boolean',
    requireManualReview: 'boolean',
    skipPayment: 'boolean',
    recommendedNextAction: 'pay_with_buyer_owned_x402_client | manual_review_before_payment | skip_payment',
    agentPolicyInputs: ['quoteStatus', 'amountAtomic', 'payTo', 'network', 'asset', 'riskScore', 'riskLevel'],
    receiptEvidenceRequiredAfterPayment: ['x-x402-receipt-id', 'x-x402-receipt-url'],
  },
  nextStep: safeToConsiderPayment
    ? 'A wallet-capable buyer can pay the first decision endpoint, then read buyerAgentPaymentDecision before any target payment.'
    : 'Do not pay automatically. Review the mismatched quote fields first.',
}, null, 2));

async function readQuote(response) {
  const header = response.headers.get('payment-required') || response.headers.get('www-authenticate');
  const text = await response.text();
  if (text) {
    try {
      return JSON.parse(text);
    } catch {
      // Fall through to header parsing.
    }
  }
  if (header) {
    try {
      return JSON.parse(header);
    } catch {
      return { rawHeader: header };
    }
  }
  return {};
}
