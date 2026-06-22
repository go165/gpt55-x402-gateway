import fs from 'node:fs';

const paidResultPath = process.env.PAID_RESULT_JSON || new URL('./paid-result-shape.json', import.meta.url);
const paidResult = JSON.parse(fs.readFileSync(paidResultPath, 'utf8'));
const payload = paidResult.agentEnforcementPayload || {};
const runtime = payload.walletRuntimeGuard || {};
const receipt = payload.receiptBinding || {};

const guardResult = {
  ok: true,
  paymentSent: false,
  guard: 'wallet-runtime-guard',
  action: payload.action || 'block',
  allowSigning: runtime.allowSigning === true && payload.action === 'allow',
  allowPayment: runtime.allowPayment === true && paidResult.paymentPolicyDecision?.allow === true,
  requireFreshQuote: runtime.requireFreshQuote !== false,
  requireBuyerOwnedWallet: runtime.requireBuyerOwnedWallet !== false,
  serviceMaySignOrBroadcast: runtime.serviceMaySignOrBroadcast === true,
  nextQuoteUrl: runtime.nextQuoteUrl,
  receiptBinding: {
    requiredAfterPayment: receipt.requiredAfterPayment !== false,
    requiredHeaders: receipt.requiredHeaders || ['x-x402-receipt-id', 'x-x402-receipt-url'],
    bindTo: receipt.bindTo || [],
  },
};

console.log(JSON.stringify(guardResult, null, 2));
