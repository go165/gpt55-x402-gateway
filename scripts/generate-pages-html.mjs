import fs from 'node:fs/promises';
import path from 'node:path';

const docsDir = path.resolve('docs');
const entries = await walk(docsDir);

for (const file of entries.filter((file) => file.endsWith('.md'))) {
  const source = await fs.readFile(file, 'utf8');
  const { frontMatter, body } = splitFrontMatter(source);
  const title = frontMatter.title || inferTitle(body) || path.basename(file, '.md');
  const description = frontMatter.description || '';
  const canonical = `https://go165.github.io/gpt55-x402-gateway/${path
    .relative(docsDir, file)
    .replace(/\\/g, '/')
    .replace(/\.md$/, '.html')}`;

  const { scriptBlocks, bodyWithoutScripts } = extractScriptBlocks(body);
  const leadLine = description ? `    <p class="lead">${escapeHtml(description)}</p>\n` : '';
  const scriptSection = scriptBlocks ? `    ${scriptBlocks}\n` : '';
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <title>${escapeHtml(title)}</title>
  <style>
    :root { color-scheme: light; }
    body { margin: 0; font: 16px/1.5 system-ui, -apple-system, Segoe UI, Roboto, sans-serif; color: #111; background: #fff; }
    main { max-width: 980px; margin: 0 auto; padding: 24px; }
    h1 { font-size: 2rem; line-height: 1.15; margin: 0 0 12px; }
    p.lead { margin: 0 0 20px; color: #444; }
    article { white-space: pre-wrap; word-break: break-word; }
    pre { margin: 0; white-space: pre-wrap; word-break: break-word; font: inherit; }
  </style>
</head>
<body>
  <main>
    <h1>${escapeHtml(title)}</h1>
${leadLine}${scriptSection}
    <article><pre>${escapeHtml(bodyWithoutScripts)}</pre></article>
  </main>
</body>
</html>
`;

  await fs.writeFile(file.replace(/\.md$/, '.html'), html, 'utf8');
}

await fs.writeFile(path.join(docsDir, '.nojekyll'), '', 'utf8');

async function walk(dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...await walk(full));
    } else {
      out.push(full);
    }
  }
  return out;
}

function splitFrontMatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) return { frontMatter: {}, body: source };
  const raw = match[1];
  const body = source.slice(match[0].length);
  const frontMatter = {};
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (match) frontMatter[match[1]] = match[2].replace(/^"|"$/g, '');
  }
  return { frontMatter, body };
}

function inferTitle(body) {
  const match = body.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : '';
}

function extractScriptBlocks(body) {
  const blocks = [];
  const cleaned = body.replace(/<script\b[\s\S]*?<\/script>\s*/gi, (match) => {
    blocks.push(match.trim());
    return '';
  });
  return {
    scriptBlocks: blocks.join('\n    '),
    bodyWithoutScripts: cleaned.trim(),
  };
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
