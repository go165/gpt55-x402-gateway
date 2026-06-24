const infoUrl = process.env.INFO_URL || 'https://gpt55.558686.xyz/x402/translate-first-purchase.json';

const info = await fetchJson(infoUrl);
const quote = await fetchQuote(info.paidRoute);
const decision = evaluateQuote({ info, quote });
const upgradeDecisionPack = summarizeUpgradeDecisionPack(info.canaryToUpgradeDecisionPack);

console.log(JSON.stringify({
  ok: true,
  paymentSent: false,
  infoUrl,
  paidUrl: info.paidRoute.paidUrl,
  quote,
  decision,
  postPaymentUpgrade: info.postPaymentUpgrade,
  canaryToUpgradeDecisionPack: upgradeDecisionPack,
  recommendedUpgradeRoutes: upgradeDecisionPack.upgradeRoutes,
  nextAction: decision.safeToPay
    ? 'Safe to consider a buyer-owned x402 payment. After payment, save receipt headers and choose exactly one upgrade route from canaryToUpgradeDecisionPack.'
    : 'Do not pay. Fix quote, amount, network, payTo, or spend-cap mismatch first.',
}, null, 2));

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.json();
}

async function fetchQuote(route) {
  const response = await fetch(route.paidUrl, {
    method: route.method || 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
    },
    body: JSON.stringify(route.requestBody || {}),
  });
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  const text = await response.text();
  const decoded = decodePaymentRequired(header) || parseJson(text) || {};
  const accepts = Array.isArray(decoded.accepts) ? decoded.accepts : [];
  const exact = accepts.find((item) => item.scheme === 'exact') || accepts[0] || decoded;
  const amountAtomic = String(exact.amount || exact.maxAmountRequired || '');
  return {
    status: response.status,
    amountAtomic,
    amountUsd: amountAtomic ? Number(amountAtomic) / 1_000_000 : null,
    scheme: exact.scheme || null,
    network: exact.network || null,
    asset: exact.asset || null,
    payTo: exact.payTo || exact.pay_to || null,
  };
}

function evaluateQuote({ info, quote }) {
  const policy = info.buyerPolicy || {};
  const route = info.paidRoute || {};
  const checks = {
    statusIs402: quote.status === Number(policy.expectedStatus || 402),
    amountMatchesRoute: String(quote.amountAtomic || '') === String(route.amountAtomic || ''),
    withinSpendCap: typeof quote.amountUsd === 'number' && quote.amountUsd <= Number(policy.firstPurchaseMaxUsd || 0.001),
    networkMatches: quote.network === policy.expectedNetwork,
    payToMatches: String(quote.payTo || '').toLowerCase() === String(policy.expectedPayTo || '').toLowerCase(),
    hasUpgradePath: Boolean(info.postPaymentUpgrade?.responseField === 'x402NextPurchase'),
    hasCanaryToUpgradeDecisionPack: Boolean(info.canaryToUpgradeDecisionPack?.upgradeRoutes?.length >= 3),
  };
  return {
    safeToPay: Object.values(checks).every(Boolean),
    checks,
    expectedNetwork: policy.expectedNetwork,
    expectedPayTo: policy.expectedPayTo,
    expectedAmountAtomic: route.amountAtomic,
    maxFirstPurchaseUsd: policy.firstPurchaseMaxUsd,
  };
}

function summarizeUpgradeDecisionPack(pack = {}) {
  return {
    id: pack.id || null,
    buyerJob: pack.buyerJob || null,
    quoteFirstRule: pack.quoteFirstRule || null,
    buyerActionChecklist: pack.buyerActionChecklist || [],
    upgradeRoutes: (pack.upgradeRoutes || []).map((route) => ({
      id: route.id,
      buyWhen: route.buyWhen,
      paidUrl: route.paidUrl,
      price: route.price,
      amountAtomic: route.amountAtomic,
      quoteOnlyCommand: route.quoteOnlyCommand,
      paidResultIncludes: route.paidResultIncludes,
      repeatPurchaseTriggers: route.repeatPurchaseTriggers,
    })),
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
