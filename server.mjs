import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";
const REMOTE_MCP_URL = process.env.REMOTE_MCP_URL || "https://gpt55.558686.xyz/mcp";
const REMOTE_BASE_URL = process.env.REMOTE_BASE_URL || "https://gpt55.558686.xyz";

function jsonResponse(res, status, payload, headers = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "content-length": Buffer.byteLength(body),
    ...headers,
  });
  res.end(body);
}

function textResponse(res, status, body, contentType = "text/plain; charset=utf-8") {
  res.writeHead(status, {
    "content-type": contentType,
    "cache-control": "no-store",
    "content-length": Buffer.byteLength(body),
  });
  res.end(body);
}

async function readJsonFile(path) {
  return JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
}

async function remoteJson(path, fallback) {
  try {
    const response = await fetch(`${REMOTE_BASE_URL}${path}`, {
      headers: { accept: "application/json", "user-agent": "gpt55-x402-gateway-glama-wrapper/1.0" },
    });
    if (response.ok) return await response.json();
  } catch {
    // Directory crawlers should still get usable public discovery metadata if
    // the remote gateway is briefly unavailable from the wrapper environment.
  }
  return fallback;
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function rpcResult(id, result) {
  return { jsonrpc: "2.0", id: id ?? null, result };
}

function rpcError(id, code, message) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

function localInitialize(id) {
  return rpcResult(id, {
    protocolVersion: "2025-06-18",
    capabilities: {
      tools: {},
    },
    serverInfo: {
      name: "gpt55-x402-gateway",
      title: "GPT-5.5 x402 Gateway",
      version: "1.0.0",
    },
    instructions:
      "This container is a public/read-only Glama compatibility wrapper for the remote GPT-5.5 x402 gateway. Paid execution happens at the public x402 HTTP endpoints, not inside this container.",
  });
}

function localToolsList(id) {
  return rpcResult(id, {
    tools: [
      {
        name: "gpt55_gateway_directory",
        title: "GPT-5.5 x402 Gateway Directory",
        description:
          "Returns public endpoint, pricing, x402 discovery, and buyer-guide links for the remote GPT-5.5 x402 gateway.",
        inputSchema: {
          type: "object",
          properties: {},
          additionalProperties: false,
        },
      },
    ],
  });
}

function localToolCall(id, params = {}) {
  const name = params.name;
  if (name !== "gpt55_gateway_directory") {
    return rpcError(id, -32602, `Unknown local tool: ${name || ""}`);
  }
  return rpcResult(id, {
    content: [
      {
        type: "text",
        text: JSON.stringify(
          {
            service: REMOTE_BASE_URL,
            mcp: REMOTE_MCP_URL,
            serverJson: `${REMOTE_BASE_URL}/server.json`,
            x402: `${REMOTE_BASE_URL}/.well-known/x402`,
            pricing: `${REMOTE_BASE_URL}/pricing.json`,
            buyerGuide: `${REMOTE_BASE_URL}/buyer-guide.json`,
            payment: "Base USDC x402; no private keys or wallet signing are handled by this container.",
          },
          null,
          2,
        ),
      },
    ],
  });
}

function localBuyerGuide() {
  return {
    schemaVersion: "2026-06-10",
    title: "GPT-5.5 x402 Buyer Guide",
    service: {
      name: "GPT-5.5 x402 API Gateway",
      baseUrl: REMOTE_BASE_URL,
      openaiCompatible: true,
      accountRequired: false,
      subscriptionRequired: false,
    },
    payment: {
      protocol: "x402",
      network: "eip155:8453",
      asset: { symbol: "USDC", chain: "Base", address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" },
      payTo: "0x1f0130669ca6fd02e025a984cc038f139df19a2f",
      schemes: ["exact"],
      exact: { description: "Pay the fixed quoted amount for the selected endpoint." },
      upto: { enabled: false, description: "Disabled on the public production gateway; live 402 quotes advertise exact x402 only." },
    },
    quickstart: {
      lowestCostProofUrl: `${REMOTE_BASE_URL}/v1/x402-ping`,
      recommendedFirstPaidUrl: `${REMOTE_BASE_URL}/v1/paid/chat`,
      spendCapUsd: 0.0001,
    },
    featuredBuyerSafety: {
      walletSigningRiskKit: `${REMOTE_BASE_URL}/x402/wallet-signing-risk-kit`,
      prepayTrustCheck: `${REMOTE_BASE_URL}/x402/prepay-trust-check`,
      evmTransactionRiskDecoder: `${REMOTE_BASE_URL}/v1/paid/evm-transaction-risk-decoder`,
      eip712SignatureRiskDecoder: `${REMOTE_BASE_URL}/v1/paid/eip712-signature-risk-decoder`,
      approvalRiskAuditor: `${REMOTE_BASE_URL}/approval-risk-auditor/entrypoints/audit_approvals/invoke`,
    },
    merchantReadiness: {
      overview: `${REMOTE_BASE_URL}/x402/merchant-readiness`,
      sellerIntelligence: `${REMOTE_BASE_URL}/v1/paid/x402-seller-intel`,
      sellerActionPlan: `${REMOTE_BASE_URL}/v1/paid/x402-growth-plan`,
    },
    livePrices: {
      pricing: `${REMOTE_BASE_URL}/pricing.json`,
      x402Discovery: `${REMOTE_BASE_URL}/.well-known/x402`,
      rule: "Fetch the target endpoint without payment and use the HTTP 402 payment-required header as the authoritative amount immediately before paying.",
    },
  };
}

function normalizeBuyerGuideForWrapper(guide) {
  const normalized = structuredClone(guide || localBuyerGuide());
  normalized.payment = normalized.payment || {};
  normalized.payment.schemes = ["exact"];
  normalized.payment.exact = normalized.payment.exact || {
    description: "Pay the fixed quoted amount for the selected endpoint.",
  };
  normalized.payment.upto = {
    ...(normalized.payment.upto || {}),
    enabled: false,
    description: "Disabled in the public directory wrapper; fetch the live 402 quote and pay the exact amount.",
  };
  normalized.livePrices = normalized.livePrices || {};
  normalized.livePrices.rule = "Fetch the target endpoint without payment and use the HTTP 402 payment-required header as the authoritative exact amount immediately before paying.";
  return normalized;
}

function localPricing() {
  return {
    service: "GPT-5.5 x402 API Gateway",
    currency: "USD",
    settlement: {
      protocol: "x402",
      network: "eip155:8453",
      assetSymbol: "USDC",
      payTo: "0x1f0130669ca6fd02e025a984cc038f139df19a2f",
      schemes: ["exact"],
    },
    endpoints: [
      { id: "x402-ping", method: "GET or POST", path: "/v1/x402-ping", price: "$0.0001", amountAtomic: "100" },
      { id: "compact-chat", method: "GET or POST", path: "/v1/paid/chat", price: "$0.0001", amountAtomic: "100" },
      { id: "long-chat", method: "POST", path: "/v1/chat/completions/long", price: "$0.002134", amountAtomic: "2134" },
      { id: "max-output-chat", method: "POST", path: "/v1/chat/completions/max", price: "$0.066667", amountAtomic: "66667" },
      { id: "prepay-trust-check", method: "GET", path: "/v1/tools/x402-prepay-trust-check", price: "$0.004", amountAtomic: "4000" },
      { id: "evm-transaction-risk-decoder", method: "GET", path: "/v1/paid/evm-transaction-risk-decoder", price: "$0.01", amountAtomic: "10000" },
      { id: "eip712-signature-risk-decoder", method: "GET", path: "/v1/paid/eip712-signature-risk-decoder", price: "$0.01", amountAtomic: "10000" },
      { id: "seller-intelligence", method: "GET", path: "/v1/paid/x402-seller-intel", price: "$0.01", amountAtomic: "10000" },
      { id: "seller-action-plan", method: "GET", path: "/v1/paid/x402-growth-plan", price: "$0.009", amountAtomic: "9000" },
    ],
  };
}

function localRpc(payload) {
  const id = payload?.id ?? null;
  switch (payload?.method) {
    case "initialize":
      return localInitialize(id);
    case "notifications/initialized":
      return null;
    case "tools/list":
      return localToolsList(id);
    case "tools/call":
      return localToolCall(id, payload.params || {});
    case "resources/list":
      return rpcResult(id, { resources: [] });
    case "prompts/list":
      return rpcResult(id, { prompts: [] });
    default:
      return rpcError(id, -32601, `Method not handled by local wrapper: ${payload?.method || ""}`);
  }
}

async function proxyMcp(body, headers = {}) {
  const response = await fetch(REMOTE_MCP_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      "user-agent": "gpt55-x402-gateway-glama-wrapper/1.0",
      ...headers,
    },
    body,
  });
  return {
    status: response.status,
    contentType: response.headers.get("content-type") || "application/json; charset=utf-8",
    body: await response.text(),
  };
}

async function handleMcp(req, res) {
  if (req.method === "GET") {
    return jsonResponse(res, 200, {
      name: "gpt55-x402-gateway",
      remote_mcp_url: REMOTE_MCP_URL,
      note: "POST JSON-RPC requests here. The wrapper proxies to the public remote MCP endpoint and falls back to local introspection responses.",
    });
  }
  if (req.method !== "POST") {
    return jsonResponse(res, 405, { error: "method_not_allowed" }, { allow: "GET, POST" });
  }
  const body = await readBody(req);
  try {
    const proxied = await proxyMcp(body);
    if (proxied.status >= 200 && proxied.status < 500 && proxied.body) {
      return textResponse(res, proxied.status, proxied.body, proxied.contentType);
    }
  } catch {
    // Glama only needs the container to start and answer introspection. If the
    // public remote endpoint is temporarily unavailable, keep introspection live.
  }

  try {
    const payload = JSON.parse(body || "{}");
    if (Array.isArray(payload)) {
      const results = payload.map(localRpc).filter(Boolean);
      return jsonResponse(res, 200, results);
    }
    const result = localRpc(payload);
    if (result === null) {
      res.writeHead(202, { "cache-control": "no-store" });
      return res.end();
    }
    return jsonResponse(res, 200, result);
  } catch {
    return jsonResponse(res, 400, rpcError(null, -32700, "Invalid JSON"));
  }
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    if (url.pathname === "/" || url.pathname === "/health") {
      return jsonResponse(res, 200, { status: "ok", mcp: "/mcp", remote: REMOTE_MCP_URL });
    }
    if (url.pathname === "/server.json") {
      return jsonResponse(res, 200, await readJsonFile("./server.json"));
    }
    if (url.pathname === "/buyer-guide.json") {
      return jsonResponse(res, 200, normalizeBuyerGuideForWrapper(await remoteJson("/buyer-guide.json", localBuyerGuide())));
    }
    if (url.pathname === "/pricing.json") {
      return jsonResponse(res, 200, await remoteJson("/pricing.json", localPricing()));
    }
    if (url.pathname === "/mcp" || url.pathname === "/mcp/sse") {
      return handleMcp(req, res);
    }
    return jsonResponse(res, 404, { error: "not_found" });
  } catch (error) {
    return jsonResponse(res, 500, { error: "internal_error", message: String(error?.message || error) });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`gpt55-x402-gateway wrapper listening on http://${HOST}:${PORT}`);
});
