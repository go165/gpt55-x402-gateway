import fs from 'node:fs';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'docs/wallet-funding-readiness-doctor.md',
  'server.json',
  'package.json',
  'directory-channel-registry.json',
  'examples/wallet-funding-readiness-doctor/README.md',
  'examples/wallet-funding-readiness-doctor/check-wallet-funding-readiness-doctor.mjs',
  'examples/wallet-funding-readiness-doctor/sample-output.json',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'x402 Wallet Funding Readiness Doctor', 'root README names wallet funding doctor');
assertIncludes(rootReadme, 'examples/wallet-funding-readiness-doctor', 'root README links wallet funding example');
assertIncludes(rootReadme, '/v1/tools/x402-wallet-funding-readiness-doctor', 'root README links paid wallet funding endpoint');
assertIncludes(rootReadme, 'balance-to-payment-header', 'root README names balance-to-payment-header');
assertIncludes(rootReadme, 'officialClientHandoff', 'root README names official client handoff');

const pagesIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(pagesIndex, 'x402 Wallet Funding Readiness Doctor', 'Pages index names wallet funding doctor');
assertIncludes(pagesIndex, 'wallet-funding-readiness-doctor.html', 'Pages index links wallet funding page');
assertIncludes(pagesIndex, 'paymentHeaderReadiness', 'Pages index names payment header readiness');
assertIncludes(pagesIndex, 'officialClientHandoff', 'Pages index names official client handoff');

const pagesDoc = fs.readFileSync('docs/wallet-funding-readiness-doctor.md', 'utf8');
assertIncludes(pagesDoc, 'wallet-funding-readiness', 'wallet funding docs state value');
assertIncludes(pagesDoc, 'balance-to-payment-header', 'wallet funding docs name conversion gap');
assertIncludes(pagesDoc, 'officialClientHandoff', 'wallet funding docs name official client handoff');
assertIncludes(pagesDoc, 'sameRequestRetry', 'wallet funding docs name same request retry');
assertIncludes(pagesDoc, 'mcpGuardConfig', 'wallet funding docs name MCP guard config');
assertIncludes(pagesDoc, 'flowiseGuardConfig', 'wallet funding docs name Flowise guard config');
assertIncludes(pagesDoc, 'repeatPurchaseContract', 'wallet funding docs name repeat purchase contract');

const exampleReadme = fs.readFileSync('examples/wallet-funding-readiness-doctor/README.md', 'utf8');
assertIncludes(exampleReadme, 'does not use a private key', 'example README states no private key');
assertIncludes(exampleReadme, 'quote-only', 'example README states quote-only behavior');
assertIncludes(exampleReadme, 'paymentHeaderReadiness', 'example README names payment header readiness');
assertIncludes(exampleReadme, 'officialClientHandoff', 'example README names official client handoff');
assertIncludes(exampleReadme, 'repeatPurchaseContract', 'example README names repeat purchase contract');

const script = fs.readFileSync('examples/wallet-funding-readiness-doctor/check-wallet-funding-readiness-doctor.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/v1/tools/x402-wallet-funding-readiness-doctor', 'script quotes paid wallet funding endpoint');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');
assertIncludes(script, 'X-PAYMENT', 'script names X-PAYMENT');
assertIncludes(script, 'officialClientHandoff', 'script names paid output field');

const sample = JSON.parse(fs.readFileSync('examples/wallet-funding-readiness-doctor/sample-output.json', 'utf8'));
assert(sample.product === 'x402 Wallet Funding Readiness Doctor', 'sample output names product');
assert(sample.paymentSent === false, 'sample output is quote-only');
assert(sample.expectedPaidResultFields.includes('paymentHeaderReadiness'), 'sample output includes paymentHeaderReadiness');
assert(sample.expectedPaidResultFields.includes('officialClientHandoff'), 'sample output includes officialClientHandoff');
assert(sample.expectedPaidResultFields.includes('sameRequestRetry'), 'sample output includes sameRequestRetry');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'wallet-funding-readiness-doctor.html', 'Pages sitemap includes wallet funding doctor');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const provided = server._meta?.['io.modelcontextprotocol.registry/publisher-provided'];
assert(provided?.walletFundingReadinessDoctor === 'https://gpt55.558686.xyz/v1/tools/x402-wallet-funding-readiness-doctor', 'server.json exposes wallet funding endpoint');
assert(provided?.walletFundingReadinessDoctorGuide?.includes('/x402/wallet-funding-readiness-doctor'), 'server.json exposes wallet funding guide');
assert(provided?.walletFundingReadinessDoctorPages?.includes('wallet-funding-readiness-doctor.html'), 'server.json exposes wallet funding Pages brief');
assert(provided?.walletFundingReadinessDoctorGithubExamples?.includes('examples/wallet-funding-readiness-doctor'), 'server.json exposes wallet funding examples');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['wallet-funding:quote'] === 'node examples/wallet-funding-readiness-doctor/check-wallet-funding-readiness-doctor.mjs', 'package has wallet funding quote command');
assert(pkg.scripts['wallet-funding:assets:test'] === 'node examples/test-wallet-funding-readiness-doctor-assets.mjs', 'package has wallet funding asset test');

const registry = fs.readFileSync('directory-channel-registry.json', 'utf8');
assertIncludes(registry, 'wallet-funding-readiness-doctor.html', 'directory registry tracks wallet funding Pages brief');
assertIncludes(registry, 'balance-to-payment-header', 'directory registry tracks balance-to-payment-header');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
