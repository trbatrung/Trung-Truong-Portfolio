// npm run lib: bundles three.js r169 into studio/lib. Only needed if the map starts using another part of three.js.
import { build } from 'esbuild';
const base = { bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'inline', logLevel: 'info' };
await build({ ...base, entryPoints: ['three-core.js'], outfile: '../studio/lib/three-r169.js' });
await build({ ...base, entryPoints: ['postfx.js'], outfile: '../studio/lib/postfx-r169.js',
  plugins: [{ name: 'one-three', setup: b => b.onResolve({ filter: /^three$/ }, () => ({ path: './three-r169.js', external: true })) }] });
// both files share one three.js, so the core has to export everything the map and the passes ask it for
import fs from 'fs';
const names = (f, re) => [...fs.readFileSync(f, 'utf8').matchAll(re)].flatMap(m => m[1].split(',').map(x => x.trim().split(/ as /))).filter(x => x[0]);
const has = new Set(names('../studio/lib/three-r169.js', /export\{([^}]*)\}/g).map(x => x.at(-1)));
const want = new Set([...names('../studio/lib/postfx-r169.js', /import\{([^}]*)\}from"\.\/three-r169\.js"/g).map(x => x[0]), ...[...fs.readFileSync('../studio/index.html', 'utf8').matchAll(/THREE\.([A-Za-z0-9_]+)/g)].map(m => m[1])]);
const missing = [...want].filter(n => !has.has(n));
if (missing.length) { console.error('Add these to three-core.js:', missing.join(', ')); process.exit(1); }
console.log('exports ok:', want.size, 'used of', has.size);
