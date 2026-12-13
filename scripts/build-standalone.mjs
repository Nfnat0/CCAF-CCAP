#!/usr/bin/env node
/**
 * Bundles a book directory (e.g. "ccaf") + shared/ assets into a single
 * self-contained standalone HTML file that works anywhere with zero dependencies.
 *
 * Usage: node scripts/build-standalone.mjs ccaf
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const target = process.argv[2] || 'ccaf';
const bookDir = path.join(rootDir, target);
const entryHtmlPath = path.join(bookDir, 'index.html');
const outputHtmlPath = path.join(bookDir, `${target}-standalone.html`);

if (!fs.existsSync(entryHtmlPath)) {
  console.error(`Entry HTML not found: ${entryHtmlPath}`);
  process.exit(1);
}

let html = fs.readFileSync(entryHtmlPath, 'utf8');

// Inline local <link rel="stylesheet" href="...">
html = html.replace(
  /<link\s+rel="stylesheet"\s+href="([^"]+)"\s*>/g,
  (match, href) => {
    if (/^https?:\/\//.test(href)) return match;
    const cssPath = path.resolve(bookDir, href);
    const css = fs.readFileSync(cssPath, 'utf8');
    return `<style>\n/* Inlined from ${href} */\n${css}\n</style>`;
  }
);

// Inline local <script src="..."></script>
html = html.replace(
  /<script\s+src="([^"]+)"><\/script>/g,
  (match, src) => {
    if (/^https?:\/\//.test(src)) return match;
    const jsPath = path.resolve(bookDir, src);
    // Prevent accidental premature script tag closing
    const js = fs.readFileSync(jsPath, 'utf8').replace(/<\/script>/gi, '<\\/script>');
    return `<script>\n/* Inlined from ${src} */\n${js}\n</script>`;
  }
);

// Inline local diagram images (assets/diagrams/*.webp|png|jpg|jpeg) as Base64 data URIs
const mimeMap = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
};
let inlinedImages = 0;
html = html.replace(
  /src=(["'])(assets\/diagrams\/([^"']+)\.(?:webp|png|jpe?g))\1/gi,
  (match, quote, relPath, baseName) => {
    const imgPath = path.resolve(bookDir, relPath);
    if (!fs.existsSync(imgPath)) {
      console.warn(`Warning: diagram image not found: ${imgPath}`);
      return match;
    }
    const ext = path.extname(imgPath).toLowerCase();
    const mime = mimeMap[ext] || 'application/octet-stream';
    const b64 = fs.readFileSync(imgPath).toString('base64');
    inlinedImages++;
    return `data-diagram-key=${quote}${baseName}${quote} src=${quote}data:${mime};base64,${b64}${quote}`;
  }
);

// Remove relative portal link in standalone build so clicking brand goes to cover
html = html.replace(
  '<a class="topbar-brand" href="../index.html" title="ライブラリ表紙へ戻る">',
  '<a class="topbar-brand" href="#cover" title="表紙へ戻る">'
);

fs.writeFileSync(outputHtmlPath, html, 'utf8');
const kb = (fs.statSync(outputHtmlPath).size / 1024).toFixed(1);
console.log(`Built standalone HTML: ${outputHtmlPath} (${kb} KB, ${inlinedImages} images inlined)`);
