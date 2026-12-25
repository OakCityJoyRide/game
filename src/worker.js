import { decode, gunzip } from './data.js'; import { World } from './world.js'; import { readReady } from './ready.js'; import { ChunkBuilder } from './chunk.js'; import { pack } from './builder.js'; import { keep } from './streets/index.js';
let cb = null; const bufs = (o, s = []) => { for (const v of Object.values(o)) if (v && v.buffer) s.push(v.buffer); else if (v instanceof ImageBitmap) s.push(v); else if (v && typeof v === 'object' && !(typeof v === 'string')) bufs(v, s); return s; };
onmessage = async ({ data: m }) => {
  if (m.t === 'init') { { const raw = m.zip ? await gunzip(m.buf) : m.buf; m.buf = null; cb = new ChunkBuilder(new World(decode(raw), m.ready && readReady(await gunzip(m.ready)))); cb.small = m.small; keep(m.small ? 90 : 300); } postMessage({ t: 'ready' }); if (m.far) { const f = cb.far(); pack(f.sky); postMessage({ t: 'far', ...f }, bufs(f)); } }
  else if (m.t === 'chunk') { const t = performance.now(), r = cb.build(m.c, m.res); pack(r.build); r.ms = performance.now() - t; postMessage({ t: 'chunk', ...r }, [...new Set(bufs(r))]); }
};
postMessage({ t: 'up' }); // ready for the map
