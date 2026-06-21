import fs from 'node:fs/promises';

const defaultManifestUrl = new URL('./agent-payment-policy.json', import.meta.url);
const manifestPath = process.env.POLICY_MANIFEST || defaultManifestUrl;

function atomicToUsdc(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return Number.NaN;
  return numeric / 1_000_000;
}

async function loadJson(target) {
  if (target instanceof URL && target.protocol === 'file:') {
    return JSON.parse(await fs.readFile(target, 'utf8'));
  }
  const value = String(target);
  if (value.startsWith('http://') || value.startsWith('https://')) {
    const response = await fetch(value, { headers: { accept: 'application/json' } });
    if (!response.ok) throw new Error(`GET ${value} failed: HTTP ${response.status}`);
    return response.json();
  }
  return JSON.parse(await fs.readFile(value, 'utf8'));
}

function extractQuotePaymentRequirements(body) {
  if (Array.isArray(body?.accepts)) return body.accepts;
  if (Array.isArray(body?.paymentRequirements)) return body.paymentRequirements;
  if (Array.isArray(body?.x402?.accepts)) return body.x402.accepts;
  return [];
}

async function fetchQuote(route) {
  const response = await fetch(route.paidUrl, { headers: { accept: 'application/json' } });
  const body = await response.json().catch(() => ({}));
  const accepts = extractQuotePaymentRequirements(body);
  const quote = accepts[0] || {};
  return {
    routeId: route.id,
    status: response.status,
    okQuote: response.status === 402,
    amount: quote.maxAmountRequired || quote.amount || null,
    usdc: atomicToUsdc(quote.maxAmountRequired || quote.amount),
    network: quote.network || null,
    asset: quote.asset || quote.assetAddress || null,
    payTo: quote.payTo || null
  };
}

function evaluateQuote(manifest, route, quote) {
  const policy = manifest.paymentPolicy;
  const failures = [];
  if (!quote.okQuote) failures.push(`expected HTTP 402 quote, got ${quote.status}`);
  if (quote.network !== policy.network) failures.push(`network mismatch: ${quote.network}`);
  if (quote.asset?.toLowerCase() !== policy.assetAddress.toLowerCase()) failures.push(`asset mismatch: ${quote.asset}`);
  if (quote.payTo?.toLowerCase() !== policy.expectedPayTo.toLowerCase()) failures.push(`payTo mismatch: ${quote.payTo}`);
  if (!Number.isFinite(quote.usdc)) failures.push('amount is missing or invalid');
  if (Number.isFinite(quote.usdc) && quote.usdc > route.expectedMaxUsdc) {
    failures.push(`amount ${quote.usdc} exceeds route cap ${route.expectedMaxUsdc}`);
  }
  if (Number.isFinite(quote.usdc) && quote.usdc > policy.maxUsdcPerFirstPurchase) {
    failures.push(`amount ${quote.usdc} exceeds global cap ${policy.maxUsdcPerFirstPurchase}`);
  }
  return failures;
}

const manifest = await loadJson(manifestPath);
const results = [];

for (const route of manifest.allowedFirstPurchaseRoutes) {
  const quote = await fetchQuote(route);
  const failures = evaluateQuote(manifest, route, quote);
  results.push({
    routeId: route.id,
    paidUrl: route.paidUrl,
    safeToConsiderPayment: failures.length === 0,
    failures,
    quote
  });
}

const summary = {
  checkedAt: new Date().toISOString(),
  manifest: manifest.name,
  policy: manifest.paymentPolicy,
  quoteOnly: true,
  realPaymentSent: false,
  results
};

console.log(JSON.stringify(summary, null, 2));

if (results.some((result) => !result.safeToConsiderPayment)) {
  process.exitCode = 1;
}
