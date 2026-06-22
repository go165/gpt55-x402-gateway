import fs from 'node:fs';

const requiredFiles = [
  'examples/translate-first-purchase/README.md',
  'examples/translate-first-purchase/translate-first-purchase.mjs',
  'examples/translate-first-purchase/sample-output.json',
  'docs/translate-first-purchase.md',
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'package.json',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const script = fs.readFileSync('examples/translate-first-purchase/translate-first-purchase.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/x402/translate-first-purchase.json', 'script loads live translate first purchase JSON');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');
assertIncludes(script, 'safeToPay', 'script returns a payment decision');
assertIncludes(script, 'x402NextPurchase', 'script checks post-payment upgrade field');

const sample = JSON.parse(fs.readFileSync('examples/translate-first-purchase/sample-output.json', 'utf8'));
assert(sample.paymentSent === false, 'sample output is quote-only');
assert(sample.decision?.safeToPay === true, 'sample output shows safe quote decision');
assert(sample.decision?.checks?.payToMatches === true, 'sample checks payTo');
assert(sample.postPaymentUpgrade?.responseField === 'x402NextPurchase', 'sample includes upgrade field');

const readme = fs.readFileSync('examples/translate-first-purchase/README.md', 'utf8');
assertIncludes(readme, 'does not use a private key', 'README states no private key');
assertIncludes(readme, '/v1/tools/translate', 'README names paid translate route');
assertIncludes(readme, 'x402NextPurchase', 'README explains upgrade path');

const docsPage = fs.readFileSync('docs/translate-first-purchase.md', 'utf8');
assertIncludes(docsPage, 'x402 Translate First Purchase', 'docs page names translate first purchase');
assertIncludes(docsPage, 'translate-first-purchase.json', 'docs page links live JSON');
assertIncludes(docsPage, 'x402NextPurchase', 'docs page explains upgrade path');

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'examples/translate-first-purchase', 'root README links translate first purchase example');

const docsIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(docsIndex, 'Translate First Purchase', 'Pages index links translate first purchase');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'translate-first-purchase.html', 'Pages sitemap includes translate first purchase');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['translate:first-quote'] === 'node examples/translate-first-purchase/translate-first-purchase.mjs', 'package has translate quote command');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
