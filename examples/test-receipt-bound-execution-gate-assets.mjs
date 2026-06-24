import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'docs/receipt-bound-execution-gate.md',
  'server.json',
  'package.json',
  'directory-channel-registry.json',
  'examples/receipt-bound-execution-gate/README.md',
  'examples/receipt-bound-execution-gate/check-receipt-bound-execution-gate.mjs',
  'examples/receipt-bound-execution-gate/mcp-receipt-bound-gate.mjs',
  'examples/receipt-bound-execution-gate/flowise-receipt-bound-gate.mjs',
  'examples/receipt-bound-execution-gate/paid-result-shape.json',
  'examples/receipt-bound-execution-gate/sample-output.json',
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
assertIncludes(rootReadme, 'examples/receipt-bound-execution-gate', 'root README links receipt-bound execution gate example');
assertIncludes(rootReadme, '/v1/tools/x402-receipt-bound-execution-gate', 'root README links receipt-bound paid endpoint');

const pagesIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(pagesIndex, 'receipt-bound-execution-gate.html', 'Pages index links receipt-bound gate page');
assertIncludes(pagesIndex, 'x402 Receipt-Bound Execution Gate', 'Pages index names receipt-bound gate');

const pagesDoc = fs.readFileSync('docs/receipt-bound-execution-gate.md', 'utf8');
assertIncludes(pagesDoc, 'x402 Receipt-Bound Execution Gate', 'Pages doc has title');
assertIncludes(pagesDoc, 'reuseDecision', 'Pages doc names paid reuse decision');
assertIncludes(pagesDoc, 'mcpGateConfig', 'Pages doc names MCP gate config');
assertIncludes(pagesDoc, 'flowiseGateConfig', 'Pages doc names Flowise gate config');
assertIncludes(pagesDoc, '0x1f0130669ca6fd02e025a984cc038f139df19a2f', 'Pages doc contains payTo');

const exampleReadme = fs.readFileSync('examples/receipt-bound-execution-gate/README.md', 'utf8');
assertIncludes(exampleReadme, 'does not use a private key', 'example README states no private key');
assertIncludes(exampleReadme, 'mcp-receipt-bound-gate.mjs', 'example README links MCP gate');
assertIncludes(exampleReadme, 'flowise-receipt-bound-gate.mjs', 'example README links Flowise gate');
assertIncludes(exampleReadme, 'nextPurchaseRequired', 'example README names repurchase trigger');

const checker = fs.readFileSync('examples/receipt-bound-execution-gate/check-receipt-bound-execution-gate.mjs', 'utf8');
assertIncludes(checker, 'https://gpt55.558686.xyz/v1/tools/x402-receipt-bound-execution-gate', 'checker quotes paid receipt-bound endpoint');
assertIncludes(checker, 'paymentSent: false', 'checker is quote-only');
assertIncludes(checker, 'expectedAmountAtomic', 'checker verifies live amount');

const mcpGate = fs.readFileSync('examples/receipt-bound-execution-gate/mcp-receipt-bound-gate.mjs', 'utf8');
assertIncludes(mcpGate, 'reuseDecision', 'MCP gate reads reuse decision');
assertIncludes(mcpGate, 'nextPurchaseRequired', 'MCP gate enforces repurchase trigger');

const flowiseGate = fs.readFileSync('examples/receipt-bound-execution-gate/flowise-receipt-bound-gate.mjs', 'utf8');
assertIncludes(flowiseGate, 'flowiseGateConfig', 'Flowise gate reads paid config');
assertIncludes(flowiseGate, 'manual_review', 'Flowise gate supports manual review');

const mcpGateOutput = JSON.parse(execFileSync('node', ['examples/receipt-bound-execution-gate/mcp-receipt-bound-gate.mjs'], { encoding: 'utf8' }));
assert(mcpGateOutput.allowToolExecution === true, 'MCP gate allows execution for allow sample');
assert(mcpGateOutput.requireManualReview === false, 'MCP gate does not request review for allow sample');

const flowiseGateOutput = JSON.parse(execFileSync('node', ['examples/receipt-bound-execution-gate/flowise-receipt-bound-gate.mjs'], { encoding: 'utf8' }));
assert(flowiseGateOutput.allowExecution === true, 'Flowise gate allows execution for allow sample');
assert(flowiseGateOutput.stop === false, 'Flowise gate must not stop an allow sample');
assert(flowiseGateOutput.requireManualReview === false, 'Flowise gate does not request review for allow sample');

const paidShape = JSON.parse(fs.readFileSync('examples/receipt-bound-execution-gate/paid-result-shape.json', 'utf8'));
for (const field of ['receiptBinding', 'reuseDecision', 'mcpGateConfig', 'flowiseGateConfig', 'auditRecord', 'nextPurchaseRequired']) {
  assert(field in paidShape, `paid result shape includes ${field}`);
}

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'receipt-bound-execution-gate.html', 'Pages sitemap includes receipt-bound gate');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const provided = server?._meta?.['io.modelcontextprotocol.registry/publisher-provided'];
assert(provided?.receiptBoundExecutionGate === 'https://gpt55.558686.xyz/v1/tools/x402-receipt-bound-execution-gate', 'server.json exposes receipt-bound endpoint');
assert(provided?.receiptBoundExecutionGatePages?.includes('receipt-bound-execution-gate.html'), 'server.json exposes receipt-bound Pages brief');
assert(provided?.receiptBoundExecutionGateGithubExamples?.includes('examples/receipt-bound-execution-gate'), 'server.json exposes receipt-bound examples');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['receipt-bound:quote'] === 'node examples/receipt-bound-execution-gate/check-receipt-bound-execution-gate.mjs', 'package has receipt-bound quote command');
assert(pkg.scripts['receipt-bound:assets:test'] === 'node examples/test-receipt-bound-execution-gate-assets.mjs', 'package has receipt-bound asset test');

const registry = fs.readFileSync('directory-channel-registry.json', 'utf8');
assertIncludes(registry, 'receipt-bound-execution-gate.html', 'directory registry tracks receipt-bound Pages brief');
assertIncludes(registry, 'x402 Receipt-Bound Execution Gate', 'directory registry names receipt-bound gate');

console.log('receipt-bound execution gate assets ok');
