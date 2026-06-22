import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const output = execFileSync('node', ['examples/x402-first-payment-client/first-payment-client.mjs'], {
  cwd: new URL('..', import.meta.url),
  env: {
    ...process.env,
    ROUTE_ID: 'translate-canary',
    MAX_USDC: '0.001',
    EVIDENCE_FILE: '0',
    PAY_REAL_X402: '0',
    EVM_PRIVATE_KEY: '',
  },
  encoding: 'utf8',
});

const result = JSON.parse(output);

assert.equal(result.mode, 'quote-only');
assert.equal(result.paymentSent, false);
assert.equal(result.routeId, 'translate-canary');
assert.equal(result.paidUrl, 'https://gpt55.558686.xyz/v1/tools/translate');
assert.equal(result.quote.status, 402);
assert.equal(result.quote.amountAtomic, '100');
assert.equal(result.quote.amountUsd, 0.0001);
assert.equal(result.decision.safeToPay, true);
assert.equal(result.buyerPaymentReadiness.readyForRealPayment, false);
assert.equal(result.buyerPaymentReadiness.quoteSafeToPay, true);
assert(result.buyerPaymentReadiness.missingForRealPayment.includes('PAY_REAL_X402=1'));
assert(result.buyerPaymentReadiness.realPaymentCommand.includes('ROUTE_ID=translate-canary'));
assert(result.buyerPaymentReadiness.realPaymentCommand.includes('MAX_USDC=0.001'));
