import fs from 'node:fs';

const requiredFiles = [
  'examples/agent-payment-launchpad/README.md',
  'examples/agent-payment-launchpad/agent-payment-launchpad.mjs',
  'examples/agent-payment-launchpad/sample-output.json',
  'docs/agent-payment-launchpad.md',
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const script = fs.readFileSync('examples/agent-payment-launchpad/agent-payment-launchpad.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/x402/agent-payment-safety-control-plane.json', 'script loads safety control plane');
assertIncludes(script, 'wallet-signing-safety-pack', 'script checks wallet safety first purchase');
assertIncludes(script, 'x402-mcp-integration-kit', 'script checks MCP first purchase');
assertIncludes(script, 'x402-seller-mini-check', 'script checks seller mini-check');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');
assertIncludes(script, 'receiptEvidence', 'script explains receipt evidence after payment');

const sample = JSON.parse(fs.readFileSync('examples/agent-payment-launchpad/sample-output.json', 'utf8'));
assert(sample.paymentSent === false, 'sample output is quote-only');
assert(Array.isArray(sample.routes) && sample.routes.length >= 3, 'sample output includes at least three routes');
assert(sample.routes.some((route) => route.id === 'wallet-signing-safety-pack'), 'sample includes wallet safety route');
assert(sample.routes.some((route) => route.id === 'x402-mcp-integration-kit'), 'sample includes MCP route');
assert(sample.routes.some((route) => route.id === 'x402-seller-mini-check'), 'sample includes seller mini-check route');
assert(sample.buyerChecklist?.some((item) => item.includes('quote')), 'sample output includes buyer quote checklist');
assert(sample.receiptEvidence?.headers?.includes('x-x402-receipt-id'), 'sample output includes receipt-id header');

const readme = fs.readFileSync('examples/agent-payment-launchpad/README.md', 'utf8');
assertIncludes(readme, 'Agent Payment Launchpad', 'example README names launchpad');
assertIncludes(readme, 'does not use a private key', 'example README states no private key');
assertIncludes(readme, 'quote-only', 'example README states quote-only');
assertIncludes(readme, 'receipt', 'example README explains receipt evidence');

const docsPage = fs.readFileSync('docs/agent-payment-launchpad.md', 'utf8');
assertIncludes(docsPage, 'Agent Payment Launchpad', 'docs page names launchpad');
assertIncludes(docsPage, 'wallet-signing-safety-pack', 'docs page includes wallet route');
assertIncludes(docsPage, 'x402-mcp-integration-kit', 'docs page includes MCP route');
assertIncludes(docsPage, 'x402-seller-mini-check', 'docs page includes seller route');

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'examples/agent-payment-launchpad', 'root README links launchpad example');

const docsIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(docsIndex, 'Agent Payment Launchpad', 'Pages index links launchpad');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'agent-payment-launchpad.html', 'Pages sitemap includes launchpad');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
