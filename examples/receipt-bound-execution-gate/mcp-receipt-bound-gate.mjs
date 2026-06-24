import fs from 'node:fs';

const paidResultPath = process.env.PAID_RESULT_JSON || new URL('./paid-result-shape.json', import.meta.url);
const paidResult = JSON.parse(fs.readFileSync(paidResultPath, 'utf8'));
const reuseDecision = paidResult.reuseDecision || {};
const config = paidResult.mcpGateConfig || {};
const nextPurchaseRequired = paidResult.nextPurchaseRequired || {};

const decision = {
  ok: true,
  paymentSent: false,
  guard: 'mcp-receipt-bound-gate',
  nodeType: config.type || 'mcp-x402-receipt-bound-execution-gate',
  allowToolExecution: reuseDecision.allowExecution === true && paidResult.decision === 'allow',
  requireManualReview: paidResult.decision === 'manual_review' || reuseDecision.reviewRequired === true,
  denyReasons: Array.isArray(reuseDecision.denyReasons) ? reuseDecision.denyReasons : [],
  nextPurchaseRequired,
  receiptBinding: paidResult.receiptBinding,
  failClosed: config.failClosed !== false,
  receiptHeadersRequiredAfterPayment: ['x-x402-receipt-id', 'x-x402-receipt-url']
};

console.log(JSON.stringify(decision, null, 2));
