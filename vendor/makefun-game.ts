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
// It walks game/ and screenshots/, splits files into source, vendored and asset, and writes the
// dossier the judge reads. It is the kit's copy, unchanged.

export interface DossierOptions {
  text_max_bytes: number;
  screenshots: { max: number; max_bytes: number };
  game_max_files: number;
  game_max_bytes: number;
}

export function buildDossier(output: string, options: DossierOptions): string {
  const gameDir = output + '/game';
  const shotsDir = output + '/screenshots';
  const sourceExtensions = new Set(['.html', '.js', '.mjs', '.css', '.glsl', '.vert', '.frag', '.wgsl', '.json']);
  const minified = /\.min\.(js|mjs|css)$/;
  const walk = (dir: string): string[] => {
    const out: string[] = [];
    for (const name of readdirSync(dir).sort()) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) out.push(...walk(full));
      else out.push(full);
    }
    return out;
  };
  const files = walk(gameDir);
  const sources: string[] = [];
  const vendored: string[] = [];
  const assets: string[] = [];
  for (const file of files) {
    const rel = file.slice(gameDir.length + 1);
    const isSource = sourceExtensions.has(extname(file)) && !rel.includes('/vendor/') && !minified.test(rel);
    if (isSource) sources.push(rel);
    else if (minified.test(rel) || rel.includes('/vendor/')) vendored.push(rel);
    else assets.push(rel);
  }
  const shotFiles = readdirSync(shotsDir).filter((name) => !name.startsWith('.')).sort();
  const blocks: string[] = [];
  blocks.push('Game');
  blocks.push(`Source files: ${sources.length} (${sources.reduce((n, f) => n + statSync(join(gameDir, f)).size, 0)} bytes)`);
  blocks.push(`Vendored files: ${vendored.length} (${vendored.reduce((n, f) => n + statSync(join(gameDir, f)).size, 0)} bytes)`);
  blocks.push(`Assets: ${assets.length} (${assets.reduce((n, f) => n + statSync(join(gameDir, f)).size, 0)} bytes)`);
  blocks.push(`Totals: ${files.length} files (${files.reduce((n, f) => n + statSync(f).size, 0)} bytes)`);
  blocks.push('');
  for (const file of sources) {
    const full = join(gameDir, file);
    const text = readFileSync(full, 'utf8');
    blocks.push(`## ${file} (${text.split('\n').length} lines, ${Buffer.byteLength(text)} bytes)`);
    blocks.push(text);
    blocks.push('');
  }
  blocks.push(`Screenshots: ${shotFiles.join(', ')}`);
  return blocks.join('\n');
}
