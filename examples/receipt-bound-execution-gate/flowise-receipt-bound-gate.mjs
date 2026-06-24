import fs from 'node:fs';

const paidResultPath = process.env.PAID_RESULT_JSON || new URL('./paid-result-shape.json', import.meta.url);
const paidResult = JSON.parse(fs.readFileSync(paidResultPath, 'utf8'));
const reuseDecision = paidResult.reuseDecision || {};
const flowiseGateConfig = paidResult.flowiseGateConfig || {};

const nodeOutput = {
  ok: true,
  paymentSent: false,
  guard: 'flowise-receipt-bound-gate',
  nodeType: flowiseGateConfig.nodeType || 'x402ReceiptBoundExecutionGate',
  action: paidResult.decision || 'manual_review',
  allowExecution: reuseDecision.allowExecution === true && paidResult.decision === 'allow',
  requireManualReview: paidResult.decision === 'manual_review' || reuseDecision.reviewRequired === true,
  manual_review: paidResult.decision === 'manual_review',
  stop: paidResult.decision === 'deny' || reuseDecision.allowExecution !== true,
  receiptBinding: paidResult.receiptBinding,
  auditRecord: paidResult.auditRecord,
  nextPurchaseRequired: paidResult.nextPurchaseRequired
};

console.log(JSON.stringify(nodeOutput, null, 2));
