import fs from 'node:fs';

const output = JSON.parse(fs.readFileSync('examples/seller-price-ladder-optimizer/sample-output.json', 'utf8'));

if (output.expectedPaidResultFields.includes('routePriceLadder') && output.expectedPaidResultFields.includes('rollbackRules')) {
  console.log('seller price ladder optimizer sample ok');
} else {
  throw new Error('seller price ladder optimizer sample missing expected fields');
}
