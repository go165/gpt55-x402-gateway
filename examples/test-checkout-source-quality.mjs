import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';

const now = new Date().toISOString();
const file = path.join(tmpdir(), `checkout-source-quality-${Date.now()}.jsonl`);
const rows = [
  { time: now, path: '/v1/paid/wallet-signing-safety-pack', statusCode: 402, method: 'GET', ip: '203.0.113.10', userAgent: 'node' },
  { time: now, path: '/v1/paid/wallet-signing-safety-pack', statusCode: 402, method: 'GET', ip: '35.211.224.253', userAgent: 'ari-indexer/1.0' },
  { time: now, path: '/v1/paid/wallet-signing-safety-pack', statusCode: 402, method: 'GET', ip: '82.156.46.182', userAgent: 'node' },
  { time: now, path: '/v1/paid/wallet-signing-safety-pack', statusCode: 402, method: 'GET', ip: '203.0.113.11', userAgent: 'Mozilla/5.0', paymentHeaderKind: 'x-payment' },
];

fs.writeFileSync(file, `${rows.map((row) => JSON.stringify(row)).join('\n')}\n`);

const output = execFileSync('node', ['examples/checkout-source-quality/checkout-source-quality.mjs'], {
  cwd: new URL('..', import.meta.url),
  env: { ...process.env, ACCESS_LOG: file, PRODUCT: 'walletSigningSafety', SINCE_HOURS: '24' },
  encoding: 'utf8',
});

const result = JSON.parse(output);
assert(result.totalQuotes === 4, 'must count all matching quotes');
assert(result.potentialBuyerQuotes === 2, 'must classify non-monitor external sources as potential buyers');
assert(result.monitorOrInternalQuotes === 2, 'must classify monitor and internal sources');
assert(result.paymentHeaders === 1, 'must count payment header presence');
assert(result.topSources.some((source) => source.class === 'monitor-or-crawler'), 'must include monitor source class');
assert(result.topSources.some((source) => source.class === 'internal'), 'must include internal source class');

fs.unlinkSync(file);

const root = new URL('..', import.meta.url);
assertIncludes('README.md', 'examples/checkout-source-quality/', 'README must link checkout source quality example');
assertIncludes('docs/index.md', 'checkout-source-quality.html', 'Pages index must link checkout source quality brief');
assertIncludes('docs/sitemap.xml', 'checkout-source-quality.html', 'Pages sitemap must include checkout source quality brief');
assertIncludes('server.json', 'checkoutSourceQuality', 'server.json must expose checkout source quality channel');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function assertIncludes(relativePath, expected, message) {
  const text = fs.readFileSync(new URL(relativePath, root), 'utf8');
  assert(text.includes(expected), message);
}
