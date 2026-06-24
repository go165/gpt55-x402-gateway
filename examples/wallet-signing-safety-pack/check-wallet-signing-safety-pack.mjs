const centerUrl = process.env.CENTER_URL || 'https://gpt55.558686.xyz/x402/wallet-prepay-first-purchase.json';
const routeId = process.env.ROUTE_ID || 'wallet-signing-safety-pack';
const spendCapUsd = Number(process.env.MAX_USDC || '0.02');

const center = await fetchJson(centerUrl);
const policy = center.paymentPolicy || {};
const checkoutCard = center.buyerOwnedCheckoutCard || {};
const routes = Array.isArray(center.firstPurchaseRoutes) ? center.firstPurchaseRoutes : [];
const route = routes.find((item) => item.id === routeId);

if (!route) {
  throw new Error(`Route ${routeId} not found. Available: ${routes.map((item) => item.id).join(', ')}`);
}

const quote = await fetchQuote(route.quoteOnlyCurl || route.paidUrl);
const checks = {
  statusIs402: quote.status === 402,
  amountMatchesRoute: String(quote.amountAtomic || '') === String(route.amountAtomic || ''),
  withinSpendCap: typeof quote.amountUsd === 'number' && quote.amountUsd <= spendCapUsd,
  networkMatches: quote.network === policy.expectedNetwork,
  payToMatches: String(quote.payTo || '').toLowerCase() === String(policy.expectedPayTo || '').toLowerCase(),
  quoteBodyExposesBuyerPaymentHandoff: quote.buyerPaymentHandoff?.purpose === 'buyer-owned-wallet-first-payment',
  quoteBodyExposesOptInCommand: String(quote.buyerPaymentHandoff?.commands?.realPayment || '').includes('PAY_REAL_X402=1'),
  quoteBodyExposesReceiptEvidence: Array.isArray(quote.buyerPaymentHandoff?.expectedReceiptAfterPayment)
    && quote.buyerPaymentHandoff.expectedReceiptAfterPayment.includes('paid.headers.x-x402-receipt-id'),
};
const safeToPay = Object.values(checks).every(Boolean);

console.log(JSON.stringify({
  ok: true,
  paymentSent: false,
  centerUrl,
  buyerOwnedCheckoutCard: {
    id: checkoutCard.id || null,
    primaryQuestion: checkoutCard.primaryQuestion || null,
    paidUrl: checkoutCard.paidUrl || null,
    amountAtomic: checkoutCard.amountAtomic || null,
    network: checkoutCard.network || null,
    payTo: checkoutCard.payTo || null,
    quoteOnlyCommand: checkoutCard.quoteOnlyCommand || null,
    realPaymentCommand: checkoutCard.realPaymentCommand || null,
    payOnlyIf: checkoutCard.payOnlyIf || [],
    successEvidence: checkoutCard.successEvidence || [],
    failureFallback: checkoutCard.failureFallback || null,
    privateKeySentToService: false,
    privateKeyBoundaryVerified: checkoutCard.privateKeySentToService === false,
  },
  route: {
    id: route.id,
    paidUrl: route.paidUrl,
    advertisedPrice: route.price,
    advertisedAmountAtomic: route.amountAtomic,
    paidResultShape: route.paidResultShape,
    buyWhen: route.buyWhen,
  },
  policy: {
    expectedNetwork: policy.expectedNetwork,
    expectedAsset: policy.expectedAsset,
    expectedPayTo: policy.expectedPayTo,
    spendCapUsd,
    privateKeysRequired: false,
    serviceSignsOrBroadcasts: false,
  },
  quote,
  checks,
  safeToPay,
  receiptEvidence: {
    headers: [
      'x-x402-receipt-id',
      'x-x402-receipt-url',
    ],
    receiptLookupTemplate: 'https://gpt55.558686.xyz/x402/receipts/{receiptId}',
    verifierCommand: 'npm run receipt:verify -- --receipt-url https://gpt55.558686.xyz/x402/receipts/{receiptId}',
  },
  paidResultShapeUrl: 'https://github.com/go165/gpt55-x402-gateway/blob/main/examples/wallet-signing-safety-pack/paid-result-shape.json',
  nextAction: safeToPay
    ? 'A buyer-owned x402 client can pay this route with its own wallet and capture the paid JSON decision pack.'
    : 'Do not pay automatically. Review quote mismatches first.',
  generatedAt: new Date().toISOString(),
}, null, 2));

process.exitCode = safeToPay ? 0 : 2;

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.json();
}

async function fetchQuote(source) {
  const url = curlUrl(source);
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  const text = await response.text();
  const decodedHeader = decodePaymentRequired(header) || {};
  const decodedBody = parseJson(text) || {};
  const decoded = { ...decodedBody, ...decodedHeader };
  if (!decoded.buyerPaymentHandoff && decodedBody.buyerPaymentHandoff) {
    decoded.buyerPaymentHandoff = decodedBody.buyerPaymentHandoff;
  }
  if (!decoded.quoteToPaymentHandoff && decodedBody.quoteToPaymentHandoff) {
    decoded.quoteToPaymentHandoff = decodedBody.quoteToPaymentHandoff;
  }
  const accept = Array.isArray(decoded.accepts)
    ? decoded.accepts.find((item) => item.scheme === 'exact') || decoded.accepts[0]
    : decoded;
  const amountAtomic = String(accept?.amount || accept?.maxAmountRequired || '');
  return {
    status: response.status,
    url,
    amountAtomic,
    amountUsd: amountAtomic ? Number(amountAtomic) / 1_000_000 : null,
    scheme: accept?.scheme || null,
    network: accept?.network || null,
    asset: accept?.asset || null,
    payTo: accept?.payTo || accept?.pay_to || null,
    buyerPaymentHandoff: decoded.buyerPaymentHandoff || null,
  };
}

function curlUrl(value) {
  const text = String(value || '').trim();
  const match = text.match(/curl\s+-i\s+"([^"]+)"/) || text.match(/curl\s+-i\s+'([^']+)'/);
  return match ? match[1] : text;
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
