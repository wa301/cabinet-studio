// Regenerates the precache list and version inside sw.js.
// Run after changing app files:  node tools/build-sw.mjs
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const include = [
  'index.html', 'kitchen-layout.html', 'manifest.webmanifest',
  'lib/jszip.min.js', 'lib/cad/clipper.js', 'lib/cad/opencascade.js', 'lib/cad/replicad.js',
];
const walk = dir => readdirSync(join(root, dir)).flatMap(name => {
  const path = join(dir, name);
  return statSync(join(root, path)).isDirectory() ? walk(path) : [path];
});
include.push(...walk('js').filter(f => f.endsWith('.js')));
include.push(...walk('assets').filter(f => !f.startsWith('assets/hardware/models') && /\.(css|svg|png)$/.test(f)));

const hash = createHash('sha1');
for (const file of include.sort()) hash.update(file).update(readFileSync(join(root, file)));
const version = hash.digest('hex').slice(0, 10);

const swPath = join(root, 'sw.js');
let sw = readFileSync(swPath, 'utf8');
sw = sw.replace(/const VERSION = '[^']*';/, `const VERSION = '${version}';`);
sw = sw.replace(/const PRECACHE = \[[\s\S]*?\];/, `const PRECACHE = [\n${include.map(f => `  './${relative('.', f)}',`).join('\n')}\n];`);
writeFileSync(swPath, sw);
console.log(`sw.js updated: version ${version}, ${include.length} files`);
