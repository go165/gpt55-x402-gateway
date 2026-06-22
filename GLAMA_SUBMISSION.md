# Glama Submission Packet

Use this packet to submit `go165/gpt55-x402-gateway` to Glama for the pending awesome-mcp-servers PR review.

## Submission Target

- Glama submit page: `https://glama.ai/mcp/servers`
- Repository: `https://github.com/go165/gpt55-x402-gateway`
- Dockerfile path: `Dockerfile`
- Local MCP endpoint after container start: `http://localhost:3000/mcp`
- Public remote MCP endpoint: `https://gpt55.558686.xyz/mcp`
- Public server metadata: `https://gpt55.558686.xyz/server.json`
- GitHub Pages docs: `https://go165.github.io/gpt55-x402-gateway/`
- Agent payment control plane release: `https://github.com/go165/gpt55-x402-gateway/releases/tag/v2026.06.21-agent-payment-control-plane`
- Wallet safety examples: `https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-signing-risk-kit`
- Wallet signing safety pack example: `https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-signing-safety-pack`
- MCP first-purchase example: `https://github.com/go165/gpt55-x402-gateway/tree/main/examples/mcp-first-purchase-kit`
- Agent payment control plane example: `https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-control-plane`
- AI crawler monetization example: `https://github.com/go165/gpt55-x402-gateway/tree/main/examples/ai-crawler-monetization-kit`
- x402 discovery: `https://gpt55.558686.xyz/.well-known/x402`
- Pricing: `https://gpt55.558686.xyz/pricing.json`

## Listing Copy

Title:

```text
GPT-5.5 x402 Gateway
```

Short description:

```text
Remote Streamable HTTP MCP gateway and x402 agent payment control plane for GPT-5.5 chat, wallet signing safety, MCP first purchase, AI crawler monetization, and Base USDC payment discovery.
```

Long description:

```text
GPT-5.5 x402 Gateway exposes a public MCP endpoint and paid HTTP execution endpoints for low-cost GPT-5.5 chat, text utilities, web utilities, JSON helpers, wallet signing safety, MCP first-purchase onboarding, AI crawler monetization, and buyer-ready x402 integration resources. The repository includes a no-secret Docker wrapper that starts locally, proxies to the public remote MCP endpoint, and falls back to MCP introspection responses for directory checks. Paid execution remains on the public x402 HTTP endpoints; the Docker wrapper does not handle private keys, wallet signatures, JWTs, custody, KYC, or payment execution. Buyer examples default to quote-only mode and require explicit buyer-owned opt-in for real x402 payment.
```

Tags:

```text
typescript,javascript,cloud-service,x402,base-usdc,mcp,streamable-http,agent-payments,payment-control-plane,wallet-security
```

## Buyer First-Purchase Evidence

First download the standalone buyer client once in your working directory:

```bash
curl -fsSLO https://gpt55.558686.xyz/x402/first-payment-client.mjs
npm install @x402/fetch @x402/core @x402/evm viem
```

Quote-only commands:

```bash
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
ROUTE_ID=mcp-integration-kit node first-payment-client.mjs
```

Expected paid result shapes:

- Wallet safety pack: `examples/wallet-signing-safety-pack/paid-result-shape.json`
- MCP integration kit: `examples/mcp-first-purchase-kit/paid-result-shape.json`

## Local Precheck

Run before submitting:

```bash
npm run smoke
```

Expected result:

```text
health=ok
server_json=ok
mcp_initialize=ok
mcp_tools_list=ok
```

Public CI evidence:

```text
https://github.com/go165/gpt55-x402-gateway/actions/workflows/smoke.yml
```

Latest verified CI run at packet update time:

```text
https://github.com/go165/gpt55-x402-gateway/actions/runs/27500511035
```

That workflow runs `npm run smoke` and `docker build -t gpt55-x402-gateway:ci .` on GitHub-hosted Ubuntu runners.

Optional Docker command for the Glama form or local validation:

```bash
docker build -t gpt55-x402-gateway .
docker run --rm -p 3000:3000 gpt55-x402-gateway
```

This environment may not allow Docker daemon access. If Docker build fails locally with `/var/run/docker.sock` permission denied, submit the repository anyway; Glama can build from the repository Dockerfile.

## Badge Follow-Up

After Glama creates a public page, verify that this URL no longer returns 404:

```text
https://glama.ai/mcp/servers/go165/gpt55-x402-gateway
```

Then update `punkpeye/awesome-mcp-servers#7782` by adding the score badge immediately after the repository link:

```markdown
[go165/gpt55-x402-gateway](https://github.com/go165/gpt55-x402-gateway) [![go165/gpt55-x402-gateway MCP server](https://glama.ai/mcp/servers/go165/gpt55-x402-gateway/badges/score.svg)](https://glama.ai/mcp/servers/go165/gpt55-x402-gateway) 📇 ☁️ - Remote Streamable HTTP MCP gateway for OpenAI-compatible GPT-5.5 chat and 100 text, web, JSON, merchant-readiness, and x402 discovery tools. Pay-per-call via x402 Base USDC, with public endpoint at `https://gpt55.558686.xyz/mcp`.
```

## Safety Boundary

Do not paste private keys, seed phrases, wallet signatures, JWTs, session cookies, app passwords, KYC documents, or payment credentials into Glama, GitHub comments, or Codex chat. This submission only uses public repository and public service URLs.
