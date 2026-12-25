// Prepares game/data/ready.bin, the slow steps of getting the map ready done ahead of time (see src/ready.js), and says which code and map it belongs to. Does nothing when neither has changed
import { build } from 'esbuild'; import fs from 'fs'; import zlib from 'zlib'; import crypto from 'crypto'; import os from 'os'; import path from 'path'; import { pathToFileURL } from 'url';
// one gzip file whose pieces are each deflated the way that suits them best
export function packed(L) {
  const C = zlib.constants, all = Buffer.concat(L), t = Buffer.alloc(10); t[0] = 3; t.writeUInt32LE(zlib.crc32(all), 2); t.writeUInt32LE(all.length, 6);
  return Buffer.concat([Buffer.from([31, 139, 8, 0, 0, 0, 0, 0, 2, 255]), ...L.map((b) => [C.Z_DEFAULT_STRATEGY, C.Z_FILTERED, C.Z_RLE, C.Z_HUFFMAN_ONLY].map((strategy) => zlib.deflateRawSync(b, { level: 9, memLevel: 9, strategy, finishFlush: C.Z_SYNC_FLUSH })).sort((p, q) => p.length - q.length)[0]), t]);
}
const OUT = 'game/data/ready.bin', MAP = 'game/data/raleigh.bin';
export async function ready() {
  const r = await build({ stdin: { contents: `export { decode } from './src/data.js'; export { World } from './src/world.js';`, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'neutral', logLevel: 'error' }), code = r.outputFiles[0].contents, map = fs.readFileSync(MAP), key = crypto.createHash('sha256').update('1').update(code).update(map).digest('hex').slice(0, 16);
  try { const u = zlib.gunzipSync(fs.readFileSync(OUT)); if (JSON.parse(u.subarray(4, 4 + u.readUInt32LE(0)).toString()).key === key) return key; } catch { /* none yet */ }
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ocj-')), 'w.mjs'); fs.writeFileSync(tmp, code); const { decode, World } = await import(pathToFileURL(tmp).href); fs.rmSync(path.dirname(tmp), { recursive: true });
  const parts = [], props = {}, pairs = (k, I, V) => { const put = (b, n) => { while (n > 127) { b.push((n % 128) | 128); n = Math.floor(n / 128); } b.push(n); }, A = [], B = []; let last = 0; I.forEach((i, j) => { put(A, i - last); last = i; const d = V ? V[j] : 0; put(B, d < 0 ? -d * 2 - 1 : d * 2); }); parts.push([k, Buffer.from(A)], [k + '+', Buffer.from(B)]); }, diff = (k, a, b) => { const I = [], V = []; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) { I.push(i); V.push(b[i] - a[i]); } pairs(k, I, V); return I.length; };
  // what a step leaves behind on the map besides its arrays: counts, for the tests
  const small = (W) => Object.fromEntries(Object.entries(W).filter(([k, v]) => !/Ms$/.test(k) && (typeof v === 'number' || Array.isArray(v) && v.length < 9 && v.every((q) => typeof q === 'number')))), noted = (W, k, f) => { const a = small(W); f(); const b = small(W); props[k] = Object.fromEntries(Object.entries(b).filter(([n, v]) => JSON.stringify(a[n]) !== JSON.stringify(v))); };
  class Rec extends World {
    _shave() { const a = this.D.terr.slice(); noted(this, 'shave', () => super._shave()); diff('shave', a, this.D.terr); }
    _pads() { const a = this.D.terr.slice(), y = this.by.slice(); noted(this, 'pads', () => super._pads()); diff('pads', a, this.D.terr); const I = []; for (let i = 0; i < y.length; i++) if (y[i] !== this.by[i]) I.push(i); pairs('by', I); const f = Buffer.alloc(I.length * 4); I.forEach((i, j) => f.writeFloatLE(this.by[i], j * 4)); parts.push(['byv', f]); }
    _thinTrees() { const D = this.D, h = D.th.slice(), r_ = D.tr.slice(); this.id = Uint32Array.from(h, (_, i) => i); noted(this, 'trees', () => super._thinTrees()); const gone = [], H = [[], []], R = [[], []]; let q = 0; for (let i = 0; i < h.length; i++) { if (this.id[q] !== i) { gone.push(i); continue; } if (D.th[q] !== h[i]) { H[0].push(i); H[1].push(D.th[q] - h[i]); } if (D.tr[q] !== r_[i]) { R[0].push(i); R[1].push(D.tr[q] - r_[i]); } q++; } pairs('th', ...H); pairs('tr', ...R); pairs('gone', gone); }
    _dropTrees(gone) { this.id = this.id.filter((_, k) => !gone.has(k)); super._dropTrees(gone); }
  }
  const raw = zlib.gunzipSync(map); new Rec(decode(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength))); const H = Buffer.from(JSON.stringify({ key, props, parts: parts.map(([k, b]) => [k, b.length]) })), n = Buffer.alloc(4); n.writeUInt32LE(H.length); const z = packed([Buffer.concat([n, H]), ...parts.map((p) => p[1])]);
  fs.writeFileSync(OUT, z); console.log('map prepared', parts.map(([k, b]) => k + ' ' + b.length).join(', '), (z.length / 1e3).toFixed(0), 'KB'); return key;
}
