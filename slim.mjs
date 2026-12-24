// esbuild plugin for the page's half of the game. The hand-built streets are 3 MB of code that only the city builder (src/worker.js) runs; the page's own copy of the map just needs to know
// which trees they clear, keep young or open up. So the page gets those three lists, worked out here, instead of every street: about 175 MB less memory in use and twice that while starting
import { build } from 'esbuild';
export const slim = { name: 'slim', setup(b) {
  b.onResolve({ filter: /streets\/index\.js$/ }, (a) => ({ path: a.path, namespace: 'slim', sideEffects: false }));
  b.onLoad({ filter: /.*/, namespace: 'slim' }, async () => {
    const r = await build({ entryPoints: ['src/streets/index.js'], bundle: true, write: false, format: 'esm', logLevel: 'error' }), { ALL } = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].contents).toString('base64'));
    const L = Object.fromEntries(['CLEAR', 'YOUNG', 'OPEN'].map((k) => [k, ALL.flatMap((s) => s[k] || []).filter((q) => q.every(Number.isFinite))])); /* a spot at no place clears nothing, but written out as text it would turn into 0, 0 */
    return { contents: `export const ALL = [${JSON.stringify(L)}];`, loader: 'js' };
  });
} };
