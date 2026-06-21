import fs from 'node:fs';

const EXPECTED_NETWORK = process.env.EXPECTED_NETWORK || 'eip155:8453';
const EXPECTED_PAY_TO = (process.env.EXPECTED_PAY_TO || '0x1f0130669ca6fd02e025a984cc038f139df19a2f').toLowerCase();
const MAX_FIRST_PURCHASE_USD = Number(process.env.MAX_FIRST_PURCHASE_USD || '0.02');
const routePreference = process.env.NEXT_PURCHASE_ROUTE || 'wallet-signing-safety-pack';
const responsePath = process.env.TOOL_RESPONSE_JSON || new URL('./sample-tool-response.json', import.meta.url);

const toolResponse = JSON.parse(fs.readFileSync(responsePath, 'utf8'));
const nextPurchase = toolResponse.x402NextPurchase;

if (!nextPurchase || typeof nextPurchase !== 'object') {
  throw new Error('Missing x402NextPurchase. Use a paid x402 tool response produced after settlement.');
}

const policy = nextPurchase.buyerPolicy || {};
const candidates = [nextPurchase.primary, nextPurchase.secondary].filter(Boolean);
const selectedRoute = selectRoute(candidates, routePreference);
const selectedPriceUsd = parseUsd(selectedRoute.price);

const checks = {
  networkMatches: policy.network === EXPECTED_NETWORK,
  payToMatches: String(policy.payTo || '').toLowerCase() === EXPECTED_PAY_TO,
  quoteBeforePayment: policy.checkQuoteBeforePayment === true,
  verifyQuoteFields: policy.verifyAmountPayToAndNetwork === true,
  routeWithinLocalCap: selectedPriceUsd <= MAX_FIRST_PURCHASE_USD,
  routeWithinResponseCap: selectedPriceUsd <= Number(policy.firstPurchaseMaxUsd || MAX_FIRST_PURCHASE_USD),
};

const safeToQuoteNextPurchase = Object.values(checks).every(Boolean);
const decision = {
  ok: safeToQuoteNextPurchase,
  paymentSent: false,
  selectedRoute,
  selectedPriceUsd,
  maxFirstPurchaseUsd: MAX_FIRST_PURCHASE_USD,
  expectedNetwork: EXPECTED_NETWORK,
  expectedPayTo: EXPECTED_PAY_TO,
  checks,
  nextStep: safeToQuoteNextPurchase
    ? `Fetch ${selectedRoute.url} without X-PAYMENT first and verify the live 402 quote before any buyer-owned wallet pays.`
    : 'Do not quote or pay. Fix the mismatched policy fields first.',
};

console.log(JSON.stringify(decision, null, 2));

function selectRoute(routes, preferredId) {
  const selected = routes.find((route) => route.id === preferredId) || routes[0];
  if (!selected) {
    throw new Error('x402NextPurchase did not include a primary or secondary route.');
  }
  if (!['wallet-signing-safety-pack', 'x402-mcp-integration-kit'].includes(selected.id)) {
    throw new Error(`Unexpected next purchase route: ${selected.id}`);
  }
  return selected;
}

function parseUsd(value) {
  const parsed = Number(String(value || '').replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(parsed)) {
    throw new Error(`Invalid USD price: ${value}`);
  }
  return parsed;
}
