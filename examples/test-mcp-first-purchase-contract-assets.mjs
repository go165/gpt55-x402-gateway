import fs from 'node:fs';

const shape = readJson('examples/mcp-first-purchase-kit/paid-result-shape.json');
assert(shape.mcpRuntimeInstallPlan?.remoteMcpServer === 'https://gpt55.558686.xyz/mcp', 'paid result shape missing mcpRuntimeInstallPlan');
assert(shape.buyerMcpExecutionContract?.quoteBeforeToolCall === true, 'paid result shape missing buyerMcpExecutionContract quote rule');
assert(shape.buyerMcpExecutionContract?.authType === 'x402 payment header, not API key', 'paid result shape must avoid API-key positioning');
assert(shape.receiptGate?.requiredHeaders?.includes('x-x402-receipt-id'), 'paid result shape missing receipt id gate');
assert(shape.receiptGate?.requiredHeaders?.includes('x-x402-receipt-url'), 'paid result shape missing receipt url gate');

const registry = readJson('directory-channel-registry.json');
const channels = new Set(registry.channels.map((channel) => channel.id));
for (const id of ['x402gle', 'pulsemcp', 'mcpbench', 'mcptoplist', 'github-pages']) {
  assert(channels.has(id), `directory registry missing ${id}`);
}

const docs = fs.readFileSync('docs/mcp-first-purchase.md', 'utf8');
assert(docs.includes('mcpRuntimeInstallPlan'), 'docs missing mcpRuntimeInstallPlan');
assert(docs.includes('buyerMcpExecutionContract'), 'docs missing buyerMcpExecutionContract');
assert(docs.includes('receiptGate'), 'docs missing receiptGate');
assert(docs.includes('directory-channel-registry.json'), 'docs missing directory registry reference');

function readJson(path) {
  return JSON.parse(fs.readFileSync(path, 'utf8'));
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
