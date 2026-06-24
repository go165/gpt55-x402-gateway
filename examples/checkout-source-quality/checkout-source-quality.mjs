import fs from 'node:fs';

const logPath = process.env.ACCESS_LOG || 'logs/access.jsonl';
const sinceHours = Number(process.env.SINCE_HOURS || '24');
const productFilter = process.env.PRODUCT || 'walletSigningSafety';
const now = Date.now();
const since = now - sinceHours * 3600 * 1000;

const products = {
  walletSigningSafety: ['/v1/paid/wallet-signing-safety-pack'],
  mcpIntegrationKit: ['/v1/tools/x402-mcp-integration-kit'],
  sellerMiniCheck: ['/v1/paid/x402-seller-mini-check'],
  growthPlan: ['/v1/paid/x402-growth-plan'],
  sellerIntel: ['/v1/paid/x402-seller-intel'],
  translate: ['/v1/tools/translate'],
};

const monitorUserAgentPattern = /health|monitor|uptime|probe|indexer|observer|bot|crawler|spider|search|carbonmonitor|payai|nitrograph|x402station|ari-indexer|mpp32|curl/i;
const defaultInternalIps = ['127.0.0.1', '::1', '82.156.46.182'];
const internalIps = new Set((process.env.INTERNAL_IPS || defaultInternalIps.join(',')).split(',').map((item) => item.trim()).filter(Boolean));

const selectedPaths = products[productFilter] || products.walletSigningSafety;
const rows = readRows(logPath).filter((row) => {
  const time = rowTime(row);
  const path = rowPath(row);
  return time >= since && selectedPaths.some((prefix) => path.startsWith(prefix));
});

const groups = new Map();
for (const row of rows) {
  const ip = rowValue(row, 'ip', 'remoteAddress', 'remote_addr');
  const userAgent = rowValue(row, 'userAgent', 'ua', 'user_agent');
  const key = `${ip}\t${userAgent}`;
  const group = groups.get(key) || {
    ip,
    userAgent,
    count: 0,
    buyerIntentQuotes: 0,
    monitorOrInternalQuotes: 0,
    paymentHeaders: 0,
    methods: {},
    statuses: {},
    paths: {},
    referers: {},
    firstSeenAt: rowTime(row),
    lastSeenAt: rowTime(row),
  };

  group.count += 1;
  group.firstSeenAt = Math.min(group.firstSeenAt, rowTime(row));
  group.lastSeenAt = Math.max(group.lastSeenAt, rowTime(row));
  group.paymentHeaders += hasPaymentHeader(row) ? 1 : 0;
  group.methods[rowValue(row, 'method') || 'unknown'] = (group.methods[rowValue(row, 'method') || 'unknown'] || 0) + 1;
  group.statuses[String(rowValue(row, 'statusCode', 'status') || 'unknown')] = (group.statuses[String(rowValue(row, 'statusCode', 'status') || 'unknown')] || 0) + 1;
  group.paths[rowPath(row)] = (group.paths[rowPath(row)] || 0) + 1;
  const referer = String(rowValue(row, 'referer', 'referrer') || '').slice(0, 180);
  if (referer) group.referers[referer] = (group.referers[referer] || 0) + 1;

  if (isMonitorOrInternal(ip, userAgent)) group.monitorOrInternalQuotes += 1;
  else group.buyerIntentQuotes += 1;

  groups.set(key, group);
}

const grouped = [...groups.values()].map((group) => ({
  class: isMonitorOrInternal(group.ip, group.userAgent) ? classifyMonitorOrInternal(group.ip, group.userAgent) : 'potential-buyer',
  ip: group.ip,
  userAgent: group.userAgent,
  count: group.count,
  buyerIntentQuotes: group.buyerIntentQuotes,
  monitorOrInternalQuotes: group.monitorOrInternalQuotes,
  paymentHeaders: group.paymentHeaders,
  methods: topEntries(group.methods),
  statuses: topEntries(group.statuses),
  paths: topEntries(group.paths, 3),
  referers: topEntries(group.referers, 3),
  firstSeenAt: new Date(group.firstSeenAt).toISOString(),
  lastSeenAt: new Date(group.lastSeenAt).toISOString(),
})).sort((a, b) => b.count - a.count);

const summary = {
  generatedAt: new Date().toISOString(),
  accessLog: logPath,
  sinceHours,
  product: productFilter,
  pathPrefixes: selectedPaths,
  totalQuotes: rows.length,
  potentialBuyerQuotes: grouped.reduce((sum, item) => sum + item.buyerIntentQuotes, 0),
  monitorOrInternalQuotes: grouped.reduce((sum, item) => sum + item.monitorOrInternalQuotes, 0),
  paymentHeaders: grouped.reduce((sum, item) => sum + item.paymentHeaders, 0),
  uniqueSources: grouped.length,
  topSources: grouped.slice(0, 20),
  nextAction: nextAction(grouped),
};

console.log(JSON.stringify(summary, null, 2));

function readRows(filename) {
  const text = fs.readFileSync(filename, 'utf8');
  return text.trim().split(/\n/).map((line) => {
    try {
      return JSON.parse(line);
    } catch {
      return null;
    }
  }).filter(Boolean);
}

function rowTime(row) {
  return new Date(row.time || row.ts || row.timestamp || 0).getTime();
}

function rowPath(row) {
  return String(row.path || row.url || row.route || '').split('#')[0];
}

function rowValue(row, ...keys) {
  for (const key of keys) {
    if (row[key] !== undefined && row[key] !== null && row[key] !== '') return row[key];
  }
  return '';
}

function hasPaymentHeader(row) {
  return Boolean(row.hasPaymentHeader || row.paymentHeader || row.paymentHeaderKind || row.xPayment || row.headers?.['x-payment']);
}

function isMonitorOrInternal(ip, userAgent) {
  return internalIps.has(String(ip || '')) || monitorUserAgentPattern.test(String(userAgent || ''));
}

function classifyMonitorOrInternal(ip, userAgent) {
  if (internalIps.has(String(ip || ''))) return 'internal';
  if (monitorUserAgentPattern.test(String(userAgent || ''))) return 'monitor-or-crawler';
  return 'potential-buyer';
}

function topEntries(object, limit = 5) {
  return Object.entries(object).sort((a, b) => b[1] - a[1]).slice(0, limit).map(([value, count]) => ({ value, count }));
}

function nextAction(sources) {
  const topPotential = sources.find((item) => item.class === 'potential-buyer');
  if (!topPotential) return 'Most quote volume is monitor/internal. Improve external buyer acquisition before more checkout copy changes.';
  if (topPotential.paymentHeaders === 0) return `Top potential buyer source is ${topPotential.ip} / ${topPotential.userAgent}; inspect its entry path and give that source a shorter buyer-owned payment route.`;
  return 'At least one potential buyer sent payment headers. Inspect verify/settle logs for failures before changing public copy.';
}
