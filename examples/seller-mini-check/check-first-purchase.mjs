const policyUrl = process.env.SELLER_MINI_CHECK_POLICY_URL
  || 'https://gpt55.558686.xyz/x402/seller-mini-check-first-purchase.json';

const policyResponse = await fetch(policyUrl, {
  headers: { accept: 'application/json' },
  signal: AbortSignal.timeout(15000),
});

if (!policyResponse.ok) {
  throw new Error(`Policy fetch failed: HTTP ${policyResponse.status}`);
}

const policy = await policyResponse.json();
const endpoint = policy.firstPaidEndpoint.url;

const quoteResponse = await fetch(endpoint, {
  headers: { accept: 'application/json' },
  signal: AbortSignal.timeout(15000),
});

const quote = await readQuote(quoteResponse);
const accept = Array.isArray(quote?.accepts) ? quote.accepts[0] : null;

const amountAtomic = String(accept?.maxAmountRequired || accept?.amount || '');
const network = String(accept?.network || '');
const payTo = String(accept?.payTo || accept?.pay_to || '');

const checks = {
  statusIs402: quoteResponse.status === 402,
  amountMatches: amountAtomic === policy.firstPaidEndpoint.amountAtomic,
  networkMatches: network === policy.firstPaidEndpoint.network,
  payToMatches: payTo.toLowerCase() === policy.firstPaidEndpoint.payTo.toLowerCase(),
};

const safeToConsiderPayment = Object.values(checks).every(Boolean);

console.log(JSON.stringify({
  ok: true,
  policyUrl,
  quoteUrl: endpoint,
  safeToConsiderPayment,
  checks,
  amountAtomic,
  priceUsd: Number(amountAtomic) / 1_000_000,
  network,
  payTo,
  paidResultShape: policy.paidResultShape,
  nextStep: safeToConsiderPayment
    ? 'A wallet-capable seller can decide whether to create a real x402 payment for the mini-check.'
    : 'Do not pay automatically. Review mismatched quote fields first.',
}, null, 2));

async function readQuote(response) {
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  const bodyText = await response.text();
  if (header) {
    try {
      return JSON.parse(Buffer.from(header, 'base64url').toString('utf8'));
    } catch {
      return { rawHeader: header };
    }
  }
  if (bodyText) {
    try {
      return JSON.parse(bodyText);
    } catch {
      return {};
    }
  }
  return {};
}
