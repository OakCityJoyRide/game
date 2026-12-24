// Trailwood Drive leftovers: the pale four-story flats round their pool, white-railed garden apartments with brick chimneys, cream townhouse rows and a big house in the pines.
import { M, W, K, SL, BR, bld, wins, dr, side, band, only, skirt, flat, OFF, manor, porch, low, stairs } from './nx3_parts.js';
export const CFG = OFF('Trailwood Drive (2)');
const CR = 0xe6dcc0, WB = 0xf0ede4;
const bays = (n, st) => (k, q) => { if (q.L < 12) return; const m = Math.max(1, Math.round(q.L / st)); for (let i = 0; i < m; i++) { const u = q.X((i + .5) / m); for (let j = 0; j < n; j++) { const y = q.base + .15 + j * 2.9; k.quad(u - 1.5, u + 1.5, y, y + 2.5, .07, 0x33373b); k.box(u - 1.7, u + 1.7, y - .2, y, 0, 1.4, W); for (const e of [.35, .68, 1]) k.box(u - 1.7, u + 1.7, y + e, y + e + .06, 1.3, 1.37, W); } for (const s of [-1.65, 1.65]) k.box(u + s - .08, u + s + .08, low(q) - .4, q.top, 1.25, 1.4, W); } };
const big = (at) => bld(at, 11.6, 0xdcd6c6, { m: M.lap, rc: 0xf1f1ed, par: .7, hvac: 8, all: [skirt(0x9a5a45, M.brick, 2.9, .06), band(2.9, .2, W, .12), band(-.15, .35, W, .2), only(5, flat(2.9, 4, { st: 5.4, w: 1.6, h: 1.5 })), bays(4, 15)] });
const row = (at, h, n) => bld(at, h, CR, { m: M.lap, r: { c: 0x4a4b4e, rise: 2.6, hip: 0, m: M.shingle, over: .5, wc: CR }, all: [skirt(0x8b6a58), only(3.4, flat(2.85, n, { st: 3.3, w: 1.1, h: 1.45, sh: 0x4b5a4c })), (k, q) => { if (q.L < 1.7 || q.L >= 3.4) return; for (let j = 0; j < n; j++) { const y = q.base + .9 + j * 2.85; k.box(-.5, .5, y - .1, y + 1.55, 0, .06, W); k.glass(-.42, .42, y, y + 1.45, .08, 'win', y - .6); } }, only(15.5, (k, q) => { const m = Math.round(q.L / 6); for (let i = 0; i < m; i++) { const u = q.X((i + .3) / m); k.box(u - .5, u + .5, q.base, q.base + 2.15, .06, .15, i % 2 ? 0x2f3b45 : 0x6a2f28); k.box(u - .9, u + .9, q.base + 2.4, q.base + 2.6, 0, .9, W); } })] });
const three = (at) => bld(at, 8.9, 0xb9b1a0, { m: M.lap, r: { c: 0x4a4e53, rise: 2.5, hip: 1, m: M.shingle, over: .7 }, all: [skirt(0x8a5a48, M.brick, 2.7, .06), only(5, flat(2.9, 3, { st: 3.9, w: 1.4, h: 1.5 })), bays(3, 12), only(28, stairs(.5, 2.9, { n: 3, fh: 2.9 }))] });
export const SPOTS = [
  big([-4482, 2530]), big([-4548, 2525]),
  manor([-4510, 3083], 2, 0xd6cfbd, 0x74797d, { rise: 2.6 }), manor([-4506, 3112], 2, 0xd6cfbd, 0x74797d, { rise: 2.6, ch: 0 }),
  // white siding, outside brick chimneys, railed upstairs walks
  bld([-4740, 3332], 5.9, WB, { m: M.lap, r: { c: 0x7d766c, rise: 2.6, hip: 1, m: M.shingle, over: .6 }, all: [skirt(0x8b6a58), only(5, flat(2.85, 2, { st: 3.6, w: 1.1, h: 1.45, sh: 0x2b3a34 })), only(12.5, (k, q) => { const u = q.X(.5), t = q.top + 2.4; k.box(u - .75, u + .75, low(q) - .4, t, 0, .8, 0x9a4f3b, M.brick); k.box(u - .85, u + .85, t, t + .2, -.05, .9, 0x7d3f31); }), bays(2, 11)] }),
  row([-4726, 3670], 8.6, 3), row([-4700, 3709], 8.6, 3), row([-4746, 3710], 8.6, 3), row([-4716, 3740], 8.6, 3),
  bld([-4766, 3771], 3.6, CR, { m: M.lap, r: { c: 0x6d7378, rise: 3, hip: 1, m: M.shingle, over: .8 }, all: [skirt(0x8b6a58), only(9, wins(3, .1, .9, { w: 1.6, h: 1.6 })), only(18, porch(.5))] }),
  three([-5021, 4077]), three([-4982, 4082]),
];
export const NOPARK = [];
export const CLEAR = [[-4580, 2512, 8], [-4785, 3318, 8]];
export const ROWS = [];
export const EXTRAS = [];
