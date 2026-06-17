// Copy-paste MCP wallet safety router for x402 agent tools.
// The caller owns paidFetch, wallet UI, signing, and broadcasting.
// This router never handles private keys and never broadcasts transactions.

export const WALLET_SAFETY_ENDPOINTS = {
  "prepayTrustCheck": "https://gpt55.558686.xyz/v1/tools/x402-prepay-trust-check",
  "evmTransactionRiskDecoder": "https://gpt55.558686.xyz/v1/paid/evm-transaction-risk-decoder",
  "eip712SignatureRiskDecoder": "https://gpt55.558686.xyz/v1/paid/eip712-signature-risk-decoder",
  "approvalRiskAuditor": "https://gpt55.558686.xyz/approval-risk-auditor/entrypoints/audit_approvals/invoke"
} as const;

export type WalletSafetyIntent =
  | { kind: 'prepay'; url: string; method?: string; maxPriceUsd?: number }
  | { kind: 'evmTransaction'; to?: string; data: string; value?: string; chain?: string }
  | { kind: 'eip712'; typedData: unknown; chain?: string }
  | { kind: 'approvalAudit'; wallet: string; chains?: string[]; staleDays?: number };

export function routeWalletSafetyIntent(intent: WalletSafetyIntent) {
  if (intent.kind === 'prepay') {
    return { endpoint: WALLET_SAFETY_ENDPOINTS.prepayTrustCheck, method: 'GET', query: { url: intent.url, method: intent.method || 'GET', max_price_usd: intent.maxPriceUsd ?? 0.01 } };
  }
  if (intent.kind === 'evmTransaction') {
    return { endpoint: WALLET_SAFETY_ENDPOINTS.evmTransactionRiskDecoder, method: 'GET', query: { to: intent.to, data: intent.data, value: intent.value, chain: intent.chain || 'base' } };
  }
  if (intent.kind === 'eip712') {
    return { endpoint: WALLET_SAFETY_ENDPOINTS.eip712SignatureRiskDecoder, method: 'POST', body: { typed_data: intent.typedData, chain: intent.chain || 'base' } };
  }
  return { endpoint: WALLET_SAFETY_ENDPOINTS.approvalRiskAuditor, method: 'POST', body: { wallet: intent.wallet, chains: intent.chains || ['base'], stale_days: intent.staleDays ?? 90 } };
}

export function shouldEscalateWalletSafetyResult(result: any) {
  const level = String(result?.riskLevel || result?.decision || result?.summary?.riskLevel || '').toLowerCase();
  const flags = Array.isArray(result?.riskFlags) ? result.riskFlags : [];
  return level === 'critical' || level === 'high' || level === 'manual-review' || flags.some((flag: string) => /unlimited|unknown|spender|permit2|drift|mismatch/i.test(flag));
}

export async function runWalletSafetyIntent(intent: WalletSafetyIntent, paidFetch: (request: { endpoint: string; method: string; query?: Record<string, unknown>; body?: unknown }) => Promise<any>) {
  const request = routeWalletSafetyIntent(intent);
  const result = await paidFetch(request);
  return { request, result, escalated: shouldEscalateWalletSafetyResult(result), checkedAt: new Date().toISOString() };
}

// Recommended MCP flow:
// 1. classify the caller request into WalletSafetyIntent
// 2. fetch an unpaid 402 quote if your x402 client exposes quote metadata
// 3. compare amount, network, asset, and payTo with local policy
// 4. call runWalletSafetyIntent with caller-owned paidFetch
// 5. require human or policy review when escalated is true
