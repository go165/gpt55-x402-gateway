const endpoint = process.env.KIT_ENDPOINT || 'https://gpt55.558686.xyz/v1/paid/x402-crawler-monetization-kit';
const expectedNetwork = process.env.EXPECTED_NETWORK || 'eip155:8453';
const expectedPayTo = process.env.EXPECTED_PAY_TO || '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const expectedAmountAtomic = process.env.EXPECTED_AMOUNT_ATOMIC || '19000';

const quoteUrl = new URL(endpoint);
quoteUrl.searchParams.set('site_url', process.env.SITE_URL || 'https://docs.example.com');
quoteUrl.searchParams.set('site_type', process.env.SITE_TYPE || 'documentation');
quoteUrl.searchParams.set('premium_paths', process.env.PREMIUM_PATHS || '/api/reference,/research/reports');
quoteUrl.searchParams.set('free_paths', process.env.FREE_PATHS || '/robots.txt,/llms.txt,/.well-known/x402');
quoteUrl.searchParams.set('buyer', process.env.BUYER || 'AI crawler and MCP agents');
quoteUrl.searchParams.set('first_price_usd', process.env.FIRST_PRICE_USD || '0.006');

const quote = await fetchQuote(quoteUrl.toString());
const checks = {
  statusIs402: quote.status === 402,
  amountMatches: quote.amountAtomic === expectedAmountAtomic,
  networkMatches: quote.network === expectedNetwork,
  payToMatches: String(quote.payTo || '').toLowerCase() === expectedPayTo.toLowerCase(),
  withinExpectedPrice: quote.amountUsd === Number(expectedAmountAtomic) / 1_000_000,
};

console.log(JSON.stringify({
  ok: true,
  paymentSent: false,
  endpoint,
  quote,
  checks,
  safeToConsiderPayment: Object.values(checks).every(Boolean),
  expectedPaidResult: [
    'protectedRoutes',
    'x402DiscoveryDraft',
    'robotsTxt',
    'llmsTxt',
    'edgeGatewayPolicy',
    'mcpPaymentPolicy',
    'receiptEvidenceSchema',
    'conversionEventSchema',
    'copyPasteDeploymentPlan',
    'launchChecklist',
  ],
}, null, 2));

async function fetchQuote(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  const text = await response.text();
  const decoded = decodePaymentRequired(header) || parseJson(text) || {};
  const accepts = Array.isArray(decoded.accepts) ? decoded.accepts : [];
  const exact = accepts.find((item) => item.scheme === 'exact') || accepts[0] || decoded;
  const amountAtomic = String(exact.amount || exact.maxAmountRequired || '');
  return {
    status: response.status,
    url,
    amountAtomic,
    amountUsd: amountAtomic ? Number(amountAtomic) / 1_000_000 : null,
    scheme: exact.scheme || null,
    network: exact.network || null,
    asset: exact.asset || null,
    payTo: exact.payTo || exact.pay_to || null,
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
