import fs from 'node:fs';

const paidResultPath = process.env.PAID_RESULT_JSON || new URL('./paid-result-shape.json', import.meta.url);
const paidResult = JSON.parse(fs.readFileSync(paidResultPath, 'utf8'));
const payload = paidResult.agentEnforcementPayload || {};
const config = payload.flowiseGuardConfig || {};

const nodeOutput = {
  ok: true,
  paymentSent: false,
  guard: 'flowise-wallet-guard-node',
  nodeType: config.nodeType || 'x402-wallet-signing-safety-guard',
  action: payload.action || 'block',
  stop: (config.stopOnAction || ['block']).includes(payload.action),
  requireManualReview: payload.action === 'manual_review' || (config.requireManualReviewOnRiskLevel || ['high', 'critical']).includes(paidResult.riskLevel),
  expectedPayTo: config.expectedPayTo,
  expectedNetwork: config.expectedNetwork,
  maxUsdcPerCall: config.maxUsdcPerCall,
  receiptHeadersRequiredAfterPayment: ['x-x402-receipt-id', 'x-x402-receipt-url'],
};

console.log(JSON.stringify(nodeOutput, null, 2));
