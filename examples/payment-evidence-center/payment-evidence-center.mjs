const EVIDENCE_CENTER_URL = process.env.EVIDENCE_CENTER_URL || 'https://gpt55.558686.xyz/x402/payment-evidence-center.json';
const ROUTE_ID = process.env.ROUTE_ID || '';
const EXPECTED_PAY_TO = (process.env.EXPECTED_PAY_TO || '0x1f0130669ca6fd02e025a984cc038f139df19a2f').toLowerCase();
const EXPECTED_NETWORK = process.env.EXPECTED_NETWORK || 'eip155:8453';
const MAX_USDC = Number(process.env.MAX_USDC || '0.02');

const evidenceCenter = await fetchJson(EVIDENCE_CENTER_URL);
const routes = (evidenceCenter.firstPurchaseEvidenceRoutes || [])
  .filter((route) => !ROUTE_ID || route.id === ROUTE_ID);

if (routes.length === 0) {
  throw new Error(`No evidence route matched ROUTE_ID=${ROUTE_ID || '(all)'}`);
}

const checkedRoutes = [];
for (const route of routes) {
  const quote = await fetchQuote(route.quoteOnlyCommand, route.paidUrl);
  checkedRoutes.push({
    id: route.id,
    audience: route.audience,
    paidUrl: route.paidUrl,
    quote,
    checks: evaluateQuote(route, quote),
    expectedPaidEvidence: route.expectedPaidEvidence,
  });
}

const output = {
  ok: checkedRoutes.every((route) => route.checks.safeToConsiderPayment),
  paymentSent: false,
  generatedAt: new Date().toISOString(),
  evidenceCenter: {
    url: EVIDENCE_CENTER_URL,
    title: evidenceCenter.title,
    purpose: evidenceCenter.purpose,
    expectedNetwork: evidenceCenter.buyerPromise?.expectedNetwork,
    expectedPayTo: evidenceCenter.buyerPromise?.expectedPayTo,
    maxUsdc: MAX_USDC,
  },
  checkedRoutes,
  verifyAfterPayment: evidenceCenter.verifyAfterPayment,
  nextAction: 'If a buyer-owned wallet pays later, save the paid JSON response plus x-x402-receipt-id and x-x402-receipt-url. This script is quote-only.',
};

console.log(JSON.stringify(output, null, 2));

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.json();
}

async function fetchQuote(command, fallbackUrl) {
  const url = commandUrl(command) || fallbackUrl;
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

function commandUrl(command) {
  const match = String(command || '').match(/https:\/\/[^\s'"]+/);
  return match ? match[0] : '';
}

function evaluateQuote(route, quote) {
  const quotePayTo = String(quote.payTo || '').toLowerCase();
  const checks = {
    statusIs402: quote.status === 402,
    networkMatches: quote.network === EXPECTED_NETWORK,
    payToMatches: quotePayTo === EXPECTED_PAY_TO,
    amountMatchesRoute: String(quote.amountAtomic || '') === String(route.amountAtomic || ''),
    withinSpendCap: typeof quote.amountUsd === 'number' && quote.amountUsd <= MAX_USDC,
  };
  return {
    safeToConsiderPayment: Object.values(checks).every(Boolean),
    checks,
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
