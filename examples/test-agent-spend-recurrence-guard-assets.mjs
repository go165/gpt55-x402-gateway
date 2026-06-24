import fs from 'node:fs';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'docs/sitemap.xml',
  'docs/agent-spend-recurrence-guard.md',
  'server.json',
  'package.json',
  'examples/agent-spend-recurrence-guard/README.md',
  'examples/agent-spend-recurrence-guard/check-agent-spend-recurrence-guard.mjs',
  'examples/test-first-payment-client-spend-guard.mjs',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'Agent Spend Recurrence Guard', 'root README names spend guard');
assertIncludes(rootReadme, 'examples/agent-spend-recurrence-guard', 'root README links spend guard example');
assertIncludes(rootReadme, '/v1/tools/x402-agent-spend-recurrence-guard', 'root README links paid spend guard endpoint');

const pagesIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(pagesIndex, 'Agent Spend Recurrence Guard', 'Pages index names spend guard');
assertIncludes(pagesIndex, 'agent-spend-recurrence-guard.html', 'Pages index links spend guard page');
assertIncludes(pagesIndex, 'spendLedgerEntry', 'Pages index names spend ledger output');

const pagesDoc = fs.readFileSync('docs/agent-spend-recurrence-guard.md', 'utf8');
assertIncludes(pagesDoc, 'subscriptionless spend ledger', 'spend guard docs state ledger value');
assertIncludes(pagesDoc, 'mcpGuardConfig', 'spend guard docs name MCP guard config');
assertIncludes(pagesDoc, 'flowiseGuardConfig', 'spend guard docs name Flowise guard config');
assertIncludes(pagesDoc, 'runtimeGuardSnippet', 'spend guard docs name runtime guard snippet');

const exampleReadme = fs.readFileSync('examples/agent-spend-recurrence-guard/README.md', 'utf8');
assertIncludes(exampleReadme, 'does not use a private key', 'example README states no private key');
assertIncludes(exampleReadme, 'quote-only', 'example README states quote-only behavior');
assertIncludes(exampleReadme, 'spendLedgerEntry', 'example README names paid result spendLedgerEntry');

const script = fs.readFileSync('examples/agent-spend-recurrence-guard/check-agent-spend-recurrence-guard.mjs', 'utf8');
assertIncludes(script, 'https://gpt55.558686.xyz/x402/agent-spend-recurrence-guard.json', 'script loads live spend guard JSON');
assertIncludes(script, '/v1/tools/x402-agent-spend-recurrence-guard', 'script quotes paid spend guard endpoint');
assertIncludes(script, 'paymentSent: false', 'script is quote-only');

const sitemap = fs.readFileSync('docs/sitemap.xml', 'utf8');
assertIncludes(sitemap, 'agent-spend-recurrence-guard.html', 'Pages sitemap includes spend guard');

const server = JSON.parse(fs.readFileSync('server.json', 'utf8'));
const provided = server._meta?.['io.modelcontextprotocol.registry/publisher-provided'];
assert(provided?.agentSpendRecurrenceGuard === 'https://gpt55.558686.xyz/x402/agent-spend-recurrence-guard', 'server.json exposes spend guard page');
assert(provided?.agentSpendRecurrenceGuardGithubExamples?.includes('examples/agent-spend-recurrence-guard'), 'server.json exposes spend guard examples');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.scripts['spend-guard:quote'] === 'node examples/agent-spend-recurrence-guard/check-agent-spend-recurrence-guard.mjs', 'package has spend guard quote command');
assert(pkg.scripts['first-payment:spend-guard'] === 'node examples/test-first-payment-client-spend-guard.mjs', 'package has first-payment spend guard test');

const firstPaymentClient = fs.readFileSync('examples/x402-first-payment-client/first-payment-client.mjs', 'utf8');
assertIncludes(firstPaymentClient, "id === 'agent-spend-recurrence-guard'", 'first payment client supports spend guard route');
assertIncludes(firstPaymentClient, 'agent-spend-recurrence-guard.json', 'first payment client loads spend guard center');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
