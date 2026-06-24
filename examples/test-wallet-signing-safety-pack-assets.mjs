import fs from 'node:fs';

const requiredFiles = [
  'examples/wallet-signing-safety-pack/README.md',
  'examples/wallet-signing-safety-pack/check-wallet-signing-safety-pack.mjs',
  'examples/wallet-signing-safety-pack/payment-policy-decision.mjs',
  'examples/wallet-signing-safety-pack/mcp-enforcement-gate.mjs',
  'examples/wallet-signing-safety-pack/flowise-wallet-guard-node.mjs',
  'examples/wallet-signing-safety-pack/wallet-runtime-guard.mjs',
  'examples/wallet-signing-safety-pack/paid-result-shape.json',
  'examples/wallet-signing-safety-pack/sample-output.json',
  'docs/wallet-prepay-first-purchase.md',
  'README.md',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const readme = fs.readFileSync('examples/wallet-signing-safety-pack/README.md', 'utf8');
assertIncludes(readme, 'quote-only', 'README states quote-only path');
assertIncludes(readme, 'does not use private keys', 'README states no private keys in quote-only mode');
assertIncludes(readme, 'x-x402-receipt-id', 'README explains receipt-id header');
assertIncludes(readme, 'npm run receipt:verify', 'README links receipt verifier command');
assertIncludes(readme, 'paid-result-shape.json', 'README links paid result shape');
assertIncludes(readme, 'buyerOwnedCheckoutCard', 'README names buyer-owned checkout card');
assertIncludes(readme, 'Can I safely pay for wallet-signing-safety-pack now?', 'README names checkout card buyer question');
assertIncludes(readme, 'payment-policy-decision.mjs', 'README mentions policy decision script');
assertIncludes(readme, 'paymentPolicyDecision', 'README names paid policy decision field');
assertIncludes(readme, 'agentEnforcementPayload', 'README names agent enforcement payload field');
assertIncludes(readme, 'buyerActionChecklist', 'README names buyer action checklist field');
assertIncludes(readme, 'repeatPurchaseContract', 'README names repeat purchase contract field');
assertIncludes(readme, 'quoteToPaymentHandoff', 'README names short quote-to-payment handoff field');
assertIncludes(readme, 'mcp-enforcement-gate.mjs', 'README links MCP enforcement gate');
assertIncludes(readme, 'flowise-wallet-guard-node.mjs', 'README links Flowise guard node');
assertIncludes(readme, 'wallet-runtime-guard.mjs', 'README links wallet runtime guard');

const script = fs.readFileSync('examples/wallet-signing-safety-pack/check-wallet-signing-safety-pack.mjs', 'utf8');
assertIncludes(script, 'buyerOwnedCheckoutCard', 'quote checker emits buyer-owned checkout card');
assertIncludes(script, 'failureFallback', 'quote checker emits payment failure fallback');
assertIncludes(script, 'receiptEvidence', 'quote checker emits receipt evidence guidance');
assertIncludes(script, 'x-x402-receipt-url', 'quote checker names receipt URL header');

const policyScript = fs.readFileSync('examples/wallet-signing-safety-pack/payment-policy-decision.mjs', 'utf8');
assertIncludes(policyScript, 'paymentPolicyDecision', 'policy script names paid policy decision field');
assertIncludes(policyScript, 'paymentPolicyInputs', 'policy script emits payment policy inputs');
assertIncludes(policyScript, 'paymentSent: false', 'policy script is quote-only');

for (const guardFile of [
  'examples/wallet-signing-safety-pack/mcp-enforcement-gate.mjs',
  'examples/wallet-signing-safety-pack/flowise-wallet-guard-node.mjs',
  'examples/wallet-signing-safety-pack/wallet-runtime-guard.mjs',
]) {
  const guard = fs.readFileSync(guardFile, 'utf8');
  assertIncludes(guard, 'agentEnforcementPayload', `${guardFile} reads agentEnforcementPayload`);
  assertIncludes(guard, 'paymentSent: false', `${guardFile} does not pay`);
  assertIncludes(guard, 'x-x402-receipt-id', `${guardFile} preserves receipt evidence requirement`);
}

const paidShape = JSON.parse(fs.readFileSync('examples/wallet-signing-safety-pack/paid-result-shape.json', 'utf8'));
assert(paidShape.receiptEvidence?.headers?.includes('x-x402-receipt-id'), 'paid result shape includes receipt-id header');
assert(paidShape.receiptEvidence?.verifierCommand?.includes('npm run receipt:verify'), 'paid result shape includes verifier command');
assert(paidShape.copyPastePolicy?.quoteOnly?.includes('MAX_USDC=0.02'), 'paid result shape includes capped quote-only command');
assert(paidShape.paymentPolicyDecision?.action === 'allow', 'paid result shape includes paymentPolicyDecision');
assert(paidShape.paymentPolicyInputs?.quote_pay_to, 'paid result shape includes paymentPolicyInputs quote_pay_to');
assert(paidShape.agentEnforcementPayload?.mcpToolPolicy, 'paid result shape includes MCP enforcement policy');
assert(paidShape.agentEnforcementPayload?.flowiseGuardConfig, 'paid result shape includes Flowise guard config');
assert(paidShape.agentEnforcementPayload?.walletRuntimeGuard, 'paid result shape includes wallet runtime guard');
assert(paidShape.agentEnforcementPayload?.receiptBinding, 'paid result shape includes receipt binding');
assert(paidShape.buyerActionChecklist?.steps?.length >= 3, 'paid result shape includes buyer action checklist steps');
assert(paidShape.buyerActionChecklist?.nextPaidRoute, 'paid result shape includes buyer action checklist next route');
assert(paidShape.buyerActionChecklist?.receiptHeaders?.includes('x-x402-receipt-id'), 'paid result shape action checklist includes receipt headers');
assert(paidShape.repeatPurchaseContract?.mustRepurchaseWhen?.includes('new typed data'), 'paid result shape includes repeat purchase triggers');
assert(paidShape.repeatPurchaseContract?.recommendedRoute?.id === 'wallet-signing-safety-pack', 'paid result shape recommends the wallet safety repeat route');

const sampleOutput = JSON.parse(fs.readFileSync('examples/wallet-signing-safety-pack/sample-output.json', 'utf8'));
assert(sampleOutput.paymentSent === false, 'sample output is quote-only');
assert(sampleOutput.receiptEvidence?.verifierCommand?.includes('npm run receipt:verify'), 'sample output links receipt verifier');

const docsPage = fs.readFileSync('docs/wallet-prepay-first-purchase.md', 'utf8');
assertIncludes(docsPage, 'x402 Receipt Verifier', 'Pages brief points to receipt verifier');
assertIncludes(docsPage, 'x-x402-receipt-id', 'Pages brief explains receipt header');
assertIncludes(docsPage, 'agentEnforcementPayload', 'Pages brief names paid enforcement payload');
assertIncludes(docsPage, 'buyerActionChecklist', 'Pages brief names buyer action checklist');
assertIncludes(docsPage, 'repeatPurchaseContract', 'Pages brief names repeat purchase contract');
assertIncludes(docsPage, 'quoteToPaymentHandoff', 'Pages brief names short quote-to-payment handoff');
assertIncludes(docsPage, 'npm run wallet-guard:mcp', 'Pages brief shows MCP guard command');
assertIncludes(docsPage, 'npm run wallet-guard:flowise', 'Pages brief shows Flowise guard command');
assertIncludes(docsPage, 'npm run wallet-guard:runtime', 'Pages brief shows wallet runtime guard command');
assertIncludes(docsPage, 'mcp-enforcement-gate.mjs', 'Pages brief links MCP enforcement gate');
assertIncludes(docsPage, 'flowise-wallet-guard-node.mjs', 'Pages brief links Flowise guard node');
assertIncludes(docsPage, 'wallet-runtime-guard.mjs', 'Pages brief links wallet runtime guard');

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'examples/wallet-signing-safety-pack', 'root README links wallet safety pack');
assertIncludes(rootReadme, 'npm run receipt:verify', 'root README shows post-payment verifier');
assertIncludes(rootReadme, 'npm run wallet-policy:quote', 'root README shows wallet policy quote command');
assertIncludes(rootReadme, 'npm run wallet-guard:mcp', 'root README shows MCP wallet guard command');

const serverJson = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const publisherMeta = serverJson._meta?.['io.modelcontextprotocol.registry/publisher-provided'] || {};
for (const field of ['buyerActionChecklist', 'purchaseResultCard', 'repeatPurchaseContract']) {
  assert(publisherMeta.walletSigningSafetyPackPaidResultFields?.includes(field), `server.json advertises ${field}`);
}
assertIncludes(
  publisherMeta.walletSigningSafetyPackPurpose || '',
  'buyerActionChecklist',
  'server.json wallet safety purpose explains action checklist'
);

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
