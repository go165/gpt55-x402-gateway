---
title: GPT55 x402 Agent Tools and Five Project Hub
description: Public hub for GPT55 x402 model gateway, deterministic utilities, wallet safety tools, seller growth tools, and API key plus URL packs.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "GPT55 x402 Agent Tools and Five Project Hub",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Public hub for five Beijing x402 projects: GPT55 model gateway, deterministic utilities, wallet signing safety, seller growth tools, and paid API key plus URL packs.",
  "url": "https://go165.github.io/gpt55-x402-gateway/",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "downloadUrl": "https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-signing-risk-kit",
  "releaseNotes": "https://github.com/go165/gpt55-x402-gateway/releases/tag/v2026.06.18-wallet-safety-router",
  "offers": [
    { "@type": "Offer", "name": "x402 prepay trust check", "price": "0.004", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/tools/x402-prepay-trust-check" },
    { "@type": "Offer", "name": "EVM transaction risk decoder", "price": "0.01", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/paid/evm-transaction-risk-decoder" },
    { "@type": "Offer", "name": "EIP-712 signature risk decoder", "price": "0.01", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/paid/eip712-signature-risk-decoder" }
  ],
  "keywords": "x402, agent payments, buyer conversion, quote to settle, wallet security, signing safety, AI crawler monetization, pay-per-crawl, MCP, Base USDC, agent payment safety, agent payment launchpad"
}
</script>

# GPT55 x402 Agent Tools and Five Project Hub

Public x402 hub for the GPT55 model/MCP gateway plus four standalone split projects: deterministic utility tools, wallet signing safety controls, seller growth tools, and API key plus URL packs. Shared public-channel records are maintained in [public-channel-maintenance-ledger.md](channel-submission-pack/public-channel-maintenance-ledger.md).

## Start Here

- Human buyer, search engine, AI agent, x402 directory, MCP directory, or API marketplace: use the required buyer jump page at [https://sub2api.558686.xyz](https://sub2api.558686.xyz) as the start/apply/buy entry. The unified GPT55 x402 service hub stays at [https://gpt55.558686.xyz/x402/service](https://gpt55.558686.xyz/x402/service). Machine-readable discovery lives at [service.json](https://gpt55.558686.xyz/x402/service.json), [tools.json](https://gpt55.558686.xyz/tools.json), [apis.json](https://gpt55.558686.xyz/apis.json), [server.json](https://gpt55.558686.xyz/server.json), and the [channel submission pack](channel-submission-pack/). Public channel state for `gpt55.558686.xyz`, `x402-utils.558686.xyz`, `x402-wallet.558686.xyz`, `x402-seller.558686.xyz`, and `x402-key.558686.xyz` is tracked in [public-channel-maintenance-ledger.md](channel-submission-pack/public-channel-maintenance-ledger.md).
- Buyer agent, MCP client, wallet UI, or x402 seller moving from quote probes to a real first purchase: open Translate First Purchase first, then use the Payment Failure Doctor or MCP First Purchase Kit depending on whether the next job is recovery or setup, and use the Buyer Client Adapter Pack for buyer-owned `X-PAYMENT` wiring. The GitHub examples check wallet safety, MCP integration, and seller mini-check routes in one quote-only pass.
- Buyer agent looking for the lowest-friction first paid proof: open Translate First Purchase, then run the GitHub example to quote `/v1/tools/translate` without signing or paying.
- Buyer agent or MCP client with a live 402 quote but no final payment policy: open the Agent Payment Risk Gate, then run the GitHub risk-gate example to check amount, network, payTo, spend cap, and receipt evidence before wallet-owned payment.
- Buyer, MCP client, wallet agent, or integrator with a live 402 quote but unclear official-client payment code: open the x402 Client Compatibility Adapter, then run the GitHub client-compatibility example to verify amount, network, payTo, `officialClientAdapter`, `sameRequestRetry`, and receipt requirements before paying.
- Buyer-owned wallet, MCP client, Flowise node, or agent runtime that needs copy-paste code to turn a live quote into a local `X-PAYMENT` retry: open the x402 Buyer Client Adapter Pack, then run the GitHub buyer-client-adapter example to verify amount, network, payTo, `nodeFetchClient`, `mcpWrapperConfig`, `sameRequestRetryChecklist`, and receipt capture rules before paying.
- Buyer, agent wallet, MCP client, or seller whose quote did not become a settled paid response: open the x402 Payment Failure Doctor, then run the GitHub payment-failure example to verify the live diagnostic quote and buy a `paymentRecoveryPack`, `buyerSupportPacket`, `recoveryRunbook`, and `repeatPurchaseContract` only from a buyer-owned x402 client.
- Buyer wallet, MCP client, or Flowise node with Base USDC available but no payment header yet: open the x402 Wallet Funding Readiness Doctor, then run the GitHub wallet-funding example to verify amount, network, payTo, `paymentHeaderReadiness`, `officialClientHandoff`, and same-request retry before paying.
- Buyer, wallet agent, MCP client, or seller that already has a paid response and needs proof before repeat spend or dispute: open the x402 Receipt Dispute Pack, then run the GitHub receipt-dispute example to verify the live quote and buy a `disputePacket` only from a buyer-owned x402 client.
- Buyer-owned agent, MCP client, or Flowise node that already has a paid JSON result and needs to know whether it can execute or must repurchase: open the x402 Receipt-Bound Execution Gate, then run the GitHub receipt-bound example to verify the live quote and buy `reuseDecision`, `mcpGateConfig`, `flowiseGateConfig`, and `nextPurchaseRequired` only from a buyer-owned x402 client.
- x402 or paid MCP seller with inconsistent directory grading, stale listing copy, or metadata drift: open the x402 Directory Compliance Repair Pack, then run the GitHub directory-repair example to verify the live quote and buy `metadataPatch`, `directorySubmissionCopy`, and `retestPlan` only from a seller-owned x402 client.
- x402 seller with quote traffic but weak paid conversion: start from the buyer jump page at [https://sub2api.558686.xyz](https://sub2api.558686.xyz), open the x402 Seller Price Ladder Optimizer, then run the GitHub seller-price-ladder example to verify amount, network, payTo, `routePriceLadder`, `abTestPlan`, `upgradePath`, and `rollbackRules` before paying.
- Enterprise buyer, agent treasury, paid API seller, MCP marketplace operator, Flowise builder, procurement owner, compliance team, or conversion operator that needs premium executable policy output: open the Premium Agent Commerce Tools below. These high-value routes return JSON policy/config/evidence packs after a buyer-owned x402 payment and currently range from `$8.90` to `$49.90`.
- Buyer or agent that hesitates after a live 402 quote: open the Payment Evidence Center, then run the GitHub evidence example to verify amount, network, payTo, receipt headers, and paid JSON evidence without paying.
- Buyer or agent that already paid and needs proof before trusting the paid result: open the x402 Receipt Verifier, then run the GitHub verifier example to recompute receiptHash, actionRef, payTo, network, amount, route, and transaction evidence without signing or paying.
- Wallet buyer evaluating `wallet-signing-safety-pack`: open the standalone Wallet Signing Safety Pack page, then run `npm run wallet-policy:quote` to fetch the live 402 quote and compute a local `paymentPolicyDecision` before any private key or payment is involved.
- Agent, wallet, or MCP buyer moving from quote probes to a real first payment: open the Agent Payment Safety Control Plane, then run the GitHub safety-control-plane example to verify route, spend cap, payTo, network, and expected receipt fields without paying.
- Buyer agent that already received `x402NextPurchase`: open the x402 Next Purchase Router, then run the GitHub example to choose the next wallet-safety or MCP route without paying.
- Buyer that needs the broader discovery and checkout map: open the Agent Payment Control Plane, then run the GitHub control-plane example to inspect route selection and quote policy without paying.
- Agent or MCP client that needs a local payment allowlist before spending: open the Agent Payment Policy Manifest, then run the GitHub policy checker to verify live 402 amount, asset, network, and payTo without paying.
- Agent or MCP operator that needs buyer-owned payment policy compiled into guard config: open the Agent Payment Policy Compiler, then run the GitHub quote-only example to verify amount, network, payTo, `mcpGuardConfig`, `flowiseGuardConfig`, and `x402PaymentChecklist` before paying.
- Team, agent platform, or MCP operator that needs finance/security approval before enabling real x402 spend: open the Agent Payment Approval Pack, then run the GitHub quote-only example to verify amount, network, payTo, `budgetApproval`, `securityReview`, `mcpApprovalGateConfig`, and `flowiseApprovalGateConfig` before paying.
- Agent or MCP operator that needs to decide whether the next repeated spend is allowed: open the Agent Spend Recurrence Guard, then run the GitHub quote-only example to verify amount, network, payTo, `spendLedgerEntry`, `mcpGuardConfig`, `flowiseGuardConfig`, and `runtimeGuardSnippet` before paying.
- Wallet runtime, MCP client, Flowise node, or agent wallet that needs a final allow/manual_review/deny gate before money moves: open the Wallet Runtime Spend Guard, then run the GitHub quote-only example to verify amount, network, payTo, and the paid alias before paying.
- x402 seller with many quotes but few settles: open Checkout Source Quality, then run the GitHub example to separate likely buyers from monitors, indexers, and internal tests before changing prices or adding endpoints.
- Content site, docs site, API publisher, or MCP service monetizing AI crawler traffic: open the AI Crawler Monetization Kit, then run the GitHub crawler-monetization example to generate protected route tiers, x402 discovery copy, robots.txt, llms.txt, `edgeGatewayPolicy`, `mcpPaymentPolicy`, receipt evidence schema, conversion event schema, and a copy-paste deployment plan.
- Agent wallet, trading bot, MCP client, or Flowise node checking DeFi actions before money moves: open the DeFi Agent Gateway, then run the GitHub quote-only example to verify MEV, slippage, bridge, approval, liquidation, LP, arbitrage, funding, and fresh-market routes before any buyer-owned payment.
- Buyer unsure which x402 route to buy first: open the First Purchase Router, then run the GitHub first-purchase-router example to verify live amount, network, and payTo without paying.
- Agent or wallet buyer evaluating paid x402 endpoints: open the Buyer Conversion Suite first, then use the GitHub buyer-conversion example pack to choose the safest first paid URL without paying.
- Agent payment integrator: open the Agent Commerce Suite, load the Buyer Payment Policy Pack, then decode the first quote with the GitHub example pack or the AgentCore/MCP buyer quickstart. After paying the first decision endpoint, read `buyerAgentPaymentDecision`, `agentPolicyInputs`, and `receiptEvidenceRequiredAfterPayment` before any target payment.
- About to pay or sign: use the wallet signing risk kit first.
- About to revoke, approve, or move treasury funds: use the approval risk auditor.
- Selling an x402 or paid MCP API: use the merchant readiness page, quote the $0.006 seller mini-check first, then buy the growth plan or seller intelligence when you need the deeper report.
- Directory or marketplace reviewer: open the merchant-readiness brief for copy-paste listing text and live quote steps.

## Paid Result Contract

After a real buyer-owned x402 payment, the high-intent paid routes return buyer-facing fields that make the result understandable without reading the whole JSON:

- `purchaseResultCard`: the shortest human-readable result card with `buyerOutcome`, `topResult`, `nextStep`, `repurchasePrompt`, recommended repeat route, and receipt evidence.
- `paidExperienceSummary`: a short human summary with `buyerOutcome`, `topResult`, `nextStep`, `repeatUseCase`, `repurchasePrompt`, and receipt evidence.
- `buyerActionChecklist`: a direct three-step action list with receipt headers, next paid route, and the repeat trigger for the next signing or payment decision.
- `repeatPurchaseContract`: the machine-readable rule for when the paid result is no longer reusable and the buyer should purchase the same check again.
- `x402NextPurchase`: a machine-readable repeat-purchase router with the next quote-only command, max spend, URL, network, payTo policy, and receipt verifier.

Route-specific repeat paths are explicit: `x402-buyer-prepay-risk-score` repeats before paying any unfamiliar x402 URL, `x402-agent-spend-recurrence-guard` repeats before every repeated agent payment, `wallet-runtime-spend-guard` repeats before every wallet-runtime payment gate, budget burst, route change, payTo/network drift, or missing receipt event, `x402-seller-mini-check` repeats after seller copy/price/tag changes, `wallet-signing-safety-pack` repeats before each new signing or approval bundle, and `x402-mcp-integration-kit` repeats for each new buyer agent or MCP runtime.

## Live Links

- Agent Payment Launchpad Pages brief: https://go165.github.io/gpt55-x402-gateway/agent-payment-launchpad.html
- MCP First Purchase Kit examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/mcp-first-purchase-kit
- Agent Payment Launchpad examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-launchpad
- x402 MCP First Purchase Kit: https://gpt55.558686.xyz/x402/mcp-first-purchase-kit
- x402 MCP First Purchase Kit JSON: https://gpt55.558686.xyz/x402/mcp-first-purchase-kit.json
- x402 MCP First Purchase Kit Pages brief: https://go165.github.io/gpt55-x402-gateway/mcp-first-purchase.html
- x402 MCP First Purchase Kit examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/mcp-first-purchase-kit
- x402 Translate First Purchase: https://gpt55.558686.xyz/x402/translate-first-purchase
- x402 Translate First Purchase JSON: https://gpt55.558686.xyz/x402/translate-first-purchase.json
- x402 Translate First Purchase Pages brief: https://go165.github.io/gpt55-x402-gateway/translate-first-purchase.html
- x402 Translate First Purchase examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/translate-first-purchase
- Payment Evidence Center: https://gpt55.558686.xyz/x402/payment-evidence-center
- Payment Evidence Center JSON: https://gpt55.558686.xyz/x402/payment-evidence-center.json
- Payment Evidence Center Pages brief: https://go165.github.io/gpt55-x402-gateway/payment-evidence-center.html
- Payment Evidence Center examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/payment-evidence-center
- x402 Receipt Verifier: https://gpt55.558686.xyz/x402/receipt-verifier
- x402 Receipt Verifier JSON: https://gpt55.558686.xyz/x402/receipt-verifier.json
- x402 Receipt Verifier Pages brief: https://go165.github.io/gpt55-x402-gateway/receipt-verifier.html
- x402 Receipt Verifier examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/receipt-verifier
- Agent Payment Control Plane: https://gpt55.558686.xyz/x402/agent-payment-control-plane
- Agent Payment Control Plane JSON: https://gpt55.558686.xyz/x402/agent-payment-control-plane.json
- Agent Payment Control Plane Pages brief: https://go165.github.io/gpt55-x402-gateway/agent-payment-control-plane.html
- Agent Payment Control Plane examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-control-plane
- Agent Payment Safety Control Plane: https://gpt55.558686.xyz/x402/agent-payment-safety-control-plane
- Agent Payment Safety Control Plane JSON: https://gpt55.558686.xyz/x402/agent-payment-safety-control-plane.json
- Agent Payment Safety Control Plane Pages brief: https://go165.github.io/gpt55-x402-gateway/agent-payment-safety-control-plane.html
- Agent Payment Safety Control Plane examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-safety-control-plane
- Agent Payment Risk Gate: https://gpt55.558686.xyz/x402/agent-payment-risk-gate
- Agent Payment Risk Gate JSON: https://gpt55.558686.xyz/x402/agent-payment-risk-gate.json
- Agent Payment Risk Gate Pages brief: https://go165.github.io/gpt55-x402-gateway/agent-payment-risk-gate.html
- Agent Payment Risk Gate examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-risk-gate
- x402 Client Compatibility Adapter: https://gpt55.558686.xyz/x402/client-compatibility-adapter
- x402 Client Compatibility Adapter JSON: https://gpt55.558686.xyz/x402/client-compatibility-adapter.json
- x402 Client Compatibility Adapter paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-client-compatibility-adapter
- x402 Client Compatibility Adapter Pages brief: https://go165.github.io/gpt55-x402-gateway/client-compatibility-adapter.html
- x402 Client Compatibility Adapter examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/client-compatibility-adapter
- x402 Buyer Client Adapter Pack: https://gpt55.558686.xyz/x402/buyer-client-adapter-pack
- x402 Buyer Client Adapter Pack JSON: https://gpt55.558686.xyz/x402/buyer-client-adapter-pack.json
- x402 Buyer Client Adapter Pack paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-buyer-client-adapter-pack
- x402 Buyer Client Adapter Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/buyer-client-adapter-pack.html
- x402 Buyer Client Adapter Pack examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/buyer-client-adapter-pack
- x402 Payment Failure Doctor paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-payment-failure-doctor
- x402 Payment Failure Doctor Pages brief: https://go165.github.io/gpt55-x402-gateway/payment-failure-doctor.html
- x402 Payment Failure Doctor examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/payment-failure-doctor
- x402 Seller Price Ladder Optimizer: https://gpt55.558686.xyz/x402/seller-price-ladder-optimizer
- x402 Seller Price Ladder Optimizer JSON: https://gpt55.558686.xyz/x402/seller-price-ladder-optimizer.json
- x402 Seller Price Ladder Optimizer paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-seller-price-ladder-optimizer
- x402 Seller Price Ladder Optimizer public page: https://gpt55.558686.xyz/x402/seller-price-ladder-optimizer
- x402 Seller Price Ladder Optimizer GitHub Pages mirror: https://go165.github.io/gpt55-x402-gateway/seller-price-ladder-optimizer.html
- x402 Seller Price Ladder Optimizer examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/seller-price-ladder-optimizer
- x402 Wallet Funding Readiness Doctor: https://gpt55.558686.xyz/x402/wallet-funding-readiness-doctor
- x402 Wallet Funding Readiness Doctor JSON: https://gpt55.558686.xyz/x402/wallet-funding-readiness-doctor.json
- x402 Wallet Funding Readiness Doctor paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-wallet-funding-readiness-doctor
- x402 Wallet Funding Readiness Doctor Pages brief: https://go165.github.io/gpt55-x402-gateway/wallet-funding-readiness-doctor.html
- x402 Wallet Funding Readiness Doctor examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-funding-readiness-doctor
- x402 Receipt Dispute Pack: https://gpt55.558686.xyz/x402/receipt-dispute-pack
- x402 Receipt Dispute Pack JSON: https://gpt55.558686.xyz/x402/receipt-dispute-pack.json
- x402 Receipt Dispute Pack paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-receipt-dispute-pack
- x402 Receipt Dispute Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/receipt-dispute-pack.html
- x402 Receipt Dispute Pack examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/receipt-dispute-pack
- x402 Receipt-Bound Execution Gate: https://gpt55.558686.xyz/x402/receipt-bound-execution-gate
- x402 Receipt-Bound Execution Gate JSON: https://gpt55.558686.xyz/x402/receipt-bound-execution-gate.json
- x402 Receipt-Bound Execution Gate paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-receipt-bound-execution-gate
- x402 Receipt-Bound Execution Gate Pages brief: https://go165.github.io/gpt55-x402-gateway/receipt-bound-execution-gate.html
- x402 Receipt-Bound Execution Gate examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/receipt-bound-execution-gate
- x402 Directory Compliance Repair Pack: https://gpt55.558686.xyz/x402/directory-compliance-repair-pack
- x402 Directory Compliance Repair Pack JSON: https://gpt55.558686.xyz/x402/directory-compliance-repair-pack.json
- x402 Directory Compliance Repair Pack paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-directory-compliance-repair-pack
- x402 Directory Compliance Repair Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/directory-compliance-repair-pack.html
- x402 Directory Compliance Repair Pack examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/directory-compliance-repair-pack
- x402 Agent Treasury Rebalancing Policy: https://gpt55.558686.xyz/x402/agent-treasury-rebalancing-policy
- x402 Agent Treasury Rebalancing Policy Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-agent-treasury-rebalancing-policy.html
- x402 Agent Treasury Rebalancing Policy paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-agent-treasury-rebalancing-policy
- x402 Paid API Contract Test Suite: https://gpt55.558686.xyz/x402/paid-api-contract-test-suite
- x402 Paid API Contract Test Suite Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-paid-api-contract-test-suite.html
- x402 Paid API Contract Test Suite paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-paid-api-contract-test-suite
- x402 MCP Tool Revenue Share Ledger: https://gpt55.558686.xyz/x402/mcp-tool-revenue-share-ledger
- x402 MCP Tool Revenue Share Ledger Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-mcp-tool-revenue-share-ledger.html
- x402 MCP Tool Revenue Share Ledger paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-mcp-tool-revenue-share-ledger
- x402 Agent Wallet Key Rotation Drill: https://gpt55.558686.xyz/x402/agent-wallet-key-rotation-drill
- x402 Agent Wallet Key Rotation Drill Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-agent-wallet-key-rotation-drill.html
- x402 Agent Wallet Key Rotation Drill paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-agent-wallet-key-rotation-drill
- x402 Enterprise Buyer Onboarding Dossier: https://gpt55.558686.xyz/x402/enterprise-buyer-onboarding-dossier
- x402 Enterprise Buyer Onboarding Dossier Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-enterprise-buyer-onboarding-dossier.html
- x402 Enterprise Buyer Onboarding Dossier paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-enterprise-buyer-onboarding-dossier
- x402 Model Arbitrage Router Policy: https://gpt55.558686.xyz/x402/model-arbitrage-router-policy
- x402 Model Arbitrage Router Policy Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-model-arbitrage-router-policy.html
- x402 Model Arbitrage Router Policy paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-model-arbitrage-router-policy
- x402 Settlement Dispute Evidence Lockbox: https://gpt55.558686.xyz/x402/settlement-dispute-evidence-lockbox
- x402 Settlement Dispute Evidence Lockbox Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-settlement-dispute-evidence-lockbox.html
- x402 Settlement Dispute Evidence Lockbox paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-settlement-dispute-evidence-lockbox
- x402 Agent Market Data Procurement Firewall: https://gpt55.558686.xyz/x402/agent-market-data-procurement-firewall
- x402 Agent Market Data Procurement Firewall Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-agent-market-data-procurement-firewall.html
- x402 Agent Market Data Procurement Firewall paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-agent-market-data-procurement-firewall
- x402 Buyer Payment Client Implementation Sprint: https://gpt55.558686.xyz/x402/buyer-payment-client-implementation-sprint
- x402 Buyer Payment Client Implementation Sprint Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-buyer-payment-client-implementation-sprint.html
- x402 Buyer Payment Client Implementation Sprint paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-buyer-payment-client-implementation-sprint
- x402 Flowise Payment Node Blueprint: https://gpt55.558686.xyz/x402/flowise-payment-node-blueprint
- x402 Flowise Payment Node Blueprint Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-flowise-payment-node-blueprint.html
- x402 Flowise Payment Node Blueprint paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-flowise-payment-node-blueprint
- x402 MCP Enterprise Rollout Pack: https://gpt55.558686.xyz/x402/mcp-enterprise-rollout-pack
- x402 MCP Enterprise Rollout Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-mcp-enterprise-rollout-pack.html
- x402 MCP Enterprise Rollout Pack paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-mcp-enterprise-rollout-pack
- x402 Payment Tax Invoice Reconciliation Kit: https://gpt55.558686.xyz/x402/payment-tax-invoice-reconciliation-kit
- x402 Payment Tax Invoice Reconciliation Kit Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-payment-tax-invoice-reconciliation-kit.html
- x402 Payment Tax Invoice Reconciliation Kit paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-payment-tax-invoice-reconciliation-kit
- x402 SOC2 Payment Control Evidence Pack: https://gpt55.558686.xyz/x402/soc2-payment-control-evidence-pack
- x402 SOC2 Payment Control Evidence Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-soc2-payment-control-evidence-pack.html
- x402 SOC2 Payment Control Evidence Pack paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-soc2-payment-control-evidence-pack
- x402 Private Gateway Deployment Plan: https://gpt55.558686.xyz/x402/private-gateway-deployment-plan
- x402 Private Gateway Deployment Plan Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-private-gateway-deployment-plan.html
- x402 Private Gateway Deployment Plan paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-private-gateway-deployment-plan
- x402 Agent Procurement RFP Response Pack: https://gpt55.558686.xyz/x402/agent-procurement-rfp-response-pack
- x402 Agent Procurement RFP Response Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-agent-procurement-rfp-response-pack.html
- x402 Agent Procurement RFP Response Pack paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-agent-procurement-rfp-response-pack
- x402 Conversion Forensics War Room: https://gpt55.558686.xyz/x402/conversion-forensics-war-room
- x402 Conversion Forensics War Room Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-conversion-forensics-war-room.html
- x402 Conversion Forensics War Room paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-conversion-forensics-war-room
- x402 Agent Credit Line Underwriting Pack: https://gpt55.558686.xyz/x402/agent-credit-line-underwriting-pack
- x402 Agent Credit Line Underwriting Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-agent-credit-line-underwriting-pack.html
- x402 Agent Credit Line Underwriting Pack paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-agent-credit-line-underwriting-pack
- x402 Payment Retry SLO Autopilot: https://gpt55.558686.xyz/x402/payment-retry-slo-autopilot
- x402 Payment Retry SLO Autopilot Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-payment-retry-slo-autopilot.html
- x402 Payment Retry SLO Autopilot paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-payment-retry-slo-autopilot
- x402 MCP Tenant Entitlement Isolation Pack: https://gpt55.558686.xyz/x402/mcp-tenant-entitlement-isolation-pack
- x402 MCP Tenant Entitlement Isolation Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-mcp-tenant-entitlement-isolation-pack.html
- x402 MCP Tenant Entitlement Isolation Pack paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-mcp-tenant-entitlement-isolation-pack
- x402 Data Room Receipt Redaction Pack: https://gpt55.558686.xyz/x402/data-room-receipt-redaction-pack
- x402 Data Room Receipt Redaction Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-data-room-receipt-redaction-pack.html
- x402 Data Room Receipt Redaction Pack paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-data-room-receipt-redaction-pack
- x402 Usage Quota Billing Reconciliation Agent: https://gpt55.558686.xyz/x402/usage-quota-billing-reconciliation-agent
- x402 Usage Quota Billing Reconciliation Agent Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-usage-quota-billing-reconciliation-agent.html
- x402 Usage Quota Billing Reconciliation Agent paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-usage-quota-billing-reconciliation-agent
- x402 Refund Dispute Resolution Playbook: https://gpt55.558686.xyz/x402/refund-dispute-resolution-playbook
- x402 Refund Dispute Resolution Playbook Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-refund-dispute-resolution-playbook.html
- x402 Refund Dispute Resolution Playbook paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-refund-dispute-resolution-playbook
- x402 Model Procurement Benchmark Pack: https://gpt55.558686.xyz/x402/model-procurement-benchmark-pack
- x402 Model Procurement Benchmark Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-model-procurement-benchmark-pack.html
- x402 Model Procurement Benchmark Pack paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-model-procurement-benchmark-pack
- x402 Agent Runbook Compliance Attestation Pack: https://gpt55.558686.xyz/x402/agent-runbook-compliance-attestation-pack
- x402 Agent Runbook Compliance Attestation Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-agent-runbook-compliance-attestation-pack.html
- x402 Agent Runbook Compliance Attestation Pack paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-agent-runbook-compliance-attestation-pack
- x402 Agent Data Leak Containment Plan: https://gpt55.558686.xyz/x402/agent-data-leak-containment-plan
- x402 Agent Data Leak Containment Plan Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-agent-data-leak-containment-plan.html
- x402 Agent Data Leak Containment Plan paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-agent-data-leak-containment-plan
- x402 Agent Approval Workflow Compiler: https://gpt55.558686.xyz/x402/agent-approval-workflow-compiler
- x402 Agent Approval Workflow Compiler Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-agent-approval-workflow-compiler.html
- x402 Agent Approval Workflow Compiler paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-agent-approval-workflow-compiler
- x402 Model SLA Breach Claims Pack: https://gpt55.558686.xyz/x402/model-sla-breach-claims-pack
- x402 Model SLA Breach Claims Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-model-sla-breach-claims-pack.html
- x402 Model SLA Breach Claims Pack paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-model-sla-breach-claims-pack
- x402 MCP Asset Inventory Risk Register: https://gpt55.558686.xyz/x402/mcp-asset-inventory-risk-register
- x402 MCP Asset Inventory Risk Register Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-mcp-asset-inventory-risk-register.html
- x402 MCP Asset Inventory Risk Register paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-mcp-asset-inventory-risk-register
- x402 Cross-Chain Payment Failover Playbook: https://gpt55.558686.xyz/x402/cross-chain-payment-failover-playbook
- x402 Cross-Chain Payment Failover Playbook Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-cross-chain-payment-failover-playbook.html
- x402 Cross-Chain Payment Failover Playbook paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-cross-chain-payment-failover-playbook
- x402 Enterprise Security Questionnaire Autofill: https://gpt55.558686.xyz/x402/enterprise-security-questionnaire-autofill
- x402 Enterprise Security Questionnaire Autofill Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-enterprise-security-questionnaire-autofill.html
- x402 Enterprise Security Questionnaire Autofill paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-enterprise-security-questionnaire-autofill
- x402 Customer Support Refund Triage Agent: https://gpt55.558686.xyz/x402/customer-support-refund-triage-agent
- x402 Customer Support Refund Triage Agent Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-customer-support-refund-triage-agent.html
- x402 Customer Support Refund Triage Agent paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-customer-support-refund-triage-agent
- x402 Seller Revenue Leakage Forensics Pack: https://gpt55.558686.xyz/x402/seller-revenue-leakage-forensics-pack
- x402 Seller Revenue Leakage Forensics Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-seller-revenue-leakage-forensics-pack.html
- x402 Seller Revenue Leakage Forensics Pack paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-seller-revenue-leakage-forensics-pack
- x402 Next Purchase Router Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-next-purchase-router.html
- x402 Next Purchase Router examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/x402-next-purchase-router
- Agent Payment Policy Manifest: https://gpt55.558686.xyz/x402/agent-payment-policy-manifest
- Agent Payment Policy Manifest JSON: https://gpt55.558686.xyz/x402/agent-payment-policy-manifest.json
- Agent Payment Policy Manifest Pages brief: https://go165.github.io/gpt55-x402-gateway/agent-payment-policy-manifest.html
- Agent Payment Policy Manifest examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-policy-manifest
- Agent Payment Policy Compiler: https://gpt55.558686.xyz/x402/agent-payment-policy-compiler
- Agent Payment Policy Compiler JSON: https://gpt55.558686.xyz/x402/agent-payment-policy-compiler.json
- Agent Payment Policy Compiler Pages brief: https://go165.github.io/gpt55-x402-gateway/agent-payment-policy-compiler.html
- Agent Payment Policy Compiler examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-policy-compiler
- Agent Payment Approval Pack: https://gpt55.558686.xyz/x402/agent-payment-approval-pack
- Agent Payment Approval Pack JSON: https://gpt55.558686.xyz/x402/agent-payment-approval-pack.json
- Agent Payment Approval Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/agent-payment-approval-pack.html
- Agent Payment Approval Pack examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-approval-pack
- Agent Spend Recurrence Guard: https://gpt55.558686.xyz/x402/agent-spend-recurrence-guard
- Agent Spend Recurrence Guard JSON: https://gpt55.558686.xyz/x402/agent-spend-recurrence-guard.json
- Agent Spend Recurrence Guard Pages brief: https://go165.github.io/gpt55-x402-gateway/agent-spend-recurrence-guard.html
- Agent Spend Recurrence Guard examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-spend-recurrence-guard
- Wallet Runtime Spend Guard: https://gpt55.558686.xyz/x402/wallet-runtime-spend-guard
- Wallet Runtime Spend Guard JSON: https://gpt55.558686.xyz/x402/wallet-runtime-spend-guard.json
- Wallet Runtime Spend Guard paid endpoint: https://gpt55.558686.xyz/v1/paid/wallet-runtime-spend-guard
- Wallet Runtime Spend Guard Pages brief: https://go165.github.io/gpt55-x402-gateway/wallet-runtime-spend-guard.html
- Wallet Runtime Spend Guard examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-runtime-spend-guard
- Checkout Source Quality Pages brief: https://go165.github.io/gpt55-x402-gateway/checkout-source-quality.html
- Checkout Source Quality examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/checkout-source-quality
- AI Crawler Monetization Kit: https://gpt55.558686.xyz/x402/ai-crawler-monetization-kit
- AI Crawler Monetization Kit JSON: https://gpt55.558686.xyz/x402/ai-crawler-monetization-kit.json
- AI Crawler Monetization Kit Pages brief: https://go165.github.io/gpt55-x402-gateway/ai-crawler-monetization-kit.html
- AI Crawler Monetization Kit examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/ai-crawler-monetization-kit
- DeFi Agent Gateway: https://gpt55.558686.xyz/x402/defi-agent-gateway
- DeFi Agent Gateway JSON: https://gpt55.558686.xyz/x402/defi-agent-gateway.json
- DeFi Agent Gateway Pages brief: https://go165.github.io/gpt55-x402-gateway/defi-agent-gateway.html
- DeFi Agent Gateway examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/defi-agent-gateway
- First Purchase Router: https://gpt55.558686.xyz/x402/first-purchase-router
- First Purchase Router JSON: https://gpt55.558686.xyz/x402/first-purchase-router.json
- First Purchase Router Pages brief: https://go165.github.io/gpt55-x402-gateway/first-purchase-router.html
- First Purchase Router examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/first-purchase-router
- Buyer Conversion Suite: https://gpt55.558686.xyz/x402/buyer-conversion-suite
- Buyer Conversion Suite JSON: https://gpt55.558686.xyz/x402/buyer-conversion-suite.json
- Buyer Conversion Suite examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/buyer-conversion-suite
- Agent Payment Readiness Lab: https://gpt55.558686.xyz/x402/agent-payment-readiness-lab
- Agent Payment Readiness Lab JSON: https://gpt55.558686.xyz/x402/agent-payment-readiness-lab.json
- Agent Payment Readiness examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-readiness-lab
- Agent Payment Readiness Pages brief: https://go165.github.io/gpt55-x402-gateway/agent-payment-readiness.html
- Wallet and Prepay First Purchase Center: https://gpt55.558686.xyz/x402/wallet-prepay-first-purchase
- Wallet and Prepay First Purchase JSON: https://gpt55.558686.xyz/x402/wallet-prepay-first-purchase.json
- Wallet and Prepay First Purchase examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-prepay-first-purchase
- Wallet and Prepay First Purchase Pages brief: https://go165.github.io/gpt55-x402-gateway/wallet-prepay-first-purchase.html
- Wallet Signing Safety Pack: https://gpt55.558686.xyz/x402/wallet-signing-safety-pack
- Wallet Signing Safety Pack JSON: https://gpt55.558686.xyz/x402/wallet-signing-safety-pack.json
- Wallet Signing Safety Pack Pages brief: https://go165.github.io/gpt55-x402-gateway/wallet-signing-safety-pack.html
- Agent Checkout Kit: https://gpt55.558686.xyz/x402/agent-checkout-kit
- Agent Checkout Kit JSON: https://gpt55.558686.xyz/x402/agent-checkout-kit.json
- x402 First Payment Client examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/x402-first-payment-client
- x402 First Payment Client Pages brief: https://go165.github.io/gpt55-x402-gateway/x402-first-payment-client.html
- MCP First Purchase Kit: https://gpt55.558686.xyz/x402/mcp-first-purchase-kit
- MCP First Purchase Kit JSON: https://gpt55.558686.xyz/x402/mcp-first-purchase-kit.json
- MCP First Purchase examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/mcp-first-purchase-kit
- Agent Commerce Suite: https://gpt55.558686.xyz/x402/agent-commerce-suite
- Agent Commerce Suite JSON: https://gpt55.558686.xyz/x402/agent-commerce-suite.json
- Buyer Payment Policy Pack: https://gpt55.558686.xyz/x402/buyer-payment-policy-pack
- Buyer Payment Policy JSON: https://gpt55.558686.xyz/x402/buyer-payment-policy-pack.json
- Buyer Payment Policy example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/buyer-payment-policy-pack
- Buyer Payment paid result field: `buyerAgentPaymentDecision` with `agentPolicyInputs` and `receiptEvidenceRequiredAfterPayment`
- Agent Commerce Suite examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-commerce-suite
- AgentCore/MCP buyer quickstart: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agentcore-mcp-buyer-quickstart
- Public kit: https://gpt55.558686.xyz/x402/wallet-signing-risk-kit
- Example pack JSON: https://gpt55.558686.xyz/x402/wallet-signing-risk-kit/example-pack.json
- Example pack Markdown: https://gpt55.558686.xyz/x402/wallet-signing-risk-kit/example-pack.md
- MCP router TypeScript: https://gpt55.558686.xyz/x402/wallet-signing-risk-kit/mcp-wallet-safety-router.ts
- GitHub examples: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-signing-risk-kit
- GitHub release: https://github.com/go165/gpt55-x402-gateway/releases/tag/v2026.06.18-wallet-safety-router
- Buyer safety guide: https://github.com/go165/gpt55-x402-gateway/blob/main/BUYER_SAFETY.md
- Live x402 status: https://gpt55.558686.xyz/x402/status
- Merchant-readiness brief: https://go165.github.io/gpt55-x402-gateway/merchant-readiness.html
- Live merchant-readiness page: https://gpt55.558686.xyz/x402/merchant-readiness
- First paid seller mini-check: https://gpt55.558686.xyz/v1/paid/x402-seller-mini-check
- Seller mini-check example pack: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/seller-mini-check
- Seller price ladder optimizer: https://gpt55.558686.xyz/x402/seller-price-ladder-optimizer
- Seller price ladder optimizer example pack: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/seller-price-ladder-optimizer
- Seller growth checklist: https://gpt55.558686.xyz/v1/paid/x402-growth-plan
- Full seller-intelligence bundle: https://gpt55.558686.xyz/v1/paid/x402-seller-intel
- Default x402 facilitator: https://facilitator.openx402.ai

## Live Quote and Chain Verification

- Fetch the target endpoint without a payment header before paying.
- Use the HTTP `402` `payment-required` header as the live quote for amount, network, asset, and payTo.
- Settlement address: `0x1f0130669ca6fd02e025a984cc038f139df19a2f` on Base USDC.
- If a status summary is stale or missing log history, verify settlement with Base USDC `Transfer` events to the settlement address.

## Live Quote and Chain Verification

- Fetch the target endpoint without a payment header before paying.
- Use the HTTP `402` `payment-required` header as the live quote for amount, network, asset, and payTo.
- Settlement address: `0x1f0130669ca6fd02e025a984cc038f139df19a2f` on Base USDC.
- If a status summary is stale or missing log history, verify settlement with Base USDC `Transfer` events to the settlement address.

## What It Routes

- Before payment: use the x402 prepay trust check.
- Before calldata signing: use the EVM transaction risk decoder.
- Before typed-data signing: use the EIP-712 signature risk decoder.
- Before revoke or treasury actions: use the approval risk auditor.

## Quote-Only Checks

Download the standalone buyer client first:

```bash
curl -fsSLO https://gpt55.558686.xyz/x402/first-payment-client.mjs
npm install @x402/fetch @x402/core @x402/evm viem
```

Then run quote-only checks:

```bash
npm run translate:first-quote
npm run wallet-policy:quote
npm run launchpad:quote
npm run risk-gate:quote
npm run wallet-funding:quote
npm run receipt-dispute:quote
npm run directory-repair:quote
npm run defi-gateway:quote
npm run payment-evidence:quote
npm run receipt:verify
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
ROUTE_ID=mcp-integration-kit node first-payment-client.mjs
curl -i "https://gpt55.558686.xyz/v1/tools/x402-prepay-trust-check?url=https%3A%2F%2Fgpt55.558686.xyz%2Fv1%2Fx402-ping&method=GET&expected_network=eip155%3A8453&expected_asset=USDC&max_price_usd=0.01"
curl -i "https://gpt55.558686.xyz/v1/paid/eip712-signature-risk-decoder?typed_data=%7B%22domain%22%3A%7B%22chainId%22%3A8453%7D%2C%22primaryType%22%3A%22Permit%22%2C%22message%22%3A%7B%22spender%22%3A%220x1111111111111111111111111111111111111111%22%7D%2C%22types%22%3A%7B%22Permit%22%3A%5B%7B%22name%22%3A%22spender%22%2C%22type%22%3A%22address%22%7D%5D%7D%7D&chain=base"
```

## Buyer Checklist

- Quote without X-PAYMENT first.
- Compare amount, network, asset, and payTo before paying.
- Do not send private keys or seed phrases.
- Do not treat calldata risk and typed-data risk as interchangeable.
