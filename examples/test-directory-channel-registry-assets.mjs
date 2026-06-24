import fs from 'node:fs';

const registry = JSON.parse(fs.readFileSync(new URL('../directory-channel-registry.json', import.meta.url), 'utf8'));
const channels = registry.channels || [];
const githubPages = channels.find((channel) => channel.id === 'github-pages');

assert(githubPages, 'github-pages channel must exist');
assertIncludes(githubPages.knownIssues, 'Pages can lag main service if examples/docs are not synced after server changes.', 'github-pages known issue must preserve sync warning');
assertIncludes(githubPages.ownedFixSurfaces, 'https://github.com/go165/gpt55-x402-gateway', 'github-pages must keep repository fix surface');

const checks = githubPages.healthChecks || [];
assert(checks.some((check) => check.url === 'https://go165.github.io/gpt55-x402-gateway/checkout-source-quality.html'), 'github-pages must check checkout source quality page');
assert(JSON.stringify(githubPages).includes('examples/checkout-source-quality'), 'github-pages channel must mention checkout source quality example');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function assertIncludes(values, expected, message) {
  assert(Array.isArray(values) && values.includes(expected), message);
}
