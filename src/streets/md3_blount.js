// North Blount Street: red brick halls at Peace University with their fence and lamps, the brick flats at Delway Street and small offices by North Street. South Wilmington: yellow and brick flats. East Davie: tan flats.
import { M, W, bld } from './capital_parts.js'; import { side, rails, walk, hedge, xz } from './wfs_parts.js'; import { flats, band, win, roofs, lowflats } from './md3_parts.js';
export const CFG = { name: 'North Blount Street', ax: [0, 1], sides: ['E', 'W'], x0: 0, x1: 100, cov: 0 };
const RB = 0x9a4b38, GY = 0x73726e, IRON = 0x1f2224;
// quoins at both ends, white cornice
const hall = (f) => [band(W, .7, .45), (k, q) => { if (q.L < 10) return; for (const s of [0, 1]) for (let y = q.base; y < q.top - 1; y += .8) k.box(q.X(s) - (s ? .7 : 0), q.X(s) + (s ? 0 : .7), y, y + .6, 0, .1, 0x8a4031, M.brick); }, flats({ f, b: 3.7, w: { w: 1.15, h: 1.75, n: 2 } })];
const door = (u, w) => (k, q) => { const g = q.g(u, .5); k.box(u - w, u + w, g, g + 3.2, 0, .14, W); k.box(u - .6, u + .6, g, g + 2.3, .14, .2, 0x2f3d36); k.gable(u, g + 3.2, w * 2 + .4, 1.6, .8, 1, GY, W, { over: .15 }); for (const s of [-1, 1]) k.cyl(u + s * (w - .15), g - .2, .8, .12, .12, 3.4, W, 8); };
const ped = (u, w) => (k, q) => { k.box(u - w / 2, u + w / 2, q.top - .7, q.top + .05, 0, .55, W); k.gable(u, q.top, w, 6, w * .22, .5, GY, W, { over: .3 }); };
// white porch stack with its own small gable
const tower = (k, q, u) => { const b = q.base, fh = (q.top - b) / 3, g = q.g(u, 1); k.box(u - 1.9, u + 1.9, b, q.top, 0, .18, 0xf0e2ae, M.lap); for (let f = 0; f < 3; f++) { const y = b + f * fh + .1; k.box(u - .9, u + .9, y, y + 2.2, .18, .22, 0x3a3f42); k.glass(u - .8, u + .8, y + .1, y + 2.1, .24, 'win', y); k.box(u - 2, u + 2, y - .15, y, 0, 1.6, W); k.rail(u - 1.9, u + 1.9, y, .1, 1.55, { s: .4, h: .95, c: W }); } for (const s of [-1.85, 1.85]) k.box(u + s - .16, u + s + .16, g - .4, q.top + .2, 1.3, 1.6, W); k.box(u - 2.05, u + 2.05, q.top - .15, q.top + .3, 0, 1.65, W); k.gable(u, q.top + .3, 4.1, 5, 1.7, 1.65, GY, 0xe8cf7a, { over: .25 }); };
// yellow siding over brick, white porch towers
const ym = (at, h, a) => bld(at, h, 0xe8cf7a, { a, m: M.lap, hvac: 0, par: 0, wide: 36, rc: GY, all: [flats({ f: 3, lo: 2, lc: [0x8e4f3f, M.brick], b: 3.4, cap: W, ch: .02, w: { w: 1.5, h: 1.5, n: 2 } }), (k, q) => { if (q.L > 15) for (const f of [.2, .8]) tower(k, q, q.X(f)); }], extra: roofs(at, { rc: GY, wc: 0xe8cf7a }) });
export const SPOTS = [
  bld([306, 48], 12, RB, { a: .05, m: M.brick, hvac: 0, par: 0, wide: 52, rc: GY, all: hall(3), extra: roofs([306, 48], { rc: GY, wc: W }) }, [[side(304.4, 73.3, 23.43, 1.622), door(2, 1.6)], [side(317.5, 48.45, 50.98, 0.055), ped(-20, 9), ped(20, 9)]]),
  bld([263, 16], 8, RB, { a: .04, m: M.brick, wide: 30, rc: 0x9a978f, all: hall(2) }, [[side(276.6, 6.75, 17.92, 0.0447), door(0, 1.6)]]),
  bld([268, 78], 7.4, RB, { a: .05, m: M.brick, hvac: 0, par: 0, wide: 40, rc: GY, all: hall(2), extra: roofs([268, 78], { rc: GY, wc: RB }) }, [[side(275.85, 72.95, 27.93, 0.0466), door(0, 1.8)]]),
  // three-story brick flats around two courts, a cream stripe between floors
  bld([342, -237], 9.6, 0xa15a45, { a: .04, m: M.brick, hvac: 0, par: 0, wide: 60, rc: 0x6b6b6a, all: [band(0xeee6d4, .4, .25), (k, q) => k.box(q.X(0), q.X(1), q.base + 3.05, q.base + 3.3, 0, .08, 0xeee6d4), flats({ f: 3, b: 3.3, w: { w: 1.3, h: 1.5, n: 2 } })], extra: roofs([342, -237], { hip: 1, rc: 0x6b6b6a, max: 3 }) }),
  bld([262, -184], 4.6, 0xb0644a, { a: .05, m: M.brick, hvac: 0, par: 0, wide: 34, rc: 0x4f7d6c, r: { c: 0x4f8271, rise: 3.6, over: .6, m: M.seam, wc: 0xb0644a }, all: [flats({ f: 1, b: 3.4, cap: W, w: { w: 1.7, h: 1.6, n: 2 } })] }),
  lowflats([278, 580], 5.6, 1.63, { c: 0xd9d2c0, m: M.lap, rc: 0x5d6064, F: { f: 2, b: 3.4 } }),
  bld([260, 546], 3.8, 0xa56a50, { a: .04, m: M.brick, wide: 50, rc: 0x9a978f, all: [band(0xe6e0d2, .45, .5), flats({ f: 1, b: 4, w: { w: 2.4, h: 1.4, n: 3 } })] }),
  ym([-23, 2784], 8.8, 1.88), ym([-27, 2907], 8.8, 1.62),
  // staggered tan flats on East Davie Street
  bld([1318, 1719], 5.6, 0xcdb48e, { a: -3.12, m: M.lap, hvac: 0, par: 0, wide: 60, rc: GY, all: [(k, q) => k.box(q.X(0), q.X(1), q.base - 4, q.base + 2.7, 0, .06, 0xb08562, M.brick), flats({ f: 2, cap: W, ch: .02, b: 3.2, w: { w: 1.2, h: 1.4, n: 2, z: .06 } }), (k, q) => { if (Math.abs(q.L - 11.4) > 1 && Math.abs(q.L - 9.4) > .35) return; const u = q.X(.2), g = q.g(u); k.box(u - .5, u + .5, g, g + 2.2, .06, .12, 0x6d3a2d); k.box(u - 1.2, u + 1.2, g + 2.5, g + 2.75, 0, 1.4, W); for (const s of [-1.05, 1.05]) k.box(u + s - .08, u + s + .08, g - .2, g + 2.5, 1.2, 1.36, W); }], extra: roofs([1318, 1719], { rc: GY, wc: 0xcdb48e }) }),
];
export const CLEAR = [], ROWS = [];
// brick piers and black iron fence between the sidewalk and the hall
const F1 = [[358.6, 26], [357.6, 42]], F2 = [[357.2, 49], [355.9, 72]];
export const EXTRAS = [F1, F2].flatMap((P) => [...rails(P, 1.05, IRON, { s: .4 }), ...walk(P, 3.9).map(([x, z, a]) => xz(x, z, a, (k, y) => { k.box(-.3, .3, y - .4, y + 1.25, -.3, .3, 0x9b5a45, M.brick); k.box(-.37, .37, y + 1.25, y + 1.4, -.37, .37, 0xb0795f); }, .4))]).concat(hedge([[354.6, 28], [353.9, 40]], .6), hedge([[353, 52], [352.2, 64]], .6));
