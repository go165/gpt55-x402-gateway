import fs from 'node:fs';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'docs/agent-payment-policy-compiler.md',
  'server.json',
  'package.json',
  'examples/agent-payment-policy-compiler/README.md',
  'examples/agent-payment-policy-compiler/check-agent-payment-policy-compiler.mjs',
  'examples/agent-payment-policy-compiler/sample-output.json',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'Agent Payment Policy Compiler', 'root README names compiler');
assertIncludes(rootReadme, 'examples/agent-payment-policy-compiler', 'root README links compiler example');
assertIncludes(rootReadme, '/v1/tools/x402-agent-payment-policy-compiler', 'root README links paid compiler endpoint');

const pagesIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(pagesIndex, 'Agent Payment Policy Compiler', 'Pages index names compiler');
assertIncludes(pagesIndex, 'agent-payment-policy-compiler.html', 'Pages index links compiler page');
assertIncludes(pagesIndex, 'mcpGuardConfig', 'Pages index names machine-usable compiler output');

const pagesDoc = fs.readFileSync('docs/agent-payment-policy-compiler.md', 'utf8');
assertIncludes(pagesDoc, 'buyer-owned payment policy', 'compiler docs state buyer-owned policy');
assertIncludes(pagesDoc, 'mcpGuardConfig', 'compiler docs name MCP guard config');
assertIncludes(pagesDoc, 'flowiseGuardConfig', 'compiler docs name Flowise guard config');
assertIncludes(pagesDoc, 'x402PaymentChecklist', 'compiler docs name payment checklist');

const exampleReadme = fs.readFileSync('examples/agent-payment-policy-compiler/README.md', 'utf8');
assertIncludes(exampleReadme, 'does not use a private key', 'example README states no private key');
assertIncludes(exampleReadme, 'quote-only', 'example README states quote-only behavior');
assertIncludes(exampleReadme, 'policyJson', 'example README names paid result policyJson');

const script = fs.readFileSync('examples/agent-payment-policy-compiler/check-agent-payment-policy-compiler.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/x402/agent-payment-policy-compiler.json', 'script loads live compiler JSON');
assertIncludes(script, '/v1/tools/x402-agent-payment-policy-compiler', 'script quotes paid compiler endpoint');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');

const sample = JSON.parse(fs.readFileSync('examples/agent-payment-policy-compiler/sample-output.json', 'utf8').replace(/^\uFEFF/, ''));
assert(sample.paymentSent === false, 'sample output is quote-only');
assert(sample.safeToConsiderPayment === true, 'sample output shows safe quote when checks pass');
assert(sample.expectedPaidResultFields?.includes('policyJson'), 'sample includes policyJson paid field');
assert(sample.expectedPaidResultFields?.includes('mcpGuardConfig'), 'sample includes mcpGuardConfig paid field');
assert(sample.expectedPaidResultFields?.includes('flowiseGuardConfig'), 'sample includes flowiseGuardConfig paid field');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'agent-payment-policy-compiler.html', 'Pages sitemap includes compiler');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const provided = server._meta?.['io.modelcontextprotocol.registry/publisher-provided'];
assert(provided?.agentPaymentPolicyCompiler === 'https://gpt55.558686.xyz/x402/agent-payment-policy-compiler', 'server.json exposes compiler page');
assert(provided?.agentPaymentPolicyCompilerGithubExamples?.includes('examples/agent-payment-policy-compiler'), 'server.json exposes compiler examples');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['policy-compiler:quote'] === 'node examples/agent-payment-policy-compiler/check-agent-payment-policy-compiler.mjs', 'package has compiler quote command');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
