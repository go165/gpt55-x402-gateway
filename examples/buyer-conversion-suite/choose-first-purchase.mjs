const suiteUrl = process.env.SUITE_URL || 'https://gpt55.558686.xyz/x402/buyer-conversion-suite.json';
const spendCapUsd = Number(process.env.MAX_USDC || '0.01');

const suite = await fetchJson(suiteUrl);
const choices = suite.primaryFirstPurchasePaths || [];

const results = [];
for (const choice of choices) {
  const quote = await fetchQuote(choice.paidUrl);
  results.push({
    id: choice.id,
    buyerIntent: choice.buyerIntent,
    paidUrl: choice.paidUrl,
    advertisedPrice: choice.price,
    advertisedAmountAtomic: choice.amountAtomic,
    quoteStatus: quote.status,
    quoteAmountAtomic: quote.amount,
    quoteNetwork: quote.network,
    quotePayTo: quote.payTo,
    withinSpendCap: quote.amountUsd === null ? null : quote.amountUsd <= spendCapUsd,
    expectedResult: choice.expectedResult,
    recommendation: recommend(choice, quote),
  });
}

console.log(JSON.stringify({
  suite: suiteUrl,
  generatedAt: new Date().toISOString(),
  policy: {
    maxUsdc: spendCapUsd,
    expectedNetwork: 'eip155:8453',
    expectedPayTo: '0x1f0130669ca6fd02e025a984cc038f139df19a2f',
    paymentSent: false,
  },
  results,
}, null, 2));

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`GET ${url} failed: ${response.status}`);
  return await response.json();
}

async function fetchQuote(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  const body = await response.text();
  const decoded = decodePaymentRequired(header) || parseQuoteBody(body);
  const accept = Array.isArray(decoded?.accepts) ? decoded.accepts[0] : decoded;
  const amount = String(accept?.amount || '');
  return {
    status: response.status,
    amount,
    amountUsd: amount ? Number(amount) / 1_000_000 : null,
    network: accept?.network || null,
    payTo: accept?.payTo || accept?.pay_to || null,
  };
}

function decodePaymentRequired(value) {
  if (!value) return null;
  try {
    return JSON.parse(Buffer.from(value, 'base64url').toString('utf8'));
  } catch {
    try {
      return JSON.parse(value);
    } catch {
      return null;
    }
  }
}

function parseQuoteBody(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function recommend(choice, quote) {
  if (quote.status !== 402) return 'manual-review: expected an unauthenticated HTTP 402 quote';
  if (!quote.amountUsd || quote.amountUsd > spendCapUsd) return 'manual-review: quote exceeds local spend cap';
  if (quote.network !== 'eip155:8453') return 'manual-review: quote is not on Base';
  if (quote.payTo && quote.payTo.toLowerCase() !== '0x1f0130669ca6fd02e025a984cc038f139df19a2f') {
    return 'manual-review: payTo does not match policy';
  }
  if (choice.id === 'seller-mini-check') return 'payable-first-choice-for-sellers';
  if (choice.id === 'buyer-prepay-risk-score') return 'payable-first-choice-for-agent-payment-policy';
  return 'payable-if-this-intent-matches-your-workflow';
}
