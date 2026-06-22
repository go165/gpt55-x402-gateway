import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const RECEIPT_URL = valueAfterFlag('--receipt-url') || process.env.RECEIPT_URL || '';
const RECEIPT_FILE = valueAfterFlag('--receipt-file') || process.env.RECEIPT_FILE || fileURLToPath(new URL('./sample-receipt.json', import.meta.url));
const EXPECTED_PAY_TO = (process.env.EXPECTED_PAY_TO || '0x1f0130669ca6fd02e025a984cc038f139df19a2f').toLowerCase();
const EXPECTED_NETWORK = process.env.EXPECTED_NETWORK || 'eip155:8453';
const EXPECTED_ASSET = process.env.EXPECTED_ASSET || 'USDC';
const EXPECTED_ROUTE = process.env.EXPECTED_ROUTE || '';
const MAX_USDC = Number(process.env.MAX_USDC || '0.02');

const receipt = RECEIPT_URL
  ? await fetchJson(RECEIPT_URL)
  : JSON.parse(await readFile(RECEIPT_FILE, 'utf8'));

const result = verifyReceipt(receipt);
console.log(JSON.stringify(result, null, 2));
if (!result.ok) process.exitCode = 1;

function verifyReceipt(input) {
  const receiptWithoutHash = { ...input };
  delete receiptWithoutHash.receiptHash;
  const recomputedReceiptHash = sha256(stableJsonStringify(receiptWithoutHash));
  const actionPreimage = input.verification?.actionPreimage || {};
  const recomputedActionRef = sha256(stableJsonStringify(actionPreimage));
  const amountUsd = Number(input.payment?.amountUsd ?? 0);
  const route = String(input.request?.route || '');
  const payTo = String(input.payment?.payTo || '').toLowerCase();
  const checks = {
    receiptHashMatches: Boolean(input.receiptHash) && input.receiptHash === recomputedReceiptHash,
    actionRefMatches: Boolean(input.actionRef) && input.actionRef === recomputedActionRef,
    digestMatches: Boolean(input.verification?.digest) && input.verification.digest === recomputedActionRef,
    networkMatches: input.payment?.network === EXPECTED_NETWORK,
    assetMatches: input.payment?.asset === EXPECTED_ASSET,
    payToMatches: payTo === EXPECTED_PAY_TO,
    amountWithinCap: Number.isFinite(amountUsd) && amountUsd > 0 && amountUsd <= MAX_USDC,
    routeMatches: !EXPECTED_ROUTE || route === EXPECTED_ROUTE,
    hasTransaction: Boolean(input.payment?.transaction),
    hasReceiptUrl: Boolean(input.receiptUrl),
  };
  return {
    ok: Object.values(checks).every(Boolean),
    paymentSent: false,
    generatedAt: new Date().toISOString(),
    source: RECEIPT_URL ? { receiptUrl: RECEIPT_URL } : { receiptFile: RECEIPT_FILE },
    receipt: {
      receiptId: input.receiptId || null,
      receiptUrl: input.receiptUrl || null,
      route,
      amountUsd,
      network: input.payment?.network || null,
      asset: input.payment?.asset || null,
      payTo: input.payment?.payTo || null,
      transaction: input.payment?.transaction || null,
    },
    checks,
    recomputed: {
      receiptHash: recomputedReceiptHash,
      actionRef: recomputedActionRef,
    },
    nextAction: 'For a real buyer-owned payment, save this verifier output beside the paid JSON response and reject mismatched receiptHash, actionRef, payTo, network, amount, route, or transaction evidence.',
  };
}

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.json();
}

function valueAfterFlag(flag) {
  const index = process.argv.indexOf(flag);
  if (index === -1) return '';
  return process.argv[index + 1] || '';
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function stableJsonStringify(value) {
  if (Array.isArray(value)) {
    return `[${value.map((item) => stableJsonStringify(item)).join(',')}]`;
  }
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableJsonStringify(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}
