const baseUrl = process.env.PUBLIC_BASE_URL || 'https://gpt55.558686.xyz';
const expectedPublicBaseUrl = process.env.EXPECTED_PUBLIC_BASE_URL || baseUrl;

const [scriptResponse, jsonResponse, htmlResponse] = await Promise.all([
  fetch(`${baseUrl}/x402/first-payment-client.mjs`),
  fetch(`${baseUrl}/x402/first-payment-client.json`, { headers: { accept: 'application/json' } }),
  fetch(`${baseUrl}/x402/first-payment-client`, { headers: { accept: 'text/html' } }),
]);

assert(scriptResponse.status === 200, 'downloadable first-payment client must return HTTP 200');
assert((scriptResponse.headers.get('content-type') || '').includes('javascript'), 'downloadable first-payment client must be JavaScript');
const script = await scriptResponse.text();
for (const required of ['PAY_REAL_X402=1', 'wallet-signing-safety-pack', 'translate-canary', 'wrapFetchWithPayment', 'privateKeySentToService', 'buyerPaymentHandoff', 'buyer-owned-wallet-first-payment']) {
  assert(script.includes(required), `downloadable first-payment client missing ${required}`);
}
assert(!script.includes('0x52346d927Ca02B81E3FB3eC13F5E39DDE6A21580'), 'downloadable client must not include operator test wallet address');

assert(jsonResponse.status === 200, 'first-payment client JSON must return HTTP 200');
const json = await jsonResponse.json();
assert(json.download?.url === `${expectedPublicBaseUrl}/x402/first-payment-client.mjs`, 'JSON must expose direct download URL');
assert(json.download?.curlCommand?.includes('curl -fsSLO'), 'JSON must expose curl download command');
assert(json.download?.quoteOnlyCommand?.includes('node first-payment-client.mjs'), 'JSON must expose local quote-only command');
assert(json.download?.realPaymentCommand?.includes('PAY_REAL_X402=1'), 'JSON must expose local opt-in payment command');
assert(json.buyerPaymentHandoff?.purpose === 'buyer-owned-wallet-first-payment', 'JSON must expose buyerPaymentHandoff purpose');
assert(json.buyerPaymentHandoff?.privateKeySentToService === false, 'JSON handoff must state private keys stay local');
assert(json.buyerPaymentHandoff?.primaryRoute?.id === 'translate-canary', 'JSON handoff must name lowest-cost canary route');
assert(json.buyerPaymentHandoff?.primaryRoute?.amountAtomic === '100', 'JSON handoff must expose canary amount');
assert(json.buyerPaymentHandoff?.primaryRoute?.network === 'eip155:8453', 'JSON handoff must expose Base network');
assert(json.buyerPaymentHandoff?.primaryRoute?.payTo === '0x1f0130669ca6fd02e025a984cc038f139df19a2f', 'JSON handoff must expose merchant payTo');
assert(json.buyerPaymentHandoff?.commands?.realPayment?.includes('PAY_REAL_X402=1'), 'JSON handoff must expose opt-in real payment command');
assert(json.buyerPaymentHandoff?.commands?.upgradeAfterCanary?.includes('wallet-signing-safety-pack'), 'JSON handoff must expose wallet safety upgrade after canary');
assert(json.buyerPaymentHandoff?.expectedReceiptAfterPayment?.includes('paid.headers.x-x402-receipt-id'), 'JSON handoff must expose receipt evidence');
assert(!JSON.stringify(json.buyerPaymentHandoff).includes('0x52346d927Ca02B81E3FB3eC13F5E39DDE6A21580'), 'JSON handoff must not include operator test wallet address');

assert(htmlResponse.status === 200, 'first-payment client HTML must return HTTP 200');
const html = await htmlResponse.text();
assert(html.includes('/x402/first-payment-client.mjs'), 'HTML must link direct downloadable client');
assert(html.includes('curl -fsSLO'), 'HTML must render curl download command');
assert(html.includes('buyerPaymentHandoff'), 'HTML must render buyer payment handoff label for crawlers');
assert(html.includes('wallet-signing-safety-pack'), 'HTML handoff must name wallet safety route');
assert(html.includes('PAY_REAL_X402=1'), 'HTML handoff must show explicit payment opt-in');
assert(html.includes('x-x402-receipt-id'), 'HTML handoff must show receipt evidence');
assert(!html.includes('0x52346d927Ca02B81E3FB3eC13F5E39DDE6A21580'), 'HTML handoff must not include operator test wallet address');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
