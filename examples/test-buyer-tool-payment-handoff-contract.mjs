const baseUrl = process.env.PUBLIC_BASE_URL || 'https://gpt55.558686.xyz';
const payTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';

const routes = [
  {
    id: 'buyer-prepay-risk-score',
    url: `${baseUrl}/v1/tools/x402-buyer-prepay-risk-score`,
    amountAtomic: '6000',
  },
  {
    id: 'x402-payment-failure-doctor',
    url: `${baseUrl}/v1/tools/x402-payment-failure-doctor`,
    amountAtomic: '6000',
  },
];

for (const route of routes) {
  const quote = await getPaymentRequiredQuote(route.url);
  assert(quote.status === 402, `${route.id} must return HTTP 402 before payment`);
  assert(quote.amountAtomic === route.amountAtomic, `${route.id} amountAtomic mismatch`);
  assert(String(quote.payTo || '').toLowerCase() === payTo.toLowerCase(), `${route.id} payTo mismatch`);
  assert(quote.buyerPaymentHandoff?.purpose === 'buyer-owned-wallet-first-payment', `${route.id} must expose buyerPaymentHandoff`);
  assert(quote.buyerPaymentHandoff?.route?.id === route.id, `${route.id} handoff route id mismatch`);
  assert(quote.buyerPaymentHandoff?.quote?.amountAtomic === route.amountAtomic, `${route.id} handoff amount mismatch`);
  assert(String(quote.buyerPaymentHandoff?.commands?.quoteOnly || '').includes(`ROUTE_ID=${route.id} MAX_USDC=0.01`), `${route.id} handoff must expose narrow quote-only spend cap`);
  assert(String(quote.buyerPaymentHandoff?.commands?.realPayment || '').includes(`PAY_REAL_X402=1 ROUTE_ID=${route.id} MAX_USDC=0.01`), `${route.id} handoff must expose narrow opt-in payment command`);
  assert(quote.buyerPaymentHandoff?.expectedReceiptAfterPayment?.includes('paid.headers.x-x402-receipt-id'), `${route.id} handoff must expose receipt evidence`);
  assert(quote.quoteToPaymentHandoff?.purpose === 'short-official-x402-quote-to-payment-handoff', `${route.id} must expose short quote-to-payment handoff`);
}

async function getPaymentRequiredQuote(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  const text = await response.text();
  const headerJson = decodePaymentRequired(header) || {};
  const bodyJson = parseJson(text) || {};
  const decoded = { ...bodyJson, ...headerJson };
  const accept = Array.isArray(decoded.accepts)
    ? decoded.accepts.find((item) => item.scheme === 'exact') || decoded.accepts[0]
    : decoded;
  return {
    status: response.status,
    amountAtomic: String(accept?.amount || accept?.maxAmountRequired || ''),
    network: accept?.network || null,
    payTo: accept?.payTo || accept?.pay_to || null,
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
