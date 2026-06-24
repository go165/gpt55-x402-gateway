import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const output = execFileSync('node', ['examples/x402-first-payment-client/first-payment-client.mjs'], {
  cwd: new URL('..', import.meta.url),
  env: {
    ...process.env,
    ROUTE_ID: 'agent-payment-policy-compiler',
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
assert.equal(result.routeId, 'agent-payment-policy-compiler');
assert.equal(result.paidUrl, 'https://gpt55.558686.xyz/v1/tools/x402-agent-payment-policy-compiler');
assert.equal(result.quote.status, 402);
assert.equal(result.quote.amountAtomic, '12000');
assert.equal(result.quote.network, 'eip155:8453');
assert.equal(result.decision.safeToPay, true);
assert.equal(result.buyerPaymentHandoff?.commands?.quoteOnly, 'ROUTE_ID=agent-payment-policy-compiler MAX_USDC=0.02 node first-payment-client.mjs');
assert(result.buyerPaymentHandoff?.commands?.realPayment?.includes('PAY_REAL_X402=1 ROUTE_ID=agent-payment-policy-compiler'), 'handoff must expose policy compiler real payment command');
assert(result.buyerPaymentReadiness?.missingForRealPayment?.includes('PAY_REAL_X402=1'), 'quote-only mode must still require real payment opt-in');
assert(result.buyerPaymentReadiness?.missingForRealPayment?.includes('EVM_PRIVATE_KEY'), 'quote-only mode must still require buyer wallet');
