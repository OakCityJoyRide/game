// Oberlin Road and Wade Avenue: the dark office at the Mayview corner, the credit union with black bands of glass, the small brick office and shop strip near Capital, a parking deck, and brick or lap-sided flats behind the trees.
import { M, W, bld, says } from './capital_parts.js'; import { side, hedge, rails, walk, xz } from './wfs_parts.js'; import { flats, ribbon, deck, band, foot, win, roofs, lowflats } from './md3_parts.js';
export const CFG = { name: 'Wade Avenue', ax: [1, 0], sides: ['S', 'N'], x0: -1430, x1: -1390, cov: 0 };
const DK = 0x24272a, SM = 0x6d6259, GY = 0x6b6a67, RB = 0x9e5743, CRM = 0xe8dfcd;
const drive = (f, w) => (k, q) => { const u = q.X(f), g = q.g(u); k.box(u - w / 2, u + w / 2, g, g + 2.8, 0, .1, DK); k.glass(u - w / 2 + .2, u + w / 2 - .2, g + .1, g + 2.6, .13, 'lobby', g); k.box(u - w / 2 - .4, u + w / 2 + .4, g + 2.9, g + 3.2, 0, 1.5, DK); };
export const SPOTS = [
  bld([-1873, -997], 10.6, SM, { a: .01, m: M.brick, wide: 24, rc: 0x8d8a84, all: [ribbon({ f: 3, gh: 1.7, a: .03, b: .97, s: 1.9 }), band(0x51483f, .9, .25)] }, [[side(-1861.7, -996.8, 22.6, 0.0088), drive(.5, 3)]]),
  bld([-1866, -970], 4.8, SM, { a: 0, m: M.brick, wide: 38, rc: 0x8d8a84, all: [ribbon({ f: 1, gh: 1.7, a: .06, b: .94, s: 1.9 }), band(0x51483f, .7, .25)] }),
  // three floors: brown stone ends, black bands and unbroken strips of glass between them
  bld([-1415, -772], 11.8, 0x2d3033, { a: 1.5, m: 0, wide: 40, rc: 0x8d8a84, all: [ribbon({ f: 3, gh: 1.9, a: .02, b: .98, s: 1.5, lip: .3 })] }, [
    [side(-1411.55, -753.25, 31.58, 1.4979), (k, q) => { for (const [a, b] of [[0, .12], [.94, 1]]) k.box(q.X(a), q.X(b), q.base - 4.5, q.top + .5, 0, .6, 0x8d7d68, M.stone); }, says('SECU', .06, -1.4, 2.6, .9, { fg: '#efe9dc', z: .64 })],
    [side(-1397.15, -773.3, 37.9, -0.0713), (k, q) => { for (const [a, b] of [[0, .05], [.92, 1]]) k.box(q.X(a), q.X(b), q.base - 3, q.top + .5, 0, .6, 0x8d7d68, M.stone); }]]),
  // small brick office with a white roof edge, and the dark shop strip behind it
  bld([-179, -766], 3.7, 0x8f4637, { a: 1.01, m: M.brick, wide: 30, rc: 0xd3d2cc, all: [band(0xe9e7e0, .5, .3)] }, [[side(-183.9, -760, 27.52, 1.9661), ribbon({ f: 1, gh: 1.1, a: .06, b: .5, s: 1.8 })], [side(-166.95, -757.35, 10.02, 1.0133), (k, q) => { k.box(-4.9, 1, q.g(0) - .5, q.top, 0, .05, 0xe3e0d6); const g = q.g(2.6); k.box(2, 3.2, g, g + 2.2, 0, .1, DK); }]]),
  bld([-172, -798], 4.6, 0x7a4a3c, { a: .45, m: M.brick, wide: 50, rc: 0x8d8a84 }, [
    ...[[-161.2, -792.3, 30.8, .45, 6], [-171.4, -774.9, 9.3, .45, 2], [-153.7, -811.3, 10, .45, 2]].map(([x, z, L, a, n]) => [side(x, z, L, a), (k, q) => { const A = q.X(0), B = q.X(1); for (let i = 0; i < n; i++) { const u = A + (B - A) * (i + .5) / n, w = (B - A) / n * .4, g = q.g(u); k.box(u - w - .1, u + w + .1, g, g + 2.75, 0, .06, DK); k.glass(u - w, u + w, g + .35, g + 2.6, .09, 'retail', g); k.box(u - .5, u - .42, g, g + 2.7, .09, .14, DK); } k.box(A, B, q.top - 1.6, q.top + .15, 0, 2, 0x4a4038); k.box(A, B, q.top - 1.75, q.top - 1.6, 0, 2.05, 0xcfc6b4); }]),
    [side(-182.85, -775.25, 20.98, 2.0195), ribbon({ f: 1, gh: 1.2, a: .2, b: .8, s: 1.8 })]]),
  bld([-1736, -906], 13.4, 0xd6d2c7, { a: -3.11, m: M.concrete, wide: 50, rc: 0xb3b0a8, all: [deck({ f: 4, s: 9, en: 1, bar: 0xa9a69c })] }),
  bld([-1007, -860], 8.8, 0xc9c2b1, { a: -2.96, m: M.lap, wide: 40, rc: GY, all: [foot(RB, 2.8, M.brick), band(W, .5, .4), flats({ f: 3, b: 3.4, w: { w: 1.2, h: 1.5, n: 2, z: .05 } })] }),
  bld([-2616, -1123], 3.2, 0xa8644d, { a: -1.56, m: M.brick, hvac: 0, par: 0, wide: 40, rc: 0x625d58, all: [flats({ f: 1, b: 3.8, cap: W, ch: .02, w: { w: 1.6, h: 1.3, n: 2, sh: 0x34473f } })], extra: roofs([-2616, -1123], { hip: 1, rc: 0x625d58 }) }),
  bld([-3035, -1114], 11.2, 0xcfc4ab, { a: 1.57, m: M.lap, wide: 44, rc: GY, all: [foot(0x9a6a50, 3.4, M.brick), band(W, .5, .45), flats({ f: 4, b: 3.4, tw: [7, 9], tc: 0xe9e2d0, tu: .1, w: { w: 1.2, h: 1.5, n: 2, z: .05 } })] }),
  lowflats([-336, -979], 8.2, 1.95, { c: 0xb8765a, wide: 52, R: { hip: 0, max: 2.6, wc: 0xb8765a }, F: { f: 3, tw: [3.4, 4.6], tc: CRM, b: 3 } }),
  // Oberlin Road north of Glenwood Avenue: flats seen only through trees
  bld([-1592, -1696], 11.4, RB, { a: .03, m: M.brick, hvac: 0, par: 0, wide: 42, rc: GY, all: [band(W, .5, .4), flats({ f: 4, b: 3.3, w: { w: 1.2, h: 1.6, n: 2 } })], extra: roofs([-1592, -1696], { hip: 1, rc: GY, max: 3.2 }) }),
  bld([-1588, -1817], 9.4, RB, { a: 0, m: M.brick, wide: 70, rc: GY, all: [band(W, .6, .5), flats({ f: 3, b: 3.3, w: { w: 1.2, h: 1.7, n: 2 } })] }),
  lowflats([-1450, -1672], 7.4, -3.07, { c: 0xa5604a, wide: 32, F: { f: 2, sh: 0x2f3f3a } }),
  lowflats([-1464, -1544], 3.6, -3.1, { c: 0xd8d2c3, wide: 40, F: { f: 1 } }),
  bld([-1908, -2772], 4.8, 0xa5644c, { a: -.88, m: M.brick, wide: 42, rc: 0x9a978f, all: [band(CRM, .7, .5), flats({ f: 1, b: 4, w: { w: 2, h: 1.9, n: 2, f: CRM } })] }),
  bld([-1321, -2264], 5.2, 0xe2dccb, { a: .08, m: M.lap, hvac: 0, par: 0, wide: 18, r: { c: 0x5f5e5c, rise: 2.8, over: .5, m: M.shingle }, all: [flats({ f: 2, b: 3.6, cap: W, ch: .02, w: { w: 1.2, h: 1.4, n: 1, sh: 0x33443e } })] }),
  lowflats([-1603, -2298], 4.2, .06, { c: 0xa4604a, wide: 44, F: { f: 1, sh: 0x2f3f3a } }),
  bld([-2197, -224], 17, 0xd8d0bf, { a: .07, m: M.stucco, wide: 44, rc: GY, all: [band(0x5a5f61, .7, .5), flats({ f: 5, lo: 1, lc: [0x9a5846, M.brick], alt: [[0x9a5846, M.brick]], ae: 4, ao: 1, bl: [4, 3], b: 3.8, w: { w: 1.6, h: 1.7, n: 2 } })] }, [[side(-2175.95, -218.6, 15.64, 0.0704), drive(.5, 3.4)]]),
];
export const CLEAR = [], ROWS = [];
// hedge along the credit union's sidewalk; low brick wall piers and iron fence on Oberlin Road
const F1 = [[-1524.2, -1655], [-1509, -1682], [-1496, -1705]];
export const EXTRAS = [...hedge([[-1408.5, -729], [-1420, -736.5], [-1431, -744]], .7), ...hedge([[-1839, -1006], [-1840.5, -985], [-1841, -962]], .6, [0x44742f, 0x5a7d3a]), ...rails(F1, 1.1, 0x1f2224, { s: .4 }), ...walk(F1, 8).map(([x, z, a]) => xz(x, z, a, (k, y) => { k.box(-.35, .35, y - .5, y + 1.4, -.35, .35, 0x9b5a45, M.brick); k.box(-.43, .43, y + 1.4, y + 1.55, -.43, .43, 0xc9c0ae); }, .5))];
