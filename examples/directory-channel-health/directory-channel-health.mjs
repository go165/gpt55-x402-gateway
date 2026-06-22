import fs from 'node:fs';

const registryPath = new URL('../../directory-channel-registry.json', import.meta.url);
const registry = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
const timeoutMs = Number(process.env.DIRECTORY_CHANNEL_TIMEOUT_MS || 15000);

const checks = [];
for (const channel of registry.channels || []) {
  for (const check of channel.healthChecks || []) {
    checks.push(await runCheck(channel, check));
  }
}

const failed = checks.filter((check) => !check.ok);
const paidRetestGated = (registry.channels || [])
  .filter((channel) => channel.requiresPaidRetest)
  .map((channel) => ({
    id: channel.id,
    url: channel.url,
    currentStatus: channel.currentStatus,
    nextAction: channel.nextAction,
  }));

console.log(JSON.stringify({
  generatedAt: new Date().toISOString(),
  ok: failed.length === 0,
  policy: registry.policy,
  service: registry.service,
  channelCount: registry.channels.length,
  checkCount: checks.length,
  failed,
  paidRetestGated,
  checks,
}, null, 2));

process.exit(failed.length === 0 ? 0 : 1);

async function runCheck(channel, check) {
  const started = Date.now();
  try {
    const response = await fetch(check.url, {
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        accept: 'application/json,text/html,text/plain,*/*',
        'user-agent': 'gpt55-directory-channel-health/1.0',
      },
    });
    const text = await response.text();
    const missingTerms = (check.expectText || [])
      .filter((term) => !text.toLowerCase().includes(String(term).toLowerCase()));
    const acceptableStatus = Array.isArray(check.acceptableStatuses)
      ? check.acceptableStatuses.includes(response.status)
      : response.ok;
    const knownIssueObserved = Boolean(check.nonBlockingKnownIssue && acceptableStatus);
    const ok = knownIssueObserved || (response.ok && missingTerms.length === 0);
    return {
      channel: channel.id,
      url: check.url,
      ok,
      status: response.status,
      ms: Date.now() - started,
      controlledByUs: channel.controlledByUs,
      requiresPaidRetest: channel.requiresPaidRetest,
      currentStatus: channel.currentStatus,
      knownIssueObserved,
      missingTerms,
      knownIssues: channel.knownIssues || [],
      nextAction: channel.nextAction,
    };
  } catch (error) {
    return {
      channel: channel.id,
      url: check.url,
      ok: false,
      status: 0,
      ms: Date.now() - started,
      controlledByUs: channel.controlledByUs,
      requiresPaidRetest: channel.requiresPaidRetest,
      currentStatus: channel.currentStatus,
      error: error.message || String(error),
      missingTerms: check.expectText || [],
      knownIssues: channel.knownIssues || [],
      nextAction: channel.nextAction,
    };
  }
}
