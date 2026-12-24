// Open-air park buildings: picnic shelters, gazebos and dugouts on posts, plain canopies without gas pumps, and small park buildings (restrooms, pool houses, clubhouses)
import { hex } from './builder.js'; import { MAT as M } from './materials_ids.js'; import { hash } from './world.js';
const POST = hex(0x6b5540), WHITE = hex(0xe9e4d8), SLAB = hex(0xb9b5aa), WOOD = hex(0x9a7148), BR = [0x9c5a44, 0x8a5140, 0xa9674c, 0xb9a88c].map(hex), DOOR = hex(0x3f4a44);
const roofOf = (real) => { const g = (real[0] + real[1] + real[2]) / 3 || .01, k = Math.max(.24, Math.min(.62, g * 1.15)) / g; return real.map((v) => Math.min(.8, v * k)); };
const round = (cb, i, o) => { let n = 0; cb.W.eachEdge(i, () => n++); return n >= 6 && o.w / o.d < 1.25; };
// posts as [x, z, size] in the footprint's own frame
export function posts(cb, i, o = cb.obb(i)) {
  const L = [], sz = cb.W.D.ba[i] === 27 ? Math.max(.14, Math.min(.4, o.d * .04)) : .24; if (round(cb, i, o)) { const R = o.d * .42, n = o.d > 11 ? 10 : 6; for (let k = 0; k < n; k++) { const a = (k + .5) / n * 6.28319; L.push([Math.cos(a) * R, Math.sin(a) * R, sz]); } return L; }
  const n = Math.max(1, Math.round(o.w / 5.5)), x = o.w / 2 - .45, z = o.d / 2 - .45; for (let k = 0; k <= n; k++) for (const s of [-1, 1]) L.push([(k / n * 2 - 1) * x, s * z, sz]); return L;
}
export function openRoof(cb, B, i, h, base, y0, real, lite) {
  const o = cb.obb(i), plain = cb.W.D.ba[i] === 27, P = posts(cb, i, o); B.frame(o.x, 0, o.z, o.a);
  if (plain) { const t = Math.min(.55, .2 + o.d * .03), y = base + Math.max(2.5, h); for (const [x, z, s] of P) B.box(x, y0, z, s, y - t - y0, s, WHITE); B.frame(0, 0, 0); cb.walls(B, i, y - t, y, WHITE, 0, 4, 4, base, 0); cb.flatRoof(B, i, y, WHITE, 0); cb.flatRoof(B, i, y - t, WHITE, 0); return; }
  const dug = o.w / o.d > 1.8 && o.d < 4.6, eave = dug ? 2.35 : 2.6, c = roofOf(real); for (const [x, z, s] of P) B.box(x, y0, z, s, base + eave - y0, s, POST);
  if (round(cb, i, o)) { const r = o.d / 2 + .3; B.mat = M.shingle; B.cyl(0, base + eave, 0, r, .05, Math.min(3.4, r * .55), c, 10, false); B.mat = 0; B.cyl(0, base + eave - .18, 0, r - .25, r - .25, .2, POST, 10, false); const u = []; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28319; u.push([Math.cos(a) * r, base + eave + .02, Math.sin(a) * r]); } B.poly(u, POST); }
  else { const rise = dug ? .55 : Math.min(2.4, o.d * .27); for (const s of [-1, 1]) { B.box(0, base + eave - .28, s * (o.d / 2 - .45), o.w - .5, .3, .2, POST); if (!lite) B.box(s * (o.w / 2 - .45), base + eave - .28, 0, .2, .3, o.d - .9, POST); } B.mat = M.shingle; if (!dug && o.w / o.d < 1.35) B.hip(0, base + eave, 0, o.w, o.d, rise, .3, c); else B.gable(0, base + eave, 0, o.w, o.d, rise, .3, c, POST, 0, 0, M.lap); B.mat = 0; }
  if (!lite) { if (dug) { B.box(0, base, o.d * .2, o.w * .8, .46, .38, WOOD); } else { const nx = Math.max(1, Math.floor((o.w - 1.2) / 3.6)), nz = o.d > 7.5 ? 2 : 1; for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) { const x = ((a + .5) / nx - .5) * (o.w - 1.6), z = ((b + .5) / nz - .5) * (o.d - 1.4); if (round(cb, i, o) && Math.hypot(x, z) > o.d * .34) continue; B.box(x, base + .7, z, 1.8, .07, .75, WOOD); for (const s of [-1, 1]) { B.box(x, base + .42, z + s * .65, 1.8, .06, .26, WOOD); B.box(x + s * .6, base, z, .1, .7, 1.1, POST); } } } }
  B.frame(0, 0, 0);
}
// brick or block, a low roof with deep eaves, a door or two and small high windows
export function parkHouse(cb, B, i, h, base, y0, sd, fx, fz, real, lite) {
  const W = cb.W, D = W.D, c = BR[(hash(i * 11 + 2) * BR.length) | 0], roof = roofOf(real), box = (x, z, a, w, d, first) => {
    const small = w * d < 90, eave = Math.max(2.7, Math.min(h * .72, small ? 2.9 : 4.2)), span = Math.min(w, d); B.frame(x, 0, z, a); B.mat = M.brick; B.box(0, y0, 0, w, base + eave - y0, d, c); B.mat = M.shingle; B.hip(0, base + eave, 0, w, d, Math.min(2.6, span * .22), .6, roof); B.mat = 0; if (lite) return;
    const C = Math.cos(a), S = Math.sin(a), lz = -fx * S + fz * C, lx = fx * C + fz * S, ax = w >= d, L = ax ? w : d, H = (ax ? d : w) / 2, front = (ax ? lz : lx) >= 0 ? 1 : -1, put = (u, s, y, wu, hh, t, col) => ax ? B.box(u, y, s * H, wu, hh, t, col) : B.box(s * H, y, u, t, hh, wu, col), n = Math.max(1, Math.floor(L / 3.4));
    for (const s of [-1, 1]) for (let k = 0; k < n; k++) { const u = ((k + .5) / n - .5) * L, door = first && s === front && (small ? k === 0 || k === n - 1 : k === n >> 1); if (door) { put(u, s, base, 1.25, 2.25, .1, WHITE); put(u, s, base, 1, 2.1, .16, DOOR); } else if (small) { put(u, s, base + 1.8, 1.1, .6, .1, WHITE); put(u, s, base + 1.86, .96, .48, .14, hex(0x35424a)); } else { put(u, s, base + .95, 1.7, 1.35, .1, WHITE); put(u, s, base + 1.02, 1.54, 1.21, .14, hex(0x35424a)); } }
  };
  if (D.br[i]) for (let r = 0; r < D.br[i]; r++) { const q = W.bro[i] + r; box(D.brx[q] / 10, D.brz[q] / 10, D.bang[i] / 5000, D.brw[q] / 10, D.brd[q] / 10 - r * .04, !r); }
  else { const o = cb.obb(i), ar = W.dup.has(i) ? 1 : 0; if (!ar) box(o.x, o.z, o.a, o.w * .94, o.d * .94, true); }
  B.frame(0, 0, 0);
}
