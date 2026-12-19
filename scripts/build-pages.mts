#!/usr/bin/env node
/**
 * @file scripts/build-pages.mts
 * @description Exports a 100% static GitHub Pages bundle for
 * `https://awesome-os.github.io/cap-desktop/` (`dist/pages/index.html` and `.nojekyll`).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderDesktopHtml } from '../src/index.mts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'dist', 'pages');
mkdirSync(outDir, { recursive: true });

const html = renderDesktopHtml({
  title: 'Awesome-OS Desktop — Windows 3.11 Parity',
  mode: 'win311',
  themeId: 'win311-classic',
  repoUrl: 'https://github.com/awesome-os/cap-desktop',
  notebookUrl: 'https://awesome-os.github.io/cap-notebook/',
  installerUrl: 'https://awesome-os.github.io/installer/',
});

writeFileSync(join(outDir, '.nojekyll'), '', 'utf8');
writeFileSync(join(outDir, 'index.html'), html, 'utf8');

console.log(
  JSON.stringify({
    ok: true,
    outDir,
    bytes: Buffer.byteLength(html, 'utf8'),
  }),
);
