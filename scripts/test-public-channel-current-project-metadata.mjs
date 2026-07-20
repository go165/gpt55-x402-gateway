import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(path, 'utf8');
const readme = read('README.md');
const pagesHome = read('docs/index.html');
const server = JSON.parse(read('server.json'));
const registry = JSON.parse(read('directory-channel-registry.json'));
const index402Submitter = read('submit-402index.js');
const ledgerWriter = read('scripts/write-public-channel-maintenance-ledger.mjs');

for (const value of [readme, pagesHome]) {
  assert.doesNotMatch(value, /required buyer jump page[^\n]*sub2api\.558686\.xyz/i);
  assert.match(value, /GPT-5\.6 Luna Standard/i);
  assert.match(value, /\$11\.1112[\s\S]{0,160}(?:Key Pack 100|\$100)/i);
  assert.match(value, /https:\/\/gpt55\.558686\.xyz\/x402\/service/);
}

assert.equal(server.name, 'gpt55-model-gateway');
assert.equal(server.title, 'GPT55 Model Gateway');
assert.equal(server.version, '2026.07.01-split');
assert.match(server.description, /GPT-5\.6 Luna Standard/);
assert.equal(server.primaryCommercialOffer?.routeId, 'api-codex-key-pack-100');
assert.equal(server.primaryCommercialOffer?.price, '$11.1112');
assert.equal(server.tools.length, 32);
assert.match(readme, /32 MCP tools/);
assert.doesNotMatch(readme, /100 MCP tools/);

assert.equal(registry.service.name, 'GPT55 Model Gateway');
assert.equal(registry.service.currentCommercialPath?.primaryRouteId, 'api-codex-key-pack-100');
assert.equal(registry.service.currentCommercialPath?.price, '$11.1112');

assert.match(index402Submitter, /path: '\/v1\/tools\/x402-mcp-integration-kit'/);
assert.match(index402Submitter, /name: 'GPT55 x402 MCP Integration Kit'/);
assert.match(index402Submitter, /httpMethod: 'POST'/);
assert.match(index402Submitter, /Deterministic MCP and x402 buyer onboarding package/);
assert.doesNotMatch(index402Submitter, /name: 'GPT-5\.5 x402 MCP Integration Kit'/);

assert.match(ledgerWriter, /32 MCP tools/);
assert.doesNotMatch(ledgerWriter, /to: '100 MCP tools|refresh to 100 MCP tools/);

console.log('public channel current project metadata ok');
