import fs from 'node:fs';

const requiredFiles = [
  'docs/seller-price-ladder-optimizer.md',
  'examples/seller-price-ladder-optimizer/README.md',
  'examples/seller-price-ladder-optimizer/check-seller-price-ladder-optimizer.mjs',
  'examples/seller-price-ladder-optimizer/sample-output.json',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'seller-price-ladder-optimizer', 'root README links seller price ladder optimizer');
assertIncludes(rootReadme, 'routePriceLadder', 'root README mentions routePriceLadder');
assertIncludes(rootReadme, 'https://sub2api.558686.xyz', 'root README names the required buyer jump page');

const pagesIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(pagesIndex, 'seller-price-ladder-optimizer', 'Pages index links seller price ladder optimizer');
assertIncludes(pagesIndex, 'https://gpt55.558686.xyz/x402/seller-price-ladder-optimizer', 'Pages index uses production seller optimizer page');
assertIncludes(pagesIndex, 'https://sub2api.558686.xyz', 'Pages index names the required buyer jump page');

const docsPage = fs.readFileSync('docs/seller-price-ladder-optimizer.md', 'utf8');
assertIncludes(docsPage, 'Deterministic seller pricing pack', 'docs page states deterministic output');
assertIncludes(docsPage, 'routePriceLadder', 'docs page names routePriceLadder');
assertIncludes(docsPage, 'abTestPlan', 'docs page names abTestPlan');
assertIncludes(docsPage, 'upgradePath', 'docs page names upgradePath');

const exampleReadme = fs.readFileSync('examples/seller-price-ladder-optimizer/README.md', 'utf8');
assertIncludes(exampleReadme, 'does not use a private key', 'example README states no private key');
assertIncludes(exampleReadme, 'Deterministic seller-side pricing tool', 'example README states deterministic tool');

const script = fs.readFileSync('examples/seller-price-ladder-optimizer/check-seller-price-ladder-optimizer.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/v1/paid/x402-seller-price-ladder-optimizer', 'script quotes paid optimizer endpoint');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');

const sample = JSON.parse(fs.readFileSync('examples/seller-price-ladder-optimizer/sample-output.json', 'utf8'));
assert(sample.safeToConsiderPayment === true, 'sample output is safe to consider payment');
assert(sample.paymentSent === false, 'sample output is quote-only');
assert(sample.expectedPaidResultFields.includes('routePriceLadder'), 'sample names routePriceLadder');
assert(sample.expectedPaidResultFields.includes('abTestPlan'), 'sample names abTestPlan');
assert(sample.expectedPaidResultFields.includes('upgradePath'), 'sample names upgradePath');
assert(sample.expectedPaidResultFields.includes('rollbackRules'), 'sample names rollbackRules');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'https://gpt55.558686.xyz/x402/seller-price-ladder-optimizer', 'sitemap includes production seller price ladder optimizer');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
assertIncludes(JSON.stringify(server), 'x402SellerPriceLadderOptimizer', 'server.json exposes seller price ladder optimizer');
assertIncludes(JSON.stringify(server), 'x402SellerPriceLadderOptimizerGithubPagesMirror', 'server.json keeps GitHub Pages mirror as secondary link');
assertIncludes(JSON.stringify(server), 'https://sub2api.558686.xyz', 'server.json exposes required buyer jump page');

const registry = fs.readFileSync('directory-channel-registry.json', 'utf8');
assertIncludes(registry, 'x402-seller-price-ladder-optimizer', 'directory registry tracks seller price ladder optimizer');
assertIncludes(registry, 'https://sub2api.558686.xyz', 'directory registry exposes required buyer jump page');

console.log('seller price ladder optimizer assets ok');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
