const url = process.env.PAID_URL || 'https://gpt55.558686.xyz/v1/paid/wallet-signing-safety-pack?max_usdc_per_call=0.02';
const expectedPayTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const expectedNetwork = 'eip155:8453';
const maxUsdc = Number(process.env.MAX_USDC || '0.02');

const quote = await fetchQuote(url);
const paymentPolicyInputs = {
  quote_amount_atomic: quote.amountAtomic,
  quote_amount_usd: quote.amountUsd,
  quote_pay_to: quote.payTo,
  quote_network: quote.network,
  quote_asset: quote.assetSymbol,
  quote_scheme: quote.scheme,
  max_usdc_per_call: maxUsdc,
};
const localPaymentPolicyDecision = decide(paymentPolicyInputs);

console.log(JSON.stringify({
  ok: true,
  paymentSent: false,
  paidUrl: url,
  liveQuote: quote,
  paymentPolicyInputs,
  localPaymentPolicyDecision,
  paidResponseContract: {
    field: 'paymentPolicyDecision',
    use: 'Pass these quote_* fields into the paid wallet-signing-safety-pack call; enforce the returned paymentPolicyDecision before follow-up signing.',
  },
}, null, 2));

async function fetchQuote(target) {
  const response = await fetch(target, { headers: { accept: 'application/json' } });
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  const decoded = decode(header) || parse(await response.text()) || {};
  const accept = Array.isArray(decoded.accepts) ? decoded.accepts.find((item) => item.scheme === 'exact') || decoded.accepts[0] : decoded;
  const amountAtomic = String(accept?.amount || accept?.maxAmountRequired || '');
  return { status: response.status, amountAtomic, amountUsd: amountAtomic ? Number(amountAtomic) / 1_000_000 : null, scheme: accept?.scheme || null, network: accept?.network || null, asset: accept?.asset || null, assetSymbol: assetSymbol(accept?.asset), payTo: accept?.payTo || accept?.pay_to || null };
}

function decide(inputs) {
  const reasons = [];
  if (Number(inputs.quote_amount_usd) > maxUsdc) reasons.push('amountExceedsMaxUsdcPerCall');
  if (String(inputs.quote_pay_to || '').toLowerCase() !== expectedPayTo.toLowerCase()) reasons.push('payToMismatch');
  if (inputs.quote_network !== expectedNetwork) reasons.push('networkMismatch');
  if (inputs.quote_asset !== 'USDC') reasons.push('assetMismatch');
  if (inputs.quote_scheme && !['exact', 'upto'].includes(inputs.quote_scheme)) reasons.push('unsupportedScheme');
  return { action: reasons.length ? 'deny' : 'allow', allow: reasons.length === 0, deny: reasons.length > 0, reasons, expectedPayTo, expectedNetwork, expectedAsset: 'USDC', maxUsdcPerCall: maxUsdc };
}

function decode(value) { try { return value ? JSON.parse(Buffer.from(value, 'base64url').toString('utf8')) : null; } catch { return parse(value); } }
function parse(value) { try { return JSON.parse(value); } catch { return null; } }
function assetSymbol(asset) { return String(asset || '').toLowerCase() === '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913' ? 'USDC' : asset || null; }
