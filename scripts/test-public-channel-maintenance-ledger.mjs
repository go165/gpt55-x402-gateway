import assert from 'node:assert/strict';
import fs from 'node:fs';

const jsonPath = 'docs/channel-submission-pack/public-channel-maintenance-ledger.json';
const mdPath = 'docs/channel-submission-pack/public-channel-maintenance-ledger.md';

assert.ok(fs.existsSync(jsonPath), 'machine-readable public channel maintenance ledger must exist');
assert.ok(fs.existsSync(mdPath), 'human-readable public channel maintenance ledger must exist');

const ledger = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const splitSnapshot = JSON.parse(fs.readFileSync('docs/channel-submission-pack/latest-split-traffic-24h.json', 'utf8'));
const latestDirectorySubmission = fs.readFileSync('logs/directory-submissions.jsonl', 'utf8')
  .trim()
  .split(/\r?\n/)
  .filter(Boolean)
  .map((line) => JSON.parse(line))
  .findLast((row) => row.directory === 'split-projects-public-channels');
assert.ok(latestDirectorySubmission, 'missing split-projects-public-channels submission row');
const latestScoutSubmission = fs.readFileSync('logs/directory-submissions.jsonl', 'utf8')
  .trim()
  .split(/\r?\n/)
  .filter(Boolean)
  .map((line) => JSON.parse(line))
  .findLast((row) => (
    row.directory === 'split-projects-public-channels'
    && row.channels?.x402scout?.discoveryAfter?.matchCount > 0
    && (row.channels?.x402scout?.submissions || []).length > 0
  ));
assert.ok(latestScoutSubmission, 'missing split-projects-public-channels x402Scout submission row');
const latestScoutStatusCounts = countStatuses(latestScoutSubmission.channels.x402scout.submissions);
assert.equal(ledger.schemaVersion, '2026-07-03.public-channel-maintenance-ledger.v1');
assert.equal(ledger.generatedAt, registryLatestObservedAt());
assert.equal(ledger.sourceOfTruth.promotionIndex, 'docs/channel-submission-pack/558686-promotion-index.md');
assert.equal(ledger.scope.projectCount, 5);
assert.equal(
  ledger.scope.splitRouteCount,
  ledger.scope.projects
    .filter((project) => project.id !== 'gpt55-main-model-gateway')
    .reduce((sum, project) => sum + project.routeCount, 0),
);
assert.deepEqual(ledger.scope.domains, [
  'gpt55.558686.xyz',
  'x402-utils.558686.xyz',
  'x402-wallet.558686.xyz',
  'x402-seller.558686.xyz',
  'x402-key.558686.xyz',
]);

for (const id of ['x402scan', '402index', 'x402scout', 'agents-net', 'agent-tools-cloud', 'x402-list']) {
  assert.ok(ledger.channels[id], `missing channel ${id}`);
  assert.equal(ledger.channels[id].publicChannel, true, `${id} must be marked public`);
  assert.ok(ledger.channels[id].latestSubmissionAt, `${id} missing latestSubmissionAt`);
  assert.ok(ledger.channels[id].maintenance.updateWhen.length >= 2, `${id} missing maintenance triggers`);
}

assert.equal(ledger.channels.x402scan.projects.keyUrlTools.serverUrl, 'https://www.x402scan.com/server/8e083977-59a3-4090-b96c-c34145233105');
assert.equal(ledger.channels.x402scan.projects.keyUrlTools.result, 'successfully_registered_12_of_12_resources');
assert.equal(ledger.channels.x402scan.projects.utilityTools.resourceCount, 14);
assert.equal(ledger.channels.x402scan.projects.walletTools.resourceCount, 8);
assert.equal(ledger.channels.x402scan.projects.sellerGrowth.resourceCount, 9);
assert.equal(ledger.channels.x402scan.projects.keyUrlTools.resourceCount, 12);
assert.equal(ledger.channels['402index'].acceptedRouteCount, 38);
assert.equal(ledger.channels['402index'].latestRefreshAttempt.submitted, latestDirectorySubmission.channels.index402.submitted);
assert.equal(ledger.channels['402index'].latestRefreshAttempt.acceptedOrUnchangedCount, latestDirectorySubmission.channels.index402.okCount + latestDirectorySubmission.channels.index402.skippedCount);
assert.equal(ledger.channels['402index'].latestRefreshAttempt.rateLimitedCount, latestDirectorySubmission.channels.index402.submissions.filter((item) => item.status === 429).length);
assert.ok(ledger.channels['402index'].latestRefreshAttempt.pendingRouteCount >= 0);
if (ledger.channels['402index'].latestRefreshAttempt.rateLimitedCount > 0) {
  assert.match(ledger.channels['402index'].latestRefreshAttempt.nextAction, /rate|remaining|accepted routes/i);
}
assert.equal(ledger.channels.x402scout.discoveryMatchCount, latestScoutSubmission.channels.x402scout.discoveryAfter.matchCount);
assert.equal(
  ledger.channels.x402scout.status,
  (latestScoutStatusCounts[429] || 0) > 0 ? 'metadata_refresh_rate_limited_discovered' : 'discovered_or_already_accepted',
);
assert.equal(ledger.channels.x402scout.latestRefreshAttempt.submitted, latestScoutSubmission.channels.x402scout.submitted);
assert.equal(ledger.channels.x402scout.latestRefreshAttempt.successfulRefreshCount, latestScoutSubmission.channels.x402scout.submissions.filter((item) => item.ok && item.status >= 200 && item.status < 300).length);
assert.equal(ledger.channels.x402scout.latestRefreshAttempt.existingUrlConflictCount, latestScoutStatusCounts[409] || 0);
assert.equal(ledger.channels.x402scout.latestRefreshAttempt.rateLimitedCount, latestScoutStatusCounts[429] || 0);
assert.equal(ledger.channels.x402scout.latestRefreshAttempt.pendingMetadataRefreshCount, 38);
if ((latestScoutStatusCounts[409] || 0) > 0) {
  assert.match(ledger.channels.x402scout.latestRefreshAttempt.nextAction, /re-fetch|update endpoint|support/i);
} else {
  assert.match(ledger.channels.x402scout.latestRefreshAttempt.nextAction, /cooldown|rerun/i);
}
assert.equal(ledger.channels.x402scout.supportPacketJson, 'docs/channel-submission-pack/x402scout-split-refresh-support-packet.json');
assert.equal(ledger.channels.x402scout.supportPacketMarkdown, 'docs/channel-submission-pack/x402scout-split-refresh-support-packet.md');
assert.ok(ledger.splitTrafficSnapshot, 'ledger must include latest split traffic snapshot');
assert.equal(ledger.splitTrafficSnapshot.source, 'docs/channel-submission-pack/latest-split-traffic-24h.json');
assert.equal(ledger.splitTrafficSnapshot.totals.externalSettleSuccessEvents, 0);
assert.equal(ledger.splitTrafficSnapshot.totals.selfTestSettleSuccessEvents, splitSnapshot.totals.selfTestSettleSuccessEvents);
assert.equal(ledger.splitTrafficSnapshot.totals.quoteEvents, splitSnapshot.totals.quoteEvents);
assert.equal(ledger.splitTrafficSnapshot.totals.externalPaymentHeaderEvents, splitSnapshot.totals.externalPaymentHeaderEvents);
assert.equal(ledger.splitTrafficSnapshot.totals.paymentHeaderEvents, splitSnapshot.totals.paymentHeaderEvents);
assert.equal(ledger.splitTrafficSnapshot.totals.diagnosticPaymentHeaderEvents, splitSnapshot.totals.diagnosticPaymentHeaderEvents);
assert.equal(
  ledger.splitTrafficSnapshot.projects.find((project) => project.host === 'x402-utils.558686.xyz').settlementGapEvents,
  splitSnapshot.projects.find((project) => project.host === 'x402-utils.558686.xyz').settlementGapEvents,
);
assert.equal(
  ledger.splitTrafficSnapshot.projects.find((project) => project.host === 'x402-utils.558686.xyz').externalPaymentHeaderEvents,
  splitSnapshot.projects.find((project) => project.host === 'x402-utils.558686.xyz').externalPaymentHeaderEvents,
);
assert.equal(
  ledger.splitTrafficSnapshot.projects.find((project) => project.host === 'x402-seller.558686.xyz').selfTestSettleSuccessEvents,
  splitSnapshot.projects.find((project) => project.host === 'x402-seller.558686.xyz').selfTestSettleSuccessEvents,
);
assert.equal(
  ledger.splitTrafficSnapshot.projects.find((project) => project.host === 'x402-seller.558686.xyz').diagnosticPaymentHeaderEvents,
  splitSnapshot.projects.find((project) => project.host === 'x402-seller.558686.xyz').diagnosticPaymentHeaderEvents,
);
assert.equal(ledger.channels['agents-net'].status, 'submitted_waiting_review');
assert.equal(ledger.channels['agents-net'].submissions.length, 5);
assert.equal(ledger.channels['agent-tools-cloud'].status, 'listed_or_already_listed');
assert.equal(ledger.channels['agent-tools-cloud'].submissions.length, 5);
assert.equal(ledger.channels['x402-list'].status, 'blocked_email_cooldown');
assert.equal(ledger.channels['x402-list'].attempts.length, 5);
assert.ok(ledger.newlyFoundExternalChannels, 'ledger must include newly found external channels');
for (const id of ['agents-net', 'agent-tools-cloud', 'x402-list', '402ad', 'ontario-protocol', 'relai', 'floe', 'x402-direct', 'x402layer', 'proxies-sx']) {
  assert.ok(ledger.newlyFoundExternalChannels[id], `missing newly found external channel ${id}`);
}
assert.equal(ledger.newlyFoundExternalChannels['402ad'].status, 'available_but_paid_signature_gated');
assert.equal(ledger.newlyFoundExternalChannels['ontario-protocol'].status, 'validation_free_listing_paid');
assert.equal(ledger.newlyFoundExternalChannels.relai.status, 'blocked_requires_service_key');
assert.ok(ledger.nonGithubFiveProjectCoverage, 'ledger must include non-GitHub five-project coverage');
assert.equal(ledger.nonGithubFiveProjectCoverage.projectCount, 5);
assert.equal(ledger.nonGithubFiveProjectCoverage.githubExcluded, true);
assert.deepEqual(ledger.nonGithubFiveProjectCoverage.requiredDomains, ledger.scope.domains);
for (const id of ['x402scan', '402index', 'x402scout', 'x402index', 'cinderwright-discovery']) {
  const coverage = ledger.nonGithubFiveProjectCoverage.channels[id];
  assert.ok(coverage, `missing non-GitHub coverage channel ${id}`);
  assert.equal(coverage.coveredProjectCount, 5, `${id} must cover all five projects`);
  assert.equal(coverage.status, 'five_of_five_covered', `${id} must be marked 5/5 covered`);
  assert.deepEqual(coverage.missingDomains, [], `${id} must have no missing domains`);
}
for (const id of ['agents-net', 'agent-tools-cloud']) {
  const coverage = ledger.nonGithubFiveProjectCoverage.channels[id];
  assert.ok(coverage, `missing non-GitHub coverage channel ${id}`);
  assert.equal(coverage.coveredProjectCount, 5, `${id} must cover all five projects`);
  assert.equal(coverage.status, 'five_of_five_covered', `${id} must be marked 5/5 covered`);
  assert.deepEqual(coverage.missingDomains, [], `${id} must have no missing domains`);
  assert.equal(coverage.submissions.length, 5, `${id} must record five project submissions`);
}
assert.equal(ledger.nonGithubFiveProjectCoverage.channels['agents-net'].submissions[0].submissionId, 65);
assert.equal(ledger.nonGithubFiveProjectCoverage.channels['agents-net'].submissions[4].submissionId, 69);
assert.equal(ledger.nonGithubFiveProjectCoverage.channels['agent-tools-cloud'].submissions.find((item) => item.project === 'x402-agent-wallet-tools').slug, 'x402-wallet-558686-xyz-sub47');
assert.equal(ledger.nonGithubFiveProjectCoverage.channels['agent-tools-cloud'].submissions.find((item) => item.project === 'x402-seller-growth-tools').slug, 'x402-seller-558686-xyz-sub48');
assert.equal(ledger.nonGithubFiveProjectCoverage.channels['agent-tools-cloud'].submissions.find((item) => item.project === 'x402-key-url-tools').slug, 'x402-key-558686-xyz-sub49');
assert.equal(ledger.nonGithubFiveProjectCoverage.channels['x402-list'].status, 'blocked_email_cooldown');
assert.equal(ledger.nonGithubFiveProjectCoverage.channels['x402-list'].coveredProjectCount, 0);
assert.deepEqual(ledger.nonGithubFiveProjectCoverage.channels['x402-list'].missingDomains, ledger.scope.domains);
assert.ok(ledger.nonGithubFiveProjectCoverage.channels['x402-list'].latestAttempts.every((attempt) => attempt.status === 429));
assert.equal(ledger.nonGithubFiveProjectCoverage.channels.x402index.latestKeyUrlSubmission.status, 200);
assert.equal(ledger.nonGithubFiveProjectCoverage.channels.x402index.latestKeyUrlSubmission.responseSummary, 'Thanks for completing this form!');
assert.equal(ledger.nonGithubFiveProjectCoverage.channels['cinderwright-discovery'].latestKeyUrlSubmission.submissionId, 'sub_1783078390240');
assert.equal(ledger.nonGithubFiveProjectCoverage.channels['payapi-market'].coveredProjectCount, 4);
assert.equal(ledger.nonGithubFiveProjectCoverage.channels['payapi-market'].status, 'blocked_platform_error');
assert.deepEqual(ledger.nonGithubFiveProjectCoverage.channels['payapi-market'].missingDomains, ['x402-key.558686.xyz']);
assert.equal(ledger.nonGithubFiveProjectCoverage.channels['payapi-market'].latestKeyUrlAttempt.status, 500);
assert.match(ledger.nonGithubFiveProjectCoverage.channels['payapi-market'].latestKeyUrlAttempt.error, /Unable to process submission/);
assert.equal(ledger.nonGithubFiveProjectCoverage.channels['main-project-only-public-directories'].status, 'not_applicable_or_platform_controlled');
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
assert.ok(ledger.staleInformationCorrections.some((item) => item.from.includes('64') && item.to.includes('32 MCP tools')));
assert.ok(ledger.staleInformationCorrections.some((item) => item.from.includes('APIHub external auto-index page')));
assert.ok(ledger.staleInformationCorrections.some((item) => item.from.includes('awesome-x402 fork mirrors')));
assert.ok(
  ledger.recentInfrastructureUpdates.some((item) => (
    item.type === 'split-shallow-dedicated-handoff-default-repair'
    && item.projects?.some((project) => project.id === 'x402-key-url-tools' && project.primaryRouteId === 'api-url-readiness-check')
    && item.projects?.some((project) => project.id === 'x402-agent-wallet-tools' && project.primaryRouteId === 'receipt-gate-policy')
  )),
  'ledger must include the split shallow dedicated handoff default repair update',
);
assert.ok(
  ledger.recentInfrastructureUpdates.some((item) => (
    item.type === 'split-first-purchase-json-discovery-refresh'
    && item.projectCount === 4
    && item.projects?.every((project) => project.firstPurchaseJson?.endsWith('/x402/first-purchase.json'))
    && item.publicReadback?.standalonePromotionAssetsExposeFirstPurchase === true
    && item.publicReadback?.paymentCoreChanged === false
    && item.indexNowSubmission?.firstPurchaseOnly === true
    && item.indexNowSubmission?.submittedHostCount === 4
    && item.indexNowSubmission?.submittedUrlCount === 4
    && item.indexNowSubmission?.endpointStatuses?.every((entry) => entry.apiIndexNow === 200 && entry.bing === 200 && entry.yandex === 202)
  )),
  'ledger must include the four-project compact first-purchase discovery refresh',
);
assert.ok(ledger.recentInfrastructureUpdates.some((item) => item.type === 'split-project-well-known-payment-activation-shortcuts'), 'ledger must include well-known payment activation shortcuts update');
assert.ok(
  ledger.recentInfrastructureUpdates.some((item) => (
    item.type === 'five-project-payment-required-short-client-pointer-live'
    && item.publicReadback?.verifiedFields?.includes('Payment-Required.firstPaymentClient')
    && item.publicReadback?.mainWalletSafety?.hasPayCommandInPaymentRequired === false
  )),
  'ledger must include five-project Payment-Required short client pointer update',
);
assert.ok(
  ledger.recentInfrastructureUpdates.some((item) => (
    item.type === 'split-project-well-known-top-level-payment-command-refresh-live'
    && item.publicReadback?.domains?.length === 4
    && item.publicReadback?.verifiedFields?.includes('firstPaymentClient')
    && item.publicReadback?.verifiedFields?.includes('commands.downloadInstallThenPayDedicated')
  )),
  'ledger must include split well-known top-level payment command refresh update',
);
assert.ok(ledger.recentInfrastructureUpdates.some((item) => item.type === 'split-project-directory-assets-payment-activation'), 'ledger must include directory asset payment activation update');
assert.ok(
  ledger.recentInfrastructureUpdates.some((item) => (
    item.type === 'split-project-indexnow-recrawl-support'
    && item.projectCount === 4
    && item.publicReadback?.keyFileLive === true
    && item.indexNowSubmission?.submittedUrlsPerHost === 26
    && item.indexNowSubmission?.endpointStatuses?.every((entry) => [200, 202].includes(entry.status))
  )),
  'ledger must include split-project IndexNow recrawl support update',
);
assert.ok(
  ledger.recentInfrastructureUpdates.some((item) => (
    item.type === 'seller-mcp-nonmodel-launch-and-promotion-refresh'
    && item.production?.serverToolCount === 12
    && item.production?.usesLlm === false
    && item.promotion?.x402Index?.unintendedRedTestSubmissions?.count === 4
    && item.traffic24h?.projects?.seller?.mcpIntegrationKitQuotes === 1
    && item.traffic24h?.totals?.externalSettleSuccessEvents === 0
    && item.slo?.latestProbe?.sellerQuoteTransientFailure === true
  )),
  'ledger must retain the seller MCP launch, promotion side effect, traffic, and SLO evidence',
);
assert.ok(
  ledger.recentInfrastructureUpdates.some((item) => (
    item.type === 'seller-mcp-test-wallet-paid-delivery-reconciled'
    && item.payment?.routeId === 'x402-mcp-integration-kit'
    && item.payment?.chainReconciled === true
    && item.payment?.logIndex === 104
    && item.payment?.deliveryStatusCode === 200
    && item.payment?.payerCategory === 'test_wallet'
    && item.payment?.externalRevenue === false
    && item.payment?.duplicateChainTransferSignals === 0
  )),
  'ledger must retain the reconciled seller MCP test-wallet evidence without counting it as revenue',
);
assert.ok(
  ledger.recentInfrastructureUpdates.some((item) => (
    item.type === 'utils-price-parity-support-packet-refresh'
    && item.liveQuoteReadback?.amountAtomic === '1000'
    && item.historicalEvidenceBoundary?.historicalAmountAtomic === '100'
  )),
  'ledger must include utils price parity support-packet refresh update',
);
assert.ok(
  ledger.recentInfrastructureUpdates.some((item) => (
    item.type === 'wallet-receipt-gate-copy-sharpening'
    && item.primaryAffectedRoute === 'receipt-gate-policy'
    && item.publicReadback?.verified?.some((entry) => entry.includes('homepage contains receipt-gate-policy first'))
  )),
  'ledger must include wallet receipt-gate copy sharpening update',
);
assert.ok(
  ledger.recentInfrastructureUpdates.some((item) => (
    item.type === 'seller-buyer-shortlist-copy-sharpening'
    && item.primaryAffectedRoute === 'x402-buyer-shortlist'
    && item.publicReadback?.verified?.some((entry) => entry.includes('homepage contains x402-buyer-shortlist first'))
  )),
  'ledger must include seller buyer-shortlist copy sharpening update',
);
assert.equal(ledger.evidence.noSecretsStored, true);
assert.equal(ledger.evidence.noPaidExternalSubmissionThisPass, true);

assert.equal(ledger.latestChannelAudit.type, 'public-channel-current-metadata-audit');
assert.equal(ledger.latestChannelAudit.observedAt, '2026-07-20T15:10:00+08:00');
assert.equal(ledger.latestChannelAudit.currentProjectMetadata.primaryCommercialOffer.routeId, 'api-codex-key-pack-100');
assert.equal(ledger.latestChannelAudit.currentProjectMetadata.primaryCommercialOffer.price, '$11.1112');
assert.equal(ledger.latestChannelAudit.currentProjectMetadata.mcpToolCount, 32);
for (const id of [
  'github-repository',
  'github-pages',
  '402index-main',
  'x402scout-main',
  'awesome-x402-pr',
  'awesome-agentic-commerce-pr',
  'quillhash-web3-security-tools-pr',
  'pulsemcp',
  'claude-marketplaces',
  'lobehub',
  'mcpservers',
  'apihub-current',
  'apihub-stale-external',
  'chiark-mcp-index',
  'x402scan',
]) {
  assert.ok(ledger.latestChannelAudit.channels[id], `latest channel audit missing ${id}`);
  assert.ok(ledger.latestChannelAudit.channels[id].readbackAt, `${id} missing current readback timestamp`);
  assert.match(
    ledger.latestChannelAudit.channels[id].status,
    /current|updated|stale|blocked|historical/,
    `${id} missing actionable consistency status`,
  );
}
assert.equal(ledger.latestChannelAudit.channels['402index-main'].status, 'updated_and_current');
assert.equal(ledger.latestChannelAudit.channels['402index-main'].serviceId, '7cfa7b78-c02e-46a6-b1ea-74b8a448cda4');
assert.equal(ledger.latestChannelAudit.channels['x402scout-main'].status, 'updated_and_current');
assert.equal(ledger.latestChannelAudit.channels['x402scout-main'].serviceId, 'a8434707-8bfd-45af-acde-769e70f36c93');
assert.equal(ledger.latestChannelAudit.channels['github-pages'].status, 'blocked_platform_build_stale_404');
assert.equal(ledger.latestChannelAudit.channels.lobehub.status, 'stale_platform_cache_refresh_attempted');

const text = fs.readFileSync(mdPath, 'utf8');
for (const needle of [
  'x402-key.558686.xyz',
  'gpt55.558686.xyz',
  'Agenstry',
  'Claude Marketplaces',
  'https://www.x402scan.com/server/8e083977-59a3-4090-b96c-c34145233105',
  `${ledger.scope.splitRouteCount} routes`,
  '402index',
  'x402scout',
  'Split Project Traffic Snapshot',
  'external settle successes: 0',
  'rate-limited',
  'x402index',
  'Cinderwright',
  'PayAPI Market',
  'sub_1783078390240',
  'stale information',
  'split-first-purchase-json-discovery-refresh',
  'split-project-well-known-payment-activation-shortcuts',
  'split-project-well-known-top-level-payment-command-refresh-live',
  'main-well-known-top-level-wallet-safety-payment-command-refresh-live',
  'five-project-payment-required-short-client-pointer-live',
  'split-project-directory-assets-payment-activation',
  'utils-price-parity-support-packet-refresh',
  'wallet-receipt-gate-copy-sharpening',
  'seller-buyer-shortlist-copy-sharpening',
  'Public Channel Metadata Audit',
  'a8434707-8bfd-45af-acde-769e70f36c93',
  'blocked_platform_build_stale_404',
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
  && item.nonGithubFiveProjectCoverage?.githubExcluded === true
  && item.nonGithubFiveProjectCoverage?.fiveOfFiveCovered?.includes('x402index')
  && item.nonGithubFiveProjectCoverage?.fiveOfFiveCovered?.includes('cinderwright-discovery')
  && item.nonGithubFiveProjectCoverage?.blocked?.some((entry) => entry.channel === 'payapi-market' && entry.missingDomains?.includes('x402-key.558686.xyz') && entry.status === 'blocked_platform_error')
  && item.nonGithubFiveProjectCoverage?.notApplicableOrPlatformControlled?.includes('main-project-only-public-directories')
  && item.staleInformationCorrections?.some((entry) => entry.includes('64 tools'))
)), 'registry recentUpdates missing five-project public channel maintenance ledger entry');

assert.ok(registry.recentUpdates.some((item) => (
  item.type === 'five-project-new-external-channel-discovery-and-submission'
  && item.projectCount === 5
  && item.agentsNet?.submissionIds?.['gpt55-main-model-gateway'] === 65
  && item.agentsNet?.submissionIds?.['x402-key-url-tools'] === 69
  && item.agentToolsCloud?.newlyListed?.['x402-agent-wallet-tools']?.slug === 'x402-wallet-558686-xyz-sub47'
  && item.agentToolsCloud?.newlyListed?.['x402-seller-growth-tools']?.slug === 'x402-seller-558686-xyz-sub48'
  && item.agentToolsCloud?.newlyListed?.['x402-key-url-tools']?.slug === 'x402-key-558686-xyz-sub49'
  && item.blockedOrGatedCandidates?.some((entry) => entry.channel === 'x402-list' && entry.status === 'blocked_email_cooldown')
  && item.blockedOrGatedCandidates?.some((entry) => entry.channel === '402.ad' && entry.status === 'available_but_paid_signature_gated')
  && item.blockedOrGatedCandidates?.some((entry) => entry.channel === 'Ontario Protocol' && entry.status === 'validation_free_listing_paid')
  && item.revenuePolicy?.includes('No paid external submission was executed')
)), 'registry recentUpdates missing new external channel discovery/submission entry');

console.log('public channel maintenance ledger ok');

function registryLatestObservedAt() {
  const registry = JSON.parse(fs.readFileSync('directory-channel-registry.json', 'utf8'));
  return (registry.recentUpdates || [])
    .map((item) => item.observedAt)
    .filter((value) => Number.isFinite(Date.parse(String(value || ''))))
    .sort((left, right) => Date.parse(right) - Date.parse(left))[0];
}

function countStatuses(submissions) {
  return (submissions || []).reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});
}
