import fs from 'node:fs';
import assert from 'node:assert/strict';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'docs/defi-agent-gateway.md',
  'server.json',
  'package.json',
  'directory-channel-registry.json',
  'examples/defi-agent-gateway/README.md',
  'examples/defi-agent-gateway/check-defi-agent-gateway.mjs',
];

for (const file of requiredFiles) assert(fs.existsSync(file), `missing ${file}`);

function assertIncludes(file, expected, message) {
  const text = fs.readFileSync(file, 'utf8');
  assert(text.includes(expected), message || `${file} missing ${expected}`);
}

assertIncludes('README.md', 'DeFi Agent Gateway', 'root README names DeFi gateway');
assertIncludes('README.md', 'examples/defi-agent-gateway', 'root README links DeFi example');
assertIncludes('README.md', '/x402/defi-agent-gateway', 'root README links live DeFi gateway');
assertIncludes('docs/index.md', 'DeFi Agent Gateway', 'Pages index names DeFi gateway');
assertIncludes('docs/index.md', 'defi-agent-gateway.html', 'Pages index links DeFi page');
assertIncludes('docs/defi-agent-gateway.md', 'MEV protection', 'DeFi docs name MEV use case');
assertIncludes('docs/defi-agent-gateway.md', 'repeatPurchaseContract', 'DeFi docs name repeat purchase contract');
assertIncludes('docs/defi-agent-gateway.md', '0x1f0130669ca6fd02e025a984cc038f139df19a2f', 'DeFi docs contain payTo');
assertIncludes('examples/defi-agent-gateway/README.md', 'does not use a private key', 'example README states no private key');
assertIncludes('examples/defi-agent-gateway/README.md', '10000', 'example README names amount');
assertIncludes('examples/defi-agent-gateway/check-defi-agent-gateway.mjs', 'defi-agent-gateway.json', 'script loads live gateway JSON');
assertIncludes('examples/defi-agent-gateway/check-defi-agent-gateway.mjs', 'paymentSent: false', 'script is quote-only');
assertIncludes('examples/defi-agent-gateway/check-defi-agent-gateway.mjs', 'firstPurchaseReady', 'script checks first purchase handoff');
assertIncludes('examples/defi-agent-gateway/check-defi-agent-gateway.mjs', 'paymentHandoffReady', 'script checks payment handoff policy');
assertIncludes('examples/defi-agent-gateway/check-defi-agent-gateway.mjs', 'failureRecoveryReady', 'script checks failure recovery handoff');
assertIncludes('examples/defi-agent-gateway/check-defi-agent-gateway.mjs', 'repeatContractsAdvertised', 'script checks repeat contract fields');
assertIncludes('examples/defi-agent-gateway/README.md', 'First purchase handoff', 'example README explains first purchase handoff');
assertIncludes('docs/defi-agent-gateway.md', 'First Purchase Handoff', 'DeFi docs explain first purchase handoff');
assertIncludes('docs/defi-agent-gateway.md', 'payment failure doctor', 'DeFi docs link payment failure recovery');
assertIncludes('docs/sitemap.xml', 'defi-agent-gateway.html', 'Pages sitemap includes DeFi gateway page');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const provided = server._meta?.['io.modelcontextprotocol.registry/publisher-provided'] || {};
assert(provided.defiAgentGateway === 'https://gpt55.558686.xyz/x402/defi-agent-gateway', 'server.json exposes DeFi gateway page');
assert(provided.defiAgentGatewayJson === 'https://gpt55.558686.xyz/x402/defi-agent-gateway.json', 'server.json exposes DeFi gateway JSON');
assert(provided.defiAgentGatewayGithubExamples?.includes('examples/defi-agent-gateway'), 'server.json exposes DeFi examples');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['defi-gateway:quote'] === 'node examples/defi-agent-gateway/check-defi-agent-gateway.mjs', 'package has DeFi quote command');
assert(pkg.scripts['defi-gateway:assets:test'] === 'node examples/test-defi-agent-gateway-assets.mjs', 'package has DeFi asset test');

assertIncludes('directory-channel-registry.json', 'defi-agent-gateway.html', 'directory registry tracks DeFi Pages brief');
assertIncludes('directory-channel-registry.json', 'mev-protection-scanner', 'directory registry tracks DeFi tools');

console.log(JSON.stringify({ ok: true, checked: 'defi-agent-gateway-assets' }, null, 2));
