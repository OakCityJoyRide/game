// esbuild plugin for the page's half of the game. The hand-built streets are 3 MB of code that only the city builder (src/worker.js) runs; the page's own copy of the map just needs to know
// which trees they clear, keep young or open up. So the page gets those three lists, worked out here, instead of every street: about 175 MB less memory in use and twice that while starting
import { build } from 'esbuild'; import fs from 'fs'; import path from 'path';
export const slim = { name: 'slim', setup(b) {
  b.onResolve({ filter: /streets\/index\.js$/ }, (a) => ({ path: a.path, namespace: 'slim', sideEffects: false }));
  b.onLoad({ filter: /.*/, namespace: 'slim' }, async () => {
    const r = await build({ entryPoints: ['src/streets/index.js'], bundle: true, write: false, format: 'esm', logLevel: 'error' }), { ALL } = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].contents).toString('base64'));
    const L = Object.fromEntries(['CLEAR', 'YOUNG', 'OPEN'].map((k) => [k, ALL.flatMap((s) => s[k] || []).filter((q) => q.every(Number.isFinite))])); /* a spot at no place clears nothing, but written out as text it would turn into 0, 0 */
    return { contents: `export const ALL = [${JSON.stringify(L)}];`, loader: 'js' };
  });
} };
// and one for the city builder. It used to run all 464 street files before drawing its first block and keep everything they made, near 200 MB in Safari. Now it starts with a list of what stands where
// (the few numbers the placing rules ask for), and runs a file the first time a block needs a drawing out of it. Files not asked for in a while are let go. Every block comes out the same (compared one by one)
const EXACT = !!process.env.EXACT; // positions to a twentieth of a millimeter, unless a test wants every digit
const lit = (v) => v === undefined ? 'void 0' : typeof v === 'number' ? String(EXACT ? v : +v.toFixed(4)).replace(/^(-?)0\./, '$1.') : typeof v === 'function' ? (() => { throw new Error('a function where plain data was expected'); })() : Array.isArray(v) ? '[' + v.map(lit).join() + ']' : v && typeof v === 'object' ? '{' + Object.entries(v).filter(([, q]) => q !== undefined).map(([k, q]) => JSON.stringify(k) + ':' + lit(q)).join() + '}' : JSON.stringify(v);
const pick = (q, L) => Object.fromEntries(L.filter((k) => q[k] !== undefined).map((k) => [k, q[k]]));
export const lazy = { name: 'lazy', setup(b) {
  const want = new Map();
  b.onLoad({ filter: /streets[\\/]index\.js$/, namespace: 'file' }, async (a) => {
    const s = fs.readFileSync(a.path, 'utf8'), from = Object.fromEntries([...s.matchAll(/import \* as (\w+) from '(.*?)'/g)].map((m) => [m[1], m[2]])), L = s.match(/export const ALL = \[([\s\S]*?)\]/)[1].split(',').map((t) => t.trim()).filter(Boolean), files = [...new Set(L.map((t) => { const n = from[t.split('.')[0]]; if (!n) throw new Error('streets/index.js: ' + t); return n; }))];
    const r = await build({ entryPoints: [a.path], bundle: true, write: false, format: 'esm', logLevel: 'error' }), { ALL } = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].contents).toString('base64'));
    const mods = L.map((t, i) => { const [n, key = ''] = t.split('.'), S = ALL[i], f = files.indexOf(from[n]); if (!want.has(from[n])) want.set(from[n], new Set()); for (const k of key ? [key] : ['SPOTS', 'EXTRAS'].filter((k) => S[k])) want.get(from[n]).add(k);
      const spots = (S.SPOTS || []).map((q) => { const out = (q.fronts || []).filter((e) => e.out > 1.5).map((e) => pick(e, ['at', 'out', 'L', 'du'])); return { ...pick(q, ['at', 'name', 'own', 'h', 'yard']), ...(out.length ? { outs: out } : {}) }; });
      const extras = (S.EXTRAS || []).map((q) => { const o = pick(q, ['xz', 'side', 'x', 'off', 'a', 'solid', 'car', 'keep', 'pave', 'wired', 'curb']); if (q.draw) o.draw = 1; if (q.next) { const n = S.EXTRAS.indexOf(q.next); if (n < 0) throw new Error(t + ': next is not in EXTRAS'); o.next = n; } return o; });
      return `[${f},${JSON.stringify(key)},${lit(pick(S, ['CFG', 'STREET', 'ROWS', 'PAINT', 'NOPARK', 'CLEAR', 'YOUNG', 'OPEN']))},${lit(spots)},${S.EXTRAS ? lit(extras) : 0}]`; });
    return { loader: 'js', contents: `${files.map((f, i) => `import F${i} from '${f}?leaf';`).join('\n')}
const F = [${files.map((_, i) => 'F' + i)}], live = new Map(); let cap = 1e9; export const keep = (n) => { cap = n; };
const file = (i) => { let m = live.get(i); if (m) live.delete(i); else { m = F[i](); if (live.size >= cap) live.delete(live.keys().next().value); } live.set(i, m); return m; };
class Piece { get full() { let m = file(this.f); if (this.key) m = m[this.key]; return (this.ex ? m.EXTRAS : m.SPOTS)[this.j]; } }
export const ALL = [${mods.join(',\n')}].map(([f, key, S, P, X]) => { const real = (L, ex) => { const R = L.map((q, j) => Object.assign(new Piece(), q, { f, key, j, ex })); for (const q of R) if (q.next !== undefined) q.next = R[q.next]; return R; }; S.SPOTS = real(P, 0); for (const q of S.SPOTS) q.outs ||= 0; if (X) S.EXTRAS = real(X, 1); return S; });` };
  });
  b.onResolve({ filter: /\?leaf$/ }, (a) => ({ path: path.join(a.resolveDir, a.path.slice(0, -5)), namespace: 'leaf' }));
  b.onLoad({ filter: /.*/, namespace: 'leaf' }, async (a) => {
    const keys = [...want.get('./' + path.basename(a.path))], r = await build({ stdin: { contents: `export { ${keys.join(', ')} } from './${path.basename(a.path)}';`, resolveDir: path.dirname(a.path) }, bundle: true, write: false, format: 'esm', logLevel: 'error', plugins: [{ name: 'one', setup(o) { o.onResolve({ filter: /.*/ }, (q) => q.kind === 'entry-point' || path.basename(q.path) === path.basename(a.path) && q.importer === '<stdin>' ? null : { path: q.path, external: true, sideEffects: false }); } }] });
    let c = r.outputFiles[0].text; const imp = []; let out = []; c = c.replace(/^import\s[^;]*?from\s*"[^"]*";$/gm, (m) => { imp.push(m); return ''; }).replace(/^export\s*\{([^}]*)\};?$/gm, (_, l) => { out = l.split(',').map((t) => t.trim()).filter(Boolean).map((t) => { const [x, y = x] = t.split(' as '); return y + ': ' + x; }); return ''; });
    if (/^(import|export)\b/m.test(c)) throw new Error(a.path + ': an import or export the lazy loader does not know'); if (out.length !== keys.length) throw new Error(a.path + ': ' + out);
    return { loader: 'js', resolveDir: path.dirname(a.path), contents: `${imp.join('\n')}\nexport default () => {\n${c}\nreturn { ${out.join(', ')} };\n};` };
  });
} };
