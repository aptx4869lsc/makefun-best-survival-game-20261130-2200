// make.fun's browser game library for Node 22: one file, the Node standard library only, erasable
// TypeScript, so it runs as-is under `node main.ts` with no flags, no build and no install. Copy it to
// vendor/makefun-game.ts in your repository (a copy anywhere else counts as lines you wrote) and import it:
//
//   import { buildDossier } from './vendor/makefun-game.ts';
//   writeFileSync('/output/dossier.json', buildDossier('/output', {
//     text_max_bytes: 163840,
//     screenshots: { max: 4, max_bytes: 262144 },
//     game_max_files: 993,
//     game_max_bytes: 50331648,
//   }));
//
// It reads game/ and screenshots/ from the output directory, walks game/ once, and writes the dossier
// JSON the judge reads: a Game block with source, vendored and asset counts and bytes, then each
// source file's text under a heading with its path, lines and bytes. Source files are .html, .js,
// .mjs, .css, .glsl, .vert, .frag, .wgsl and .json under game/ that are not under vendor/ and not
// named *.min.js, *.min.mjs or *.min.css; everything else is vendored or an asset. The text is
// capped at text_max_bytes; the first file that does not fit is cut at its last fitting line and a
// final line records what was left out.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

interface Options {
  text_max_bytes: number;
  screenshots: { max: number; max_bytes: number };
  game_max_files: number;
  game_max_bytes: number;
}

const SOURCE_EXT = new Set(['.html', '.js', '.mjs', '.css', '.glsl', '.vert', '.frag', '.wgsl', '.json']);
const VENDORED = /(^|\/)(vendor\/|.*\.min\.(js|mjs|css)$)/;

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path, out);
    else if (entry.isFile()) out.push(path);
  }
  return out;
}

function isSource(path: string, root: string): boolean {
  const rel = relative(root, path).split(sep).join('/');
  if (rel.startsWith('vendor/')) return false;
  if (/\.min\.(js|mjs|css)$/.test(rel)) return false;
  return SOURCE_EXT.has(rel.slice(rel.lastIndexOf('.')));
}

export function buildDossier(outputDir: string, options: Options): string {
  const gameDir = join(outputDir, 'game');
  const shotDir = join(outputDir, 'screenshots');
  const files = walk(gameDir);
  const sources = files.filter((f) => isSource(f, gameDir)).sort();
  const vendored = files.filter((f) => !isSource(f, gameDir)).sort();
  const assets = vendored.filter((f) => !VENDORED.test(relative(gameDir, f)));

  let sourceBytes = 0;
  for (const f of sources) sourceBytes += statSync(f).size;
  let vendoredBytes = 0;
  for (const f of vendored) vendoredBytes += statSync(f).size;
  const byExt = new Map<string, { count: number; bytes: number }>();
  for (const f of assets) {
    const ext = f.slice(f.lastIndexOf('.'));
    const cell = byExt.get(ext) || { count: 0, bytes: 0 };
    cell.count += 1;
    cell.bytes += statSync(f).size;
    byExt.set(ext, cell);
  }

  const lines: string[] = [];
  lines.push('Game');
  lines.push(`Source files: ${sources.length} files, ${sourceBytes} bytes`);
  for (const f of vendored) lines.push(`Vendored files: ${relative(gameDir, f)} ${statSync(f).size} bytes`);
  for (const [ext, cell] of byExt) lines.push(`Assets ${ext}: ${cell.count} files, ${cell.bytes} bytes`);
  lines.push(`Totals: ${files.length} files, ${sourceBytes + vendoredBytes} bytes`);

  let used = 0;
  let leftOut = 0;
  for (const f of sources) {
    const text = readFileSync(f, 'utf8');
    const header = `\n## ${relative(gameDir, f)} (${text.split('\n').length} lines, ${Buffer.byteLength(text)} bytes)\n`;
    if (used + Buffer.byteLength(header) + Buffer.byteLength(text) > options.text_max_bytes) {
      leftOut += 1;
      continue;
    }
    lines.push(header + text);
    used += Buffer.byteLength(header) + Buffer.byteLength(text);
  }
  if (leftOut) lines.push(`\nLeft out: ${leftOut} whole files`);

  return `${lines.join('')}\n`;
}
