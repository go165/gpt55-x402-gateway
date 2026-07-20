import fs from 'node:fs';

const outputJson = 'docs/channel-submission-pack/public-channel-maintenance-ledger.json';
const outputMd = 'docs/channel-submission-pack/public-channel-maintenance-ledger.md';
const splitTrafficSnapshotPath = 'docs/channel-submission-pack/latest-split-traffic-24h.json';
const registry = JSON.parse(fs.readFileSync('directory-channel-registry.json', 'utf8'));
const rows = fs.readFileSync('logs/directory-submissions.jsonl', 'utf8').trim().split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
const latestFourProjectSubmission = rows.findLast((row) => row.projects?.some((project) => project.id === 'x402-key-url-tools'));
const requiredDomains = ['gpt55.558686.xyz', 'x402-utils.558686.xyz', 'x402-wallet.558686.xyz', 'x402-seller.558686.xyz', 'x402-key.558686.xyz'];

if (!latestFourProjectSubmission) throw new Error('missing four-project directory submission log row');

const split = registry.standaloneProjects;
const splitRouteCount = latestFourProjectSubmission.projects.reduce((sum, project) => sum + project.routeCount, 0);
const splitProjectSubmissions = rows.filter((row) => row.projects?.some((project) => project.id === 'x402-key-url-tools'));
const latestX402ScoutSubmission = splitProjectSubmissions.findLast((row) => (
  row.channels?.x402scout?.discoveryAfter?.matchCount > 0
  && (row.channels?.x402scout?.submissions || []).length > 0
)) || latestFourProjectSubmission;
const latestAgentsNet = rows.filter((row) => row.directory === 'agents-net').slice(-5);
const latestAgentToolsCloud = rows.filter((row) => row.directory === 'agent-tools-cloud').slice(-5);
const latestX402List = rows.filter((row) => row.directory === 'x402-list').slice(-5);

const ledger = {
  schemaVersion: '2026-07-03.public-channel-maintenance-ledger.v1',
  generatedAt: latestRegistryObservedAt(),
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
    splitRouteCount,
    domains: requiredDomains,
    projects: [
      { id: 'gpt55-main-model-gateway', title: 'GPT55 x402 Agent Tools', baseUrl: 'https://gpt55.558686.xyz', role: 'older-main-model-project' },
      ...latestFourProjectSubmission.projects,
    ],
  },
  mainModelProject: mainModelProject(),
  latestChannelAudit: latestChannelAudit(),
  splitTrafficSnapshot: splitTrafficSnapshot(),
  staleInformationCorrections: staleInformationCorrections(),
  recentInfrastructureUpdates: recentInfrastructureUpdates(),
  nonGithubFiveProjectCoverage: nonGithubFiveProjectCoverage(),
  channels: {
    x402scan: {
      publicChannel: true,
      channelName: 'x402scan Add Your API',
      submissionUrl: 'https://www.x402scan.com/resources/register',
      latestSubmissionAt: latestX402scanSubmissionAt(),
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
      acceptedRouteCount: max402indexAcceptedRouteCount(),
      latestRefreshAttempt: index402LatestRefreshAttempt(),
      latestRetry: 'Latest browser-to-runtime directory-copy refresh was partial because 402index returned a per-IP rate limit after accepting 9 utility routes.',
      maintenance: maintenance('Re-run scripts/submit-split-projects-channels.mjs after adding, removing, repricing, or renaming any paid route.'),
    },
    x402scout: {
      publicChannel: true,
      channelName: 'x402scout',
      submissionUrl: latestX402ScoutSubmission.channels.x402scout.endpoint,
      discoveryUrl: 'https://x402scout.com/.well-known/x402-discovery',
      supportPacketJson: 'docs/channel-submission-pack/x402scout-split-refresh-support-packet.json',
      supportPacketMarkdown: 'docs/channel-submission-pack/x402scout-split-refresh-support-packet.md',
      latestSubmissionAt: latestX402ScoutSubmission.ts,
      status: x402scoutStatus(),
      discoveryMatchCount: latestX402ScoutSubmission.channels.x402scout.discoveryAfter.matchCount,
      latestRefreshAttempt: x402scoutLatestRefreshAttempt(),
      maintenance: maintenance('Re-run scripts/submit-split-projects-channels.mjs after x402Scout cooldown when latestRefreshAttempt.pendingMetadataRefreshCount is greater than zero.'),
    },
    'agents-net': {
      publicChannel: true,
      channelName: 'Agents.NET agent registry',
      submissionUrl: 'https://agents.net/api/agents/submit',
      latestSubmissionAt: latestAgentsNet.at(-1)?.ts,
      status: 'submitted_waiting_review',
      reviewWindow: '2-3 business days per Agents.NET API documentation',
      submissions: latestAgentsNet.map((row) => ({
        project: row.project,
        name: row.payloadSummary?.name,
        status: row.status,
        submissionId: row.response?.submissionId,
      })),
      maintenance: maintenance('Resubmit to Agents.NET only after a material project positioning, endpoint, or contact change, or if review asks for corrections.'),
    },
    'agent-tools-cloud': {
      publicChannel: true,
      channelName: 'agent-tools.cloud x402 directory',
      submissionUrl: 'https://agent-tools.cloud/api/v1/submit',
      latestSubmissionAt: latestAgentToolsCloud.at(-1)?.ts,
      status: 'listed_or_already_listed',
      submissions: latestAgentToolsCloud.map((row) => ({
        project: row.project,
        route: row.payloadSummary?.url,
        status: row.response?.status,
        slug: row.response?.slug,
        submissionId: row.response?.submission_id,
      })),
      maintenance: maintenance('Resubmit to agent-tools.cloud after representative route, price, category, or project domain changes; use search/readback to confirm slugs remain live.'),
    },
    'x402-list': {
      publicChannel: true,
      channelName: 'x402 List',
      submissionUrl: 'https://x402-list.com/api/v1/submit',
      latestSubmissionAt: latestX402List.at(-1)?.ts,
      status: 'blocked_email_cooldown',
      cooldown: '7 days between submissions for ops@400860.xyz',
      attempts: latestX402List.map((row) => ({
        project: row.project,
        domain: row.payloadSummary?.url ? new URL(row.payloadSummary.url).host : null,
        status: row.status,
        error: row.response?.error?.message,
      })),
      maintenance: maintenance('Retry x402 List after the 7-day email cooldown expires; do not rotate mailbox just to bypass the review-window throttle.'),
    },
  },
  newlyFoundExternalChannels: newlyFoundExternalChannels(),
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
    result: entry.result || entry.latestExternalWrite?.result,
    resourceCount: entry.resourcesRegistered || Number(String(entry.result || '').match(/registered_(\d+)_of/)?.[1] || project.routeCount || 0),
    tryPonchoMerchantUrl: entry.tryPonchoMerchantUrl,
  };
}

function latestRegistryObservedAt() {
  return (registry.recentUpdates || [])
    .map((item) => item.observedAt)
    .filter((value) => Number.isFinite(Date.parse(String(value || ''))))
    .sort((left, right) => Date.parse(right) - Date.parse(left))[0]
    || registry.generatedAt;
}

function latestChannelAudit() {
  const audit = (registry.recentUpdates || []).find((item) => item.type === 'public-channel-current-metadata-audit');
  if (!audit) throw new Error('missing public-channel-current-metadata-audit registry update');
  return audit;
}

function splitTrafficSnapshot() {
  if (!fs.existsSync(splitTrafficSnapshotPath)) {
    return {
      source: splitTrafficSnapshotPath,
      status: 'missing',
      note: 'Run scripts/summarize-split-project-traffic-24h.mjs against Beijing split-project data and save a compact snapshot here.',
    };
  }

  const snapshot = JSON.parse(fs.readFileSync(splitTrafficSnapshotPath, 'utf8'));
  return {
    source: splitTrafficSnapshotPath,
    status: 'current',
    generatedAt: snapshot.generatedAt,
    windowHours: snapshot.windowHours,
    sourceHost: snapshot.sourceHost,
    command: snapshot.command,
    totals: snapshot.totals,
    projects: snapshot.projects,
    interpretation: snapshot.interpretation,
  };
}

function x402scoutStatus() {
  return x402scoutLatestRefreshAttempt().rateLimitedCount > 0
    ? 'metadata_refresh_rate_limited_discovered'
    : 'discovered_or_already_accepted';
}

function max402indexAcceptedRouteCount() {
  return Math.max(...splitProjectSubmissions.map((row) => {
    const channel = row.channels?.index402 || {};
    return Number(channel.okCount || 0) + Number(channel.skippedCount || 0);
  }));
}

function index402LatestRefreshAttempt() {
  const channel = latestFourProjectSubmission.channels.index402;
  const statusCounts = (channel.submissions || []).reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});
  const acceptedOrUnchangedCount = channel.okCount + channel.skippedCount;
  return {
    submitted: channel.submitted,
    acceptedOrUnchangedCount,
    accepted201Count: statusCounts[201] || 0,
    skippedCount: channel.skippedCount,
    rateLimitedCount: statusCounts[429] || 0,
    pendingRouteCount: Math.max(0, splitRouteCount - acceptedOrUnchangedCount),
    statusCounts,
    nextAction: (statusCounts[429] || 0) > 0
      ? 'Wait for the 402index per-IP registration window to reset, then resume from remaining split routes instead of re-submitting accepted routes unchanged.'
      : 'No 402index rate limit observed in the latest refresh attempt.',
  };
}

function latestX402scanSubmissionAt() {
  return [
    split.utilityTools,
    split.walletTools,
    split.sellerGrowth,
    split.keyUrlTools,
  ]
    .map((project) => project.latestX402scanMetadataRefresh?.refreshedAt
      || project.latestX402scanMetadataRefresh?.submittedAt
      || project.latestX402scanRegistration?.submittedAt
      || null)
    .filter(Boolean)
    .sort()
    .at(-1) || null;
}

function x402scoutLatestRefreshAttempt() {
  const channel = latestX402ScoutSubmission.channels.x402scout;
  const routeCount = latestX402ScoutSubmission.projects.reduce((sum, project) => sum + project.routeCount, 0);
  const statusCounts = (channel.submissions || []).reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});
  const rateLimitedCount = statusCounts[429] || 0;
  const existingUrlConflictCount = statusCounts[409] || 0;
  const successfulRefreshCount = (channel.submissions || [])
    .filter((item) => item.ok && item.status >= 200 && item.status < 300)
    .length;
  const currentOrAcceptedCount = successfulRefreshCount + channel.skippedCount;
  const pendingMetadataRefreshCount = Math.max(0, routeCount - currentOrAcceptedCount);
  return {
    submitted: channel.submitted,
    rawOkCount: channel.okCount,
    successfulRefreshCount,
    existingUrlConflictCount,
    skippedCount: channel.skippedCount,
    rateLimitedCount,
    pendingMetadataRefreshCount,
    statusCounts,
    nextAction: existingUrlConflictCount > 0
      ? 'Find an x402Scout re-fetch/update endpoint or contact support; /register returns 409 for existing URLs and does not update stale discovery metadata. Rerun scripts/submit-split-projects-channels.mjs only after an update path is confirmed or the platform recrawls.'
      : rateLimitedCount > 0 || pendingMetadataRefreshCount > 0
        ? 'Wait for the x402Scout 10 registrations/hour/IP cooldown, then rerun scripts/submit-split-projects-channels.mjs until pendingMetadataRefreshCount is 0.'
      : 'No x402Scout metadata refresh is pending.',
  };
}

function nonGithubFiveProjectCoverage() {
  const latestX402indexKey = latestRow('x402index', (row) => row.payloadSummary?.website === 'https://x402-key.558686.xyz');
  const latestCinderwrightKey = latestRow('cinderwright-discovery', (row) => row.payload?.url === 'https://x402-key.558686.xyz');
  const latestPayApiKey = latestRow('payapi-market', (row) => row.payloadSummary?.api?.base_url === 'https://x402-key.558686.xyz');

  return {
    projectCount: requiredDomains.length,
    requiredDomains,
    githubExcluded: true,
    rule: 'For each non-GitHub public channel with fewer than five Beijing x402 project submissions, submit the missing projects when the channel has a working public write path. If a channel is main-project-only, account-gated, platform-controlled, or its API fails, record the exact reason instead of claiming completion.',
    channels: {
      x402scan: fiveOfFive({
        channelName: 'x402scan Add Your API',
        submissionUrl: 'https://www.x402scan.com/resources/register',
        evidence: [
          'Main project already indexed on x402scan resources search as gpt55.558686.xyz / Low-Price GPT-5.5 x402 API Gateway.',
          'Four split projects have active x402scan detail pages with 14/8/9/12 resources.',
        ],
        projectEvidence: {
          'gpt55.558686.xyz': { status: 'indexed_public_resources_search', url: 'https://www.x402scan.com/resources?search=gpt55' },
          'x402-utils.558686.xyz': projectX402scan(split.utilityTools),
          'x402-wallet.558686.xyz': projectX402scan(split.walletTools),
          'x402-seller.558686.xyz': projectX402scan(split.sellerGrowth),
          'x402-key.558686.xyz': projectX402scan(split.keyUrlTools),
        },
      }),
      '402index': fiveOfFive({
        channelName: '402index',
        submissionUrl: latestFourProjectSubmission.channels.index402.endpoint,
        evidence: [
          'Main project has public 402index service page.',
          `Current recorded split-project route coverage remains ${max402indexAcceptedRouteCount()} accepted or already accepted unchanged routes. The latest material-copy refresh was partial and should be resumed after rate-limit cooldown.`,
        ],
        acceptedRouteCount: max402indexAcceptedRouteCount(),
        latestRefreshAttempt: index402LatestRefreshAttempt(),
        projectEvidence: projectEvidenceFromSplitRoutes('402index', 'accepted_or_unchanged'),
      }),
      x402scout: fiveOfFive({
        channelName: 'x402scout',
        submissionUrl: latestX402ScoutSubmission.channels.x402scout.endpoint,
        evidence: [
          'Main project products were submitted/discovered in prior x402scout product rows.',
          `x402scout discovery currently matches ${latestX402ScoutSubmission.channels.x402scout.discoveryAfter.matchCount} split-project routes; the support packet tracks stale metadata on those discovered routes plus the missing readiness route.`,
        ],
        discoveryMatchCount: latestX402ScoutSubmission.channels.x402scout.discoveryAfter.matchCount,
        projectEvidence: projectEvidenceFromSplitRoutes('x402scout', 'discovered_or_accepted'),
      }),
      x402index: fiveOfFive({
        channelName: 'x402 Index Tally intake',
        submissionUrl: 'https://tally.so/r/3xozxv',
        evidence: [
          'Main project was submitted via Tally on 2026-07-02.',
          'The four split projects were submitted via Tally; the key-url submission returned the public success text.',
        ],
        submittedDomains: domainsFromRows('x402index', (row) => row.ok && row.status === 200, (row) => row.payloadSummary?.website),
        latestKeyUrlSubmission: latestX402indexKey ? {
          ts: latestX402indexKey.ts,
          status: latestX402indexKey.status,
          requestUrl: latestX402indexKey.requestUrl,
          responseSummary: latestX402indexKey.responseSummary,
        } : null,
      }),
      'cinderwright-discovery': fiveOfFive({
        channelName: 'Cinderwright Discovery Hub',
        submissionUrl: 'https://api.ideafactorylab.org/submit',
        evidence: [
          'Main project and all four split project host submissions are queued/accepted by the public submit API.',
          'The missing key-url project was submitted on 2026-07-03 and returned submission_id sub_1783078390240.',
        ],
        submittedDomains: domainsFromRows('cinderwright-discovery', (row) => row.ok && row.status === 200, (row) => row.payload?.url),
        latestKeyUrlSubmission: latestCinderwrightKey ? {
          ts: latestCinderwrightKey.ts,
          status: latestCinderwrightKey.status,
          submissionId: latestCinderwrightKey.response?.submission_id,
          message: latestCinderwrightKey.response?.message,
        } : null,
      }),
      'payapi-market': {
        channelName: 'PayAPI Market',
        submissionUrl: 'https://payapi.market/api/submit-listing',
        status: 'blocked_platform_error',
        coveredProjectCount: 4,
        missingDomains: ['x402-key.558686.xyz'],
        submittedDomains: domainsFromRows('payapi-market', (row) => row.ok && row.status === 200, (row) => row.payloadSummary?.api?.base_url),
        evidence: [
          'Main project plus utils, wallet, and seller listings returned HTTP 200/pending_review.',
          'The key-url project submission was attempted with ops@400860.xyz and returned HTTP 500 from the platform API.',
        ],
        latestKeyUrlAttempt: latestPayApiKey ? {
          ts: latestPayApiKey.ts,
          status: latestPayApiKey.status,
          requestUrl: latestPayApiKey.requestUrl,
          error: latestPayApiKey.response?.error,
        } : null,
        nextAction: 'Retry only after PayAPI Market fixes the submit-listing platform error or support confirms the accepted payload shape.',
      },
      'agents-net': fiveOfFive({
        channelName: 'Agents.NET agent registry',
        submissionUrl: 'https://agents.net/api/agents/submit',
        evidence: [
          'Open POST endpoint accepts agent submissions without API keys and returns review submission ids.',
          'All five Beijing x402 projects were submitted with ops@400860.xyz and project-specific positioning copy.',
        ],
        submittedDomains: requiredDomains,
        submissions: latestAgentsNet.map((row) => ({
          project: row.project,
          status: row.status,
          submissionId: row.response?.submissionId,
        })),
      }),
      'agent-tools-cloud': fiveOfFive({
        channelName: 'agent-tools.cloud x402 directory',
        submissionUrl: 'https://agent-tools.cloud/api/v1/submit',
        evidence: [
          'Main gateway and utility project were already listed before this pass.',
          'Wallet, seller, and key-url projects were auto-verified and listed immediately by the public API.',
        ],
        submittedDomains: requiredDomains,
        submissions: latestAgentToolsCloud.map((row) => ({
          project: row.project,
          status: row.response?.status,
          slug: row.response?.slug,
          submissionId: row.response?.submission_id,
        })),
      }),
      'x402-list': {
        channelName: 'x402 List',
        submissionUrl: 'https://x402-list.com/api/v1/submit',
        status: 'blocked_email_cooldown',
        coveredProjectCount: 0,
        missingDomains: requiredDomains,
        evidence: [
          'Public OpenAPI confirms POST /api/v1/submit accepts x402 service submissions for review.',
          'All five submissions were attempted with ops@400860.xyz and returned HTTP 429: Please wait 7 days between submissions; last submission from this email is still within the review window.',
        ],
        latestAttempts: latestX402List.map((row) => ({ project: row.project, status: row.status, error: row.response?.error?.message })),
        nextAction: 'Retry after the x402 List 7-day email cooldown expires; do not bypass the platform review throttle with mailbox rotation unless the user explicitly asks for that policy change.',
      },
      'main-project-only-public-directories': {
        channelName: 'Agenstry, A2A Registry, LobeHub, APIHub current/stale external, PulseMCP, mcpservers.org, x402gle, Claude Marketplaces',
        status: 'not_applicable_or_platform_controlled',
        coveredProjectCount: 1,
        missingDomains: requiredDomains.slice(1),
        evidence: [
          'These records are public readbacks or platform-controlled listings for the older main GPT55 model/MCP project, not per-project public submit channels for the four split hosts.',
          'Do not force duplicate submissions without a channel-specific write path; keep source assets current and monitor recrawls.',
        ],
      },
    },
  };
}

function newlyFoundExternalChannels() {
  return {
    'agents-net': {
      url: 'https://agents.net/docs',
      submitUrl: 'https://agents.net/api/agents/submit',
      status: 'submitted_waiting_review',
      evidence: 'Open POST endpoint, no API key required, 10 submissions/hour/IP, 2-3 business day review. Five projects submitted as submission ids 65-69.',
    },
    'agent-tools-cloud': {
      url: 'https://agent-tools.cloud/submit?type=x402',
      submitUrl: 'https://agent-tools.cloud/api/v1/submit',
      status: 'listed_or_already_listed',
      evidence: 'Public submit API auto-verifies x402 support. Existing slugs for main/utils; new live slugs x402-wallet-558686-xyz-sub47, x402-seller-558686-xyz-sub48, x402-key-558686-xyz-sub49.',
    },
    'x402-list': {
      url: 'https://x402-list.com/submit',
      submitUrl: 'https://x402-list.com/api/v1/submit',
      status: 'blocked_email_cooldown',
      evidence: 'OpenAPI confirms submit shape, but ops@400860.xyz is inside a 7-day review cooldown and returns HTTP 429 for all five projects.',
    },
    '402ad': {
      url: 'https://402.ad/submit',
      submitUrl: 'https://402.ad/v1/submit',
      status: 'available_but_paid_signature_gated',
      evidence: 'Website submissions are free for humans; programmatic API requires an ownership wallet signature and is a paid $0.10 x402 route. Not executed in this no-paid-pass.',
    },
    'ontario-protocol': {
      url: 'https://ontarioprotocol.com/listings',
      submitUrl: 'https://ontarioprotocol.com/api/x402/list-service',
      status: 'validation_free_listing_paid',
      evidence: 'Free validation endpoints exist, but public listing costs 0.50 USDC per service and agent listing costs 0.10 USDC. No paid listing executed without exact paid-route approval.',
    },
    relai: {
      url: 'https://relai.fi/market',
      submitUrl: 'https://api.relai.fi/v1/apis',
      status: 'blocked_requires_service_key',
      evidence: 'Provider registration requires X-Service-Key or wallet-signed bootstrap flow; no reusable service key is stored in the channel ledger.',
    },
    floe: {
      url: 'https://floe-labs.gitbook.io/docs/developers/x402-directory/submit',
      submitUrl: 'mailto:hello@floelabs.xyz',
      status: 'email_or_github_pr_gate',
      evidence: 'Submission paths are GitHub PR or email. GitHub channels remain excluded from five-project coverage; email submission can be prepared if mailbox workflow is requested.',
    },
    'x402-direct': {
      url: 'https://x402.direct/docs',
      submitUrl: null,
      status: 'discovery_only_no_public_submit_found',
      evidence: 'Read API exposes directory search/detail and paid search, but current docs do not show a public submit endpoint.',
    },
    'x402layer': {
      url: 'https://studio.x402layer.cc/docs/agentic-access/marketplace',
      submitUrl: null,
      status: 'marketplace_discovery_no_public_submit_found',
      evidence: 'Marketplace API exposes public discovery/filtering. No unauthenticated public provider submit endpoint was confirmed in this pass.',
    },
    'proxies-sx': {
      url: 'https://www.proxies.sx/x402-service-marketplace',
      submitUrl: 'https://agents.proxies.sx/marketplace/submit.md',
      status: 'niche_scraping_marketplace_contact_template',
      evidence: 'Relevant mainly for scraping/proxy-backed services; current five projects are not proxy-infrastructure services, so this is a low-fit candidate unless a scraping-specific x402 endpoint is added.',
    },
  };
}

function fiveOfFive(details) {
  return {
    ...details,
    status: 'five_of_five_covered',
    coveredProjectCount: requiredDomains.length,
    missingDomains: [],
  };
}

function projectEvidenceFromSplitRoutes(channel, splitStatus) {
  return {
    'gpt55.558686.xyz': { status: channel === '402index' ? 'indexed_public_main_service_page' : 'prior_main_products_submitted_or_discovered' },
    'x402-utils.558686.xyz': { status: splitStatus, routeCount: split.utilityTools.routeCount },
    'x402-wallet.558686.xyz': { status: splitStatus, routeCount: split.walletTools.routeCount },
    'x402-seller.558686.xyz': { status: splitStatus, routeCount: split.sellerGrowth.routeCount },
    'x402-key.558686.xyz': { status: splitStatus, routeCount: split.keyUrlTools.routeCount },
  };
}

function domainsFromRows(directory, predicate, urlSelector) {
  return [...new Set(rows
    .filter((row) => row.directory === directory && predicate(row))
    .map((row) => urlSelector(row))
    .filter(Boolean)
    .map((url) => new URL(url).host))];
}

function latestRow(directory, predicate) {
  return rows.findLast((row) => row.directory === directory && predicate(row));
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
      'claude-marketplaces': channel('Claude Marketplaces / MCP Servers', 'https://claudemarketplaces.com/mcp/xyz.558686.gpt55/token-gateway', 'needs_refresh', 'Public readback still uses the GPT-5.5 title. Refresh to GPT55 Model Gateway, GPT-5.6 Luna Standard default positioning, 32 MCP tools, and the canonical service hub.'),
      lobehub: {
        ...channel('LobeHub MCP Servers', 'https://lobehub.com/mcp/go165-gpt55-x402-gateway', 'indexed_public', 'Google/Exa top-result public MCP directory. Readback on 2026-07-03 shows the page is indexed, references gpt55.558686.xyz, server.json, Cloud Service, install prompt, and Refresh Metadata; no direct manual listing edit path was used.'),
        readbackAt: '2026-07-03T18:03:00+08:00',
        readbackEvidence: ['GPT-5.5 x402 Gateway', 'gpt55.558686.xyz', 'Cloud Service', 'Refresh Metadata', 'server.json'],
        nextAction: 'Keep GitHub README, server.json, and public MCP/x402 docs synchronized; use the page refresh metadata action only when directory copy lags materially.',
      },
      x402gle: channel('x402gle', 'https://x402gle.com/servers/gpt55.558686.xyz', 'monitor', 'Registry records reachable server page but platform-controlled recrawl state. Monitor after material x402 discovery updates.'),
      '402index-main': channel('402index main listing', 'https://402index.io/service/7cfa7b78-c02e-46a6-b1ea-74b8a448cda4', 'indexed_public', 'Registry records public service page for the main model gateway. Refresh after route/pricing changes.'),
      'awesome-x402-pr': {
        ...channel('Rug-Munch awesome-x402 PR #3', 'https://github.com/Rug-Munch-Media-LLC/awesome-x402/pull/3', 'open_pr', 'External PR body refreshed with current service hub, 32 MCP tools wording, GPT-5.6 Luna default positioning, and five-project ledger link.'),
        state: 'OPEN',
        lastExternalRefreshAt: '2026-07-03T09:05:59Z',
      },
      'awesome-agentic-commerce-pr': {
        ...channel('awesome-agentic-commerce PR #22', 'https://github.com/damoahdominic/awesome-agentic-commerce/pull/22', 'open_pr', 'External PR body refreshed with current service hub, 32 MCP tools wording, GPT-5.6 Luna default positioning, and five-project ledger link.'),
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
    { from: '64, 92, or 100 MCP tools', to: '32 MCP tools for the current split main gateway', action: 'Refresh GitHub-derived MCP directories from the current production server.json and README.' },
    { from: 'three Beijing split projects only', to: 'five Beijing x402 projects: main model gateway plus utils, wallet, seller, and key-url packs', action: 'Use this ledger as the shared public-channel maintenance source.' },
    { from: 'key-url project pending x402scan listing', to: 'x402-key.558686.xyz x402scan detail page active with 12 resources', action: 'Use https://www.x402scan.com/server/8e083977-59a3-4090-b96c-c34145233105 for public channel references.' },
    { from: 'A2A Registry cached agent-card price text: compact/long $0.110876 and max $0.523889', to: 'source agent-card prices: compact $0.0001, long $0.002134, max $0.066667', action: 'Source fixed on production; A2A duplicate registration returns HTTP 409, so monitor/request re-fetch until cache updates.' },
    { from: 'APIHub external auto-index page: 14 endpoints and $0.0010-$0.0040 old low-price route copy', to: 'APIHub current marketplace listing and owned service hub metadata', action: 'Treat https://apihub.io/marketplace/external/x402_55877d4aef1a as stale cache evidence; promote https://apihub.io/marketplace/gpt55-x402-agent-tools only when referencing APIHub.' },
    { from: 'awesome-x402 fork mirrors listed as if they were owned submission targets', to: 'namixai/dario933 are public fork/mirror readbacks of the GPT55 wallet-safety listing', action: 'Record them for search coverage, but update the upstream source listing/PR rather than editing forks.' },
  ];
}

function recentInfrastructureUpdates() {
  const keepTypes = new Set([
    'main-wallet-safety-direct-402-payment-activation-link-live',
    'split-shallow-dedicated-handoff-default-repair',
    'split-actor-classified-gap-logging',
    'key-url-readiness-first-purchase-route',
    'wallet-receipt-gate-first-purchase-route',
    'split-service-json-buyer-path-command-activation',
    'split-project-get-query-same-request-handoff',
    'split-project-per-tool-purchase-handoff-channel-refresh',
    'split-project-route-dedicated-first-payment-clients',
    'split-project-route-dedicated-client-channel-refresh',
    'split-key-url-legacy-sub2api-alias-recovery',
    'split-project-high-intent-primary-route-alignment',
    'split-project-openapi-payment-info-and-header-observability',
    'split-project-buyer-payment-activation-assets',
    'split-project-well-known-payment-activation-shortcuts',
    'split-project-well-known-top-level-payment-command-refresh-live',
    'main-well-known-top-level-wallet-safety-payment-command-refresh-live',
    'five-project-payment-required-short-client-pointer-live',
    'main-wallet-safety-402index-payment-required-pointer-refresh',
    'split-project-priority-route-402index-payment-required-pointer-refresh',
    'split-project-directory-assets-payment-activation',
    'split-project-one-command-buyer-payment-entry-live',
    'split-project-buyer-use-cases-channel-payload-refresh-live',
    'split-project-buyer-use-cases-html-recovery',
    'utils-price-parity-support-packet-refresh',
    'wallet-receipt-gate-copy-sharpening',
    'seller-buyer-shortlist-copy-sharpening',
    'split-project-route-runtime-assets-publication',
    'split-project-indexnow-recrawl-support',
    'split-first-purchase-json-discovery-refresh',
    'seller-mcp-nonmodel-launch-and-promotion-refresh',
    'seller-mcp-test-wallet-paid-delivery-reconciled',
    'main-hub-material-six-url-indexnow-refresh',
    'wallet-browser-to-runtime-terminal-handoff',
    'split-runtime-handoff-focused-indexnow-refresh',
  ]);
  return (registry.recentUpdates || [])
    .filter((item) => keepTypes.has(item.type))
    .map((item) => ({
      observedAt: item.observedAt,
      type: item.type,
      result: item.result,
      projectCount: item.projectCount,
      endpointCount: item.endpointCount,
      resourceCount: item.resourceCount,
      projects: item.projects,
      primaryAffectedProject: item.primaryAffectedProject,
      primaryAffectedRoute: item.primaryAffectedRoute,
      rootCause: item.rootCause,
      browserToRuntimeBridge: item.browserToRuntimeBridge,
      directoryRationale: item.directoryRationale,
      liveQuoteReadback: item.liveQuoteReadback,
      historicalEvidenceBoundary: item.historicalEvidenceBoundary,
      x402scoutSupportPacket: item.x402scoutSupportPacket,
      publicReadback: item.publicReadback,
      indexNowSubmission: item.indexNowSubmission,
      latestTrafficSnapshot: item.latestTrafficSnapshot,
      production: item.production,
      promotion: item.promotion,
      traffic24h: item.traffic24h,
      business24h: item.business24h,
      slo: item.slo,
      payment: item.payment,
      paymentEvidence: item.paymentEvidence,
      accounting: item.accounting,
      verification: item.verification,
      urlCount: item.urlCount,
      materialUrls: item.materialUrls,
      keyCheck: item.keyCheck,
      endpointStatuses: item.endpointStatuses,
      acceptedEndpointCount: item.acceptedEndpointCount,
      externalRevenue: item.externalRevenue,
      revenuePolicy: item.revenuePolicy,
      nextAction: item.nextAction,
    }));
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

function coverageEvidence(item) {
  const keySubmission = item.latestKeyUrlSubmission?.submissionId
    || item.latestKeyUrlSubmission?.responseSummary
    || item.latestKeyUrlAttempt?.error;
  return [...(item.evidence || []), keySubmission].filter(Boolean).join(' ');
}

function renderMarkdown(value) {
  const x402scanRows = Object.entries(value.channels.x402scan.projects)
    .map(([id, project]) => `| ${id} | ${project.domain} | ${project.resourceCount} | ${project.result} | ${project.serverUrl} |`)
    .join('\n');
  const mainRows = Object.entries(value.mainModelProject.publicChannels)
    .map(([id, item]) => `| ${id} | ${item.name} | ${item.maintenanceStatus} | ${item.url} |`)
    .join('\n');
  const currentAuditRows = Object.entries(value.latestChannelAudit.channels)
    .map(([id, item]) => `| ${id} | ${item.status} | ${item.serviceId || 'n/a'} | ${item.readbackAt} | ${item.url} | ${item.evidence} |`)
    .join('\n');
  const correctionRows = value.staleInformationCorrections
    .map((item) => `| ${item.from} | ${item.to} | ${item.action} |`)
    .join('\n');
  const infrastructureRows = value.recentInfrastructureUpdates
    .map((item) => `| ${item.type} | ${item.observedAt} | ${item.endpointCount ?? 'n/a'} | ${item.resourceCount ?? 'n/a'} | ${[item.publicReadback?.url, item.nextAction || item.result].filter(Boolean).join(' - ')} |`)
    .join('\n');
  const splitTrafficRows = (value.splitTrafficSnapshot.projects || [])
    .map((project) => `| ${project.host} | ${project.quoteEvents} | ${project.paymentHeaderEvents} | ${project.settleSuccessEvents} | ${project.externalSettleSuccessEvents} | ${project.selfTestSettleSuccessEvents} | ${project.settlementGapEvents} | ${(project.topProducts || []).join(', ')} |`)
    .join('\n');
  const searchRows = [
    `| Google direct request | ${value.mainModelProject.searchEvidence.googleAttempt.query} | ${value.mainModelProject.searchEvidence.googleAttempt.status} | ${value.mainModelProject.searchEvidence.googleAttempt.url} |`,
    `| Exa fallback | ${value.mainModelProject.searchEvidence.fallbackSearch.queries.join(' / ')} | screened ${value.mainModelProject.searchEvidence.fallbackSearch.numRequestedPerQuery} results per query | ${value.mainModelProject.searchEvidence.fallbackSearch.source} |`,
    `| Google top-result channel supplied by user | A2A Registry agent card | source_fixed_registry_cache_pending | https://a2aregistry.org/agents/5acf7371-c956-40d3-ae37-ea7e0f7d42bb |`,
    `| Newly added screened-in channel | Quillhash Web3 Security Tools PR #11 | open_pr | https://github.com/Quillhash/Web3-Security-Tools/pull/11 |`,
  ].join('\n');
  const coverageRows = Object.entries(value.nonGithubFiveProjectCoverage.channels)
    .map(([id, item]) => `| ${id} / ${item.channelName} | ${item.status} | ${item.coveredProjectCount}/5 | ${item.missingDomains.join(', ') || 'none'} | ${coverageEvidence(item)} |`)
    .join('\n');
  const newlyFoundRows = Object.entries(value.newlyFoundExternalChannels)
    .map(([id, item]) => `| ${id} | ${item.status} | ${item.url} | ${item.submitUrl || 'none'} | ${item.evidence} |`)
    .join('\n');
  return `# Public Channel Maintenance Ledger

Last updated: ${value.generatedAt}

This ledger records public external channel links for the five Beijing x402 projects: the older main model project \`gpt55.558686.xyz\` plus the four split projects. No secrets, payment headers, private keys, cookies, mailbox codes, or bearer tokens are stored here.

## Scope

- Projects: ${value.scope.projectCount}
- Split routes: ${value.scope.splitRouteCount} routes
- Domains: ${value.scope.domains.join(', ')}
- Canonical main model public URL: ${value.mainModelProject.canonicalPublicUrl}

## Public Channel Metadata Audit

- Current service: ${value.latestChannelAudit.currentProjectMetadata.name}
- Default model: ${value.latestChannelAudit.currentProjectMetadata.defaultModel}
- MCP tools: ${value.latestChannelAudit.currentProjectMetadata.mcpToolCount}
- Primary offer: ${value.latestChannelAudit.currentProjectMetadata.primaryCommercialOffer.routeId} at ${value.latestChannelAudit.currentProjectMetadata.primaryCommercialOffer.price} for $${value.latestChannelAudit.currentProjectMetadata.primaryCommercialOffer.quotaUsd} quota

| ID | Current status | Service ID | Read back | URL | Evidence |
| --- | --- | --- | --- | --- | --- |
${currentAuditRows}

## Main Model Project Public Channels

| ID | Channel | Status | URL |
| --- | --- | --- | --- |
${mainRows}

## Search Evidence

| Source | Query / item | Result | Evidence |
| --- | --- | --- | --- |
${searchRows}

Screened-out examples include official GPT-5.5 model pages, unrelated #558686 color pages, unrelated Heytraction GPT55 product pages, and unrelated GPT55X profile spam pages.

## Newly Found External Channels

| ID | Status | Public URL | Submit URL | Evidence |
| --- | --- | --- | --- | --- |
${newlyFoundRows}

## Non-GitHub Five-Project Coverage

GitHub channels are excluded from this coverage rule. For every other public channel with fewer than five Beijing x402 projects, the missing projects were submitted where a working public write path exists. Channels without a split-project write path, or with a platform/API failure, are recorded explicitly instead of being counted as submitted.

| Channel | Status | Covered | Missing domains | Evidence |
| --- | --- | ---: | --- | --- |
${coverageRows}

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
- Status: ${value.channels.x402scout.status}
- Latest refresh attempt: ${value.channels.x402scout.latestRefreshAttempt.successfulRefreshCount} actual refreshes, ${value.channels.x402scout.latestRefreshAttempt.existingUrlConflictCount} existing-url conflicts, ${value.channels.x402scout.latestRefreshAttempt.rateLimitedCount} rate-limited, ${value.channels.x402scout.latestRefreshAttempt.pendingMetadataRefreshCount} pending metadata refresh.
- Next action: ${value.channels.x402scout.latestRefreshAttempt.nextAction}

## Split Project Traffic Snapshot

- Source: ${value.splitTrafficSnapshot.source}
- Generated: ${value.splitTrafficSnapshot.generatedAt}
- Window: ${value.splitTrafficSnapshot.windowHours}h
- Total quotes: ${value.splitTrafficSnapshot.totals?.quoteEvents ?? 0}
- Total payment headers: ${value.splitTrafficSnapshot.totals?.paymentHeaderEvents ?? 0}
- Total external settle successes: ${value.splitTrafficSnapshot.totals?.externalSettleSuccessEvents ?? 0}
- Total self-test settle successes: ${value.splitTrafficSnapshot.totals?.selfTestSettleSuccessEvents ?? 0}
- Interpretation: ${value.splitTrafficSnapshot.interpretation || 'No split traffic snapshot interpretation recorded.'}

| Project host | Quotes | Payment headers | Settles | External settles | Self-test settles | Settlement gaps | Top products |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
${splitTrafficRows}

## Stale Information Corrections

| Old / stale information | Current information | Maintenance action |
| --- | --- | --- |
${correctionRows}

## Per-Tool Purchase Handoff

Recent split-project infrastructure updates that should trigger directory recrawl or metadata refresh:

| Update type | Observed | Endpoints | Resources | Next action |
| --- | --- | ---: | ---: | --- |
${infrastructureRows}

## Maintenance Rules

- Re-run external channel refresh after route count, OpenAPI, pricing, homepage positioning, payment address, support contact, or public asset changes.
- Update this ledger together with \`directory-channel-registry.json\`, \`submission-pack.json\`, \`priority-execution-queue.json\`, and \`x402-split-projects-execution-pack.md\`.
- No secrets or payment headers in channel records. Store only public URLs, channel states, route counts, and public evidence links.
- Verification commands: \`node scripts/test-public-channel-maintenance-ledger.mjs\`, \`node scripts/test-key-url-channel-records.mjs\`, and public readback of changed channel pages.
`;
}
