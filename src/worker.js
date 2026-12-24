import { decode } from './data.js'; import { World } from './world.js'; import { ChunkBuilder } from './chunk.js';
let cb = null; const bufs = (o, s = []) => { for (const v of Object.values(o)) if (v && v.buffer) s.push(v.buffer); else if (v instanceof ImageBitmap) s.push(v); else if (v && typeof v === 'object' && !(typeof v === 'string')) bufs(v, s); return s; };
onmessage = ({ data: m }) => {
  if (m.t === 'init') { cb = new ChunkBuilder(new World(decode(m.buf))); postMessage({ t: 'ready' }); if (m.far) { const f = cb.far(); postMessage({ t: 'far', ...f }, bufs(f)); } }
  else if (m.t === 'chunk') { const t = performance.now(), r = cb.build(m.c, m.res); r.ms = performance.now() - t; postMessage({ t: 'chunk', ...r }, [...new Set(bufs(r))]); }
};
postMessage({ t: 'up' }); // ready for the map
