import fs from 'node:fs';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'docs/buyer-client-adapter-pack.md',
  'server.json',
  'package.json',
  'directory-channel-registry.json',
  'examples/buyer-client-adapter-pack/README.md',
  'examples/buyer-client-adapter-pack/check-buyer-client-adapter-pack.mjs',
  'examples/buyer-client-adapter-pack/paid-result-shape.json',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'x402 Buyer Client Adapter Pack', 'root README names buyer client adapter pack');
assertIncludes(rootReadme, 'examples/buyer-client-adapter-pack', 'root README links buyer client adapter example');
assertIncludes(rootReadme, '/v1/tools/x402-buyer-client-adapter-pack', 'root README links paid buyer client adapter endpoint');
assertIncludes(rootReadme, 'nodeFetchClient', 'root README names nodeFetchClient');

const pagesIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(pagesIndex, 'x402 Buyer Client Adapter Pack', 'Pages index names buyer client adapter pack');
assertIncludes(pagesIndex, 'buyer-client-adapter-pack.html', 'Pages index links buyer client adapter page');
assertIncludes(pagesIndex, 'sameRequestRetryChecklist', 'Pages index names same request retry checklist');

const pagesDoc = fs.readFileSync('docs/buyer-client-adapter-pack.md', 'utf8');
assertIncludes(pagesDoc, 'buyer-owned', 'buyer client adapter docs state buyer-owned flow');
assertIncludes(pagesDoc, 'nodeFetchClient', 'buyer client adapter docs name nodeFetchClient');
assertIncludes(pagesDoc, 'mcpWrapperConfig', 'buyer client adapter docs name mcpWrapperConfig');
assertIncludes(pagesDoc, 'receiptCapturePolicy', 'buyer client adapter docs name receipt capture');

const exampleReadme = fs.readFileSync('examples/buyer-client-adapter-pack/README.md', 'utf8');
assertIncludes(exampleReadme, 'does not use a private key', 'example README states no private key');
assertIncludes(exampleReadme, 'Quote-only', 'example README states quote-only behavior');
assertIncludes(exampleReadme, 'nodeFetchClient', 'example README names nodeFetchClient');

const script = fs.readFileSync('examples/buyer-client-adapter-pack/check-buyer-client-adapter-pack.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/v1/tools/x402-buyer-client-adapter-pack', 'script quotes paid buyer client adapter endpoint');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');
assertIncludes(script, 'privateKeySentToService: false', 'script states private key is not sent');

const paidShape = JSON.parse(fs.readFileSync('examples/buyer-client-adapter-pack/paid-result-shape.json', 'utf8'));
assert(paidShape.quoteValidationPolicy?.privateKeySentToService === false, 'paid result shape states private key is not sent');
assert(paidShape.quoteValidationPolicy?.paymentSentByThisService === false, 'paid result shape states service does not pay');
assert(paidShape.nodeFetchClient, 'paid result shape includes nodeFetchClient');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'buyer-client-adapter-pack.html', 'Pages sitemap includes buyer client adapter pack');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const provided = server._meta?.['io.modelcontextprotocol.registry/publisher-provided'];
assert(provided?.buyerClientAdapterPack === 'https://gpt55.558686.xyz/v1/tools/x402-buyer-client-adapter-pack', 'server.json exposes buyer client adapter endpoint');
assert(provided?.buyerClientAdapterPackPages?.includes('buyer-client-adapter-pack.html'), 'server.json exposes buyer client adapter Pages brief');
assert(provided?.buyerClientAdapterPackGithubExamples?.includes('examples/buyer-client-adapter-pack'), 'server.json exposes buyer client adapter examples');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['buyer-client-adapter:quote'] === 'node examples/buyer-client-adapter-pack/check-buyer-client-adapter-pack.mjs', 'package has buyer client adapter quote command');
assert(pkg.scripts['buyer-client-adapter:assets:test'] === 'node examples/test-buyer-client-adapter-pack-assets.mjs', 'package has buyer client adapter asset test command');

const registry = fs.readFileSync('directory-channel-registry.json', 'utf8');
assertIncludes(registry, 'buyer-client-adapter-pack.html', 'directory registry tracks buyer client adapter Pages brief');
assertIncludes(registry, 'nodeFetchClient', 'directory registry tracks nodeFetchClient');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
