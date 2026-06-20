const endpoint = 'https://gpt55.558686.xyz/v1/tools/x402-buyer-prepay-risk-score';
const params = new URLSearchParams({
  url: 'https://gpt55.558686.xyz/v1/x402-ping',
  method: 'GET',
  expected_pay_to: '0x1f0130669ca6fd02e025a984cc038f139df19a2f',
  expected_network: 'eip155:8453',
  max_price_usd: '0.001',
  include_site_audit: 'true',
});

const response = await fetch(`${endpoint}?${params.toString()}`, {
  method: 'GET',
  headers: {
    accept: 'application/json',
  },
});

const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
if (!header) {
  console.error(JSON.stringify({
    ok: false,
    status: response.status,
    error: 'No payment-required header returned.',
  }, null, 2));
  process.exit(1);
}

const quote = JSON.parse(Buffer.from(header, 'base64url').toString('utf8'));
const accepts = Array.isArray(quote.accepts) ? quote.accepts : [];
const first = accepts[0] || {};

console.log(JSON.stringify({
  ok: response.status === 402 && accepts.length > 0,
  status: response.status,
  endpoint,
  resource: quote.resource?.url || quote.resource || null,
  amountAtomic: first.amount || null,
  priceUsd: first.amount ? Number(first.amount) / 1_000_000 : null,
  scheme: first.scheme || null,
  network: first.network || null,
  asset: first.asset || null,
  payTo: first.payTo || null,
  maxTimeoutSeconds: first.maxTimeoutSeconds || null,
  checkBeforePaying: [
    'amountAtomic is inside your spend cap',
    'network is eip155:8453',
    'payTo matches the expected seller wallet',
    'asset is Base USDC',
    'your wallet or x402 client, not this script, owns payment and signing',
  ],
}, null, 2));
