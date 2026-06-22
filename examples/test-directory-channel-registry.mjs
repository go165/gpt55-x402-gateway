import fs from 'node:fs';

const path = new URL('../directory-channel-registry.json', import.meta.url);
const registry = JSON.parse(fs.readFileSync(path, 'utf8'));

assert(registry.schemaVersion === '2026-06-22', 'registry schemaVersion must be current');
assert(registry.service.publicBaseUrl === 'https://gpt55.558686.xyz', 'registry must track the public service URL');
assert(registry.policy.noPaidRetestWithoutHuman === true, 'registry must mark paid retests as human-approved only');

const channels = new Map(registry.channels.map((channel) => [channel.id, channel]));
for (const id of ['x402gle', 'pulsemcp', 'mcpbench', 'mcptoplist', 'claude-marketplaces', 'github-pages', 'api-market', 'indexnow-main']) {
  assert(channels.has(id), `missing channel ${id}`);
}

const x402gle = channels.get('x402gle');
assert(x402gle.requiresPaidRetest === true, 'x402gle must be marked as paid retest gated');
assert(x402gle.knownIssues.some((issue) => issue.includes('a369e5cb-3158-4599-b0fd-e1321868629a')), 'x402gle resource issue must be recorded');
assert(x402gle.nextAction.includes('Do not run audition'), 'x402gle nextAction must prevent accidental paid audition');

const pulse = channels.get('pulsemcp');
assert(pulse.knownIssues.some((issue) => /API Key|Free Tier|1\.0\.0/i.test(issue)), 'PulseMCP old/wrong positioning must be recorded');

const githubPages = channels.get('github-pages');
assert(githubPages.controlledByUs === true, 'GitHub Pages must be marked as controlled by us');
assert(githubPages.healthChecks.some((check) => check.url.includes('go165.github.io')), 'GitHub Pages checks must include Pages URL');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
