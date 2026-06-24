import fs from 'node:fs';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'docs/agent-payment-approval-pack.md',
  'server.json',
  'package.json',
  'directory-channel-registry.json',
  'examples/agent-payment-approval-pack/README.md',
  'examples/agent-payment-approval-pack/check-agent-payment-approval-pack.mjs',
  'examples/agent-payment-approval-pack/sample-output.json',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'Agent Payment Approval Pack', 'root README names approval pack');
assertIncludes(rootReadme, 'examples/agent-payment-approval-pack', 'root README links approval example');
assertIncludes(rootReadme, '/v1/tools/x402-agent-payment-approval-pack', 'root README links paid approval endpoint');
assertIncludes(rootReadme, 'budgetApproval', 'root README names budget approval');
assertIncludes(rootReadme, 'securityReview', 'root README names security review');

const pagesIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(pagesIndex, 'Agent Payment Approval Pack', 'Pages index names approval pack');
assertIncludes(pagesIndex, 'agent-payment-approval-pack.html', 'Pages index links approval pack page');
assertIncludes(pagesIndex, 'mcpApprovalGateConfig', 'Pages index names MCP approval gate');
assertIncludes(pagesIndex, 'flowiseApprovalGateConfig', 'Pages index names Flowise approval gate');

const pagesDoc = fs.readFileSync('docs/agent-payment-approval-pack.md', 'utf8');
assertIncludes(pagesDoc, 'paid MCP approval', 'approval docs state value');
assertIncludes(pagesDoc, 'budgetApproval', 'approval docs name budget approval');
assertIncludes(pagesDoc, 'securityReview', 'approval docs name security review');
assertIncludes(pagesDoc, 'receiptEvidencePolicy', 'approval docs name receipt evidence policy');
assertIncludes(pagesDoc, 'repeatApprovalContract', 'approval docs name repeat approval contract');

const exampleReadme = fs.readFileSync('examples/agent-payment-approval-pack/README.md', 'utf8');
assertIncludes(exampleReadme, 'does not use a private key', 'example README states no private key');
assertIncludes(exampleReadme, 'quote-only', 'example README states quote-only behavior');
assertIncludes(exampleReadme, 'budgetApproval', 'example README names budget approval');
assertIncludes(exampleReadme, 'securityReview', 'example README names security review');
assertIncludes(exampleReadme, 'repeatApprovalContract', 'example README names repeat approval contract');

const script = fs.readFileSync('examples/agent-payment-approval-pack/check-agent-payment-approval-pack.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/v1/tools/x402-agent-payment-approval-pack', 'script quotes paid approval endpoint');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');
assertIncludes(script, 'budgetApproval', 'script names paid output field');
assertIncludes(script, 'approvalPack', 'script names approval pack');

const sample = JSON.parse(fs.readFileSync('examples/agent-payment-approval-pack/sample-output.json', 'utf8'));
assert(sample.product === 'Agent Payment Approval Pack for x402 and Paid MCP', 'sample output names product');
assert(sample.paymentSent === false, 'sample output is quote-only');
assert(sample.expectedPaidResultFields.includes('approvalPack'), 'sample output includes approvalPack');
assert(sample.expectedPaidResultFields.includes('budgetApproval'), 'sample output includes budgetApproval');
assert(sample.expectedPaidResultFields.includes('securityReview'), 'sample output includes securityReview');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'agent-payment-approval-pack.html', 'Pages sitemap includes approval pack');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const provided = server._meta?.['io.modelcontextprotocol.registry/publisher-provided'];
assert(provided?.agentPaymentApprovalPack === 'https://gpt55.558686.xyz/v1/tools/x402-agent-payment-approval-pack', 'server.json exposes approval pack endpoint');
assert(provided?.agentPaymentApprovalPackGuide?.includes('/x402/agent-payment-approval-pack'), 'server.json exposes approval pack guide');
assert(provided?.agentPaymentApprovalPackPages?.includes('agent-payment-approval-pack.html'), 'server.json exposes approval pack Pages brief');
assert(provided?.agentPaymentApprovalPackGithubExamples?.includes('examples/agent-payment-approval-pack'), 'server.json exposes approval pack examples');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['approval-pack:quote'] === 'node examples/agent-payment-approval-pack/check-agent-payment-approval-pack.mjs', 'package has approval pack quote command');
assert(pkg.scripts['approval-pack:assets:test'] === 'node examples/test-agent-payment-approval-pack-assets.mjs', 'package has approval pack asset test');

const registry = fs.readFileSync('directory-channel-registry.json', 'utf8');
assertIncludes(registry, 'agent-payment-approval-pack.html', 'directory registry tracks approval pack Pages brief');
assertIncludes(registry, 'paid MCP approval', 'directory registry tracks paid MCP approval');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
