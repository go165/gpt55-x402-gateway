import fs from 'node:fs';
import assert from 'node:assert/strict';

const requiredFiles = [
  'README.md',
  'SUBMISSION_PACK.md',
  'docs/index.md',
  'docs/merchant-readiness.md',
  'docs/wallet-prepay-first-purchase.md',
  'docs/first-purchase-router.md',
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
  'buyerOutcome',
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
assert.ok(fs.readFileSync('docs/index.md', 'utf8').includes('paidExperienceSummary'), 'Pages home must expose paid result summary');
assert.ok(fs.readFileSync('examples/x402-first-payment-client/README.md', 'utf8').includes('paidExperienceSummary'), 'first-payment client docs must tell buyers what to expect after payment');
assert.ok(fs.readFileSync('examples/x402-first-payment-client/README.md', 'utf8').includes('buyerActionChecklist'), 'first-payment client docs must explain buyer action checklist');

console.log('paid experience summary promo assets ok');
