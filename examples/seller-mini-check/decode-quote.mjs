const endpoint = process.env.SELLER_MINI_CHECK_URL || 'https://gpt55.558686.xyz/v1/paid/x402-seller-mini-check';

const response = await fetch(endpoint, {
  headers: { accept: 'application/json' },
  signal: AbortSignal.timeout(15000),
});

const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
const bodyText = await response.text();

let decoded = null;
if (header) {
  decoded = JSON.parse(Buffer.from(header, 'base64url').toString('utf8'));
} else {
  try {
    decoded = JSON.parse(bodyText);
  } catch {
    decoded = null;
  }
}

const accept = decoded?.accepts?.[0] || null;

console.log(JSON.stringify({
  endpoint,
  status: response.status,
  hasPaymentRequiredHeader: Boolean(header),
  quote: accept ? {
    scheme: accept.scheme,
    network: accept.network,
    amount: accept.amount,
    asset: accept.asset,
    payTo: accept.payTo,
    maxTimeoutSeconds: accept.maxTimeoutSeconds,
  } : null,
  expected: {
    network: 'eip155:8453',
    amount: '6000',
    payTo: '0x1f0130669ca6fd02e025a984cc038f139df19a2f',
  },
  safeToReview: Boolean(accept)
    && accept.network === 'eip155:8453'
    && accept.amount === '6000'
    && String(accept.payTo || '').toLowerCase() === '0x1f0130669ca6fd02e025a984cc038f139df19a2f',
  note: 'Quote-only example. This script does not pay, sign, use private keys, register, or perform KYC.',
}, null, 2));
