import fs from 'node:fs';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'docs/client-compatibility-adapter.md',
  'server.json',
  'package.json',
  'directory-channel-registry.json',
  'examples/client-compatibility-adapter/README.md',
  'examples/client-compatibility-adapter/check-client-compatibility-adapter.mjs',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'x402 Client Compatibility Adapter', 'root README names client compatibility adapter');
assertIncludes(rootReadme, 'examples/client-compatibility-adapter', 'root README links client compatibility example');
assertIncludes(rootReadme, '/v1/tools/x402-client-compatibility-adapter', 'root README links paid client compatibility endpoint');
assertIncludes(rootReadme, 'officialClientAdapter', 'root README names official client adapter');

const pagesIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(pagesIndex, 'x402 Client Compatibility Adapter', 'Pages index names client compatibility adapter');
assertIncludes(pagesIndex, 'client-compatibility-adapter.html', 'Pages index links client compatibility page');
assertIncludes(pagesIndex, 'sameRequestRetry', 'Pages index names same request retry');

const pagesDoc = fs.readFileSync('docs/client-compatibility-adapter.md', 'utf8');
assertIncludes(pagesDoc, 'official x402 client', 'client compatibility docs state official client value');
assertIncludes(pagesDoc, 'officialClientAdapter', 'client compatibility docs name officialClientAdapter');
assertIncludes(pagesDoc, 'sameRequestRetry', 'client compatibility docs name sameRequestRetry');
assertIncludes(pagesDoc, 'receiptRequirements', 'client compatibility docs name receipt requirements');

const exampleReadme = fs.readFileSync('examples/client-compatibility-adapter/README.md', 'utf8');
assertIncludes(exampleReadme, 'does not use a private key', 'example README states no private key');
assertIncludes(exampleReadme, 'Quote-only', 'example README states quote-only behavior');
assertIncludes(exampleReadme, 'officialClientAdapter', 'example README names officialClientAdapter');

const script = fs.readFileSync('examples/client-compatibility-adapter/check-client-compatibility-adapter.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/v1/tools/x402-client-compatibility-adapter', 'script quotes paid client compatibility endpoint');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');
assertIncludes(script, 'sameRequestRetry', 'script names paid output field');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'client-compatibility-adapter.html', 'Pages sitemap includes client compatibility adapter');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const provided = server._meta?.['io.modelcontextprotocol.registry/publisher-provided'];
assert(provided?.clientCompatibilityAdapter === 'https://gpt55.558686.xyz/v1/tools/x402-client-compatibility-adapter', 'server.json exposes client compatibility endpoint');
assert(provided?.clientCompatibilityAdapterPages?.includes('client-compatibility-adapter.html'), 'server.json exposes client compatibility Pages brief');
assert(provided?.clientCompatibilityAdapterGithubExamples?.includes('examples/client-compatibility-adapter'), 'server.json exposes client compatibility examples');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['client-compat:quote'] === 'node examples/client-compatibility-adapter/check-client-compatibility-adapter.mjs', 'package has client compatibility quote command');

const registry = fs.readFileSync('directory-channel-registry.json', 'utf8');
assertIncludes(registry, 'client-compatibility-adapter.html', 'directory registry tracks client compatibility Pages brief');
assertIncludes(registry, 'officialClientAdapter', 'directory registry tracks official client adapter');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
