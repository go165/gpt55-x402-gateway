import assert from 'node:assert/strict';
import fs from 'node:fs';

const jsonPath = 'docs/channel-submission-pack/public-channel-maintenance-ledger.json';
const mdPath = 'docs/channel-submission-pack/public-channel-maintenance-ledger.md';

assert.ok(fs.existsSync(jsonPath), 'machine-readable public channel maintenance ledger must exist');
assert.ok(fs.existsSync(mdPath), 'human-readable public channel maintenance ledger must exist');

const ledger = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
assert.equal(ledger.schemaVersion, '2026-07-03.public-channel-maintenance-ledger.v1');
assert.equal(ledger.sourceOfTruth.promotionIndex, 'docs/channel-submission-pack/558686-promotion-index.md');
assert.equal(ledger.scope.projectCount, 5);
assert.equal(ledger.scope.splitRouteCount, 37);
assert.deepEqual(ledger.scope.domains, [
  'gpt55.558686.xyz',
  'x402-utils.558686.xyz',
  'x402-wallet.558686.xyz',
  'x402-seller.558686.xyz',
  'x402-key.558686.xyz',
]);

for (const id of ['x402scan', '402index', 'x402scout']) {
  assert.ok(ledger.channels[id], `missing channel ${id}`);
  assert.equal(ledger.channels[id].publicChannel, true, `${id} must be marked public`);
  assert.ok(ledger.channels[id].latestSubmissionAt, `${id} missing latestSubmissionAt`);
  assert.ok(ledger.channels[id].maintenance.updateWhen.length >= 2, `${id} missing maintenance triggers`);
}

assert.equal(ledger.channels.x402scan.projects.keyUrlTools.serverUrl, 'https://www.x402scan.com/server/8e083977-59a3-4090-b96c-c34145233105');
assert.equal(ledger.channels.x402scan.projects.keyUrlTools.result, 'successfully_registered_6_of_6_resources');
assert.equal(ledger.channels.x402scan.projects.utilityTools.resourceCount, 14);
assert.equal(ledger.channels.x402scan.projects.walletTools.resourceCount, 8);
assert.equal(ledger.channels.x402scan.projects.sellerGrowth.resourceCount, 9);
assert.equal(ledger.channels.x402scan.projects.keyUrlTools.resourceCount, 6);
assert.equal(ledger.channels['402index'].acceptedRouteCount, 37);
assert.equal(ledger.channels.x402scout.discoveryMatchCount, 37);
assert.ok(ledger.mainModelProject, 'ledger must include the older main model project');
assert.equal(ledger.mainModelProject.domain, 'gpt55.558686.xyz');
assert.equal(ledger.mainModelProject.canonicalPublicUrl, 'https://gpt55.558686.xyz/x402/service');
for (const id of ['github-repository', 'agenstry', 'a2a-registry-agent', 'claude-marketplaces', 'lobehub', 'x402gle', '402index-main', 'awesome-x402-pr', 'awesome-agentic-commerce-pr', 'gold-402-pr', 'xpaysh-awesome-x402', 'namixai-awesome-x402', 'dario933-awesome-x402', 'apihub-current', 'apihub-stale-external']) {
  assert.ok(ledger.mainModelProject.publicChannels[id], `missing main model public channel ${id}`);
  assert.ok(ledger.mainModelProject.publicChannels[id].url, `${id} missing url`);
  assert.match(ledger.mainModelProject.publicChannels[id].maintenanceStatus, /current|needs_refresh|source_fixed_registry_cache_pending|monitor|open_pr|closed_public_record|indexed_public|fork_mirror_indexed|stale_public_cache|stale_public_cache_not_updated/);
}
assert.equal(ledger.mainModelProject.publicChannels['a2a-registry-agent'].url, 'https://a2aregistry.org/agents/5acf7371-c956-40d3-ae37-ea7e0f7d42bb');
assert.equal(ledger.mainModelProject.publicChannels['a2a-registry-agent'].apiUrl, 'https://a2aregistry.org/api/agents/5acf7371-c956-40d3-ae37-ea7e0f7d42bb');
assert.equal(ledger.mainModelProject.publicChannels['a2a-registry-agent'].agentId, '5acf7371-c956-40d3-ae37-ea7e0f7d42bb');
assert.equal(ledger.mainModelProject.publicChannels['a2a-registry-agent'].isHealthy, true);
assert.equal(ledger.mainModelProject.publicChannels['a2a-registry-agent'].maintenanceStatus, 'source_fixed_registry_cache_pending');
assert.equal(ledger.mainModelProject.publicChannels['a2a-registry-agent'].sourceAgentCardStatus, 'current');
assert.equal(ledger.mainModelProject.publicChannels['a2a-registry-agent'].sourceAgentCardPrices.compact, '$0.0001');
assert.equal(ledger.mainModelProject.publicChannels['a2a-registry-agent'].sourceAgentCardPrices.long, '$0.002134');
assert.equal(ledger.mainModelProject.publicChannels['a2a-registry-agent'].sourceAgentCardPrices.max, '$0.066667');
assert.match(ledger.mainModelProject.publicChannels['a2a-registry-agent'].registryRefreshAttempt.result, /HTTP 409/);
assert.ok(ledger.mainModelProject.publicChannels['a2a-registry-agent'].staleFields.some((field) => field.includes('cached description') && field.includes('$0.110876')));
assert.equal(ledger.mainModelProject.publicChannels['gold-402-pr'].state, 'CLOSED');
assert.equal(ledger.mainModelProject.publicChannels['gold-402-pr'].maintenanceStatus, 'closed_public_record');
assert.equal(ledger.mainModelProject.publicChannels['awesome-x402-pr'].lastExternalRefreshAt, '2026-07-03T09:05:59Z');
assert.equal(ledger.mainModelProject.publicChannels['awesome-agentic-commerce-pr'].lastExternalRefreshAt, '2026-07-03T09:06:01Z');
assert.ok(ledger.mainModelProject.publicChannels['quillhash-web3-security-tools-pr'], 'missing Quillhash Web3 Security Tools PR public channel');
assert.equal(
  ledger.mainModelProject.publicChannels['quillhash-web3-security-tools-pr'].url,
  'https://github.com/Quillhash/Web3-Security-Tools/pull/11',
);
assert.equal(ledger.mainModelProject.publicChannels['quillhash-web3-security-tools-pr'].maintenanceStatus, 'open_pr');
assert.equal(ledger.mainModelProject.publicChannels['quillhash-web3-security-tools-pr'].state, 'OPEN');
assert.equal(ledger.mainModelProject.publicChannels['quillhash-web3-security-tools-pr'].lastExternalRefreshAt, '2026-07-03T09:06:03Z');
assert.equal(ledger.mainModelProject.publicChannels.lobehub.url, 'https://lobehub.com/mcp/go165-gpt55-x402-gateway');
assert.equal(ledger.mainModelProject.publicChannels.lobehub.maintenanceStatus, 'indexed_public');
assert.ok(ledger.mainModelProject.publicChannels.lobehub.readbackEvidence.includes('server.json'));
assert.equal(ledger.mainModelProject.publicChannels['apihub-current'].url, 'https://apihub.io/marketplace/gpt55-x402-agent-tools');
assert.equal(ledger.mainModelProject.publicChannels['apihub-current'].maintenanceStatus, 'indexed_public');
assert.equal(ledger.mainModelProject.publicChannels['apihub-stale-external'].url, 'https://apihub.io/marketplace/external/x402_55877d4aef1a');
assert.equal(ledger.mainModelProject.publicChannels['apihub-stale-external'].maintenanceStatus, 'stale_public_cache_not_updated');
assert.match(ledger.mainModelProject.publicChannels['apihub-stale-external'].note, /still old/);
assert.match(ledger.mainModelProject.publicChannels['apihub-stale-external'].updateAttempt.result, /dashboard Services does not list this external record as editable/);
assert.ok(ledger.mainModelProject.publicChannels['apihub-stale-external'].staleFields.some((field) => field.includes('14 endpoint')));
assert.equal(ledger.mainModelProject.publicChannels['namixai-awesome-x402'].maintenanceStatus, 'fork_mirror_indexed');
assert.equal(ledger.mainModelProject.publicChannels['dario933-awesome-x402'].maintenanceStatus, 'fork_mirror_indexed');
assert.equal(ledger.mainModelProject.searchEvidence.googleAttempt.query, 'gpt55 558686');
assert.equal(ledger.mainModelProject.searchEvidence.googleAttempt.numRequested, 100);
assert.equal(ledger.mainModelProject.searchEvidence.googleAttempt.status, 'blocked_by_google_js_challenge');
assert.equal(ledger.mainModelProject.searchEvidence.fallbackSearch.source, 'agent-reach Exa web_search_exa');
assert.equal(ledger.mainModelProject.searchEvidence.fallbackSearch.numRequestedPerQuery, 100);
assert.ok(ledger.mainModelProject.searchEvidence.screenedInPublicChannels.includes('a2a-registry-agent'));
assert.ok(ledger.mainModelProject.searchEvidence.screenedInPublicChannels.includes('lobehub'));
assert.ok(ledger.mainModelProject.searchEvidence.screenedInPublicChannels.includes('apihub-current'));
assert.ok(ledger.mainModelProject.searchEvidence.screenedInPublicChannels.includes('apihub-stale-external'));
assert.ok(ledger.mainModelProject.searchEvidence.screenedInPublicChannels.includes('namixai-awesome-x402'));
assert.ok(ledger.mainModelProject.searchEvidence.screenedInPublicChannels.includes('quillhash-web3-security-tools-pr'));
assert.ok(ledger.mainModelProject.searchEvidence.screenedOutExamples.some((item) => item.reason === 'unrelated_hex_color_558686'));
assert.ok(ledger.staleInformationCorrections.some((item) => item.from.includes('GPT-5.5 x402 API Gateway') && item.to.includes('GPT55 x402 Agent Tools')));
assert.ok(ledger.staleInformationCorrections.some((item) => item.from.includes('64 tools') && item.to.includes('100 MCP tools')));
assert.ok(ledger.staleInformationCorrections.some((item) => item.from.includes('APIHub external auto-index page')));
assert.ok(ledger.staleInformationCorrections.some((item) => item.from.includes('awesome-x402 fork mirrors')));
assert.equal(ledger.evidence.noSecretsStored, true);
assert.equal(ledger.evidence.noPaidExternalSubmissionThisPass, true);

const text = fs.readFileSync(mdPath, 'utf8');
for (const needle of [
  'x402-key.558686.xyz',
  'gpt55.558686.xyz',
  'Agenstry',
  'Claude Marketplaces',
  'https://www.x402scan.com/server/8e083977-59a3-4090-b96c-c34145233105',
  '37 routes',
  '402index',
  'x402scout',
  'stale information',
  'No secrets',
]) {
  assert.ok(text.includes(needle), `ledger markdown missing ${needle}`);
}

const promotionIndex = fs.readFileSync('docs/channel-submission-pack/558686-promotion-index.md', 'utf8');
for (const needle of [
  'public-channel-maintenance-ledger.md',
  'five Beijing x402 projects',
  'gpt55.558686.xyz',
  'x402-key.558686.xyz',
]) {
  assert.ok(promotionIndex.includes(needle), `promotion index missing shared ledger reference: ${needle}`);
}

for (const docPath of [
  'docs/channel-submission-pack/558686-approval-gate.md',
  'docs/channel-submission-pack/traffic-growth-approval-brief.md',
  'docs/channel-submission-pack/channel-readiness-audit-2026-07-02.md',
  'docs/channel-submission-pack/high-priority-channel-drafts.md',
  'docs/channel-submission-pack/x402-split-projects-execution-pack.md',
]) {
  const currentDoc = fs.readFileSync(docPath, 'utf8');
  assert.ok(currentDoc.includes('x402-key.558686.xyz'), `${docPath} must include current key-url split project status`);
  assert.ok(currentDoc.includes('public-channel-maintenance-ledger.md'), `${docPath} must point to the shared five-project ledger`);
}

const registry = JSON.parse(fs.readFileSync('directory-channel-registry.json', 'utf8'));
assert.ok(registry.recentUpdates.some((item) => (
  item.type === 'five-project-public-channel-maintenance-ledger'
  && item.ledger === 'docs/channel-submission-pack/public-channel-maintenance-ledger.json'
  && item.projectCount === 5
  && item.publicChannels?.includes('https://agenstry.com/agents/gpt55.558686.xyz')
  && item.publicChannels?.includes('https://a2aregistry.org/agents/5acf7371-c956-40d3-ae37-ea7e0f7d42bb')
  && item.publicChannels?.includes('https://lobehub.com/mcp/go165-gpt55-x402-gateway')
  && item.publicChannels?.includes('https://apihub.io/marketplace/gpt55-x402-agent-tools')
  && item.publicChannels?.includes('https://apihub.io/marketplace/external/x402_55877d4aef1a')
  && item.publicChannels?.includes('https://github.com/namixai/awesome-x402')
  && item.publicChannels?.includes('https://github.com/dario933/awesome-x402')
  && item.publicChannels?.includes('https://github.com/Quillhash/Web3-Security-Tools/pull/11')
  && item.searchEvidence?.googleAttempt?.status === 'blocked_by_google_js_challenge'
  && item.searchEvidence?.fallbackSearch?.source === 'agent-reach Exa web_search_exa'
  && item.channelReadbacks?.a2aRegistry?.agentId === '5acf7371-c956-40d3-ae37-ea7e0f7d42bb'
  && item.channelReadbacks?.a2aRegistry?.maintenanceStatus === 'source_fixed_registry_cache_pending'
  && item.channelReadbacks?.a2aRegistry?.sourceAgentCardStatus === 'current'
  && item.channelReadbacks?.lobehub?.maintenanceStatus === 'indexed_public'
  && item.channelReadbacks?.apiHubCurrent?.maintenanceStatus === 'indexed_public'
  && item.channelReadbacks?.apiHubStaleExternal?.maintenanceStatus === 'stale_public_cache_not_updated'
  && item.externalChannelRefreshes?.some((entry) => entry.url === 'https://github.com/Rug-Munch-Media-LLC/awesome-x402/pull/3' && entry.refreshedAt === '2026-07-03T09:05:59Z')
  && item.externalChannelRefreshes?.some((entry) => entry.url === 'https://github.com/Haustorium12/gold-402/pull/12' && entry.state === 'CLOSED')
  && item.staleInformationCorrections?.some((entry) => entry.includes('64 tools'))
)), 'registry recentUpdates missing five-project public channel maintenance ledger entry');

console.log('public channel maintenance ledger ok');
