import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync('docs/index.html', 'utf8');

assert.ok(html.includes('<title>GPT55 x402 Agent Tools and Five Project Hub</title>'), 'docs/index.html must use the current page title');
assert.ok(html.includes('Public hub for GPT55 x402 model gateway'), 'docs/index.html must include the current meta/lead description');
assert.ok(!html.includes('title: GPT55 x402 Agent Tools and Five Project Hub'), 'front matter must not be rendered into docs/index.html body');
assert.ok(!html.includes('description: Public hub for GPT55 x402 model gateway'), 'front matter description must not be rendered into docs/index.html body');

console.log('pages html frontmatter ok');
