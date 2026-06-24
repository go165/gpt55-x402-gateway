const gatewayUrl = process.env.DEFI_GATEWAY_URL || 'https://gpt55.558686.xyz/x402/defi-agent-gateway.json';
const expectedPayTo = process.env.EXPECTED_PAY_TO || '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const expectedNetwork = process.env.EXPECTED_NETWORK || 'eip155:8453';
const expectedAsset = process.env.EXPECTED_ASSET || '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
const expectedAmount = process.env.EXPECTED_AMOUNT_ATOMIC || '10000';
const sampleIds = (process.env.DEFI_SAMPLE_IDS || 'mev-protection-scanner,slippage-sentinel,bridge-route-pinger,lending-liquidation-sentinel')
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean);

const gatewayResponse = await fetch(gatewayUrl, { headers: { accept: 'application/json' } });
if (!gatewayResponse.ok) throw new Error(`GET ${gatewayUrl} failed: HTTP ${gatewayResponse.status}`);
const gateway = await gatewayResponse.json();
const agents = Array.isArray(gateway.agents) ? gateway.agents : [];
const samples = sampleIds.map((id) => {
  const agent = agents.find((item) => item.id === id);
  if (!agent) throw new Error(`Missing agent ${id} in ${gatewayUrl}`);
  return agent;
});

const quoteResults = [];
for (const agent of samples) {
  quoteResults.push(await quoteAgent(agent));
}

const requiredPaidResultFields = [
  'output',
  'usage',
  'paidExperienceSummary',
  'purchaseResultCard',
  'buyerActionChecklist',
  'x402NextPurchase',
  'repeatPurchaseContract',
];

const firstPurchase = gateway.firstPurchase || {};
const paymentHandoff = gateway.paymentHandoff || {};
const failureRecovery = gateway.failureRecovery || {};
const expectedPaidResult = gateway.expectedPaidResult || {};
const expectedPayToLower = expectedPayTo.toLowerCase();

const checks = {
  gatewayTitleMatches: gateway.title === 'GPT55 x402 Defi Agent Gateway',
  gatewayPaymentPolicyMatches: gateway.payment?.amountAtomic === expectedAmount
    && gateway.payment?.network === expectedNetwork
    && String(gateway.payment?.payTo || '').toLowerCase() === expectedPayToLower,
  firstPurchaseReady: firstPurchase.id === 'mev-protection-scanner'
    && firstPurchase.paidUrl === gateway.paidUrl
    && firstPurchase.quoteOnlyCurl === gateway.quoteOnlyCurl
    && firstPurchase.amountAtomic === expectedAmount
    && firstPurchase.network === expectedNetwork
    && String(firstPurchase.payTo || '').toLowerCase() === expectedPayToLower,
  paymentHandoffReady: paymentHandoff.expectedAmountAtomic === expectedAmount
    && paymentHandoff.expectedNetwork === expectedNetwork
    && String(paymentHandoff.expectedPayTo || '').toLowerCase() === expectedPayToLower
    && Array.isArray(paymentHandoff.beforePayingCheck)
    && paymentHandoff.beforePayingCheck.length >= 3,
  expectedPaidResultReady: requiredPaidResultFields.every((field) => expectedPaidResult.fields?.includes(field)),
  failureRecoveryReady: String(failureRecovery.paymentFailureDoctor || '').includes('/x402/payment-failure-doctor')
    && String(failureRecovery.walletFundingReadinessDoctor || '').includes('/x402/wallet-funding-readiness-doctor'),
  sampledQuoteCount: quoteResults.length === samples.length,
  sampledQuotesAre402: quoteResults.every((item) => item.quote.status === 402),
  sampledAmountsMatch: quoteResults.every((item) => item.quote.amountAtomic === expectedAmount),
  sampledNetworksMatch: quoteResults.every((item) => item.quote.network === expectedNetwork),
  sampledAssetsMatch: quoteResults.every((item) => String(item.quote.asset || '').toLowerCase() === expectedAsset.toLowerCase()),
  sampledPayToMatches: quoteResults.every((item) => String(item.quote.payTo || '').toLowerCase() === expectedPayToLower),
  repeatContractsAdvertised: samples.every((item) => requiredPaidResultFields.every((field) => item.expectedPaidResultFields?.includes(field))),
};

const summary = {
  checkedAt: new Date().toISOString(),
  product: gateway.title,
  gatewayUrl,
  paymentSent: false,
  safeToConsiderPayment: Object.values(checks).every((value) => value === true),
  checks,
  firstPurchaseHandoff: {
    id: firstPurchase.id,
    paidUrl: firstPurchase.paidUrl,
    quoteOnlyCurl: firstPurchase.quoteOnlyCurl,
    amountAtomic: firstPurchase.amountAtomic,
    network: firstPurchase.network,
    payTo: firstPurchase.payTo,
    expectedPaidResultFields: expectedPaidResult.fields || [],
    failureRecovery,
  },
  sampledRoutes: quoteResults,
  repeatUseCase: 'Re-run before each material DeFi transaction, approval, bridge, swap, liquidation, LP, arbitrage, funding, or fresh-market decision.',
  buyerOwnedPaymentRequiredForRealCall: true,
};

console.log(JSON.stringify(summary, null, 2));

if (!summary.safeToConsiderPayment) {
  process.exitCode = 1;
}

async function quoteAgent(agent) {
  const response = await fetch(agent.paidUrl, {
    method: agent.method || 'POST',
    headers: { accept: 'application/json', 'content-type': 'application/json' },
    body: JSON.stringify({ input: agent.input || {} }),
  });
  const text = await response.text();
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  const decoded = decodePaymentRequired(header) || parseJson(text) || {};
  const accepts = Array.isArray(decoded.accepts) ? decoded.accepts : Array.isArray(decoded.paymentRequirements) ? decoded.paymentRequirements : [];
  const exact = accepts.find((item) => item.scheme === 'exact') || accepts[0] || decoded;
  const amountAtomic = String(exact.amount || exact.maxAmountRequired || '');
  return {
    id: agent.id,
    title: agent.title,
    paidUrl: agent.paidUrl,
    quote: {
      status: response.status,
      scheme: exact.scheme || null,
      amountAtomic,
      amountUsdc: amountAtomic ? Number(amountAtomic) / 1_000_000 : null,
      network: exact.network || null,
      asset: exact.asset || exact.assetAddress || null,
      payTo: exact.payTo || exact.pay_to || null,
    },
    repeatTrigger: agent.repeatTrigger,
    expectedPaidResultFields: agent.expectedPaidResultFields || [],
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
