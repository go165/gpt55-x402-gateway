import fs from 'node:fs';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'docs/receipt-dispute-pack.md',
  'server.json',
  'package.json',
  'directory-channel-registry.json',
  'examples/receipt-dispute-pack/README.md',
  'examples/receipt-dispute-pack/check-receipt-dispute-pack.mjs',
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function assertIncludes(content, needle, message) {
  assert(content.includes(needle), `${message}: missing ${needle}`);
}

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `missing required file ${file}`);
}

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'examples/receipt-dispute-pack', 'root README links receipt dispute example');
assertIncludes(rootReadme, '/v1/tools/x402-receipt-dispute-pack', 'root README links paid receipt dispute endpoint');

const pagesIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(pagesIndex, 'receipt-dispute-pack.html', 'Pages index links receipt dispute page');
assertIncludes(pagesIndex, 'x402 Receipt Dispute Pack', 'Pages index names receipt dispute pack');

const pagesDoc = fs.readFileSync('docs/receipt-dispute-pack.md', 'utf8');
assertIncludes(pagesDoc, 'x402 Receipt Dispute Pack', 'Pages doc has title');
assertIncludes(pagesDoc, 'readiness', 'Pages doc names paid readiness field');
assertIncludes(pagesDoc, 'nextPaymentPolicy', 'Pages doc names paid next payment policy');
assertIncludes(pagesDoc, '0x1f0130669ca6fd02e025a984cc038f139df19a2f', 'Pages doc contains payTo');

const exampleReadme = fs.readFileSync('examples/receipt-dispute-pack/README.md', 'utf8');
assertIncludes(exampleReadme, 'does not use a private key', 'example README states no private key');
assertIncludes(exampleReadme, 'disputePacket', 'example README names paid dispute packet field');

const script = fs.readFileSync('examples/receipt-dispute-pack/check-receipt-dispute-pack.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/v1/tools/x402-receipt-dispute-pack', 'script quotes paid receipt dispute endpoint');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'receipt-dispute-pack.html', 'Pages sitemap includes receipt dispute pack');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const provided = server?._meta?.['io.modelcontextprotocol.registry/publisher-provided'];
assert(provided?.receiptDisputePack === 'https://gpt55.558686.xyz/v1/tools/x402-receipt-dispute-pack', 'server.json exposes receipt dispute endpoint');
assert(provided?.receiptDisputePackPages?.includes('receipt-dispute-pack.html'), 'server.json exposes receipt dispute Pages brief');
assert(provided?.receiptDisputePackGithubExamples?.includes('examples/receipt-dispute-pack'), 'server.json exposes receipt dispute examples');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['receipt-dispute:quote'] === 'node examples/receipt-dispute-pack/check-receipt-dispute-pack.mjs', 'package has receipt dispute quote command');
assert(pkg.scripts['receipt-dispute:assets:test'] === 'node examples/test-receipt-dispute-pack-assets.mjs', 'package has receipt dispute asset test');

const registry = fs.readFileSync('directory-channel-registry.json', 'utf8');
assertIncludes(registry, 'receipt-dispute-pack.html', 'directory registry tracks receipt dispute Pages brief');
assertIncludes(registry, 'x402 Receipt Dispute Pack', 'directory registry names receipt dispute pack');

console.log('receipt dispute pack assets ok');
