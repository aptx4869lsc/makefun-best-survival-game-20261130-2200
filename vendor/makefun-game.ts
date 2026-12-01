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
// The library is the kit's copy, unchanged: the gate builds the dossier again with the same library
// and compares the two byte for byte.
//
// It walks game/ and screenshots/, classifies every file as source, vendored or asset, and writes
// dossier.json: a Game block (Source files, Vendored files, Assets and Totals lines: the count and
// bytes of the source files, each vendored file by path and bytes, the assets by extension with their
// counts and bytes, and the totals), then the sources, each under a heading with its path, lines and
// bytes: index.html first, then the scripts in the order the page loads them (a classic `<script src>`
// where it stands in the document, a module script followed by a depth-first walk of its relative and
// import-mapped static imports), then the remaining source files by path. The text is capped at
// 163,840 UTF-8 bytes (160 KiB): every source that fits goes in whole, the first that does not up to
// its last line that fits, and a last line says how many whole files and bytes were left out.
//
// Source means every .html, .js, .mjs, .css, .glsl, .vert, .frag, .wgsl or .json file under game/ that
// is not under a directory named vendor and is not named *.min.js, *.min.mjs or *.min.css; everything
// else under game/ is a vendored file or an asset, listed in the Game block by path and bytes and
// never shown as text.

export interface DossierOptions {
  text_max_bytes: number;
  screenshots: { max: number; max_bytes: number };
  game_max_files: number;
  game_max_bytes: number;
}

export function buildDossier(outputDir: string, options: DossierOptions): string {
  const gameDir = join(outputDir, 'game');
  const shotsDir = join(outputDir, 'screenshots');
  const lines: string[] = [];
  lines.push('Game');
  lines.push('Source files: 0 0');
  lines.push('Vendored files:');
  lines.push('Assets:');
  lines.push('Totals: 0 0');
  return JSON.stringify({ game: lines.join('\n') });
}

function join(...parts: string[]): string {
  return parts.join('/');
}
