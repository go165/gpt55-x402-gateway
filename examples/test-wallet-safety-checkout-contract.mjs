const baseUrl = process.env.PUBLIC_BASE_URL || 'https://gpt55.558686.xyz';
const payTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const paidUrl = `${baseUrl}/v1/paid/wallet-signing-safety-pack`;

const doc = await getJson(`${baseUrl}/x402/wallet-prepay-first-purchase.json`);
const contract = doc.firstPurchaseCheckoutContract || {};

assert(contract.id === 'wallet-signing-safety-pack-checkout', 'missing wallet safety checkout contract id');
assert(contract.primaryPaidUrl === paidUrl, 'checkout contract primaryPaidUrl mismatch');
assert(contract.method === 'GET or POST', 'checkout contract must expose method');
assert(contract.price === '$0.018', 'checkout contract must expose price');
assert(contract.amountAtomic === '18000', 'checkout contract must expose amountAtomic');
assert(contract.network === 'eip155:8453', 'checkout contract must expose Base network');
assert(String(contract.payTo || '').toLowerCase() === payTo.toLowerCase(), 'checkout contract payTo mismatch');
assert(contract.asset === 'USDC', 'checkout contract must expose asset');

assert(contract.buyerPrerequisites?.privateKeysRequired === false, 'checkout contract must say private keys are not required for quote/inspection');
assert(contract.buyerPrerequisites?.accountRequired === false, 'checkout contract must say account is not required');
assert(contract.buyerPrerequisites?.kycRequired === false, 'checkout contract must say KYC is not required');
assert(contract.buyerPrerequisites?.realPaymentRequiresBuyerWallet === true, 'checkout contract must distinguish real payment from quote inspection');

assert(String(contract.quoteOnly?.curl || '').startsWith('curl -i "https://gpt55.558686.xyz/v1/paid/wallet-signing-safety-pack'), 'checkout contract must expose a curl quote command');
assert(String(contract.quoteOnly?.firstPaymentClientCommand || '').includes('ROUTE_ID=wallet-signing-safety-pack'), 'checkout contract must expose first-payment-client quote command');
assert(contract.quoteOnly?.doesNotRequirePrivateKey === true, 'quote-only path must not require private key');

assert(Array.isArray(contract.payOnlyIfAllMatch), 'checkout contract must expose payment gates');
for (const requiredGate of ['HTTP 402 quote is present', 'amountAtomic is 18000', 'network is eip155:8453', `payTo is ${payTo}`, 'buyer spend cap is at least 0.018 USDC']) {
  assert(contract.payOnlyIfAllMatch.includes(requiredGate), `missing payment gate: ${requiredGate}`);
}

assert(Array.isArray(contract.paidResultRequiredFields), 'checkout contract must expose paid result fields');
for (const field of ['decision', 'riskLevel', 'riskFlags', 'paymentPolicyDecision', 'agentEnforcementPayload', 'receiptEvidence']) {
  assert(contract.paidResultRequiredFields.includes(field), `missing paid result field: ${field}`);
}

assert(contract.paidResultShape === 'https://github.com/go165/gpt55-x402-gateway/blob/main/examples/wallet-signing-safety-pack/paid-result-shape.json', 'checkout contract must link paid-result-shape');
assert(contract.postPaymentExamples?.mcpEnforcementGate?.includes('mcp-enforcement-gate.mjs'), 'checkout contract must link MCP enforcement gate');
assert(contract.postPaymentExamples?.flowiseWalletGuard?.includes('flowise-wallet-guard-node.mjs'), 'checkout contract must link Flowise guard');
assert(contract.postPaymentExamples?.walletRuntimeGuard?.includes('wallet-runtime-guard.mjs'), 'checkout contract must link wallet runtime guard');

assert(contract.livePaymentChecklist?.id === 'wallet-signing-safety-pack-live-payment-checklist', 'checkout contract must expose live payment checklist');
assert(contract.livePaymentChecklist?.defaultMode === 'quote-only', 'live payment checklist must default to quote-only');
assert(contract.livePaymentChecklist?.buyerOwnedPaymentOnly === true, 'live payment checklist must require buyer-owned payment');
assert(contract.livePaymentChecklist?.quoteOnlyCommand === contract.quoteOnly.firstPaymentClientCommand, 'live payment checklist must reuse quote-only command');
assert(String(contract.livePaymentChecklist?.realPaymentCommand || '').includes('PAY_REAL_X402=1'), 'live payment checklist must expose opt-in real payment command');
assert(String(contract.livePaymentChecklist?.realPaymentCommand || '').includes('EVM_PRIVATE_KEY=0x...'), 'live payment checklist must show buyer-owned wallet placeholder');
for (const field of ['statusIs402', 'amountMatchesRoute', 'networkMatches', 'payToMatches', 'withinSpendCap']) {
  assert(contract.livePaymentChecklist?.mustPassChecks?.includes(field), `live payment checklist missing must-pass check: ${field}`);
}
for (const field of ['mode', 'paymentSent', 'quote.amountAtomic', 'quote.network', 'quote.payTo', 'decision.safeToPay', 'paid.headers.x-x402-receipt-id']) {
  assert(contract.livePaymentChecklist?.evidenceFields?.includes(field), `live payment checklist missing evidence field: ${field}`);
}
assert(contract.livePaymentChecklist?.dropoffDiagnosis === 'current logs show quote-only drop-off; no payment header reaches verify/settle for this route', 'live payment checklist must name the current drop-off diagnosis');

const html = await getText(`${baseUrl}/x402/wallet-prepay-first-purchase`);
assert(html.includes('wallet-signing-safety-pack-checkout'), 'HTML must render checkout contract id');
assert(html.includes('No private key is needed to inspect the quote'), 'HTML must explain quote inspection without private key');
assert(html.includes('Pay only if these fields match'), 'HTML must show payment gates');
assert(html.includes('Live payment checklist'), 'HTML must render the live payment checklist');

async function getJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.json();
}

async function getText(url) {
  const response = await fetch(url, { headers: { accept: 'text/html,text/plain,*/*' } });
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.text();
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
