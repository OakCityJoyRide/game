// Extras for Boylan Heights on top of the house kit (house_parts.js): paint colors the old mill-hill and bungalow streets wear, upper porches, tin roofs, and a few pieces shared by the street files. Not a street module, so it is NOT in index.js's ALL list.
import { M, W } from '../street_parts.js'; import { PAL, ROOF, home, street } from './house_parts.js'; import { porch, bal, pane } from './person.js';
export { home, street };
const LP = M.lap, SG = M.shake;
Object.assign(PAL, { pch: [0xe6ab82, LP], pk: [0xe0a7a2, LP], lb: [0xa7c4d6, LP], mb: [0x6f97bb, LP], db2: [0x355a8c, LP], nv: [0x33445a, LP], tl: [0x4b8088, LP], dg: [0x46604f, LP], mt: [0xb6d3bf, LP], sa: [0x98ab88, LP], pg: [0xd0dcc2, LP], vt: [0x7e85b8, LP], lv: [0xb7b4c6, LP], bn: [0x80614c, LP], pu: [0x7d7884, LP], os: [0xb06f3e, SG], rk: [0x92453a, SG], ws: [0xeeebe0, SG], jl: [0x7e3b36, LP], tr: [0xb0624a, M.brick], tq: [0xc4a184, M.brick], wk: [0xe9e6dc, M.brick], bk: [0x2c2e32, LP] });
Object.assign(ROOF, { gt: [0x5c8168, M.seam], pr: [0xa8857a], dk: [0x4a5f52], rt: [0xa14f42, M.seam], br: [0x8c5d3e], nb: [0x3c4860] });
// a second porch: up2({ d }) stands on the first one, more({ a, b, fl: 0 }) puts another beside a tall portico. Places are shares of the front, like the house kit's
const run = (k, e, o) => { const { a = -.5, b = .5, d = 2.3, up = 1, rise = .5, ...q } = o, T = e.C.T; porch(k, e, e.y, e.B, { u0: e.U(a), u1: e.U(b), d, fy: up, h: 2.4, post: 'sq', rise, step: up ? undefined : e.dr, ...q, z: e.zf }, { fh: 2.95, tr: T, rc: e.rc, rm: e.rm, fc: 0x9b4a38, fm: M.oldBrick }); };
export const up2 = (o = {}) => (k, e) => run(k, e, o);
export const more = (o = {}) => (k, e) => run(k, e, { up: 0, ...o });
// a balustrade above the middle of a porch, X-braced rails, a sign board on the lawn
export const deckRail = (a = -.2, b = .2, d = 2.3, y = 3.55) => (k, e) => { const u = e.U(a), L = e.U(b) - u; bal(k, [u, e.zf + d * .55], [1, 0], L, e.y + y, e.C.T, .75); for (const s of [0, 1]) bal(k, s ? [u + L, e.zf + d * .55] : [u, e.zf], [0, s ? -1 : 1], d * .55, e.y + y, e.C.T, .75); };
export const both = (...f) => (k, e) => { for (const g of f) g(k, e); };
// attic band of windows across a big side dormer, small eyebrow vents
export const eyebrow = (q = 0) => (k, e) => { const u = e.U(q), z = e.zf - 1.2, y = e.R.rs(z); for (const s of [-.5, 0, .5]) pane(k, [0, z + .5], [1, 0], u + s, y + .05, .42, .42, { t: e.C.T }); };
// four-square porch with an open deck and a flat hood: metal awnings of the 1950s
export const metalAwn = (c = 0xeeece4, a = -.5, b = .5) => (k, e) => { const u0 = e.U(a), u1 = e.U(b); k.poly([[u0, e.y + 2.4, e.zf + 2.6], [u1, e.y + 2.4, e.zf + 2.6], [u1, e.y + 2.95, e.zf], [u0, e.y + 2.95, e.zf]], c, M.seam); k.box(u0, u1, e.y + 2.3, e.y + 2.42, e.zf + 2.5, e.zf + 2.6, c); };
export { W, M };
