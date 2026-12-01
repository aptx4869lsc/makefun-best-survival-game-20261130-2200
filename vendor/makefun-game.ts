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
// It reads game/ and screenshots/ under the output directory, lists the game's own source files and the
// vendored and asset files, and writes the dossier the judge reads: the Game block, then each source
// file's text. It is the kit's copy, unchanged.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

interface Options { text_max_bytes: number; screenshots: { max: number; max_bytes: number }; game_max_files: number; game_max_bytes: number; }

const SOURCE_EXT = new Set(['.html', '.js', '.mjs', '.css', '.glsl', '.vert', '.frag', '.wgsl', '.json']);
const VENDORED = /(^|\/)vendor\//;
const MINIFIED = /\.min\.(js|mjs|css)$/;

export function buildDossier(outDir: string, opts: Options): string {
  const gameDir = join(outDir, 'game');
  const shotDir = join(outDir, 'screenshots');
  const walk = (dir: string): string[] => {
    const out: string[] = [];
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) out.push(...walk(p));
      else out.push(p);
    }
    return out;
  };
  const files = walk(gameDir).map((p) => ({ path: relative(gameDir, p).split(sep).join('/'), bytes: statSync(p).size, text: '' }));
  const shots = walk(shotDir).filter((p) => !p.split(/[/\\]/).pop()!.startsWith('.')).map((p) => relative(shotDir, p));
  const sources = files.filter((f) => SOURCE_EXT.has(extname(f.path)) && !VENDORED.test(f.path) && !MINIFIED.test(f.path));
  const vendored = files.filter((f) => !sources.includes(f));
  const assets = files.filter((f) => !sources.includes(f) && !vendored.includes(f));
  const lines: string[] = [];
  lines.push('Game');
  lines.push(`Source files: ${sources.length} files, ${sources.reduce((n, f) => n + f.bytes, 0)} bytes`);
  for (const f of vendored) lines.push(`Vendored files: ${f.path} ${f.bytes} bytes`);
  for (const a of assets) lines.push(`Assets: ${extname(a.path)} ${a.path} ${a.bytes} bytes`);
  lines.push(`Totals: ${files.length} files, ${files.reduce((n, f) => n + f.bytes, 0)} bytes`);
  let used = 0;
  for (const f of sources) {
    f.text = readFileSync(join(gameDir, f.path), 'utf8');
    used += Buffer.byteLength(f.text);
    lines.push(`\n### ${f.path} (${f.bytes} bytes)\n${f.text}`);
  }
  while (used > opts.text_max_bytes && lines.length > 1) lines.pop();
  return `${lines.join('\n')}\n`;
}

function extname(p: string): string {
  const i = p.lastIndexOf('.');
  return i < 0 ? '' : p.slice(i);
}
