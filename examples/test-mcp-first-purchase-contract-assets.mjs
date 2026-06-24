import fs from 'node:fs';

const shape = readJson('examples/mcp-first-purchase-kit/paid-result-shape.json');
assert(shape.mcpRuntimeInstallPlan?.remoteMcpServer === 'https://gpt55.558686.xyz/mcp', 'paid result shape missing mcpRuntimeInstallPlan');
assert(shape.mcpPaidToolOnboardingPackage?.deliverables?.includes('firstPaidCallRunbook'), 'paid result shape missing v2 onboarding package');
assert(typeof shape.claudeDesktopConfigJson === 'string' && shape.claudeDesktopConfigJson.includes('streamable-http'), 'paid result shape missing Claude Desktop config JSON');
assert(shape.x402PaymentClientHandoff?.paymentHeader === 'X-PAYMENT', 'paid result shape missing x402 payment client handoff');
assert(shape.spendPolicy?.expectedNetwork === 'eip155:8453', 'paid result shape missing spend policy');
assert(shape.receiptGateConfig?.requiredHeaders?.includes('x-x402-receipt-id'), 'paid result shape missing v2 receipt gate config');
assert(Array.isArray(shape.firstPaidCallRunbook) && shape.firstPaidCallRunbook.length >= 4, 'paid result shape missing first paid call runbook');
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
assert(docs.includes('mcpPaidToolOnboardingPackage'), 'docs missing mcpPaidToolOnboardingPackage');
assert(docs.includes('x402PaymentClientHandoff'), 'docs missing x402PaymentClientHandoff');
assert(docs.includes('firstPaidCallRunbook'), 'docs missing firstPaidCallRunbook');
assert(docs.includes('buyerMcpExecutionContract'), 'docs missing buyerMcpExecutionContract');
assert(docs.includes('receiptGate'), 'docs missing receiptGate');
assert(docs.includes('directory-channel-registry.json'), 'docs missing directory registry reference');

function readJson(path) {
  return JSON.parse(fs.readFileSync(path, 'utf8'));
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
