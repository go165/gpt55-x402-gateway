import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { decodePaymentRequiredHeader } from '@x402/core/http';

const routeId = process.env.ROUTE_ID || 'wallet-signing-safety-pack';
const centerUrl = process.env.CENTER_URL || defaultCenterUrl(routeId);
const maxUsdc = Number(process.env.MAX_USDC || (routeId === 'wallet-signing-safety-pack' ? '0.02' : '0.01'));
const payReal = process.env.PAY_REAL_X402 === '1';
const privateKey = process.env.EVM_PRIVATE_KEY || '';
const evidenceFile = process.env.EVIDENCE_FILE || path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  'last-run.evidence.json',
);
const transientFetchStatuses = new Set([408, 429, 500, 502, 503, 504]);
const fetchRetryAttempts = Math.max(1, Number(process.env.X402_FETCH_RETRIES || '4'));
const fetchRetryBaseMs = Math.max(0, Number(process.env.X402_FETCH_RETRY_BASE_MS || '500'));

const center = await fetchJson(centerUrl);
const route = selectRoute(center, routeId);
const quote = await fetchQuote(route);
const decision = evaluateQuote({ center, route, quote, maxUsdc });
const buyerPaymentReadiness = buildBuyerPaymentReadiness({ route, decision, payReal, privateKey, maxUsdc });
const buyerPaymentHandoff = buildBuyerPaymentHandoff({ route, quote, decision, buyerPaymentReadiness, maxUsdc });

if (!payReal) {
  await finish({
    ok: true,
    mode: 'quote-only',
    paymentSent: false,
    generatedAt: new Date().toISOString(),
    centerUrl,
    routeId: route.id,
    paidUrl: route.paidUrl,
    quote,
    buyerPolicy: buyerPolicySummary({ center, route, maxUsdc }),
    decision,
    buyerPaymentReadiness,
    buyerPaymentHandoff,
    evidenceFile,
    nextAction: decision.safeToPay
      ? 'Set PAY_REAL_X402=1 and EVM_PRIVATE_KEY in a buyer-controlled environment to attempt a real x402 payment.'
      : 'Do not pay. Fix quote mismatches first.',
  });
  process.exit(0);
}

if (!privateKey) {
  throw new Error('PAY_REAL_X402=1 requires EVM_PRIVATE_KEY from a buyer-owned wallet.');
}

if (!decision.safeToPay) {
  throw new Error(`Refusing to pay because quote checks failed: ${JSON.stringify(decision.checks)}`);
}

const paid = await payWithBuyerWallet({ route, quote, privateKey });
await finish({
  ok: true,
  mode: 'real-payment',
  paymentSent: true,
  generatedAt: new Date().toISOString(),
  centerUrl,
  routeId: route.id,
  paidUrl: route.paidUrl,
  quote,
  buyerPolicy: buyerPolicySummary({ center, route, maxUsdc }),
  decision,
  buyerPaymentReadiness,
  buyerPaymentHandoff,
  paid,
  evidence: {
    responseStatus: paid.status,
    receiptId: paid.headers['x-x402-receipt-id'] || null,
    receiptUrl: paid.headers['x-x402-receipt-url'] || null,
  },
  evidenceFile,
});

async function payWithBuyerWallet({ route, quote, privateKey }) {
  let x402Client;
  let wrapFetchWithPayment;
  let x402HTTPClient;
  let registerExactEvmScheme;
  let privateKeyToAccount;
  try {
    [{ x402Client, wrapFetchWithPayment, x402HTTPClient }, { registerExactEvmScheme }, { privateKeyToAccount }] = await Promise.all([
      import('@x402/fetch'),
      import('@x402/evm/exact/client'),
      import('viem/accounts'),
    ]);
  } catch (error) {
    throw new Error(`Real payment mode needs dependencies installed first. Run npm install @x402/fetch @x402/core @x402/evm viem. Original error: ${error.message}`);
  }
  const account = privateKeyToAccount(privateKey);
  const protocolClient = new x402Client();
  registerExactEvmScheme(protocolClient, {
    signer: account,
    paymentRequirementsSelector: makeOfficialExactBaseRequirementSelector({ route, maxUsdc }),
  });
  const x402Fetch = wrapFetchWithPayment(fetch, protocolClient);
  const request = paidRequest(route, quote);
  const response = await x402Fetch(request.url, request.options);
  const text = await response.text();
  const httpClient = new x402HTTPClient(protocolClient);
  const paymentResponse = response.ok ? readPaymentResponse(httpClient, response.headers) : null;
  return {
    status: response.status,
    headers: Object.fromEntries(response.headers.entries()),
    paymentResponse,
    json: parseJson(text),
    text: parseJson(text) ? undefined : text.slice(0, 2000),
  };
}

function readPaymentResponse(httpClient, headers) {
  try {
    return httpClient.getPaymentSettleResponse((name) => headers.get(name));
  } catch {
    return null;
  }
}

async function fetchWithRetry(input, init, { label } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= fetchRetryAttempts; attempt += 1) {
    try {
      const response = await fetch(input, init);
      if (!transientFetchStatuses.has(response.status) || attempt === fetchRetryAttempts) {
        return response;
      }
      lastError = new Error(`${label || input} returned HTTP ${response.status}`);
    } catch (error) {
      lastError = error;
      if (attempt === fetchRetryAttempts) throw error;
    }
    const delayMs = fetchRetryBaseMs * attempt;
    if (delayMs > 0) await wait(delayMs);
  }
  throw lastError;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJson(url) {
  const response = await fetchWithRetry(
    url,
    { headers: { accept: 'application/json' } },
    { label: `GET ${url}` },
  );
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.json();
}

async function fetchQuote(route) {
  const request = paidRequest(route);
  const response = await fetchWithRetry(request.url, {
    ...request.options,
    headers: {
      ...(request.options.headers || {}),
      accept: 'application/json',
    },
  }, { label: `${request.options.method || 'GET'} ${request.url}` });
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  const text = await response.text();
  const decoded = decodePaymentRequired(header) || parseJson(text) || {};
  const accepts = Array.isArray(decoded.accepts) ? decoded.accepts : [];
  const exact = accepts.find((item) => item.scheme === 'exact') || accepts[0] || decoded;
  const amountAtomic = String(exact.amount || exact.maxAmountRequired || '');
  return {
    status: response.status,
    url: request.url,
    method: request.options.method || 'GET',
    amountAtomic,
    amountUsd: amountAtomic ? Number(amountAtomic) / 1_000_000 : null,
    scheme: exact.scheme || null,
    network: exact.network || null,
    asset: exact.asset || null,
    payTo: exact.payTo || exact.pay_to || null,
  };
}

function paidRequest(route, quote = null) {
  if (route.id === 'agent-payment-policy-compiler') {
    return {
      url: route.paidUrl,
      options: {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          allowed_services: ['https://gpt55.558686.xyz/v1/x402-ping'],
          max_usdc_per_call: 0.02,
          daily_budget_usdc: 1,
          expected_pay_to: route.expectedPayTo,
          expected_network: route.expectedNetwork,
          expected_asset: route.expectedAsset,
          consecutive_failures_before_pause: 2,
          allow_automatic_repurchase: false,
        }),
      },
    };
  }

  if (route.id === 'agent-spend-recurrence-guard') {
    return {
      url: route.paidUrl,
      options: {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          service_url: 'https://gpt55.558686.xyz/v1/tools/x402-buyer-prepay-risk-score',
          amount_usdc: 0.006,
          expected_pay_to: route.expectedPayTo,
          expected_network: route.expectedNetwork,
          max_usdc_per_call: 0.02,
          hourly_budget_usdc: 0.1,
          daily_budget_usdc: 1,
          spent_last_hour_usdc: 0.024,
          spent_today_usdc: 0.071,
          consecutive_failures: 0,
          receipt_present: true,
        }),
      },
    };
  }

  if (route.id === 'seller-mini-check') {
    const url = new URL(route.paidUrl);
    url.searchParams.set('url', 'https://gpt55.558686.xyz');
    url.searchParams.set('query', 'x402 seller readiness');
    return { url: url.toString(), options: { method: 'GET' } };
  }

  if (route.id === 'wallet-signing-risk') {
    const typedData = {
      domain: { chainId: 8453 },
      primaryType: 'Permit',
      message: { spender: '0x1111111111111111111111111111111111111111' },
      types: { Permit: [{ name: 'spender', type: 'address' }] },
    };
    const url = new URL(route.paidUrl);
    url.searchParams.set('typed_data', JSON.stringify(typedData));
    url.searchParams.set('chain', 'base');
    return { url: url.toString(), options: { method: 'GET' } };
  }

  if (route.id === 'wallet-signing-safety-pack') {
    const typedData = {
      domain: { chainId: 8453 },
      primaryType: 'Permit',
      message: {
        spender: '0x1111111111111111111111111111111111111111',
        value: '115792089237316195423570985008687907853269984665640564039457584007913129639935',
      },
      types: { Permit: [{ name: 'spender', type: 'address' }] },
    };
    const url = new URL(route.paidUrl);
    url.searchParams.set('typed_data', JSON.stringify(typedData));
    url.searchParams.set('data', '0x095ea7b30000000000000000000000001111111111111111111111111111111111111111ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff');
    url.searchParams.set('chain', 'base');
    url.searchParams.set('expected_chain_id', '8453');
    url.searchParams.set('max_usdc_per_call', String(Math.max(maxUsdc, 0.02)));
    addQuoteFields(url, quote);
    return { url: url.toString(), options: { method: 'GET' } };
  }

  if (route.id === 'mcp-integration-kit') {
    const url = new URL(route.paidUrl);
    url.searchParams.set('base_url', 'https://gpt55.558686.xyz');
    url.searchParams.set('service_name', 'GPT55 x402 Gateway');
    url.searchParams.set('max_usdc_per_call', '0.01');
    return { url: url.toString(), options: { method: 'GET' } };
  }

  if (route.id === 'translate-canary') {
    return {
      url: route.paidUrl,
      options: {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(route.requestBody || {
          text: 'Hello, x402 buyer.',
          target_language: 'Spanish',
          source_language: 'English',
          max_tokens: 64,
        }),
      },
    };
  }

  if (route.id === 'buyer-prepay-risk-score') {
    const url = new URL(route.paidUrl);
    url.searchParams.set('url', 'https://gpt55.558686.xyz/v1/x402-ping');
    url.searchParams.set('method', 'GET');
    url.searchParams.set('expected_pay_to', route.expectedPayTo);
    url.searchParams.set('expected_network', route.expectedNetwork);
    url.searchParams.set('max_price_usd', '0.01');
    return { url: url.toString(), options: { method: 'GET' } };
  }

  if (route.id === 'eip712-signature-risk-decoder') {
    const typedData = {
      domain: { chainId: 8453 },
      primaryType: 'Permit',
      message: { spender: '0x1111111111111111111111111111111111111111' },
      types: { Permit: [{ name: 'spender', type: 'address' }] },
    };
    const url = new URL(route.paidUrl);
    url.searchParams.set('typed_data', JSON.stringify(typedData));
    url.searchParams.set('chain', 'base');
    return { url: url.toString(), options: { method: 'GET' } };
  }

  if (route.id === 'evm-transaction-risk-decoder') {
    const url = new URL(route.paidUrl);
    url.searchParams.set('to', '0x0000000000000000000000000000000000000000');
    url.searchParams.set('data', '0x');
    url.searchParams.set('chain', 'base');
    return { url: url.toString(), options: { method: 'GET' } };
  }

  return { url: route.paidUrl, options: { method: route.method === 'POST' ? 'POST' : 'GET' } };
}

function addQuoteFields(url, quote) {
  if (!quote || typeof quote !== 'object') return;
  if (quote.amountAtomic) url.searchParams.set('quote_amount_atomic', String(quote.amountAtomic));
  if (quote.amountUsd !== null && quote.amountUsd !== undefined) url.searchParams.set('quote_amount_usd', String(quote.amountUsd));
  if (quote.payTo) url.searchParams.set('quote_pay_to', quote.payTo);
  if (quote.network) url.searchParams.set('quote_network', quote.network);
  if (quote.asset) url.searchParams.set('quote_asset', quote.asset);
  if (quote.scheme) url.searchParams.set('quote_scheme', quote.scheme);
}

function selectRoute(center, id) {
  if (id === 'agent-spend-recurrence-guard' && center.paidUrl) {
    return {
      id,
      paidUrl: center.paidUrl,
      method: 'POST',
      amountAtomic: center.amountAtomic || '12000',
      expectedNetwork: 'eip155:8453',
      expectedPayTo: '0x1f0130669ca6fd02e025a984cc038f139df19a2f',
      expectedAsset: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
    };
  }

  if (id === 'agent-payment-policy-compiler' && center.paidUrl) {
    return {
      id,
      paidUrl: center.paidUrl,
      method: 'POST',
      amountAtomic: center.amountAtomic || '12000',
      expectedNetwork: 'eip155:8453',
      expectedPayTo: '0x1f0130669ca6fd02e025a984cc038f139df19a2f',
      expectedAsset: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
    };
  }

  if (id === 'translate-canary' && center.paidRoute) {
    return {
      id,
      paidUrl: center.paidRoute.paidUrl,
      method: center.paidRoute.method || 'POST',
      amountAtomic: center.paidRoute.amountAtomic,
      expectedNetwork: center.buyerPolicy?.expectedNetwork,
      expectedPayTo: center.buyerPolicy?.expectedPayTo,
      expectedAsset: center.buyerPolicy?.expectedAsset || center.paidRoute.asset || 'USDC',
      requestBody: center.paidRoute.requestBody,
    };
  }
  const routes = Array.isArray(center.firstPurchaseRoutes)
    ? center.firstPurchaseRoutes
    : Array.isArray(center.routes)
      ? center.routes
      : [];
  const route = routes.find((item) => item.id === id);
  if (!route) throw new Error(`Unknown ROUTE_ID=${id}. Available: ${routes.map((item) => item.id).join(', ')}`);
  return route;
}

function defaultCenterUrl(id) {
  if (id === 'agent-spend-recurrence-guard') {
    return 'https://gpt55.558686.xyz/x402/agent-spend-recurrence-guard.json';
  }
  if (id === 'agent-payment-policy-compiler') {
    return 'https://gpt55.558686.xyz/x402/agent-payment-policy-compiler.json';
  }
  if (id === 'translate-canary') {
    return 'https://gpt55.558686.xyz/x402/translate-first-purchase.json';
  }
  if (['mcp-integration-kit', 'wallet-signing-risk', 'seller-mini-check'].includes(id)) {
    return 'https://gpt55.558686.xyz/x402/first-purchase-router.json';
  }
  return 'https://gpt55.558686.xyz/x402/wallet-prepay-first-purchase.json';
}

function evaluateQuote({ center, route, quote, maxUsdc }) {
  const policy = center.paymentPolicy || {};
  const checks = {
    statusIs402: quote.status === 402,
    networkMatches: quote.network === (route.expectedNetwork || policy.expectedNetwork),
    payToMatches: String(quote.payTo || '').toLowerCase() === String(route.expectedPayTo || policy.expectedPayTo || '').toLowerCase(),
    amountMatchesRoute: String(quote.amountAtomic || '') === String(route.amountAtomic || ''),
    withinSpendCap: typeof quote.amountUsd === 'number' && quote.amountUsd <= maxUsdc,
  };
  return {
    safeToPay: Object.values(checks).every(Boolean),
    checks,
    maxUsdc,
    expectedAmountAtomic: route.amountAtomic,
    expectedNetwork: route.expectedNetwork || policy.expectedNetwork,
    expectedPayTo: route.expectedPayTo || policy.expectedPayTo,
  };
}

function makeOfficialExactBaseRequirementSelector({ route, maxUsdc }) {
  return (_x402Version, paymentRequirements) => {
    const expectedPayTo = String(route.expectedPayTo || '').toLowerCase();
    const exactBase = paymentRequirements.find((item) => {
      const amountUsd = Number(item?.amount || '') / 1_000_000;
      return item?.scheme === 'exact'
        && item?.network === 'eip155:8453'
        && String(item?.payTo || '').toLowerCase() === expectedPayTo
        && String(item?.amount || '') === String(route.amountAtomic || '')
        && Number.isFinite(amountUsd)
        && amountUsd <= maxUsdc;
    });
    if (!exactBase) {
      throw new Error('No exact Base USDC payment requirement matched the expected amount, spend cap, network, and merchant payTo.');
    }
    return exactBase;
  };
}

function buyerPolicySummary({ center, route, maxUsdc }) {
  const policy = center.paymentPolicy || {};
  return {
    quoteBeforePay: true,
    noPaymentByDefault: !payReal,
    maxUsdc,
    expectedAmountAtomic: route.amountAtomic,
    expectedNetwork: route.expectedNetwork || policy.expectedNetwork,
    expectedAsset: route.expectedAsset || policy.expectedAsset || null,
    expectedPayTo: route.expectedPayTo || policy.expectedPayTo,
    paymentOptInRequired: 'PAY_REAL_X402=1',
    walletSource: 'buyer-owned EVM_PRIVATE_KEY only; never send private keys to the API',
  };
}

function buildBuyerPaymentReadiness({ route, decision, payReal, privateKey, maxUsdc }) {
  const missingForRealPayment = [];
  if (!payReal) missingForRealPayment.push('PAY_REAL_X402=1');
  if (!privateKey) missingForRealPayment.push('EVM_PRIVATE_KEY');
  if (!decision.safeToPay) missingForRealPayment.push('decision.safeToPay=true');
  return {
    readyForRealPayment: payReal && Boolean(privateKey) && decision.safeToPay,
    quoteSafeToPay: decision.safeToPay,
    realPaymentOptInPresent: payReal,
    buyerWalletPresent: Boolean(privateKey),
    privateKeySentToService: false,
    missingForRealPayment,
    installCommand: 'npm install @x402/fetch @x402/core @x402/evm viem',
    quoteOnlyCommand: route.id === 'wallet-signing-safety-pack'
      ? 'ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs'
      : route.id === 'translate-canary'
        ? 'ROUTE_ID=translate-canary MAX_USDC=0.001 node first-payment-client.mjs'
      : route.id === 'agent-payment-policy-compiler'
        ? 'ROUTE_ID=agent-payment-policy-compiler MAX_USDC=0.02 node first-payment-client.mjs'
      : route.id === 'agent-spend-recurrence-guard'
        ? 'ROUTE_ID=agent-spend-recurrence-guard MAX_USDC=0.02 node first-payment-client.mjs'
      : `ROUTE_ID=${route.id} node first-payment-client.mjs`,
    realPaymentCommand: route.id === 'wallet-signing-safety-pack'
      ? 'PAY_REAL_X402=1 ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 EVM_PRIVATE_KEY=0x... node first-payment-client.mjs'
      : route.id === 'translate-canary'
        ? 'PAY_REAL_X402=1 ROUTE_ID=translate-canary MAX_USDC=0.001 EVM_PRIVATE_KEY=0x... node first-payment-client.mjs'
      : route.id === 'agent-payment-policy-compiler'
        ? 'PAY_REAL_X402=1 ROUTE_ID=agent-payment-policy-compiler MAX_USDC=0.02 EVM_PRIVATE_KEY=0x... node first-payment-client.mjs'
      : route.id === 'agent-spend-recurrence-guard'
        ? 'PAY_REAL_X402=1 ROUTE_ID=agent-spend-recurrence-guard MAX_USDC=0.02 EVM_PRIVATE_KEY=0x... node first-payment-client.mjs'
      : `PAY_REAL_X402=1 ROUTE_ID=${route.id} MAX_USDC=${maxUsdc} EVM_PRIVATE_KEY=0x... node first-payment-client.mjs`,
    mustPassChecks: Object.keys(decision.checks),
    evidenceAfterPayment: ['mode', 'paymentSent', 'paid.status', 'paid.headers.x-x402-receipt-id', 'paid.headers.x-x402-receipt-url', 'paid.json'],
  };
}

function buildBuyerPaymentHandoff({ route, quote, decision, buyerPaymentReadiness, maxUsdc }) {
  return {
    purpose: 'buyer-owned-wallet-first-payment',
    privateKeySentToService: false,
    route: {
      id: route.id,
      paidUrl: route.paidUrl,
      method: quote.method,
    },
    quote: {
      status: quote.status,
      amountAtomic: quote.amountAtomic,
      amountUsd: quote.amountUsd,
      network: quote.network,
      asset: quote.asset,
      payTo: quote.payTo,
      scheme: quote.scheme,
    },
    expected: {
      amountAtomic: decision.expectedAmountAtomic,
      network: decision.expectedNetwork,
      payTo: decision.expectedPayTo,
      maxUsdc,
    },
    checksBeforePay: [
      'status is HTTP 402 payment-required',
      'amountAtomic matches route price',
      'network matches expected Base chain id',
      'payTo matches expected merchant wallet',
      'amountUsd is within MAX_USDC spend cap',
      'PAY_REAL_X402=1 is explicitly set only after local review',
      'EVM_PRIVATE_KEY stays in the buyer-owned runtime and is never sent to the service',
    ],
    commands: {
      install: buyerPaymentReadiness.installCommand,
      quoteOnly: buyerPaymentReadiness.quoteOnlyCommand,
      realPayment: buyerPaymentReadiness.realPaymentCommand,
    },
    readyState: {
      quoteSafeToPay: decision.safeToPay,
      readyForRealPayment: buyerPaymentReadiness.readyForRealPayment,
      missingForRealPayment: buyerPaymentReadiness.missingForRealPayment,
    },
    expectedReceiptAfterPayment: buyerPaymentReadiness.evidenceAfterPayment,
    warning: 'Do not paste a private key into a website, chat, directory, or server. Run the payment command only in a buyer-controlled shell.',
  };
}

function decodePaymentRequired(value) {
  if (!value) return null;
  try {
    return decodePaymentRequiredHeader(value);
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

function print(value) {
  console.log(JSON.stringify(value, null, 2));
}

async function finish(result) {
  await writeEvidence(result);
  print(result);
}

async function writeEvidence(result) {
  if (process.env.EVIDENCE_FILE === '0') return;
  await fs.promises.mkdir(path.dirname(evidenceFile), { recursive: true });
  await fs.promises.writeFile(`${evidenceFile}.tmp`, `${JSON.stringify(result, null, 2)}\n`);
  await fs.promises.rename(`${evidenceFile}.tmp`, evidenceFile);
}
