const baseUrl = process.env.PUBLIC_BASE_URL || 'https://gpt55.558686.xyz';
const payTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const paidUrl = `${baseUrl}/v1/paid/wallet-signing-safety-pack`;

const doc = await getJson(`${baseUrl}/x402/wallet-prepay-first-purchase.json`);
const contract = doc.firstPurchaseCheckoutContract || {};
const checkoutCard = doc.buyerOwnedCheckoutCard || {};
const quote = await getPaymentRequiredQuote(paidUrl);

assert(checkoutCard.id === 'wallet-signing-safety-pack-buyer-owned-checkout-card', 'wallet page must expose buyerOwnedCheckoutCard');
assert(checkoutCard.primaryQuestion === 'Can I safely pay for wallet-signing-safety-pack now?', 'checkout card must name the buyer question');
assert(checkoutCard.paidUrl === paidUrl, 'checkout card paidUrl mismatch');
assert(checkoutCard.amountAtomic === '18000', 'checkout card amountAtomic mismatch');
assert(checkoutCard.price === '$0.018', 'checkout card price mismatch');
assert(checkoutCard.network === 'eip155:8453', 'checkout card network mismatch');
assert(String(checkoutCard.payTo || '').toLowerCase() === payTo.toLowerCase(), 'checkout card payTo mismatch');
assert(checkoutCard.quoteOnlyCommand === 'ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs', 'checkout card must expose quote-only command');
assert(String(checkoutCard.realPaymentCommand || '').includes('PAY_REAL_X402=1 ROUTE_ID=wallet-signing-safety-pack'), 'checkout card must expose real payment command');
assert(checkoutCard.defaultMode === 'quote-only', 'checkout card must default to quote-only');
assert(checkoutCard.privateKeySentToService === false, 'checkout card must keep private keys out of the service');
assert(checkoutCard.serviceReceives === 'X-PAYMENT header only after buyer-owned quote checks pass', 'checkout card must explain the service receives X-PAYMENT, not keys');
for (const gate of ['statusIs402', 'amountMatchesRoute', 'networkMatches', 'payToMatches', 'withinSpendCap']) {
  assert(checkoutCard.payOnlyIf?.includes(gate), `checkout card missing pay gate: ${gate}`);
}
for (const field of ['paid.status=200', 'paid.json.decision', 'paid.json.agentEnforcementPayload', 'paid.headers.x-x402-receipt-id']) {
  assert(checkoutCard.successEvidence?.includes(field), `checkout card missing success evidence: ${field}`);
}
assert(checkoutCard.failureFallback?.id === 'x402-payment-failure-doctor', 'checkout card must route failures to payment failure doctor');
assert(String(checkoutCard.failureFallback?.quoteOnlyCommand || '').includes('/v1/tools/x402-payment-failure-doctor'), 'checkout card failure fallback must include payment failure doctor quote command');

assert(quote.status === 402, 'wallet safety paid route must return HTTP 402 before payment');
assert(quote.buyerPaymentHandoff?.purpose === 'buyer-owned-wallet-first-payment', 'wallet safety quote must expose buyerPaymentHandoff');
assert(quote.buyerPaymentHandoff?.route?.id === 'wallet-signing-safety-pack', 'quote handoff route id mismatch');
assert(quote.buyerPaymentHandoff?.quote?.amountAtomic === '18000', 'quote handoff amountAtomic mismatch');
assert(String(quote.buyerPaymentHandoff?.quote?.payTo || '').toLowerCase() === payTo.toLowerCase(), 'quote handoff payTo mismatch');
assert(String(quote.buyerPaymentHandoff?.commands?.realPayment || '').includes('PAY_REAL_X402=1'), 'quote handoff must expose opt-in real payment command');
assert(quote.buyerPaymentHandoff?.expectedReceiptAfterPayment?.includes('paid.headers.x-x402-receipt-id'), 'quote handoff must expose receipt evidence');
assert(quote.quoteToPaymentHandoff?.purpose === 'short-official-x402-quote-to-payment-handoff', 'quote must expose short quote-to-payment handoff');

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

assert(contract.buyerOwnedWalletHandoff?.id === 'wallet-signing-safety-pack-buyer-owned-wallet-handoff', 'checkout contract must expose buyer-owned wallet handoff');
assert(contract.buyerOwnedWalletHandoff?.quickstart?.id === 'wallet-signing-safety-pack-first-payment-quickstart', 'buyer handoff must expose first-payment quickstart');
assert(contract.buyerOwnedWalletHandoff?.quickstart?.goal === 'turn a verified wallet-signing-safety-pack quote into an intentional buyer-owned x402 payment', 'quickstart must name the quote-to-payment goal');
assert(Array.isArray(contract.buyerOwnedWalletHandoff?.quickstart?.steps), 'quickstart must expose ordered steps');
for (const requiredStep of ['clone example repo', 'install dependencies', 'run quote-only safety check', 'inspect evidence JSON', 'opt in to real payment from buyer wallet']) {
  assert(contract.buyerOwnedWalletHandoff.quickstart.steps.some((step) => step.id === requiredStep), `quickstart missing step: ${requiredStep}`);
}
assert(String(contract.buyerOwnedWalletHandoff.quickstart.steps.find((step) => step.id === 'clone example repo')?.command || '').includes('git clone https://github.com/go165/gpt55-x402-gateway.git'), 'quickstart must show where to get the runnable client');
assert(String(contract.buyerOwnedWalletHandoff.quickstart.steps.find((step) => step.id === 'run quote-only safety check')?.command || '').includes('ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02'), 'quickstart must show wallet safety quote command');
assert(String(contract.buyerOwnedWalletHandoff.quickstart.steps.find((step) => step.id === 'opt in to real payment from buyer wallet')?.command || '').includes('PAY_REAL_X402=1'), 'quickstart must show explicit real-payment opt-in');
assert(contract.buyerOwnedWalletHandoff.quickstart.neverSendToService.includes('private key'), 'quickstart must keep private key out of the service');
assert(contract.buyerOwnedWalletHandoff.quickstart.expectedPaidStatus === 200, 'quickstart must state paid HTTP 200 success');

const html = await getText(`${baseUrl}/x402/wallet-prepay-first-purchase`);
assert(html.includes('Buyer-owned checkout card'), 'HTML must render buyer-owned checkout card');
assert(html.includes('Can I safely pay for wallet-signing-safety-pack now?'), 'HTML must render checkout card question');
assert(html.includes('wallet-signing-safety-pack-checkout'), 'HTML must render checkout contract id');
assert(html.includes('No private key is needed to inspect the quote'), 'HTML must explain quote inspection without private key');
assert(html.includes('Pay only if these fields match'), 'HTML must show payment gates');
assert(html.includes('Live payment checklist'), 'HTML must render the live payment checklist');
assert(html.includes('First-payment quickstart'), 'HTML must render first-payment quickstart');
assert(html.includes('git clone https://github.com/go165/gpt55-x402-gateway.git'), 'HTML quickstart must show clone command');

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

async function getPaymentRequiredQuote(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  const text = await response.text();
  const headerJson = decodePaymentRequired(header) || {};
  const bodyJson = parseJson(text) || {};
  return {
    ...bodyJson,
    ...headerJson,
    status: response.status,
    buyerPaymentHandoff: headerJson.buyerPaymentHandoff || bodyJson.buyerPaymentHandoff || null,
    quoteToPaymentHandoff: headerJson.quoteToPaymentHandoff || bodyJson.quoteToPaymentHandoff || null,
  };
}

function decodePaymentRequired(value) {
  if (!value) return null;
  try {
    return JSON.parse(Buffer.from(value, 'base64url').toString('utf8'));
  } catch {
    return parseJson(value);
  }
}

function parseJson(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
