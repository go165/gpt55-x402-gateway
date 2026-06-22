import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const output = execFileSync('node', ['examples/x402-first-payment-client/first-payment-client.mjs'], {
  cwd: new URL('..', import.meta.url),
  env: {
    ...process.env,
    ROUTE_ID: 'wallet-signing-safety-pack',
    MAX_USDC: '0.02',
    EVIDENCE_FILE: '0',
    PAY_REAL_X402: '0',
    EVM_PRIVATE_KEY: '',
  },
  encoding: 'utf8',
});

const result = JSON.parse(output);

assert.equal(result.mode, 'quote-only');
assert.equal(result.paymentSent, false);
assert.equal(result.decision.safeToPay, true);

assert.equal(result.buyerPaymentReadiness?.readyForRealPayment, false, 'quote-only mode must not claim real-payment readiness');
assert.equal(result.buyerPaymentReadiness?.quoteSafeToPay, true, 'readiness must expose quote safeToPay');
assert.equal(result.buyerPaymentReadiness?.realPaymentOptInPresent, false, 'readiness must expose missing PAY_REAL_X402 opt-in');
assert.equal(result.buyerPaymentReadiness?.buyerWalletPresent, false, 'readiness must expose missing buyer wallet');
assert(result.buyerPaymentReadiness?.missingForRealPayment?.includes('PAY_REAL_X402=1'), 'readiness must list missing PAY_REAL_X402=1');
assert(result.buyerPaymentReadiness?.missingForRealPayment?.includes('EVM_PRIVATE_KEY'), 'readiness must list missing EVM_PRIVATE_KEY');
assert(result.buyerPaymentReadiness?.realPaymentCommand?.includes('PAY_REAL_X402=1 ROUTE_ID=wallet-signing-safety-pack'), 'readiness must expose route-specific real payment command');
assert(result.buyerPaymentReadiness?.realPaymentCommand?.includes('EVM_PRIVATE_KEY=0x...'), 'readiness must use a placeholder, not a real private key');
assert.equal(result.buyerPaymentReadiness?.privateKeySentToService, false, 'readiness must state private key is not sent to service');
assert(result.buyerPaymentReadiness?.evidenceAfterPayment?.includes('paid.headers.x-x402-receipt-id'), 'readiness must list receipt id evidence');
