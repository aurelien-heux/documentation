// Rewrites the "@/…" path alias in the emitted declarations (dist/types) to relative paths, so consumers resolve them.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const types = resolve(dirname(fileURLToPath(import.meta.url)), '../dist/types');
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
let n = 0;
for (const f of walk(types).filter((f) => f.endsWith('.d.ts'))) {
  const s = readFileSync(f, 'utf8');
  const out = s.replace(/(from\s+|import\()(["'])@\/([^"']+)\2/g, (m, pre, q, p) => {
    let rel = relative(dirname(f), join(types, p)).replaceAll('\\', '/');
    if (!rel.startsWith('.')) rel = './' + rel;
    n++;
    return `${pre}${q}${rel}${q}`;
  });
  if (out !== s) writeFileSync(f, out);
}
console.log(`fix-dts: ${n} imports rewritten`);
