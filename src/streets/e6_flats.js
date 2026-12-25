// Apartment complexes of the east side, a recipe for each: Falkcrest at St. Augustine's, Sunnybrook Pointe, Walnut Creek, Beacon Ridge, Glenbrook Crossing, Ripley Station, Pine Hills and Meadow Creek, and the small brick rows of the 1960s.
import { M, W, K, SL, bld, OFF, side, band, only, skirt, flat, dr, wins, gard, town, stairs, klas, porch, board, shrubs, front, hip3, duo, says, H, GRN, CRM } from './e6_parts.js';
export const CFG = OFF('East side apartments (e6)');
const each = (L, f) => L.map(f), CR = 0xe9dfc6, TN = 0xd6c6a4, RB = 0x9a5945;
// one-story brick row: a door and a wide window to each home, small stoops, broad eaves
const row1 = (at, c, rc, o = {}) => bld(at, 3, c, { m: M.brick, r: { c: rc, rise: o.rise ?? 1.7, hip: o.hip ?? 1, m: M.shingle, over: .8, wc: o.wc ?? W }, all: [skirt(o.f ?? 0x7d4a3a, M.brick), band(-.2, .25, W, .1), only(4, wins(2, .12, .88, { w: 1.1, h: 1.2, y: 1 }), 12), only(12, (k, q) => { const n = Math.max(2, Math.round(q.L / 7.6)); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), g = q.g(u), d = o.dc?.[i % o.dc.length] ?? 0x5a3b2c; k.box(u - .9, u + .9, g - .4, g + .15, 0, 1.4, 0xb9b0a0); k.box(u - .56, u + .56, g + .1, g + 2.3, 0, .08, W); k.box(u - .46, u + .46, g + .1, g + 2.2, .08, .12, d); for (const s of [-1, 1]) { const v = u + s * 2.2, y = q.base + .9; k.box(v - .95, v + .95, y - .08, y + 1.38, 0, .06, W); k.glass(v - .86, v + .86, y, y + 1.3, .08, 'win', y - .8); k.box(v - .03, v + .03, y, y + 1.3, .08, .12, W); } } })] });
// St. Augustine's three-story brick halls: pale bands, gray-green gables, light blue stair walls
const falk = (at) => bld(at, 9.6, 0x9c5a46, { m: M.brick, r: { c: 0x7d8a84, rise: 3.4, hip: 0, m: M.shingle, over: .6, wc: 0xe6decb }, all: [skirt(0x7f4838, M.brick), band(3.1, .3, 0xe6decb, .08), band(-.35, .4, W, .2), only(4, flat(3.1, 3, { st: 3.2, w: 1.2, h: 1.5 }), 17), only(17, (k, q) => { flat(3.1, 3, { st: 3.2, w: 1.2, h: 1.5, skip: [Math.floor(Math.round(q.L / 3.2) / 2)] })(k, q); const u = q.X((Math.floor(Math.round(q.L / 3.2) / 2) + .5) / Math.round(q.L / 3.2)), g = Math.min(q.base, q.g(u)); k.box(u - 1.5, u + 1.5, g - .3, q.top + .5, 0, .5, 0xa9c4d4, M.lap); k.glass(u - 1, u + 1, g + 3.3, q.top - .6, .53, 'win', g); for (const y of [g + 5, g + 7.4]) k.box(u - 1, u + 1, y, y + .15, .52, .58, 0xe9eef0); k.glass(u - .8, u + .8, g + .1, g + 2.4, .53, 'lobby', g); k.box(u - 1.8, u + 1.8, g + 2.6, g + 2.8, 0, 1.8, 0xe6decb); })] });
export const SPOTS = [
  ...each([[2063, -12], [2132, 62], [2050, 54], [2136, -21], [2162, 34], [2094, -53], [2048, 106]], falk),
  // Sunnybrook Pointe: three floors, cream siding over a brick first floor
  ...each([[5393, 1607], [5336, 1623], [5380, 1677], [5433, 1666], [5307, 1684], [5500, 1699]], (p, i) => gard(p, 3, [0xe6dcc4, 0xd8ccb2][i % 2], 0x50545b, { f: 0x94614e, hip: 0 })), gard([5249, 1639], 3, 0xe6dcc4, 0x50545b, { f: 0x94614e, hip: 0 }), gard([5392, 1514], 3, 0xcdb894, 0x6a5d52, { f: 0x94614e }), gard([5508, 1624], 2, 0xe6dcc4, 0x50545b, { f: 0x94614e }), row1([5274, 1560], 0xb98a6c, 0x5a5550),
  // Walnut Creek flats: pale vinyl, brown-gray roofs, round a pool house
  ...each([[4604, 3878], [4644, 3929], [4697, 3882], [4706, 3949], [4773, 3962], [4752, 3906], [4659, 3846], [4843, 3969]], (p, i) => gard(p, 3, [0xe4dccb, 0xd9cfb8][i % 2], 0x74685c, { f: 0x8f6552 })), ...each([[4918, 3939], [4955, 3968], [4971, 3924]], (p, i) => town(p, 2, [0xdcd3bd, 0xc9d0cc, 0xe4dccb][i], 0x74685c, { f: 0x8f6552 })),
  // Beacon Ridge Road, Pine Hills, Meadow Creek Commons
  ...each([[2067, 3480], [2131, 3516], [2032, 3543]], (p) => gard(p, 3, 0xcdb996, 0x75695d, { f: 0x8f7a62 })), gard([2577, 2508], 3, 0xd6c8a8, 0x85796a, { f: 0x94614e, up: 2.9 }), gard([2385, 2487], 3, 0xe4d8b8, 0x6f665c, { f: 0xb09a7c, up: 1 }),
  // Glenbrook Crossing, 1964: long low brick with small white gables
  ...each([[3163, 2300], [3106, 2205], [3238, 2307], [3418, 2422]], (p) => row1(p, 0x9d5f4a, 0x73767a, { hip: 0, dc: [0x2f4a3a, 0x5a2f28] })), ...each([[3251, 2349], [3223, 2370], [3177, 2338], [3125, 2276], [3094, 2277], [3059, 2273], [3221, 2233], [3202, 2225], [3149, 2205]], (p) => row1(p, 0x9d5f4a, 0x73767a, { hip: 0, dc: [0x2f4a3a, 0x5a2f28] })),
  // 1988 townhouses and Park Glen off Capital Hills
  ...each([[2979, -1020], [3042, -1045], [2975, -1065], [3020, -1008]], (p, i) => town(p, 2, [0xd9d2c0, 0xc4bfae][i % 2], 0x5b5a58, { f: 0x94614e })), gard([2901, -989], 3, 0xb9a88a, 0x4a4a4c, { f: 0x94614e, hip: 0 }), gard([2929, -945], 3, 0xb9a88a, 0x4a4a4c, { f: 0x94614e, hip: 0 }),
  gard([5288, 1396], 3, 0xe4dcc8, 0x6a5f55, { f: 0x94614e }), gard([5322, 1352], 3, 0xe4dcc8, 0x6a5f55, { f: 0x94614e }), gard([5935, 1010], 3, 0xd8ccb2, 0x5f5a55, { f: 0x94614e }),
  // Woodpecker Court: tan brick, brown hip roofs
  ...each([[4665, 1734], [4695, 1696]], (p) => row1(p, 0xc09a70, 0x6b4a3c, { f: 0xa98560, dc: [0x5a3b2c] })),
  // Tivoli Court
  bld([1831, -1198], 5.9, 0xb8a88c, { m: M.lap, r: { c: 0x3f4246, rise: 2.4, hip: 0, m: M.shingle, over: .7, wc: 0xb8a88c }, all: [skirt(RB, M.brick, 2.8), only(5, flat(2.9, 2, { st: 3.8, w: 1.4, h: 1.3 })), only(16, stairs(.5, 2.85, { n: 2 }))] }),
  // Ripley Station
  ...each([[5399, 603], [5351, 600], [5299, 610]], (p) => gard(p, 3, 0xdcd4c0, 0x5c5f63, { f: 0x94614e, hip: 0 })), gard([5464, 588], 3, 0xdcd4c0, 0x5c5f63, { f: 0x94614e, hip: 0 }), ...each([[5267, 495], [5268, 517], [5269, 589], [5446, 534], [5456, 556], [5368, 574], [5396, 569], [5294, 577], [5319, 576], [5343, 575], [5292, 515], [5292, 494], [5316, 493], [5341, 492], [5341, 514], [5317, 515], [5366, 513], [5390, 512], [5389, 490], [5365, 491], [5431, 489], [5443, 511]], (p, i) => town(p, 2, [0xdcd4c0, 0xc6ccc6, 0xd2bfa0, 0xb9c4cc][i % 4], [0x5c5f63, 0x6a5f55][i % 2], { f: 0x94614e, rise: 2.4 })),
  ...each([[3121, -74], [3166, -73]], (p) => gard(p, 3, 0xe2d9c4, 0x44474c, { f: 0x94614e, hip: 0 })),
  // three-step brick flats and other small rows of the 1960s
  bld([4502, 1577], 5.8, 0x9a5b46, { m: M.brick, r: { c: 0x5a5a5a, rise: 1.8, hip: 1, m: M.shingle, over: .7 }, all: [skirt(0x7f4838, M.brick), only(5, flat(2.85, 2, { st: 3.6, w: 1.4, h: 1.3 })), only(14, stairs(.5, 2.85, { n: 2 }))] }),
  bld([3671, 3099], 5.8, 0x99583f, { m: M.brick, r: { c: 0x36383c, rise: 1.9, hip: 0, m: M.shingle, over: .9, wc: 0xe6decb }, all: [skirt(0x7f4838, M.brick), only(5, wins(2, .15, .85, { w: 1.2, h: 1.2, y: 3.8, lvl: 1 }), 14), only(30, stairs(.2, 2.85, { n: 2 })), only(30, stairs(.5, 2.85, { n: 2 })), only(30, stairs(.8, 2.85, { n: 2 })), only(14, flat(2.85, 2, { st: 3.9, w: 1.5, h: 1.2, skip: [2, 6, 7, 11] }))] }),
  row1([3060, 1519], RB, 0x5a5c60, { hip: 0 }), row1([4480, 2696], 0xb9b2a2, 0x8a8d90, { f: 0xa9a292 }), row1([4266, 1006], 0xe4dfd2, 0x6a6460, { hip: 0 }),
  ...each([[5379, 2711], [5336, 2720], [5371, 2675]], (p, i) => town(p, 2, [0xe0d6be, 0xcfc4a8, 0xd8d0bc][i], 0x9a7a5c, { f: 0x94614e, hip: 1 })),
  // Golf Course Drive: pale yellow siding, black shutters, small gables
  ...each([[3304, 1236], [3348, 1209]], (p) => bld(p, 5.9, 0xe9ddb0, { m: M.lap, r: { c: 0x55565a, rise: 2.6, hip: 0, m: M.shingle, over: .5, wc: 0xe9ddb0 }, all: [skirt(0x8f6552, M.brick), only(5, flat(2.9, 2, { st: 3.4, w: 1, h: 1.4, sh: 0x25272a }), 15), only(15, (k, q) => { flat(2.9, 2, { st: 3.4, w: 1, h: 1.4, sh: 0x25272a })(k, q); for (const f of [.2, .5, .8]) front(f - 3 / q.L, f + 3 / q.L, 2, 0xe9ddb0, { d: 3, z: .3 })(k, q); })] })),
  town([5366, 2089], 3, 0xd6dade, 0x4a4e54, { f: 0x8a8f94, hip: 0 }), town([5411, 2083], 2, 0xd6dade, 0x4a4e54, { f: 0x8a8f94 }),
  // flats around a courtyard on Sunnybrook's west side, white walls, gray roof
  gard([4696, 1362], 3, 0xe9e7df, 0x6d7276, { f: 0xc9c2b2 }),
];
export const NOPARK = [];
export const CLEAR = [];
export const ROWS = [];
export const EXTRAS = [];
