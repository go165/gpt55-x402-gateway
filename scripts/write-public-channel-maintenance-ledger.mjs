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
      'a2a-registry-agent': {
        ...channel('A2A Registry agent card', 'https://a2aregistry.org/agents/5acf7371-c956-40d3-ae37-ea7e0f7d42bb', 'source_fixed_registry_cache_pending', 'Google top-result public channel. Production source agent-card was refreshed to $0.0001/$0.002134/$0.066667 on 2026-07-03, but A2A Registry API readback still shows the older cached $0.110876/$0.523889 description. Repeat registration returns HTTP 409, so monitor or request platform re-fetch.'),
        apiUrl: 'https://a2aregistry.org/api/agents/5acf7371-c956-40d3-ae37-ea7e0f7d42bb',
        agentId: '5acf7371-c956-40d3-ae37-ea7e0f7d42bb',
        wellKnownURI: 'https://gpt55.558686.xyz/.well-known/agent-card.json',
        indexedName: 'Low-Price GPT-5.5 x402 API',
        updatedAt: '2026-07-03T09:12:02.967305Z',
        lastHealthCheck: '2026-07-03T09:12:02.751989Z',
        isHealthy: true,
        uptimePercentage: 90.56603773584906,
        avgResponseTimeMs: 4295,
        taskConformance: { category: '402', passed: false, checkedAt: '2026-07-02T17:28:50.280175Z', responseMs: 5318 },
        maintainerNote: 'Agent endpoint returns 402 Payment Required. Payment-gated agents should declare this in the agent card so clients know what credentials/payment to provide.',
        sourceAgentCardReadbackAt: '2026-07-03T17:21:55+08:00',
        sourceAgentCardStatus: 'current',
        sourceAgentCardPrices: { compact: '$0.0001', long: '$0.002134', max: '$0.066667' },
        registryRefreshAttempt: { attemptedAt: '2026-07-03T17:22:25+08:00', endpoint: 'POST https://a2aregistry.org/api/agents/register', result: 'HTTP 409 existing agent; no public re-fetch response body returned' },
        staleFields: [
          'A2A Registry cached description still advertises compact/long chat at $0.110876 and max-output at $0.523889',
          'A2A Registry cached description still says $0.110876 is about 200% of official token-cost estimate and roughly 0.5x cheaper',
          'registry task conformance is category 402 and passed=false; keep payment-required expectation explicit in agent metadata',
        ],
        nextAction: 'Monitor the A2A Registry API after its next crawler/health pass or request a platform re-fetch; do not resubmit a duplicate agent while registration returns HTTP 409.',
      },
      'claude-marketplaces': channel('Claude Marketplaces / MCP Servers', 'https://claudemarketplaces.com/mcp/xyz.558686.gpt55/token-gateway', 'needs_refresh', 'Search result still says 64 MCP tools in places; update/request refresh to 100 MCP tools and current service hub copy.'),
      lobehub: {
        ...channel('LobeHub MCP Servers', 'https://lobehub.com/mcp/go165-gpt55-x402-gateway', 'indexed_public', 'Google/Exa top-result public MCP directory. Readback on 2026-07-03 shows the page is indexed, references gpt55.558686.xyz, server.json, Cloud Service, install prompt, and Refresh Metadata; no direct manual listing edit path was used.'),
        readbackAt: '2026-07-03T18:03:00+08:00',
        readbackEvidence: ['GPT-5.5 x402 Gateway', 'gpt55.558686.xyz', 'Cloud Service', 'Refresh Metadata', 'server.json'],
        nextAction: 'Keep GitHub README, server.json, and public MCP/x402 docs synchronized; use the page refresh metadata action only when directory copy lags materially.',
      },
      x402gle: channel('x402gle', 'https://x402gle.com/servers/gpt55.558686.xyz', 'monitor', 'Registry records reachable server page but platform-controlled recrawl state. Monitor after material x402 discovery updates.'),
      '402index-main': channel('402index main listing', 'https://402index.io/service/7cfa7b78-c02e-46a6-b1ea-74b8a448cda4', 'indexed_public', 'Registry records public service page for the main model gateway. Refresh after route/pricing changes.'),
      'awesome-x402-pr': {
        ...channel('Rug-Munch awesome-x402 PR #3', 'https://github.com/Rug-Munch-Media-LLC/awesome-x402/pull/3', 'open_pr', 'External PR body refreshed with current service hub, 100 MCP tools wording, and five-project ledger link.'),
        state: 'OPEN',
        lastExternalRefreshAt: '2026-07-03T09:05:59Z',
      },
      'awesome-agentic-commerce-pr': {
        ...channel('awesome-agentic-commerce PR #22', 'https://github.com/damoahdominic/awesome-agentic-commerce/pull/22', 'open_pr', 'External PR body refreshed with current service hub, 100 MCP tools wording, and five-project ledger link.'),
        state: 'OPEN',
        lastExternalRefreshAt: '2026-07-03T09:06:01Z',
      },
      'gold-402-pr': {
        ...channel('gold-402 PR #12', 'https://github.com/Haustorium12/gold-402/pull/12', 'closed_public_record', 'GitHub readback shows this public PR is CLOSED and still contains older GPT-5.5 x402 Low Cost Agent Tools wording. Keep as historical public record; do not treat as an open maintenance target.'),
        state: 'CLOSED',
        updatedAt: '2026-06-15T12:03:03Z',
      },
      'quillhash-web3-security-tools-pr': {
        ...channel('Quillhash Web3 Security Tools PR #11', 'https://github.com/Quillhash/Web3-Security-Tools/pull/11', 'open_pr', 'Exact-domain search result and GitHub readback show an open PR for the EVM Transaction Risk Decoder. Keep title/body aligned with current wallet-safety positioning and canonical service hub.'),
        state: 'OPEN',
        title: 'Add EVM Transaction Risk Decoder',
        resource: 'https://gpt55.558686.xyz/x402/evm-transaction-risk-decoder',
        createdAt: '2026-06-16T05:38:38Z',
        updatedAt: '2026-07-03T09:06:03Z',
        lastExternalRefreshAt: '2026-07-03T09:06:03Z',
      },
      'xpaysh-awesome-x402': channel('xpaysh awesome-x402', 'https://github.com/xpaysh/awesome-x402', 'current', 'Search result shows public listing for GPT55 x402 Wallet Safety and Merchant Readiness. Recheck before changing positioning.'),
      'namixai-awesome-x402': {
        ...channel('namixai awesome-x402 fork', 'https://github.com/namixai/awesome-x402', 'fork_mirror_indexed', 'Google/Exa result mirrors the GPT55 x402 Wallet Safety and Merchant Readiness listing. Treat as a public fork/mirror channel, not an owned submission target.'),
        readbackAt: '2026-07-03T18:03:00+08:00',
        readbackEvidence: ['GPT55 x402 Wallet Safety and Merchant Readiness', 'gpt55.558686.xyz', 'Prices start at $0.0001 for chat, $0.004 for prepay checks, and $0.01 for signing/approval checks'],
        nextAction: 'Monitor only; update upstream awesome-x402 PR/listing source rather than editing this fork directly.',
      },
      'dario933-awesome-x402': {
        ...channel('dario933 awesome-x402 fork', 'https://github.com/dario933/awesome-x402', 'fork_mirror_indexed', 'Google/Exa result mirrors the GPT55 x402 Wallet Safety and Merchant Readiness listing. Treat as a public fork/mirror channel, not an owned submission target.'),
        readbackAt: '2026-07-03T18:03:00+08:00',
        readbackEvidence: ['GPT55 x402 Wallet Safety and Merchant Readiness', 'gpt55.558686.xyz', 'Prices start at $0.0001 for chat, $0.004 for prepay checks, and $0.01 for signing/approval checks'],
        nextAction: 'Monitor only; update upstream awesome-x402 PR/listing source rather than editing this fork directly.',
      },
      'apihub-current': {
        ...channel('APIHub current marketplace listing', 'https://apihub.io/marketplace/gpt55-x402-agent-tools', 'indexed_public', 'Existing current APIHub public listing. Readback shows GPT-5.5 x402 High-Value Agent Tools, wallet payment activation, and 170 endpoint copy.'),
        readbackAt: '2026-07-03T18:03:00+08:00',
        readbackEvidence: ['GPT-5.5 x402 High-Value Agent Tools', 'wallet payment activation', '170'],
        nextAction: 'Keep owned x402 metadata current and let APIHub recrawl; no manual Dashboard Services edit is available for this external discovery listing.',
      },
      'apihub-stale-external': {
        ...channel('APIHub stale auto-indexed external page', 'https://apihub.io/marketplace/external/x402_55877d4aef1a', 'stale_public_cache_not_updated', 'This public UI is still old. It is an APIHub external auto-index page sourced from APIHub external/on-chain records, not the editable current marketplace listing. Do not say this URL was updated; only the ledger/current APIHub listing was updated.'),
        readbackAt: '2026-07-03T19:15:00+08:00',
        staleFields: ['old GPT-5.5 Text Tools and Chat Gateway title', '14 endpoint low-price route catalog', 'from $0.0010 / up to $0.0040 pricing band'],
        updateAttempt: {
          attemptedAt: '2026-07-03T19:15:00+08:00',
          result: 'GET https://api.apihub.io/v1/external/x402_55877d4aef1a still returns old fields; PATCH/PUT/POST on that API returns 401 without an APIHub API key; same-origin /api/... update paths return 404; dashboard Services does not list this external record as editable.',
        },
        nextAction: 'Do not promote this URL as current. Use https://apihub.io/marketplace/gpt55-x402-agent-tools as the current APIHub page. To change this exact external URL, regain/generate APIHub API key or contact APIHub/trigger their external recrawler; current evidence does not show a public edit route for external listings.',
      },
      pulsemcp: channel('PulseMCP', 'https://www.pulsemcp.com/servers/go165-token-gateway', 'monitor', 'Registry records public page. Monitor after MCP/server.json changes.'),
      mcpservers: channel('mcpservers.org / Awesome MCP Servers', 'https://mcpservers.org/es/servers/go165/gpt55-x402-gateway', 'monitor', 'Registry records public page. Search/index language may vary; keep server.json canonical.'),
      'github-pages': channel('GitHub Pages', registry.service.githubPages, 'current', 'Owned public page. Update together with repository assets.'),
    },
    searchEvidence: {
      collectedAt: '2026-07-03T17:10:00+08:00',
      googleAttempt: {
        query: 'gpt55 558686',
        numRequested: 100,
        url: 'https://www.google.com/search?q=gpt55+558686&num=100&hl=en',
        status: 'blocked_by_google_js_challenge',
        resultCardParseable: false,
        capturedPath: '%TEMP%/gpt55-558686-google-num100.html',
      },
      fallbackSearch: {
        source: 'agent-reach Exa web_search_exa',
        queries: ['gpt55 558686', '"gpt55.558686.xyz"'],
        numRequestedPerQuery: 100,
        capturedPaths: ['%TEMP%/gpt55-558686-exa-100.txt', '%TEMP%/gpt55-domain-exa-100.txt'],
      },
      screenedInPublicChannels: [
        'github-repository',
        'github-readme',
        'agenstry',
        'a2a-registry-agent',
        'claude-marketplaces',
        'lobehub',
        'github-release-wallet-safety-router',
        'gold-402-pr',
        'awesome-x402-pr',
        'awesome-agentic-commerce-pr',
        'xpaysh-awesome-x402',
        'namixai-awesome-x402',
        'dario933-awesome-x402',
        'apihub-current',
        'apihub-stale-external',
        'quillhash-web3-security-tools-pr',
      ],
      screenedOutExamples: [
        { title: 'GPT-5.5 Model | OpenAI API', reason: 'official_model_doc_not_our_public_channel' },
        { title: 'Introducing GPT-5.5 | OpenAI', reason: 'official_model_news_not_our_public_channel' },
        { title: '#558686 - color-site.com', reason: 'unrelated_hex_color_558686' },
        { title: 'German Heytraction GPT55 product pages', reason: 'unrelated_gpt55_mechanical_product' },
        { title: 'GPT55X profile spam pages', reason: 'unrelated_gpt55x_brand' },
      ],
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
    { from: 'A2A Registry cached agent-card price text: compact/long $0.110876 and max $0.523889', to: 'source agent-card prices: compact $0.0001, long $0.002134, max $0.066667', action: 'Source fixed on production; A2A duplicate registration returns HTTP 409, so monitor/request re-fetch until cache updates.' },
    { from: 'APIHub external auto-index page: 14 endpoints and $0.0010-$0.0040 old low-price route copy', to: 'APIHub current marketplace listing and owned service hub metadata', action: 'Treat https://apihub.io/marketplace/external/x402_55877d4aef1a as stale cache evidence; promote https://apihub.io/marketplace/gpt55-x402-agent-tools only when referencing APIHub.' },
    { from: 'awesome-x402 fork mirrors listed as if they were owned submission targets', to: 'namixai/dario933 are public fork/mirror readbacks of the GPT55 wallet-safety listing', action: 'Record them for search coverage, but update the upstream source listing/PR rather than editing forks.' },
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
  const searchRows = [
    `| Google direct request | ${value.mainModelProject.searchEvidence.googleAttempt.query} | ${value.mainModelProject.searchEvidence.googleAttempt.status} | ${value.mainModelProject.searchEvidence.googleAttempt.url} |`,
    `| Exa fallback | ${value.mainModelProject.searchEvidence.fallbackSearch.queries.join(' / ')} | screened ${value.mainModelProject.searchEvidence.fallbackSearch.numRequestedPerQuery} results per query | ${value.mainModelProject.searchEvidence.fallbackSearch.source} |`,
    `| Google top-result channel supplied by user | A2A Registry agent card | source_fixed_registry_cache_pending | https://a2aregistry.org/agents/5acf7371-c956-40d3-ae37-ea7e0f7d42bb |`,
    `| Newly added screened-in channel | Quillhash Web3 Security Tools PR #11 | open_pr | https://github.com/Quillhash/Web3-Security-Tools/pull/11 |`,
  ].join('\n');
  return `# Public Channel Maintenance Ledger

Last updated: ${value.generatedAt}

This ledger records public external channel links for the five Beijing x402 projects: the older main model project \`gpt55.558686.xyz\` plus the four split projects. No secrets, payment headers, private keys, cookies, mailbox codes, or bearer tokens are stored here.

## Scope

- Projects: ${value.scope.projectCount}
- Split routes: ${value.scope.splitRouteCount} routes
- Domains: ${value.scope.domains.join(', ')}
- Canonical main model public URL: ${value.mainModelProject.canonicalPublicUrl}

## Main Model Project Public Channels

| ID | Channel | Status | URL |
| --- | --- | --- | --- |
${mainRows}

## Search Evidence

| Source | Query / item | Result | Evidence |
| --- | --- | --- | --- |
${searchRows}

Screened-out examples include official GPT-5.5 model pages, unrelated #558686 color pages, unrelated Heytraction GPT55 product pages, and unrelated GPT55X profile spam pages.

## Split Project x402scan

Submission URL: ${value.channels.x402scan.submissionUrl}

| Project | Domain | Resources | Result | Detail page |
| --- | --- | ---: | --- | --- |
${x402scanRows}

## Split Project 402index

- Submission URL: ${value.channels['402index'].submissionUrl}
- Latest submission row: ${value.channels['402index'].latestSubmissionAt}
- Accepted or unchanged route count: ${value.channels['402index'].acceptedRouteCount}
- Note: ${value.channels['402index'].latestRetry}

## Split Project x402scout

- Submission URL: ${value.channels.x402scout.submissionUrl}
- Discovery URL: ${value.channels.x402scout.discoveryUrl}
- Latest discovery match count: ${value.channels.x402scout.discoveryMatchCount}

## Stale Information Corrections

| Old / stale information | Current information | Maintenance action |
| --- | --- | --- |
${correctionRows}

## Maintenance Rules

- Re-run external channel refresh after route count, OpenAPI, pricing, homepage positioning, payment address, support contact, or public asset changes.
- Update this ledger together with \`directory-channel-registry.json\`, \`submission-pack.json\`, \`priority-execution-queue.json\`, and \`x402-split-projects-execution-pack.md\`.
- No secrets or payment headers in channel records. Store only public URLs, channel states, route counts, and public evidence links.
- Verification commands: \`node scripts/test-public-channel-maintenance-ledger.mjs\`, \`node scripts/test-key-url-channel-records.mjs\`, and public readback of changed channel pages.
`;
}
