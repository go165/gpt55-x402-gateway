import fs from 'node:fs';

const requiredFiles = [
  'examples/agent-payment-risk-gate/README.md',
  'examples/agent-payment-risk-gate/agent-payment-risk-gate.mjs',
  'examples/agent-payment-risk-gate/sample-output.json',
  'docs/agent-payment-risk-gate.md',
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'package.json',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const script = fs.readFileSync('examples/agent-payment-risk-gate/agent-payment-risk-gate.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/x402/agent-payment-risk-gate.json', 'script loads live risk gate');
assertIncludes(script, 'wallet-signing-safety-pack', 'script defaults to wallet safety route');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');
assertIncludes(script, 'safeToPay', 'script returns a payment gate decision');
assertIncludes(script, 'receiptEvidenceRequiredAfterPayment', 'script emits receipt evidence requirements');

const sample = JSON.parse(fs.readFileSync('examples/agent-payment-risk-gate/sample-output.json', 'utf8'));
assert(sample.paymentSent === false, 'sample output is quote-only');
assert(sample.decision?.safeToPay === true, 'sample output shows safe payment decision when checks pass');
assert(sample.decision?.checks?.payToMatches === true, 'sample checks payTo');
assert(sample.receiptEvidenceRequiredAfterPayment?.headers?.includes('x-x402-receipt-id'), 'sample requires receipt-id header');
assert(sample.receiptEvidenceRequiredAfterPayment?.verifierCommand?.includes('npm run receipt:verify'), 'sample links receipt verifier');

const readme = fs.readFileSync('examples/agent-payment-risk-gate/README.md', 'utf8');
assertIncludes(readme, 'does not use a private key', 'README states no private key');
assertIncludes(readme, 'quote', 'README states quote-first behavior');
assertIncludes(readme, 'x-x402-receipt-id', 'README explains receipt-id header');

const docsPage = fs.readFileSync('docs/agent-payment-risk-gate.md', 'utf8');
assertIncludes(docsPage, 'Agent Payment Risk Gate', 'docs page names risk gate');
assertIncludes(docsPage, 'wallet-signing-safety-pack', 'docs page includes wallet route');
assertIncludes(docsPage, 'receipt', 'docs page explains receipt evidence');

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'examples/agent-payment-risk-gate', 'root README links risk gate example');

const docsIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(docsIndex, 'Agent Payment Risk Gate', 'Pages index links risk gate');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'agent-payment-risk-gate.html', 'Pages sitemap includes risk gate');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['risk-gate:quote'] === 'node examples/agent-payment-risk-gate/agent-payment-risk-gate.mjs', 'package has quote command');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
