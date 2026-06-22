import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'checkout-dropoff-'));
const accessLog = path.join(tmpDir, 'access.jsonl');

const rows = [
  {
    ts: '2026-06-22T00:00:00.000Z',
    event: 'x402_quote',
    method: 'GET',
    path: '/v1/paid/wallet-signing-safety-pack',
    statusCode: 402,
    ip: '203.0.113.10',
    userAgent: 'buyer-cli/1.0',
    hasPaymentHeader: false,
    verified: false,
    settled: false,
  },
  {
    ts: '2026-06-22T00:01:00.000Z',
    event: 'x402_quote',
    method: 'GET',
    path: '/v1/paid/wallet-signing-safety-pack',
    statusCode: 402,
    ip: '203.0.113.10',
    userAgent: 'buyer-cli/1.0',
    hasPaymentHeader: false,
    verified: false,
    settled: false,
  },
  {
    ts: '2026-06-22T00:02:00.000Z',
    event: 'x402_verify_invalid',
    method: 'GET',
    path: '/v1/paid/x402-seller-mini-check',
    statusCode: 402,
    ip: '203.0.113.20',
    userAgent: 'real-wallet/2.0',
    hasPaymentHeader: true,
    verified: false,
    settled: false,
  },
  {
    ts: '2026-06-22T00:03:00.000Z',
    event: 'x402_settle_success',
    method: 'POST',
    path: '/v1/tools/translate',
    statusCode: 200,
    ip: '203.0.113.30',
    userAgent: 'paid-client/1.0',
    hasPaymentHeader: true,
    verified: true,
    settled: true,
    amountUsd: 0.0001,
  },
].map((row) => JSON.stringify(row)).join('\n');

fs.writeFileSync(accessLog, `${rows}\n`);

const { summarizeCheckoutDropoff } = await import('./checkout-dropoff-summary/checkout-dropoff-summary.mjs');

const summary = summarizeCheckoutDropoff({
  accessLog,
  sinceHours: 100000,
  selfIps: [],
});

assert.equal(summary.policy, 'Read-only checkout drop-off diagnosis. Quotes and probes are not revenue.');
assert.equal(summary.products.walletSigningSafety.quotes, 2);
assert.equal(summary.products.walletSigningSafety.hasPaymentHeader, 0);
assert.equal(summary.products.walletSigningSafety.diagnosis, 'quote-only-dropoff');
assert.equal(summary.products.sellerMiniCheck.hasPaymentHeader, 1);
assert.equal(summary.products.sellerMiniCheck.verifyInvalid, 1);
assert.equal(summary.products.sellerMiniCheck.diagnosis, 'payment-header-invalid');
assert.equal(summary.products.translate.settleSuccess, 1);
assert.equal(summary.products.translate.diagnosis, 'settlement-working');
assert.equal(summary.topDropoff.productId, 'walletSigningSafety');
assert.ok(summary.nextBestAction.includes('/x402/wallet-prepay-first-purchase'));
