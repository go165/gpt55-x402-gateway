import fs from 'node:fs';

const registry = JSON.parse(fs.readFileSync(new URL('../directory-channel-registry.json', import.meta.url), 'utf8'));
const submissionPack = JSON.parse(fs.readFileSync(new URL('../docs/channel-submission-pack/submission-pack.json', import.meta.url), 'utf8'));
const channels = registry.channels || [];
const githubPages = channels.find((channel) => channel.id === 'github-pages');
const buyerJumpPage = 'https://sub2api.558686.xyz';

assert(registry.service?.buyerJumpPage === buyerJumpPage, 'registry service must expose sub2api buyer jump page');
assert(registry.service?.startApplyBuyUrl === buyerJumpPage, 'registry service must use sub2api for start/apply/buy');
assert(registry.canonicalPromotionInterface?.buyerJumpPage === buyerJumpPage, 'canonical promotion interface must expose sub2api buyer jump page');
assert(registry.canonicalPromotionInterface?.startApplyBuyUrl === buyerJumpPage, 'canonical promotion interface must use sub2api for start/apply/buy');

const actionablePromotionText = JSON.stringify(channels.map((channel) => ({
  id: channel.id,
  promotionNotes: channel.promotionNotes,
  promotionRule: channel.promotionRule,
  nextAction: channel.nextAction,
})));
assert(!actionablePromotionText.includes('unified hub as the start/apply/buy interface'), 'channel promotion notes must not route start/apply/buy to the unified hub');
assert(actionablePromotionText.includes(buyerJumpPage), 'channel promotion notes must include sub2api buyer jump page');

assert(submissionPack.project?.buyerJumpPage === buyerJumpPage, 'submission pack project must expose sub2api buyer jump page');
assert(submissionPack.project?.startApplyBuyUrl === buyerJumpPage, 'submission pack project must use sub2api for start/apply/buy');
assert((submissionPack.publicAssets || []).includes(buyerJumpPage), 'submission pack public assets must include sub2api buyer jump page');
assert(!JSON.stringify(submissionPack.nextActions || []).includes('Use the service hub as the current buyer entry point.'), 'submission pack future actions must not route buyers to service hub as entry point');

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
