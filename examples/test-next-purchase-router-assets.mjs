import fs from 'node:fs';

const requiredFiles = [
  'examples/x402-next-purchase-router/README.md',
  'examples/x402-next-purchase-router/next-purchase-router.mjs',
  'examples/x402-next-purchase-router/sample-tool-response.json',
  'examples/x402-next-purchase-router/sample-next-purchase-decision.json',
  'docs/x402-next-purchase-router.md',
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const readme = fs.readFileSync('examples/x402-next-purchase-router/README.md', 'utf8');
assertIncludes(readme, 'x402NextPurchase', 'example README explains response field');
assertIncludes(readme, 'does not use a private key', 'example README states no private key');
assertIncludes(readme, 'Quote-only runs are not revenue', 'example README avoids fake revenue');

const script = fs.readFileSync('examples/x402-next-purchase-router/next-purchase-router.mjs', 'utf8');
assertIncludes(script, 'x402NextPurchase', 'script reads x402NextPurchase');
assertIncludes(script, 'MAX_FIRST_PURCHASE_USD', 'script enforces first-purchase cap');
assertIncludes(script, 'wallet-signing-safety-pack', 'script can route to wallet safety pack');
assertIncludes(script, 'x402-mcp-integration-kit', 'script can route to MCP kit');
assertIncludes(script, 'paymentSent: false', 'script is quote-only by default');

const response = JSON.parse(fs.readFileSync('examples/x402-next-purchase-router/sample-tool-response.json', 'utf8'));
assert(response.x402NextPurchase?.primary?.id === 'wallet-signing-safety-pack', 'sample response primary route is wallet safety');

const decision = JSON.parse(fs.readFileSync('examples/x402-next-purchase-router/sample-next-purchase-decision.json', 'utf8'));
assert(decision.paymentSent === false, 'sample decision is quote-only');
assert(decision.selectedRoute?.id === 'wallet-signing-safety-pack', 'sample decision selects wallet safety');

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'examples/x402-next-purchase-router', 'root README links example');

const docsIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(docsIndex, 'x402 Next Purchase Router', 'Pages index links next purchase router');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'x402-next-purchase-router.html', 'Pages sitemap includes next purchase router');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
