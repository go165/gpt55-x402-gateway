import fs from 'node:fs';
import assert from 'node:assert/strict';

const requiredFiles = [
  'README.md',
  'SUBMISSION_PACK.md',
  'docs/index.md',
  'docs/merchant-readiness.md',
  'docs/wallet-prepay-first-purchase.md',
  'docs/first-purchase-router.md',
  'docs/x402-first-payment-client.md',
  'examples/seller-mini-check/README.md',
  'examples/buyer-payment-policy-pack/README.md',
  'examples/x402-first-payment-client/README.md',
];

for (const file of requiredFiles) {
  assert.ok(fs.existsSync(file), `${file} must exist`);
}

const all = requiredFiles.map((file) => fs.readFileSync(file, 'utf8')).join('\n');

for (const term of [
  'paidExperienceSummary',
  'buyerActionChecklist',
  'repeatPurchaseContract',
  'purchaseResultCard',
  'quoteToPaymentHandoff',
  'buyerOutcome',
  'topResult',
  'nextStep',
  'repeatUseCase',
  'repurchasePrompt',
  'x402-buyer-prepay-risk-score',
  'x402-seller-mini-check',
  'wallet-signing-safety-pack',
  'x402-mcp-integration-kit',
]) {
  assert.ok(all.includes(term), `promo assets must expose ${term}`);
}

assert.ok(fs.readFileSync('README.md', 'utf8').includes('paidExperienceSummary'), 'README must explain paid result summary before purchase');
assert.ok(fs.readFileSync('README.md', 'utf8').includes('buyerActionChecklist'), 'README must explain buyer action checklist before purchase');
assert.ok(fs.readFileSync('README.md', 'utf8').includes('purchaseResultCard'), 'README must explain the human-readable purchase result card');
assert.ok(fs.readFileSync('docs/index.md', 'utf8').includes('paidExperienceSummary'), 'Pages home must expose paid result summary');
assert.ok(fs.readFileSync('docs/index.md', 'utf8').includes('purchaseResultCard'), 'Pages home must expose the purchase result card');
assert.ok(fs.readFileSync('examples/x402-first-payment-client/README.md', 'utf8').includes('paidExperienceSummary'), 'first-payment client docs must tell buyers what to expect after payment');
assert.ok(fs.readFileSync('examples/x402-first-payment-client/README.md', 'utf8').includes('buyerActionChecklist'), 'first-payment client docs must explain buyer action checklist');
assert.ok(fs.readFileSync('examples/x402-first-payment-client/README.md', 'utf8').includes('purchaseResultCard'), 'first-payment client docs must explain purchaseResultCard');
assert.ok(fs.readFileSync('docs/x402-first-payment-client.md', 'utf8').includes('purchaseResultCard'), 'first-payment Pages brief must explain purchaseResultCard');
assert.ok(fs.readFileSync('docs/x402-first-payment-client.md', 'utf8').includes('repeatPurchaseContract'), 'first-payment Pages brief must explain repeatPurchaseContract');
assert.ok(fs.readFileSync('README.md', 'utf8').includes('quoteToPaymentHandoff'), 'README must explain short quote-to-payment handoff');
assert.ok(fs.readFileSync('docs/wallet-prepay-first-purchase.md', 'utf8').includes('repeatPurchaseContract'), 'wallet Pages brief must expose repeat purchase contract');
assert.ok(fs.readFileSync('docs/wallet-prepay-first-purchase.md', 'utf8').includes('purchaseResultCard'), 'wallet Pages brief must expose purchase result card');
assert.ok(fs.readFileSync('examples/x402-first-payment-client/README.md', 'utf8').includes('quoteToPaymentHandoff'), 'first-payment client docs must explain quoteToPaymentHandoff');
assert.ok(fs.readFileSync('docs/x402-first-payment-client.md', 'utf8').includes('quoteToPaymentHandoff'), 'first-payment Pages brief must explain quoteToPaymentHandoff');

console.log('paid experience summary promo assets ok');
