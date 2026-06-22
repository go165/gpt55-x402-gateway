import fs from 'node:fs';

const paidResultPath = process.env.PAID_RESULT_JSON || new URL('./paid-result-shape.json', import.meta.url);
const paidResult = JSON.parse(fs.readFileSync(paidResultPath, 'utf8'));
const payload = paidResult.agentEnforcementPayload || {};
const policy = payload.mcpToolPolicy || {};

const decision = {
  ok: true,
  paymentSent: false,
  guard: 'mcp-enforcement-gate',
  action: payload.action || 'block',
  allowToolCall: policy.allowToolCall === true && payload.action !== 'block',
  requireHumanApproval: policy.requireHumanApproval !== false,
  denyReasons: Array.isArray(policy.denyReasons) ? policy.denyReasons : [],
  passThroughFields: policy.passThroughFields || [],
  receiptHeadersRequiredAfterPayment: ['x-x402-receipt-id', 'x-x402-receipt-url'],
};

console.log(JSON.stringify(decision, null, 2));
