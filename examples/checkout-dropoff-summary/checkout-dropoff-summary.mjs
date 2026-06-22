import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const defaultProducts = {
  walletSigningSafety: [
    '/v1/paid/wallet-signing-safety-pack',
    '/v1/tools/wallet-signing-safety-pack',
    '/v1/paid/evm-transaction-risk-decoder',
    '/v1/paid/eip712-signature-risk-decoder',
    '/approval-risk-auditor/entrypoints/audit_approvals/invoke',
  ],
  mcpIntegrationKit: ['/v1/tools/x402-mcp-integration-kit'],
  sellerMiniCheck: ['/v1/paid/x402-seller-mini-check'],
  growthPlan: ['/v1/paid/x402-growth-plan'],
  sellerIntel: ['/v1/paid/x402-seller-intel'],
  crawlerMonetizationKit: [
    '/v1/tools/x402-crawler-monetization-kit',
    '/v1/paid/x402-crawler-monetization-kit',
  ],
  translate: ['/v1/tools/translate'],
};

const monitorUserAgentPattern = /health|monitor|uptime|probe|indexer|observer|bot|crawler|spider|search|carbonmonitor|payai|nitrograph|x402station|ari-indexer|weft/i;

export function summarizeCheckoutDropoff(options = {}) {
  const accessLog = options.accessLog || process.env.ACCESS_LOG || 'logs/access.jsonl';
  const sinceHours = Number(options.sinceHours ?? process.env.CHECKOUT_DROPOFF_SINCE_HOURS ?? 24);
  const selfIps = new Set(options.selfIps ?? parseCsv(process.env.CHECKOUT_DROPOFF_SELF_IPS || '82.156.46.182,127.0.0.1,::1'));
  const sinceMs = Date.now() - sinceHours * 60 * 60 * 1000;
  const products = Object.fromEntries(Object.keys(defaultProducts).map((id) => [id, emptyProduct(id)]));
  const productByPath = new Map();
  let totalRows = 0;
  let parsedRows = 0;

  for (const [id, paths] of Object.entries(defaultProducts)) {
    for (const path of paths) productByPath.set(path, id);
  }

  const rows = fs.existsSync(accessLog)
    ? fs.readFileSync(accessLog, 'utf8').split(/\n/).filter(Boolean)
    : [];

  for (const line of rows) {
    totalRows++;
    let row;
    try {
      row = JSON.parse(line);
      parsedRows++;
    } catch {
      continue;
    }

    const ts = Date.parse(row.ts || '');
    if (!Number.isFinite(ts) || ts < sinceMs) continue;

    const productId = productByPath.get(eventPath(row));
    if (!productId) continue;

    const product = products[productId];
    const selfEvent = selfIps.has(String(row.ip || ''));
    const monitorEvent = isLikelyMonitor(row);
    const quote = isQuote(row);
    const paymentHeader = Boolean(row.hasPaymentHeader || row.paymentHeaderKind);
    const verifySuccess = row.event === 'x402_verify_success' || row.verified === true;
    const verifyInvalid = row.event === 'x402_verify_invalid' || row.verified === false && paymentHeader;
    const settleStart = row.event === 'x402_settle_start';
    const settleSuccess = row.event === 'x402_settle_success' || row.settled === true;
    const settleFailure = row.event === 'x402_settle_failure';

    product.hits++;
    product.firstSeenAt = minIso(product.firstSeenAt, row.ts);
    product.lastSeenAt = maxIso(product.lastSeenAt, row.ts);
    if (row.userAgent) bump(product.topUserAgentsMap, row.userAgent);
    if (row.ip) bump(product.topIpsMap, row.ip);

    if (quote) {
      product.quotes++;
      product.uniqueQuoteVisitorsSet.add(visitorKey(row));
      if (!selfEvent && !monitorEvent) product.buyerIntentQuotes++;
      if (monitorEvent) product.monitorQuotes++;
    }
    if (paymentHeader) product.hasPaymentHeader++;
    if (verifySuccess) product.verifySuccess++;
    if (verifyInvalid) product.verifyInvalid++;
    if (settleStart) product.settleStart++;
    if (settleSuccess) {
      product.settleSuccess++;
      product.settledUsd += Number(row.amountUsd || 0);
    }
    if (settleFailure) product.settleFailure++;
  }

  const publicProducts = Object.fromEntries(Object.entries(products).map(([id, product]) => {
    const item = publicProduct(product);
    item.diagnosis = diagnose(item);
    return [id, item];
  }));

  const topDropoff = Object.values(publicProducts)
    .filter((item) => item.quotes > 0 && item.settleSuccess === 0)
    .sort((a, b) => (b.buyerIntentQuotes - a.buyerIntentQuotes) || (b.quotes - a.quotes))[0] || null;

  return {
    generatedAt: new Date().toISOString(),
    accessLog,
    sinceHours,
    policy: 'Read-only checkout drop-off diagnosis. Quotes and probes are not revenue.',
    totalRows,
    parsedRows,
    products: publicProducts,
    topDropoff: topDropoff ? {
      productId: topDropoff.id,
      quotes: topDropoff.quotes,
      buyerIntentQuotes: topDropoff.buyerIntentQuotes,
      hasPaymentHeader: topDropoff.hasPaymentHeader,
      diagnosis: topDropoff.diagnosis,
    } : null,
    nextBestAction: nextBestAction(topDropoff),
  };
}

function emptyProduct(id) {
  return {
    id,
    hits: 0,
    quotes: 0,
    buyerIntentQuotes: 0,
    monitorQuotes: 0,
    uniqueQuoteVisitorsSet: new Set(),
    hasPaymentHeader: 0,
    verifySuccess: 0,
    verifyInvalid: 0,
    settleStart: 0,
    settleSuccess: 0,
    settleFailure: 0,
    settledUsd: 0,
    firstSeenAt: null,
    lastSeenAt: null,
    topUserAgentsMap: new Map(),
    topIpsMap: new Map(),
  };
}

function publicProduct(product) {
  return {
    id: product.id,
    hits: product.hits,
    quotes: product.quotes,
    buyerIntentQuotes: product.buyerIntentQuotes,
    monitorQuotes: product.monitorQuotes,
    uniqueQuoteVisitors: product.uniqueQuoteVisitorsSet.size,
    hasPaymentHeader: product.hasPaymentHeader,
    verifySuccess: product.verifySuccess,
    verifyInvalid: product.verifyInvalid,
    settleStart: product.settleStart,
    settleSuccess: product.settleSuccess,
    settleFailure: product.settleFailure,
    settledUsd: Number(product.settledUsd.toFixed(6)),
    quoteToPaymentHeaderRate: rate(product.hasPaymentHeader, product.quotes),
    paymentHeaderToSettleRate: rate(product.settleSuccess, product.hasPaymentHeader),
    firstSeenAt: product.firstSeenAt,
    lastSeenAt: product.lastSeenAt,
    topUserAgents: topEntries(product.topUserAgentsMap),
    topIps: topEntries(product.topIpsMap),
  };
}

function diagnose(product) {
  if (product.settleSuccess > 0) return 'settlement-working';
  if (product.hasPaymentHeader === 0 && product.quotes > 0) return 'quote-only-dropoff';
  if (product.verifyInvalid > 0) return 'payment-header-invalid';
  if (product.settleFailure > 0) return 'settlement-failure';
  if (product.quotes === 0) return 'no-checkout-signal';
  return 'needs-more-evidence';
}

function nextBestAction(topDropoff) {
  if (!topDropoff) return 'No checkout drop-off candidate in the selected window.';
  if (topDropoff.id === 'walletSigningSafety' && topDropoff.hasPaymentHeader === 0) {
    return 'Wallet safety has quote-only drop-off. Improve buyer-owned payment-client guidance from /x402/wallet-prepay-first-purchase before changing settlement code.';
  }
  if (topDropoff.hasPaymentHeader === 0) {
    return `${topDropoff.id} has quote-only drop-off. Make the first paid step and expected result shape clearer before debugging settlement.`;
  }
  return `${topDropoff.id} has payment headers but no settlement. Inspect verify and facilitator errors for that route.`;
}

function eventPath(row) {
  try {
    return new URL(row.path || row.url || '', 'https://example.invalid').pathname;
  } catch {
    return String(row.path || row.url || '').split('?')[0];
  }
}

function isQuote(row) {
  return row.event === 'x402_quote' || row.statusCode === 402;
}

function isLikelyMonitor(row) {
  return Boolean(row.isDiscoveryProbe || monitorUserAgentPattern.test(String(row.userAgent || '')));
}

function visitorKey(row) {
  return `${row.ip || 'unknown'}|${row.userAgent || 'unknown'}`;
}

function parseCsv(value) {
  return String(value).split(',').map((item) => item.trim()).filter(Boolean);
}

function bump(map, key) {
  map.set(key, (map.get(key) || 0) + 1);
}

function topEntries(map, limit = 5) {
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([value, count]) => ({ value, count }));
}

function rate(numerator, denominator) {
  if (!denominator) return 0;
  return Number((numerator / denominator).toFixed(6));
}

function minIso(current, candidate) {
  if (!candidate) return current;
  if (!current) return candidate;
  return Date.parse(candidate) < Date.parse(current) ? candidate : current;
}

function maxIso(current, candidate) {
  if (!candidate) return current;
  if (!current) return candidate;
  return Date.parse(candidate) > Date.parse(current) ? candidate : current;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(summarizeCheckoutDropoff(), null, 2));
}
