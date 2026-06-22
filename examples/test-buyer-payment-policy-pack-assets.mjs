import fs from 'node:fs';

const requiredFiles = [
  'README.md',
  'docs/index.md',
  'examples/buyer-payment-policy-pack/README.md',
  'examples/buyer-payment-policy-pack/check-first-quote.mjs',
  'examples/buyer-payment-policy-pack/sample-output.json',
];

for (const file of requiredFiles) {
  assert(fs.existsSync(file), `${file} exists`);
}

const rootReadme = fs.readFileSync('README.md', 'utf8');
assertIncludes(rootReadme, 'buyerAgentPaymentDecision', 'root README names paid buyer agent decision');
assertIncludes(rootReadme, 'agentPolicyInputs', 'root README names agent policy inputs');
assertIncludes(rootReadme, 'receiptEvidenceRequiredAfterPayment', 'root README names receipt evidence field');

const pagesIndex = fs.readFileSync('docs/index.md', 'utf8');
assertIncludes(pagesIndex, 'buyerAgentPaymentDecision', 'Pages index names paid buyer agent decision');
assertIncludes(pagesIndex, 'agentPolicyInputs', 'Pages index names agent policy inputs');
assertIncludes(pagesIndex, 'receiptEvidenceRequiredAfterPayment', 'Pages index names receipt evidence field');

const exampleReadme = fs.readFileSync('examples/buyer-payment-policy-pack/README.md', 'utf8');
assertIncludes(exampleReadme, 'buyerAgentPaymentDecision', 'example README names paid buyer agent decision');
assertIncludes(exampleReadme, 'pay_with_buyer_owned_x402_client', 'example README shows pay next action');
assertIncludes(exampleReadme, 'x-x402-receipt-id', 'example README shows receipt-id header');

const script = fs.readFileSync('examples/buyer-payment-policy-pack/check-first-quote.mjs', 'utf8');
assertIncludes(script, 'paidResultExecutionContract', 'quote checker prints paid result contract');
assertIncludes(script, 'buyerAgentPaymentDecision', 'quote checker prints buyerAgentPaymentDecision preview');
assertIncludes(script, 'receiptEvidenceRequiredAfterPayment', 'quote checker prints receipt evidence requirement');

const sample = JSON.parse(fs.readFileSync('examples/buyer-payment-policy-pack/sample-output.json', 'utf8'));
assert(sample.paymentSent === false, 'sample output is quote-only');
assert(sample.paidResultExecutionContract?.responseField === 'buyerAgentPaymentDecision', 'sample output shows buyerAgentPaymentDecision response field');
assert(sample.expectedPaidResultShape?.buyerAgentPaymentDecision, 'sample output includes buyerAgentPaymentDecision shape');
assert(sample.expectedPaidResultShape?.buyerAgentPaymentDecision?.receiptEvidenceRequiredAfterPayment, 'sample output includes receipt evidence shape');

function assertIncludes(text, needle, label) {
  assert(text.includes(needle), `${label}: missing ${needle}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
