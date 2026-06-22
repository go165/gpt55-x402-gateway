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

assert(htmlResponse.status === 200, 'first-payment client HTML must return HTTP 200');
const html = await htmlResponse.text();
assert(html.includes('/x402/first-payment-client.mjs'), 'HTML must link direct downloadable client');
assert(html.includes('curl -fsSLO'), 'HTML must render curl download command');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
