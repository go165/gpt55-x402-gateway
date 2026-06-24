import fs from 'node:fs';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'docs/directory-compliance-repair-pack.md',
  'server.json',
  'package.json',
  'directory-channel-registry.json',
  'examples/directory-compliance-repair-pack/README.md',
  'examples/directory-compliance-repair-pack/check-directory-compliance-repair-pack.mjs',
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
assertIncludes(rootReadme, 'examples/directory-compliance-repair-pack', 'root README links directory repair example');
assertIncludes(rootReadme, '/v1/tools/x402-directory-compliance-repair-pack', 'root README links paid directory repair endpoint');

const pagesIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(pagesIndex, 'directory-compliance-repair-pack.html', 'Pages index links directory repair page');
assertIncludes(pagesIndex, 'x402 Directory Compliance Repair Pack', 'Pages index names directory repair pack');

const pagesDoc = fs.readFileSync('docs/directory-compliance-repair-pack.md', 'utf8');
assertIncludes(pagesDoc, 'x402 Directory Compliance Repair Pack', 'Pages doc has title');
assertIncludes(pagesDoc, 'metadataPatch', 'Pages doc names metadata patch field');
assertIncludes(pagesDoc, 'checkoutSourceClassifier', 'Pages doc names checkout source classifier field');
assertIncludes(pagesDoc, 'sourceQualitySummary', 'Pages doc names source quality summary field');
assertIncludes(pagesDoc, 'trafficActionPlan', 'Pages doc names traffic action plan field');
assertIncludes(pagesDoc, 'quote-heavy-settle-light', 'Pages doc names quote-heavy settle-light diagnosis');
assertIncludes(pagesDoc, 'retestPlan', 'Pages doc names retest plan field');
assertIncludes(pagesDoc, '0x1f0130669ca6fd02e025a984cc038f139df19a2f', 'Pages doc contains payTo');

const exampleReadme = fs.readFileSync('examples/directory-compliance-repair-pack/README.md', 'utf8');
assertIncludes(exampleReadme, 'does not use a private key', 'example README states no private key');
assertIncludes(exampleReadme, 'checkoutSourceClassifier', 'example README names checkout source classifier field');
assertIncludes(exampleReadme, 'directorySubmissionCopy', 'example README names paid directory submission copy field');

const script = fs.readFileSync('examples/directory-compliance-repair-pack/check-directory-compliance-repair-pack.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/v1/tools/x402-directory-compliance-repair-pack', 'script quotes paid directory repair endpoint');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');
assertIncludes(script, 'payment_header_count', 'script supplies checkout source payment header count');
assertIncludes(script, 'checkoutSourceClassifier', 'script expects checkout source classifier field');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'directory-compliance-repair-pack.html', 'Pages sitemap includes directory repair pack');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const provided = server?._meta?.['io.modelcontextprotocol.registry/publisher-provided'];
assert(provided?.directoryComplianceRepairPack === 'https://gpt55.558686.xyz/v1/tools/x402-directory-compliance-repair-pack', 'server.json exposes directory repair endpoint');
assert(provided?.directoryComplianceRepairPackPages?.includes('directory-compliance-repair-pack.html'), 'server.json exposes directory repair Pages brief');
assert(provided?.directoryComplianceRepairPackGithubExamples?.includes('examples/directory-compliance-repair-pack'), 'server.json exposes directory repair examples');
assert(provided?.directoryComplianceRepairPackPurpose?.includes('checkoutSourceClassifier'), 'server.json advertises checkout source classifier');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['directory-repair:quote'] === 'node examples/directory-compliance-repair-pack/check-directory-compliance-repair-pack.mjs', 'package has directory repair quote command');
assert(pkg.scripts['directory-repair:assets:test'] === 'node examples/test-directory-compliance-repair-pack-assets.mjs', 'package has directory repair asset test');

const registry = fs.readFileSync('directory-channel-registry.json', 'utf8');
assertIncludes(registry, 'directory-compliance-repair-pack.html', 'directory registry tracks directory repair Pages brief');
assertIncludes(registry, 'x402 Directory Compliance Repair Pack', 'directory registry names directory repair pack');

console.log('directory compliance repair pack assets ok');
