// The Vue, off East Six Forks Road: the four Avenues apartment blocks (dark blue siding and stone round the pool courts, sage siding and white towers up on Atria Circle), the green-roofed condominiums behind brick piers on Mellow Field Drive, the brown-gabled flats on Bedford Green, and the brick office above the Beltline.
import { M, W, K, SL, bld, side, band, only, skirt, OFF, cano, low, gard, flats, flat, stairs, bays, foot2, ribs, piers, entry, pool, glassy, says, DK, WH, WR, RB, SH } from './n6_parts.js';
export const CFG = OFF('The Vue (n6)');
const NV = 0x434c58, GY = 0x949a9c, SB = 0x9c8a70, SG = 0x909a8c, CR = 0xe9e6dc, BS = 0x7d6a58;
// blocks round the pool courts: five floors, dark blue and gray siding, tan stone bays, white roof slabs on the corners
const court = (at, D) => bld(at, 19.6, GY, { m: M.lap, rc: 0x8c9294, par: .8, hvac: 14, all: [skirt(SB, M.stone), only(12, bays([[NV, M.lap, 'w'], [SB, M.stone, 'd', .5, -2.6], [GY, M.lap, 'b'], [NV, M.lap, 'd', .6, .9], [NV, M.lap, 'b'], [GY, M.lap, 'w'], [SB, M.stone, 'b', .4, -2.6]], { st: 5.2, fh: 3.05, f: W, slab: W, y0: .8 })), only(5, bays([[SB, M.stone, 'd', .3, 1.6], [NV, M.lap, 'b', .1, .9], [SB, M.stone, 'w', .3, 1.6]], { st: 5.5, fh: 3.05, y0: .8, cap: W }), 12), only(5, foot2(SB, M.stone, 2.2, .2), 12)] }, D);
// blocks on the hill: four floors, sage siding, brown stone below, white-boarded towers with flat dark hoods
const hill = (at, D = {}) => bld(at, 13, SG, { m: M.lap, rc: WR, par: .6, hvac: 12, all: [only(9, bays([[SG, M.lap, 'w'], [BS, M.stone, 'b', .7, 1.1], [CR, M.stucco, 'd', .25, .5], [SG, M.lap, 'w'], [0xa79a86, M.stucco, 's'], [CR, M.stucco, 'w', .25, .9], [SG, M.lap, 'b']], { st: 5, fh: 3.1, post: 0x5a4a3e, cap: 0x4a423b, y0: .6 })), foot2(BS, M.stone, 1.5, .3), band(-.1, .4, 0xd8d2c4, .4)] }, D);
// condominiums: brick ground floor, three floors of pale siding, green hipped roofs
const wind = (at) => gard(at, 4, 0xe2dccb, 0x8d9b95, { f: 0x96543f, up: 2.7, rise: 2.6, st: 4 });
export const SPOTS = [
  court([2701, -2935], [[side(2700, -2881, 95, 1.59), cano(.44, .56, 3, 2, W)]]),
  // corner tower toward the traffic circle carries the name
  court([2584, -2938], [[side(2550, -2953, 21, -2.3), (k, q) => { k.box(-4.6, 4.6, low(q) - 1, q.top + 3, 0, 2, SB, M.stone); k.box(-6.4, 6.4, q.top + 3, q.top + 3.7, -3, 4, W); k.glass(-3.4, 3.4, q.base + .3, q.base + 4.4, 2.05, 'lobby', q.base); for (const u of [-1.7, 0, 1.7]) k.box(u - .06, u + .06, q.base + .3, q.base + 4.4, 2.05, 2.12, DK); for (let y = q.base + 6; y < q.top - 1; y += 3.05) { k.quad(-2.6, 2.6, y - .1, y + 1.7, 2.02, W); k.glass(-2.5, 2.5, y, y + 1.6, 2.05, 'win', y - 1); } k.box(-6, 6, q.base + 4.7, q.base + 5.1, 0, 4.4, W); }, says('THE AVENUES', .5, -.9, 7, 1.2, { fg: '#ffffff', z: 2.1 })]]),
  hill([2731, -3080]), hill([2708, -3179]),
  wind([2409, -2958]), wind([2455, -2955]), wind([2463, -2850]), wind([2416, -2852]),
  // three-story flats, tan siding over brick, brown shingle gables
  gard([2458, -3048], 3, 0xcfc4a8, 0x6d6257, { hip: 0, rise: 3 }), gard([2339, -3037], 3, 0xcfc4a8, 0x7d7566, { hip: 0, rise: 3.2 }), gard([2408, -3050], 2, 0xcfc4a8, 0x7d7566, { hip: 0 }),
  gard([2444, -3101], 4, 0xd9cfb6, 0x80786a, { hip: 0, rise: 3, f: 0x96543f, up: 2.6 }),
  flats([2341, -3098], 1.56, 2, 0xd9cfb6, { rc: 0x746c5f }), flats([2378, -3098], 1.56, 2, 0xd9cfb6, { rc: 0x746c5f }),
  // power agency offices: three floors of brick with dark window bands
  bld([2634, -3313], 10.4, 0x8f5442, { m: M.brick, rc: WR, par: .7, hvac: 8, all: [skirt(0x7a4536), band(-.3, .4, 0xd8d0bf, .16), ribs({ fh: 3.4, h: 1.7, st: 2.4, sill: 0xd8d0bf, dn: 1.1 })] }, [[side(2653, -3314, 25, .86), glassy(.36, .64, 5, { door: [2], h: 3, k: 'lobby' }), cano(.32, .68, 3.1, 3, 0xd8d0bf, { n: 2 }), says('ELECTRICITIES', .5, 3.28, 5, .5, { fg: '#3a2a22', z: 3.02 })]]),
];
export const NOPARK = [];
export const CLEAR = [[2540, -2985, 8], [2528, -3012, 7], [2556, -2985, 7], [2570, -3022, 8], [2650, -3115, 8], [2700, -3122, 9], [2690, -2984, 7], [2600, -2988, 7], [2434, -2996, 6], [2412, -2992, 5], [2460, -2990, 5]];
export const ROWS = [];
export const EXTRAS = [
  entry(2527, -2986, -1.45, 'THE AVENUES', 3.4, { h: 1.3, c: 0x5a6068, m: M.stucco, font: 'sans', post: 0, cap: W }),
  ...piers([[2393, -2995], [2428, -2994]]), ...piers([[2442, -2992.4], [2482, -2989]]), ...piers([[2432, -3012], [2470, -3009.6]]),
];
