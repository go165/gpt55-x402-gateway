# ToolSDK MCP Registry PR

Current status: submitted PR open, CI checks passing.

PR: https://github.com/toolsdk-ai/toolsdk-mcp-registry/pull/373

Submitted file:

`packages/aggregators/gpt55-x402-gateway.json`

Submitted metadata:

- Name: `GPT55 x402 Gateway`
- Package name: `gpt55-x402-gateway`
- Runtime: `node`
- Remote MCP endpoint: https://gpt55.558686.xyz/mcp
- Repository: https://github.com/go165/gpt55-x402-gateway
- Install/readme: https://gpt55.558686.xyz/llms-install.md

Verification evidence:

- GitHub CI `Package Schema Check`: success.
- GitHub CI `Biome Check`: success.
- Remote MCP `initialize`: HTTP 200, serverInfo.name `gpt55-x402-gateway`, tools capability present.

Follow-up checklist:

- Watch PR #373 for maintainer feedback.
- Do not open duplicate ToolSDK submissions.
- Keep the remote endpoint and install guide stable while review is pending.
