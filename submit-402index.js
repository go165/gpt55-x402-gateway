import fs from 'node:fs';
import path from 'node:path';
import 'dotenv/config';

const config = {
  publicBaseUrl: trimSlash(process.env.PUBLIC_BASE_URL || 'https://gpt55.558686.xyz'),
  logDir: process.env.LOG_DIR || path.join(process.cwd(), 'logs'),
  submitUrl: process.env.INDEX402_SUBMIT_URL || 'https://402index.io/api/v1/register',
  timeoutMs: Number(process.env.INDEX402_TIMEOUT_MS || 30000),
  maxItems: Number(process.env.INDEX402_MAX_ITEMS || 24),
  forceResubmit: process.env.INDEX402_FORCE_RESUBMIT === '1',
};

const endpointSpecs = [
  {
    path: '/v1/tools/x402-mcp-integration-kit',
    name: 'GPT55 x402 MCP Integration Kit',
    description: 'Deterministic MCP and x402 buyer onboarding package with Claude Desktop config, curl and official client handoff, spend caps, same-request retry rules, and receipt-gate configuration. No upstream model call is made. Fixed exact x402 Base USDC price $0.006. Canonical buyer start is https://gpt55.558686.xyz/x402/service and the route guide is https://gpt55.558686.xyz/x402/mcp-first-purchase-kit.',
    category: 'developer-tools/x402',
    httpMethod: 'POST',
  },
  {
    path: '/v1/paid/wallet-signing-safety-pack',
    name: 'GPT55 Wallet Signing Safety Pack',
    description: 'Buyer-owned x402 wallet signing safety pack for agents and wallets. Returns typed-data, calldata, chain, spender, allowance, receipt, and private-key boundary checks after payment. First-purchase activation is https://gpt55.558686.xyz/x402/wallet-signing-safety-pack.json and the dedicated buyer runtime is https://gpt55.558686.xyz/x402/wallet-signing-safety-pack-first-payment-client.mjs. The standard Payment-Required header now includes firstPaymentClient, paymentClientUrl, paymentActivationUrl, and sameRequestRetryRequired so header-only x402 clients can download the buyer-owned runtime, sign locally, and retry the same request with X-PAYMENT. Private keys are never sent to GPT55; use PAY_REAL_X402=1 EVM_PRIVATE_KEY=$EVM_PRIVATE_KEY in the downloaded client only from the buyer environment. Live quote is $0.018 exact x402 Base USDC.',
    category: 'security/wallet',
    httpMethod: 'POST',
  },
  {
    path: '/v1/paid/api-codex-key-pack-10',
    name: 'GPT55 API Key + URL Quota Pack',
    description: 'OpenAI-compatible API key plus base URL delivered after x402 payment. Best for agents and apps that need low-latency, high-frequency model calls without signing a payment header on every request. The paid response returns the buyer-owned API key, base_url https://sub2api.558686.xyz/v1, chat completions URL, models URL, quota metadata, and receipt evidence. Callable model range now starts with GPT-5.6 Soul using upstream gpt-5.6-sol, plus gpt-5.6 alias, gpt-5.4-mini, gpt-5.5, gpt-5.3-codex, and gpt-5.4. $10 model quota pack live quote is $1.11112 over x402 Base USDC or Solana USDC when advertised.',
    category: 'ai/api',
    httpMethod: 'GET',
  },
  {
    path: '/v1/paid/call-packs/gpt-5.4-mini-100',
    name: 'GPT55 gpt-5.4-mini 100 Call Pack',
    description: 'Prepaid GPT55 call credits for repeated gpt-5.4-mini chat calls. Best for buyers that want fewer x402 payment steps: one purchase covers 100 requests, returns a reusable pack token, and avoids per-call setup cost. Live quote is $0.2344 over x402 Base USDC or Solana USDC when advertised.',
    category: 'ai/text',
    httpMethod: 'GET',
  },
  {
    path: '/v1/chat/completions/gpt-5.4-mini',
    name: 'GPT55 gpt-5.4-mini Chat x402',
    description: 'Low-cost OpenAI-compatible chat completion route for mainstream short answers, routing decisions, extraction helpers, and buyer trials. Quote-first x402 endpoint with Base USDC and advertised Solana USDC settlement options. Live cap is $0.00293 per request.',
    category: 'ai/text',
    httpMethod: 'POST',
  },
  {
    path: '/v1/chat/completions/gpt-5.6-sol',
    name: 'GPT55 GPT-5.6 Soul Chat x402',
    description: 'Flagship OpenAI-compatible GPT-5.6 Soul chat route backed by upstream gpt-5.6-sol for advanced reasoning, production work, code, and structured responses. Quote-first x402 endpoint with Base USDC and advertised Solana USDC settlement options. Live cap is $0.091 per request, matching the GPT-5.5 premium price.',
    category: 'ai/text',
    httpMethod: 'POST',
  },
  {
    path: '/v1/chat/completions/gpt-5.5',
    name: 'GPT55 gpt-5.5 Chat x402',
    description: 'Premium OpenAI-compatible GPT-5.5 chat route for stronger reasoning, production work, code, and structured responses. Quote-first x402 endpoint with Base USDC and advertised Solana USDC settlement options. Live cap is $0.091 per request.',
    category: 'ai/text',
    httpMethod: 'POST',
  },
  {
    path: '/v1/chat/completions/gpt-5.3-codex',
    name: 'GPT55 gpt-5.3-codex Chat x402',
    description: 'OpenAI-compatible coding-agent chat route for patch planning, code review, and structured development output. Quote-first x402 endpoint with Base USDC and advertised Solana USDC settlement options. Live cap is $0.034 per request.',
    category: 'ai/coding',
    httpMethod: 'POST',
  },
  {
    path: '/v1/paid/chat',
    name: 'GPT-5.5 GET Chat x402',
    description: 'Buyer-friendly canonical GET GPT-5.5 x402 chat endpoint for agents and API directories. OpenAI-compatible GPT-5.5 chat over exact x402 Base USDC, costs $0.0001 per compact call, supports q/prompt/message plus max_tokens query parameters, and points buyers to /x402/chat.json plus /x402/quickstart.json.',
    category: 'ai/text',
  },
  {
    path: '/v1/paid/chat-cdp',
    name: 'GPT-5.5 GET Chat CDP/Bazaar Compatible x402',
    description: 'CDP/Bazaar-compatible GET GPT-5.5 compact chat endpoint for agents and API directories. Uses x402 exact Base USDC, costs $0.001 per call, and keeps the lower-price /v1/paid/chat $0.0001 entrypoint available for directories that support smaller payments.',
    category: 'ai/text',
  },
  {
    path: '/v1/paid/chat-long',
    name: 'GPT-5.5 GET Long Chat 4096 x402',
    description: 'Buyer-friendly GET GPT-5.5 long-output chat endpoint for agents and API directories. Uses x402 exact Base USDC, costs $0.002134 per call, and supports up to 4096 output tokens.',
    category: 'ai/text',
  },
  {
    path: '/v1/paid/chat-max',
    name: 'GPT-5.5 GET True Max-Output Chat 128k x402',
    description: 'Buyer-friendly GET GPT-5.5 true max-output chat endpoint for agents and API directories. Uses x402 exact Base USDC, costs $0.066667 per call, and supports up to 128000 output tokens.',
    category: 'ai/text',
  },
  {
    path: '/v1/paid/x402-growth-plan',
    name: 'GPT-5.5 x402 Growth Plan',
    description: 'Short canonical x402 seller growth-plan endpoint for machine buyers. Generates a prioritized directory visibility, pricing, buyer onboarding, search keyword, and retest checklist for x402 and paid MCP sellers. Costs $0.009 over x402 Base USDC and has near-zero upstream model cost.',
    category: 'market-intelligence',
    httpMethod: 'GET',
  },
  {
    path: '/v1/paid/x402-seller-intel',
    name: 'GPT-5.5 x402 Seller Intel',
    description: 'Short canonical x402 seller-intelligence endpoint for machine buyers. Bundles market benchmark, listing SEO, opportunity scan, directory rank snapshot, buyer shortlist, and MCP integration kit. Costs $0.01 over x402 Base USDC and has near-zero upstream model cost.',
    category: 'market-intelligence',
    httpMethod: 'GET',
  },
  {
    path: '/v1/paid/x402-base-builder-funding-readiness',
    name: 'GPT-5.5 x402 Base Builder Funding Readiness',
    description: 'Machine-buyable Base/x402 builder funding-readiness report. Scores shipped x402 infrastructure, external-only settlement evidence, directory visibility, buyer conversion gaps, Base builder funding targets, and next actions. Costs $0.019 exact x402 Base USDC and has near-zero upstream model cost.',
    category: 'market-intelligence',
    httpMethod: 'GET',
  },
  {
    path: '/v1/paid/bounty-ops-radar-report',
    name: 'Bounty Ops Radar x402 Report',
    description: 'Paid Bounty Ops Radar report snapshot for agents, bounty teams, and marketplaces. Returns public-read-only GitHub PR follow-up metrics, bounty opportunity evidence, buyer links, x402 metadata, and pilot purchase context. Costs $0.049 exact x402 Base USDC and has near-zero upstream model cost.',
    category: 'bounty-operations-intelligence',
    httpMethod: 'GET',
  },
  {
    path: '/v1/paid/evm-transaction-risk-decoder',
    name: 'EVM Transaction Risk Decoder',
    description: 'Machine-buyable EVM transaction pre-signing risk decoder. Decodes common approve, transfer, setApprovalForAll, permit, and multicall calldata, flags risky allowances, and returns a wallet or agent confirmation checklist. Costs $0.01 exact x402 Base USDC and requires no private key or transaction broadcast.',
    category: 'security/wallet',
    httpMethod: 'GET',
  },
  {
    path: '/v1/tools/x402-site-audit?url=https%3A%2F%2Fgpt55.558686.xyz&include_optional=true',
    name: 'GPT-5.5 x402 Site Audit',
    description: 'Deterministic x402/API buyer-readiness audit for sellers and agents. Checks discovery, OpenAPI, pricing, llms.txt, robots, sitemap, MCP metadata, health, endpoint counts, and payment quote metadata. Costs $0.001 over x402 Base USDC.',
    category: 'developer-tool',
  },
  {
    path: '/v1/tools/x402-quote-inspector?url=https%3A%2F%2Fgpt55.558686.xyz%2Fv1%2Fx402-ping&method=GET',
    name: 'GPT-5.5 x402 Quote Inspector',
    description: 'Inspect a public x402 endpoint quote without paying the target. Returns scheme, amount, network, asset, payTo, resource metadata, and buyer-readiness warnings. Costs $0.0005 over x402 Base USDC.',
    category: 'developer-tool',
  },
  {
    path: '/v1/tools/x402-batch-quote-inspector?urls=%5B%22https%3A%2F%2Fgpt55.558686.xyz%2Fv1%2Fx402-ping%22%2C%22https%3A%2F%2Fgpt55.558686.xyz%2Fv1%2Ftools%2Fx402-quote-inspector%22%5D&method=GET',
    name: 'GPT-5.5 x402 Batch Quote Inspector',
    description: 'Batch inspect up to 10 x402 endpoints without paying them. Useful for agents comparing quote metadata, schemes, networks, payTo addresses, and buyer-readiness. Costs $0.002 over x402 Base USDC.',
    category: 'developer-tool',
  },
  {
    path: '/v1/tools/x402-buyer-shortlist?urls=%5B%22https%3A%2F%2Fgpt55.558686.xyz%22%5D&query=quote&limit=5&verify_limit=5',
    name: 'GPT-5.5 x402 Buyer Shortlist',
    description: 'Build a buyer shortlist for x402 services with discovery fetches, advertised price ranking, live 402 quote checks, scheme/network/payTo verification, and warnings. Costs $0.005 over x402 Base USDC.',
    category: 'market-intelligence',
  },
  {
    path: '/v1/tools/x402-market-benchmark?query=ai&sources=%5B%22402index%22%2C%22x402.direct%22%2C%22x402scout%22%2C%22cdp-bazaar%22%5D&limit=50&pages=1&page_size=50',
    name: 'GPT-5.5 x402 Market Benchmark',
    description: 'Compare sampled x402 AI-like listings and prices across public directories, including 402Index, x402Scout, and CDP Bazaar. Designed for sellers tuning price and copy. Costs $0.006 over x402 Base USDC.',
    category: 'market-intelligence',
  },
  {
    path: '/v1/tools/x402-listing-seo-audit?url=https%3A%2F%2Fgpt55.558686.xyz&query=gpt-5.5%20x402&include_market=true',
    name: 'GPT-5.5 x402 Listing SEO Audit',
    description: 'Audit x402 listing SEO, market positioning, discovery metadata, price signals, OpenAPI, llms.txt, sitemap, and buyer-readiness signals. Costs $0.008 over x402 Base USDC.',
    category: 'market-intelligence',
  },
  {
    path: '/v1/tools/x402-opportunity-finder?focus=ai-tools&sources=%5B%22402index%22%2C%22x402.direct%22%2C%22x402scout%22%2C%22agora402%22%2C%22payai-discovery%22%5D&limit=80',
    name: 'GPT-5.5 x402 Opportunity Finder',
    description: 'Scan public x402 directories including 402Index for underserved product opportunities, candidate keywords, pricing bands, and directory positioning notes. Costs $0.009 over x402 Base USDC.',
    category: 'market-intelligence',
  },
  {
    path: '/v1/tools/x402-directory-rank-tracker?url=https%3A%2F%2Fgpt55.558686.xyz&pay_to=0x1f0130669ca6fd02e025a984cc038f139df19a2f&query=gpt-5.5%20x402&sources=%5B%22cdp-bazaar%22%2C%22402index%22%2C%22x402.direct%22%2C%22x402scout%22%2C%22payai-discovery%22%5D&pages=2&page_size=50',
    name: 'GPT-5.5 x402 Directory Rank Tracker',
    description: 'Track sampled first-seen rank and visibility across x402 directories by host, payTo, query, and service URL. Returns matched sources, competitor context, and concrete visibility fixes. Costs $0.01 over x402 Base USDC.',
    category: 'market-intelligence',
  },
  {
    path: '/v1/tools/x402-agentcore-integration-kit?base_url=https%3A%2F%2Fgpt55.558686.xyz&service_name=GPT-5.5%20x402%20Gateway&agent_name=research-agent&max_usdc_per_call=0.01',
    name: 'GPT-5.5 x402 AgentCore Integration Kit',
    description: 'Generate AgentCore Gateway, CDP Bazaar, MCP, curl, and x402 buyer integration snippets for paid tool routing. Includes Bazaar search terms, route hints, spend caps, quote checks, and verification checklist. Costs $0.006 over x402 Base USDC.',
    category: 'developer-tool',
  },
  {
    path: '/approval-risk-auditor/entrypoints/audit_approvals/invoke',
    name: 'Approval Risk Auditor x402 Agent',
    description: 'x402 EVM approval risk auditor. Scans ERC20, ERC721, and ERC1155 approvals, flags unlimited, stale, unknown, non-verified, and high-value approvals, and returns unsigned revoke calldata only. Costs $0.01 over x402 Base USDC.',
    category: 'security/wallet',
    httpMethod: 'GET',
  },
  {
    path: '/perps-funding-pulse/entrypoints/get_funding_pulse/invoke',
    name: 'Perps Funding Pulse x402 Agent',
    description: 'x402 perpetual futures funding monitor. Returns live funding, open interest, mark/oracle price, and venue warnings from public market data. Costs $0.01 over x402 Base USDC.',
    category: 'market-data/trading',
    httpMethod: 'GET',
  },
  {
    path: '/bridge-route-pinger/entrypoints/ping_bridge_routes/invoke',
    name: 'Bridge Route Pinger x402 Agent',
    description: 'x402 bridge route quote agent. Uses LI.FI quote data to return routes, ETA, gas, fees, output amounts, and requirements for cross-chain transfers. Costs $0.01 over x402 Base USDC.',
    category: 'defi/routing',
    httpMethod: 'GET',
  },
  {
    path: '/fresh-markets-watch/entrypoints/watch_fresh_markets/invoke',
    name: 'Fresh Markets Watch x402 Agent',
    description: 'x402 AMM factory event scanner. Finds recent PairCreated and PoolCreated logs with decoded market addresses, token addresses, block evidence, and warnings. Costs $0.01 over x402 Base USDC.',
    category: 'defi/monitoring',
    httpMethod: 'GET',
  },
  {
    path: '/lending-liquidation-sentinel/entrypoints/monitor_liquidation/invoke',
    name: 'Lending Liquidation Sentinel x402 Agent',
    description: 'x402 lending risk monitor. Reads Aave V3 account data and returns health factor, collateral/debt USD, buffer percent, and liquidation alert status. Costs $0.01 over x402 Base USDC.',
    category: 'defi/risk',
    httpMethod: 'GET',
  },
  {
    path: '/slippage-sentinel/entrypoints/estimate_slippage/invoke',
    name: 'Slippage Sentinel x402 Agent',
    description: 'x402 swap slippage estimator. Suggests safe slippage from pool depth, recent trade size, volatility, fees, and safety margin with explicit source warnings. Costs $0.01 over x402 Base USDC.',
    category: 'defi/risk',
    httpMethod: 'GET',
  },
];

fs.mkdirSync(config.logDir, { recursive: true });

const acceptedPayloads = config.forceResubmit ? new Set() : readAcceptedPayloadSignatures();
const submissions = [];
const skippedAlreadyAccepted = [];
const candidates = endpointSpecs
  .map((spec) => ({ spec, payload: buildPayload(spec) }))
  .filter(({ payload }) => {
    if (!acceptedPayloads.has(payloadSignature(payload))) return true;
    skippedAlreadyAccepted.push({
      url: payload.url,
      name: payload.name,
      reason: 'already_accepted_unchanged',
    });
    return false;
  });

for (const { payload } of candidates.slice(0, Math.max(1, config.maxItems))) {
  const result = await postJson(config.submitUrl, payload);
  submissions.push({
    payload,
    ok: result.ok || result.status === 409,
    status: result.status,
    response: summarizeResponse(result.json || result.text),
  });
  await sleep(300);
}

function buildPayload(spec) {
  const payload = {
    url: `${config.publicBaseUrl}${spec.path}`,
    name: spec.name,
    description: spec.description,
    protocol: 'x402',
    category: spec.category,
    provider: 'gpt55',
    http_method: spec.httpMethod || 'GET',
  };
  if (spec.probeBody) {
    payload.probe_body = JSON.stringify(spec.probeBody);
  }
  return payload;
}

const okCount = submissions.filter((item) => item.ok).length;
const record = {
  ts: new Date().toISOString(),
  directory: '402index',
  ok: okCount > 0 || skippedAlreadyAccepted.length > 0,
  submitted: submissions.length,
  okCount,
  skippedAlreadyAccepted: skippedAlreadyAccepted.length,
  submissions,
};

fs.appendFileSync(path.join(config.logDir, 'directory-submissions.jsonl'), `${JSON.stringify(record)}\n`);
console.log(JSON.stringify(record, null, 2));
process.exit(record.ok ? 0 : 1);

function readAcceptedPayloadSignatures() {
  const file = path.join(config.logDir, 'directory-submissions.jsonl');
  let rows = [];
  try {
    rows = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/).filter(Boolean).map(parseJson).filter(Boolean);
  } catch {
    return new Set();
  }
  const accepted = new Set();
  for (const row of rows) {
    if (row?.directory !== '402index' || !Array.isArray(row.submissions)) continue;
    for (const item of row.submissions) {
      if (!item?.ok || !item.payload) continue;
      accepted.add(payloadSignature(item.payload));
    }
  }
  return accepted;
}

function payloadSignature(payload) {
  return JSON.stringify({
    url: payload.url,
    name: payload.name,
    description: payload.description,
    protocol: payload.protocol,
    category: payload.category,
    provider: payload.provider,
    http_method: payload.http_method,
    probe_body: payload.probe_body || null,
  });
}

async function postJson(url, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.timeoutMs);
  try {
    const response = await fetch(url, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'user-agent': 'gpt55-402index-submit/1.0',
      },
      body: JSON.stringify(body),
    });
    const text = await response.text();
    return {
      ok: response.ok,
      status: response.status,
      json: parseJson(text),
      text,
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      json: null,
      text: '',
      error: error.message || String(error),
    };
  } finally {
    clearTimeout(timer);
  }
}

function summarizeResponse(value) {
  if (typeof value === 'string') return value.slice(0, 1000);
  if (!value || typeof value !== 'object') return value ?? null;
  return {
    message: value.message || null,
    error: value.error || null,
    service: value.service ? {
      id: value.service.id || null,
      name: value.service.name || null,
      url: value.service.url || null,
      source: value.service.source || null,
      status: value.service.status || null,
      healthStatus: value.service.health_status || null,
      probeStatus: value.service.probe_status || null,
      category: value.service.category || null,
      verified: value.service.verified ?? null,
      domainVerified: value.service.domain_verified ?? null,
    } : null,
    verification: value.verification ? {
      protocol: value.verification.protocol || null,
      httpStatus: value.verification.httpStatus ?? null,
      assetKnown: value.verification.assetKnown ?? null,
      version: value.verification.version ?? null,
    } : null,
  };
}

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function trimSlash(value) {
  return String(value || '').replace(/\/+$/, '');
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
