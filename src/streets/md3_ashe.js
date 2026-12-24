// Ashe Avenue and Tryon Hill from 2019 photos: the cream and red flats, the white block with dark squares, the old brick flats with porches, a fraternity house.
import { M, W, bld, says } from './capital_parts.js'; import { side } from './wfs_parts.js'; import { flats, band, foot, win, roofs, lowflats } from './md3_parts.js';
export const CFG = { name: 'Ashe Avenue', ax: [0, 1], sides: ['E', 'W'], x0: 780, x1: 960, cov: 0 };
const BR = 0x8f4433, CR = 0xe8dfc9, RED = 0xa63a2c, DK = 0x26292b;
const shops = (a, b, n) => (k, q) => { const A = q.X(a), B = q.X(b); for (let i = 0; i < n; i++) { const u = A + (B - A) * (i + .5) / n, w = (B - A) / n * .4, g = q.g(u); if (g > q.base + 1.2) continue; k.box(u - w - .12, u + w + .12, g, Math.min(g + 3.1, q.base + 3.4), .06, .12, W); k.glass(u - w, u + w, g + .4, Math.min(g + 3, q.base + 3.3), .15, 'lobby', g); } };
export const SPOTS = [
  bld([-1514, 916], 18.4, CR, { a: .3, m: M.lap, wide: 80, rc: 0xa9a69e, all: [flats({ f: 5, lo: 1, lc: [BR, M.brick], alt: [[RED, M.lap], [0xc9752f, M.lap]], ae: 4, ao: 2, au: 1, bl: [4, 0], b: 3.9, cap: W, w: { w: 1.7, h: 1.8, n: 2 } })] }, [
    [side(-1489.55, 926.75, 78.63, 0.3008), shops(.06, .94, 10)], [side(-1543.6, 917.2, 60.82, -2.8583), shops(.3, .95, 7)], [side(-1520.55, 892.45, 30.43, -1.274), shops(.1, .9, 4)], [side(-1529.75, 938.3, 39.97, 0.2814), shops(.08, .9, 5)]]),
  // white block: small windows, dark square panels
  bld([-1553, 796], 12, 0xecebe6, { a: 1.15, m: M.stucco, wide: 80, rc: 0xb8b6af, all: [foot(0x4b4d4e, .15), (k, q) => { const n = Math.max(1, Math.round(q.L / 9)); if (q.L < 8) return; for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); k.box(u - 1.9, u + 1.9, q.base + (i % 2 ? 3.1 : .3), q.base + (i % 2 ? 9.2 : 6.2), 0, .05, 0x34373a); if (i % 3 === 1) k.box(u + 1.9, u + 4, q.base + .3, q.base + 3.1, 0, .05, 0x34373a); } }, flats({ f: 4, b: 3, w: { w: 1.1, h: 1.4, n: 1, f: 0xd3d3ce, z: .06 } })] }, [
    [side(-1535.7, 834.45, 32.72, 1.1454), (k, q) => { const u = q.X(.5), g = q.g(u); k.box(u - 2, u + 2, g, g + 2.8, 0, .1, DK); k.glass(u - 1.8, u + 1.8, g + .1, g + 2.6, .13, 'lobby', g); k.box(u - 2.6, u + 2.6, g + 2.9, g + 3.2, 0, 1.7, 0x34373a); }]]),
  // older brick flats with cream porch stacks
  bld([-1508, 808], 9, 0xa9664a, { a: .64, m: M.brick, wide: 26, rc: 0x8f8b84, all: [band(CR, .55, .35), flats({ f: 3, w: { w: 1.1, h: 1.6, n: 1, f: CR }, b: 3.2 })] }, [
    [side(-1504.75, 816.75, 13.58, 0.6391), (k, q) => { for (let f = 0; f < 3; f++) { const y = q.base + f * 3 + .1; k.box(-2.6, 2.6, y + .1, y + 2.6, .02, .08, 0x5a4a3f); k.box(-3, 3, y - .15, y + .05, 0, 1.6, CR); if (f) k.rail(-2.8, 2.8, y + .05, .2, 1.55, { s: .4, h: .95, c: CR }); } for (const s of [-2.8, 0, 2.8]) k.box(s - .14, s + .14, q.g(s, 1.5) - .2, q.top - .4, 1.3, 1.58, CR); k.box(-3.1, 3.1, q.top - .5, q.top + .1, 0, 1.8, CR); }]]),
  lowflats([-1589, 813], 6.6, -.41, { c: 0x9d5644, wide: 26, rc: 0x5c5d60, R: { rc: 0x5c5d60, hip: 1 }, F: { f: 2, b: 3.2 } }),
  bld([-1585, 926], 5.2, 0xb9886a, { a: .28, m: M.brick, wide: 40, rc: 0x98948c, all: [band(0x54483f, .6, .4), flats({ f: 2, b: 4.2, w: { w: 1.8, h: 1.3, n: 2, f: DK } })] }),
];
export const CLEAR = [], ROWS = [], EXTRAS = [];
