import fs from 'node:fs';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'docs/payment-failure-doctor.md',
  'server.json',
  'package.json',
  'directory-channel-registry.json',
  'examples/payment-failure-doctor/README.md',
  'examples/payment-failure-doctor/check-payment-failure-doctor.mjs',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'x402 Payment Failure Doctor', 'root README names payment failure doctor');
assertIncludes(rootReadme, 'examples/payment-failure-doctor', 'root README links payment failure example');
assertIncludes(rootReadme, '/v1/tools/x402-payment-failure-doctor', 'root README links paid payment failure endpoint');
assertIncludes(rootReadme, 'paymentRecoveryPack', 'root README names payment recovery pack');
assertIncludes(rootReadme, 'recoveryRunbook', 'root README names recovery runbook');

const pagesIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(pagesIndex, 'x402 Payment Failure Doctor', 'Pages index names payment failure doctor');
assertIncludes(pagesIndex, 'payment-failure-doctor.html', 'Pages index links payment failure page');
assertIncludes(pagesIndex, 'paymentRecoveryPack', 'Pages index names payment recovery pack');
assertIncludes(pagesIndex, 'recoveryRunbook', 'Pages index names recovery runbook');

const pagesDoc = fs.readFileSync('docs/payment-failure-doctor.md', 'utf8');
assertIncludes(pagesDoc, 'quote-to-payment', 'payment failure docs state quote-to-payment value');
assertIncludes(pagesDoc, 'buyerSupportPacket', 'payment failure docs name buyer support packet');
assertIncludes(pagesDoc, 'recoveryRunbook', 'payment failure docs name recovery runbook');
assertIncludes(pagesDoc, 'repeatPurchaseContract', 'payment failure docs name repeat purchase contract');
assertIncludes(pagesDoc, 'sameRequestRetryTemplate', 'payment failure docs name same request retry');
assertIncludes(pagesDoc, 'officialClientRecipe', 'payment failure docs name official client recipe');
assertIncludes(pagesDoc, 'firstPaymentClientRecipe', 'payment failure docs name first payment client recipe');
assertIncludes(pagesDoc, 'receiptEvidenceRequired', 'payment failure docs name receipt evidence');

const exampleReadme = fs.readFileSync('examples/payment-failure-doctor/README.md', 'utf8');
assertIncludes(exampleReadme, 'does not use a private key', 'example README states no private key');
assertIncludes(exampleReadme, 'quote-only', 'example README states quote-only behavior');
assertIncludes(exampleReadme, 'paymentRecoveryPack', 'example README names paymentRecoveryPack');
assertIncludes(exampleReadme, 'buyerSupportPacket', 'example README names buyerSupportPacket');
assertIncludes(exampleReadme, 'recoveryRunbook', 'example README names recoveryRunbook');
assertIncludes(exampleReadme, 'repeatPurchaseContract', 'example README names repeatPurchaseContract');

const script = fs.readFileSync('examples/payment-failure-doctor/check-payment-failure-doctor.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/v1/tools/x402-payment-failure-doctor', 'script quotes paid payment failure endpoint');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');
assertIncludes(script, 'sameRequestRetryTemplate', 'script names paid output field');
assertIncludes(script, 'create X-PAYMENT locally', 'script names recovery runbook steps');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'payment-failure-doctor.html', 'Pages sitemap includes payment failure doctor');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const provided = server._meta?.['io.modelcontextprotocol.registry/publisher-provided'];
assert(provided?.paymentFailureDoctor === 'https://gpt55.558686.xyz/v1/tools/x402-payment-failure-doctor', 'server.json exposes payment failure doctor endpoint');
assert(provided?.paymentFailureDoctorPages?.includes('payment-failure-doctor.html'), 'server.json exposes payment failure Pages brief');
assert(provided?.paymentFailureDoctorGithubExamples?.includes('examples/payment-failure-doctor'), 'server.json exposes payment failure examples');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['payment-failure:quote'] === 'node examples/payment-failure-doctor/check-payment-failure-doctor.mjs', 'package has payment failure quote command');

const registry = fs.readFileSync('directory-channel-registry.json', 'utf8');
assertIncludes(registry, 'payment-failure-doctor.html', 'directory registry tracks payment failure Pages brief');
assertIncludes(registry, 'paymentRecoveryPack', 'directory registry tracks payment recovery pack');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
