import fs from 'node:fs';

const outputJson = 'docs/channel-submission-pack/public-channel-maintenance-ledger.json';
const outputMd = 'docs/channel-submission-pack/public-channel-maintenance-ledger.md';
const registry = JSON.parse(fs.readFileSync('directory-channel-registry.json', 'utf8'));
const rows = fs.readFileSync('logs/directory-submissions.jsonl', 'utf8').trim().split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
const latestFourProjectSubmission = rows.findLast((row) => row.projects?.some((project) => project.id === 'x402-key-url-tools'));

if (!latestFourProjectSubmission) throw new Error('missing four-project directory submission log row');

const split = registry.standaloneProjects;
const ledger = {
  schemaVersion: '2026-07-03.public-channel-maintenance-ledger.v1',
  generatedAt: '2026-07-03T15:55:00+08:00',
  purpose: 'Maintenance ledger for public external channel submissions covering the five Beijing x402 projects: the older main GPT55 model gateway plus four split projects.',
  sourceOfTruth: {
    registry: 'directory-channel-registry.json',
    routeSubmissionLog: 'logs/directory-submissions.jsonl',
    submissionPack: 'docs/channel-submission-pack/submission-pack.json',
    executionPack: 'docs/channel-submission-pack/x402-split-projects-execution-pack.md',
    promotionIndex: 'docs/channel-submission-pack/558686-promotion-index.md',
  },
  scope: {
    projectCount: 5,
    splitRouteCount: latestFourProjectSubmission.projects.reduce((sum, project) => sum + project.routeCount, 0),
    domains: ['gpt55.558686.xyz', 'x402-utils.558686.xyz', 'x402-wallet.558686.xyz', 'x402-seller.558686.xyz', 'x402-key.558686.xyz'],
    projects: [
      { id: 'gpt55-main-model-gateway', title: 'GPT55 x402 Agent Tools', baseUrl: 'https://gpt55.558686.xyz', role: 'older-main-model-project' },
      ...latestFourProjectSubmission.projects,
    ],
  },
  mainModelProject: mainModelProject(),
  staleInformationCorrections: staleInformationCorrections(),
  channels: {
    x402scan: {
      publicChannel: true,
      channelName: 'x402scan Add Your API',
      submissionUrl: 'https://www.x402scan.com/resources/register',
      latestSubmissionAt: '2026-07-03T15:27:37+08:00',
      status: 'indexed_public_detail_pages_active',
      projects: {
        utilityTools: projectX402scan(split.utilityTools),
        walletTools: projectX402scan(split.walletTools),
        sellerGrowth: projectX402scan(split.sellerGrowth),
        keyUrlTools: projectX402scan(split.keyUrlTools),
      },
      maintenance: maintenance('Re-run Add Your API for a domain after route count, OpenAPI, pricing, homepage positioning, payment address, or contact metadata changes.'),
    },
    '402index': {
      publicChannel: true,
      channelName: '402index',
      submissionUrl: latestFourProjectSubmission.channels.index402.endpoint,
      latestSubmissionAt: latestFourProjectSubmission.ts,
      status: 'submitted_or_already_accepted',
      acceptedRouteCount: latestFourProjectSubmission.channels.index402.okCount + latestFourProjectSubmission.channels.index402.skippedCount,
      latestRetry: 'api-codex-key-pack-500 accepted with HTTP 201 after earlier timeout',
      maintenance: maintenance('Re-run scripts/submit-split-projects-channels.mjs after adding, removing, repricing, or renaming any paid route.'),
    },
    x402scout: {
      publicChannel: true,
      channelName: 'x402scout',
      submissionUrl: latestFourProjectSubmission.channels.x402scout.endpoint,
      discoveryUrl: 'https://x402scout.com/.well-known/x402-discovery',
      latestSubmissionAt: latestFourProjectSubmission.ts,
      status: 'discovered_or_already_accepted',
      discoveryMatchCount: latestFourProjectSubmission.channels.x402scout.discoveryAfter.matchCount,
      maintenance: maintenance('Re-run scripts/submit-split-projects-channels.mjs and verify discoveryMatchCount after route or domain changes.'),
    },
  },
  evidence: {
    noSecretsStored: true,
    noPaymentHeadersStored: true,
    noPaidExternalSubmissionThisPass: true,
    selfPaymentsAreEvidenceOnly: true,
    note: 'This ledger stores public URLs, channel status, route counts, and maintenance instructions only.',
  },
};

fs.writeFileSync(outputJson, `${JSON.stringify(ledger, null, 2)}\n`);
fs.writeFileSync(outputMd, renderMarkdown(ledger));
console.log(`wrote ${outputJson} and ${outputMd}`);

function projectX402scan(project) {
  const entry = project.latestX402scanMetadataRefresh || project.latestX402scanRegistration;
  return {
    domain: new URL(project.baseUrl).host,
    serverUrl: entry.x402scanServerUrl,
    result: entry.latestExternalWrite?.result || entry.result,
    resourceCount: entry.resourcesRegistered || Number(String(entry.result || '').match(/registered_(\d+)_of/)?.[1] || project.routeCount || 0),
    tryPonchoMerchantUrl: entry.tryPonchoMerchantUrl,
  };
}

function mainModelProject() {
  return {
    id: 'gpt55-main-model-gateway',
    domain: 'gpt55.558686.xyz',
    canonicalPublicUrl: registry.service.unifiedServiceHub,
    canonicalMachineUrl: registry.service.unifiedServiceHubJson,
    publicAssets: {
      homepage: registry.service.publicBaseUrl,
      serviceHub: registry.service.unifiedServiceHub,
      serviceJson: registry.service.unifiedServiceHubJson,
      x402: 'https://gpt55.558686.xyz/.well-known/x402',
      openapi: 'https://gpt55.558686.xyz/openapi.json',
      serverJson: 'https://gpt55.558686.xyz/server.json',
      llms: 'https://gpt55.558686.xyz/llms.txt',
      pricing: 'https://gpt55.558686.xyz/pricing.json',
      directoryListing: 'https://gpt55.558686.xyz/directory-listing.json',
    },
    publicChannels: {
      'github-repository': channel('GitHub repository', registry.service.githubRepository, 'current', 'Search result and registry source. Keep README in sync with canonical service hub and five-project public-channel ledger.'),
      agenstry: channel('Agenstry', 'https://agenstry.com/agents/gpt55.558686.xyz', 'current', 'Search result shows live agent card data. Recheck after major agent-card, pricing, or skills changes.'),
      'claude-marketplaces': channel('Claude Marketplaces / MCP Servers', 'https://claudemarketplaces.com/mcp/xyz.558686.gpt55/token-gateway', 'needs_refresh', 'Search result still says 64 MCP tools in places; update/request refresh to 100 MCP tools and current service hub copy.'),
      x402gle: channel('x402gle', 'https://x402gle.com/servers/gpt55.558686.xyz', 'monitor', 'Registry records reachable server page but platform-controlled recrawl state. Monitor after material x402 discovery updates.'),
      '402index-main': channel('402index main listing', 'https://402index.io/service/7cfa7b78-c02e-46a6-b1ea-74b8a448cda4', 'indexed_public', 'Registry records public service page for the main model gateway. Refresh after route/pricing changes.'),
      'awesome-x402-pr': channel('Rug-Munch awesome-x402 PR #3', 'https://github.com/Rug-Munch-Media-LLC/awesome-x402/pull/3', 'open_pr', 'Search result shows renamed GPT55 x402 Agent Tools copy. If still open, update PR body/comments only with current canonical assets.'),
      'awesome-agentic-commerce-pr': channel('awesome-agentic-commerce PR #22', 'https://github.com/damoahdominic/awesome-agentic-commerce/pull/22', 'open_pr', 'Search result shows renamed GPT55 x402 Agent Tools copy. Keep current canonical discovery/listing links in any follow-up.'),
      'gold-402-pr': channel('gold-402 PR #12', 'https://github.com/Haustorium12/gold-402/pull/12', 'open_pr', 'Search result still uses older GPT-5.5 x402 Low Cost Agent Tools wording. Needs refresh if maintained.'),
      'xpaysh-awesome-x402': channel('xpaysh awesome-x402', 'https://github.com/xpaysh/awesome-x402', 'current', 'Search result shows public listing for GPT55 x402 Wallet Safety and Merchant Readiness. Recheck before changing positioning.'),
      pulsemcp: channel('PulseMCP', 'https://www.pulsemcp.com/servers/go165-token-gateway', 'monitor', 'Registry records public page. Monitor after MCP/server.json changes.'),
      mcpservers: channel('mcpservers.org / Awesome MCP Servers', 'https://mcpservers.org/es/servers/go165/gpt55-x402-gateway', 'monitor', 'Registry records public page. Search/index language may vary; keep server.json canonical.'),
      'github-pages': channel('GitHub Pages', registry.service.githubPages, 'current', 'Owned public page. Update together with repository assets.'),
    },
    searchEvidence: {
      query: 'gpt55 558686 x402 and gpt55.558686.xyz x402 MCP agent',
      collectedAt: '2026-07-03T16:05:00+08:00',
      source: 'agent-reach Exa web search',
    },
  };
}

function channel(name, url, maintenanceStatus, note) {
  return { name, url, maintenanceStatus, note };
}

function staleInformationCorrections() {
  return [
    { from: 'GPT-5.5 x402 API Gateway', to: 'GPT55 x402 Agent Tools or GPT55 x402 Token Gateway, depending on channel context', action: 'Use current canonical service hub and avoid old-only gateway wording in future updates.' },
    { from: '64 tools', to: '100 MCP tools where the main gateway MCP facade is described', action: 'Claude Marketplaces style listings should be refreshed or annotated if the channel permits updates.' },
    { from: 'three Beijing split projects only', to: 'five Beijing x402 projects: main model gateway plus utils, wallet, seller, and key-url packs', action: 'Use this ledger as the shared public-channel maintenance source.' },
    { from: 'key-url project pending x402scan listing', to: 'x402-key.558686.xyz x402scan detail page active with 6 resources', action: 'Use https://www.x402scan.com/server/8e083977-59a3-4090-b96c-c34145233105 for public channel references.' },
  ];
}

function maintenance(primary) {
  return {
    updateWhen: [
      primary,
      'Update this ledger, directory-channel-registry.json, submission-pack.json, priority-execution-queue.json, and x402-split-projects-execution-pack.md after any channel refresh.',
      'Do not store private keys, full API keys, payment-required headers, cookies, mailbox codes, or bearer tokens in public channel records.',
    ],
    verification: [
      'Run node scripts/test-public-channel-maintenance-ledger.mjs.',
      'Run node scripts/test-key-url-channel-records.mjs.',
      'Read back public channel detail pages or discovery counts before reporting completion.',
    ],
  };
}

function renderMarkdown(value) {
  const x402scanRows = Object.entries(value.channels.x402scan.projects)
    .map(([id, project]) => `| ${id} | ${project.domain} | ${project.resourceCount} | ${project.result} | ${project.serverUrl} |`)
    .join('\n');
  const mainRows = Object.entries(value.mainModelProject.publicChannels)
    .map(([id, item]) => `| ${id} | ${item.name} | ${item.maintenanceStatus} | ${item.url} |`)
    .join('\n');
  const correctionRows = value.staleInformationCorrections
    .map((item) => `| ${item.from} | ${item.to} | ${item.action} |`)
    .join('\n');
  return `# Public Channel Maintenance Ledger\n\nLast updated: ${value.generatedAt}\n\nThis ledger records public external channel links for the five Beijing x402 projects: the older main model project \`gpt55.558686.xyz\` plus the four split projects. No secrets, payment headers, private keys, cookies, mailbox codes, or bearer tokens are stored here.\n\n## Scope\n\n- Projects: ${value.scope.projectCount}\n- Split routes: ${value.scope.splitRouteCount} routes\n- Domains: ${value.scope.domains.join(', ')}\n- Canonical main model public URL: ${value.mainModelProject.canonicalPublicUrl}\n\n## Main Model Project Public Channels\n\n| ID | Channel | Status | URL |\n| --- | --- | --- | --- |\n${mainRows}\n\n## Split Project x402scan\n\nSubmission URL: ${value.channels.x402scan.submissionUrl}\n\n| Project | Domain | Resources | Result | Detail page |\n| --- | --- | ---: | --- | --- |\n${x402scanRows}\n\n## Split Project 402index\n\n- Submission URL: ${value.channels['402index'].submissionUrl}\n- Latest submission row: ${value.channels['402index'].latestSubmissionAt}\n- Accepted or unchanged route count: ${value.channels['402index'].acceptedRouteCount}\n- Note: ${value.channels['402index'].latestRetry}\n\n## Split Project x402scout\n\n- Submission URL: ${value.channels.x402scout.submissionUrl}\n- Discovery URL: ${value.channels.x402scout.discoveryUrl}\n- Latest discovery match count: ${value.channels.x402scout.discoveryMatchCount}\n\n## Stale Information Corrections\n\n| Old / stale information | Current information | Maintenance action |\n| --- | --- | --- |\n${correctionRows}\n\n## Maintenance Rules\n\n- Re-run external channel refresh after route count, OpenAPI, pricing, homepage positioning, payment address, support contact, or public asset changes.\n- Update this ledger together with \`directory-channel-registry.json\`, \`submission-pack.json\`, \`priority-execution-queue.json\`, and \`x402-split-projects-execution-pack.md\`.\n- No secrets or payment headers in channel records. Store only public URLs, channel states, route counts, and public evidence links.\n- Verification commands: \`node scripts/test-public-channel-maintenance-ledger.mjs\`, \`node scripts/test-key-url-channel-records.mjs\`, and public readback of changed channel pages.\n`;
}
