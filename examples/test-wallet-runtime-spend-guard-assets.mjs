import fs from 'node:fs';
import assert from 'node:assert/strict';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'docs/wallet-runtime-spend-guard.md',
  'server.json',
  'package.json',
  'directory-channel-registry.json',
  'examples/wallet-runtime-spend-guard/README.md',
  'examples/wallet-runtime-spend-guard/check-wallet-runtime-spend-guard.mjs'
];

for (const file of requiredFiles) assert(fs.existsSync(file), `missing ${file}`);

function assertIncludes(file, expected, message) {
  const text = fs.readFileSync(file, 'utf8');
  assert(text.includes(expected), message || `${file} missing ${expected}`);
}

assertIncludes('README.md', 'Wallet Runtime Spend Guard', 'root README names wallet runtime guard');
assertIncludes('README.md', 'examples/wallet-runtime-spend-guard', 'root README links wallet runtime example');
assertIncludes('README.md', '/v1/paid/wallet-runtime-spend-guard', 'root README links paid wallet runtime endpoint');
assertIncludes('docs/index.md', 'Wallet Runtime Spend Guard', 'Pages index names wallet runtime guard');
assertIncludes('docs/index.md', 'wallet-runtime-spend-guard.html', 'Pages index links wallet runtime page');
assertIncludes('docs/wallet-runtime-spend-guard.md', 'buyer-owned wallet', 'wallet runtime docs explain buyer-owned runtime');
assertIncludes('docs/wallet-runtime-spend-guard.md', 'runtimeGuardSnippet', 'wallet runtime docs name runtime guard snippet');
assertIncludes('docs/wallet-runtime-spend-guard.md', 'runtimePolicyPackage', 'wallet runtime docs name v2 runtime policy package');
assertIncludes('examples/wallet-runtime-spend-guard/README.md', 'does not use a private key', 'example README states no private key');
assertIncludes('examples/wallet-runtime-spend-guard/README.md', 'mcpGuardConfigJson', 'example README names copyable MCP guard JSON');
assertIncludes('examples/wallet-runtime-spend-guard/check-wallet-runtime-spend-guard.mjs', 'wallet-runtime-spend-guard.json', 'script loads live wallet runtime JSON');
assertIncludes('examples/wallet-runtime-spend-guard/check-wallet-runtime-spend-guard.mjs', '/v1/paid/wallet-runtime-spend-guard', 'script quotes paid wallet runtime endpoint');
assertIncludes('examples/wallet-runtime-spend-guard/check-wallet-runtime-spend-guard.mjs', 'v2PaidResultShapeAdvertised', 'script checks v2 paid result shape');
assertIncludes('docs/sitemap.xml', 'wallet-runtime-spend-guard.html', 'Pages sitemap includes wallet runtime page');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const provided = server._meta?.['io.modelcontextprotocol.registry/publisher-provided'] || {};
assert(provided.walletRuntimeSpendGuard === 'https://gpt55.558686.xyz/x402/wallet-runtime-spend-guard', 'server.json exposes wallet runtime page');
assert(provided.walletRuntimeSpendGuardPaidEndpoint === 'https://gpt55.558686.xyz/v1/paid/wallet-runtime-spend-guard', 'server.json exposes wallet runtime paid alias');
assert(provided.walletRuntimeSpendGuardGithubExamples?.includes('examples/wallet-runtime-spend-guard'), 'server.json exposes wallet runtime examples');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['wallet-runtime:quote'] === 'node examples/wallet-runtime-spend-guard/check-wallet-runtime-spend-guard.mjs', 'package has wallet runtime quote command');
assert(pkg.scripts['wallet-runtime:assets:test'] === 'node examples/test-wallet-runtime-spend-guard-assets.mjs', 'package has wallet runtime asset test');
assertIncludes('directory-channel-registry.json', 'Wallet Runtime Spend Guard', 'directory registry tracks wallet runtime guard');
assertIncludes('directory-channel-registry.json', 'runtimePolicyPackage', 'directory registry tracks wallet runtime v2 output');

console.log(JSON.stringify({ ok: true, checked: 'wallet-runtime-spend-guard-assets' }, null, 2));
