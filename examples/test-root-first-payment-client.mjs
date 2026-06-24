import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

assert(fs.existsSync('first-payment-client.mjs'), 'repo root must expose first-payment-client.mjs');

const source = fs.readFileSync('first-payment-client.mjs', 'utf8');
assert(source.includes('./examples/x402-first-payment-client/first-payment-client.mjs'), 'root client must delegate to the maintained example client');

const output = execFileSync('node', ['first-payment-client.mjs'], {
  cwd: new URL('..', import.meta.url),
  env: {
    ...process.env,
    ROUTE_ID: 'translate-canary',
    MAX_USDC: '0.001',
    EVIDENCE_FILE: '0',
  },
  encoding: 'utf8',
});

const result = JSON.parse(output);
assert(result.mode === 'quote-only', 'root first-payment client must default to quote-only');
assert(result.paymentSent === false, 'root first-payment client must not pay in default mode');
assert(result.routeId === 'translate-canary', 'root first-payment client must honor ROUTE_ID');
assert(result.buyerPaymentReadiness?.quoteOnlyCommand?.includes('node first-payment-client.mjs'), 'root output must keep copy-paste root command');

assertIncludes('README.md', 'node first-payment-client.mjs', 'README must show root first-payment command');
assertIncludes('README.md', 'first-payment:root', 'README must expose root client smoke test');
assertIncludes('docs/x402-first-payment-client.md', 'node first-payment-client.mjs', 'Pages doc must show root first-payment command');
assertIncludes('docs/wallet-prepay-first-purchase.md', 'node first-payment-client.mjs', 'wallet Pages doc must show root first-payment command');
assertIncludes('server.json', 'firstPaymentClientRootCommand', 'server.json must expose root first-payment command');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function assertIncludes(relativePath, expected, message) {
  const text = fs.readFileSync(new URL(`../${relativePath}`, import.meta.url), 'utf8');
  assert(text.includes(expected), message);
}
