// Apartment courts by the Beltline: gray, white and brick blocks of Allister off Ramblewood Drive, khaki-roofed Tupelo Hill on Horton Street, the new flats on Grant Avenue, the three joined towers in the woods off Mills Street, and the seventies walk-ups on Myron Drive.
import { M, W, K, SL, bld, side, band, only, skirt, OFF, low, wins, glassy, says, dr, dormf, bays, foot2, levels, entry, pool, flat, gard, cano, xz, walk, hedge, piers, holes, DK, WR, SH } from './n6_parts.js';
export const CFG = OFF('Allister and Tupelo Hill (n6)');
const G = 0x8d9296, G2 = 0xa9aca8, IV = 0xe9e5da, BB = 0x8f4c3a, AR = 0x4f5d66, KH = 0x6f6c5e;
// Allister: hipped slate-blue roof, brick bays standing out between gray and ivory siding
const AL = [[G, M.lap, 'w'], [BB, M.brick, 'w', .5, .5], [IV, M.lap, 'b']], AS = [[IV, M.lap, 'w'], [G, M.lap, 'w']];
const al = (at, n, a, s = 0) => bld(at, n * 3 + .5, s ? G2 : G, { ...(a !== undefined && { a }), m: M.lap, r: { c: AR, rise: 3.2, hip: 1, m: SH, over: .7, wc: G }, all: [only(9.4, bays(s ? [AL[1], AL[2], AL[0]] : AL, { st: 4.2, fh: 3, dn: 2.3, rail: W, cap: AR }), 90), only(3, bays(AS, { st: 4, fh: 3, dn: 2.3 }), 9.4), foot2(BB, M.brick, 1), band(-.25, .3, W, .3), only(11, (k, q) => { const u = q.X(.5); k.gable(u, q.top + .2, 4.8, 3.4, 2, .7, AR, IV, { over: .3 }); k.box(u - .45, u + .45, q.top + .7, q.top + 1.5, .6, .74, DK); })] });
// Tupelo Hill: three floors, sand and white siding over tan stone, row of cross gables
const TS = 0xc9b48e, TH = [[0xe9e4d6, M.lap, 'w', .5, 1.4], [TS, M.lap, 'b'], [TS, M.lap, 'w'], [0xb49a72, M.lap, 'w']];
const tu = (at, a, o = {}) => bld(at, 9.4, TS, { a, m: M.lap, r: { c: KH, rise: 3.6, hip: 1, m: SH, over: .7, wc: 0xe9e4d6 }, all: [only(12, bays(TH, { st: 4.5, fh: 3, dn: 2.2, rail: W }), 90), only(4, bays([TH[2], TH[3]], { st: 4.2, fh: 3, dn: 2.2 }), 12), foot2(0xa8967a, M.stone, 1.3), band(-.25, .3, W, .3), only(12, (k, q) => { const n = Math.max(1, Math.round(q.L / 18)); for (let i = 0; i < n; i++) k.gable(q.X((i + .5) / n), q.top + .1, 7, 4, 2.6, .6, KH, 0xe9e4d6, { over: .3 }); })] }, o.D);
// Grant Avenue: flat roofs, white and charcoal bays over a brick ground floor
const SO = [[0xf0eee8, M.stucco, 'w', .5, .8], [0x4a4f55, M.lap, 'b'], [0xb8a78c, M.batten, 'w'], [0xf0eee8, M.stucco, 'd', .5, .8], [0x4a4f55, M.lap, 'w']];
const my = (at, a) => gard(at, 3, 0xb9ae98, 0x77786c, { a, hip: 0, rise: 2.2, f: 0x8a5a45, up: .4 });
export const SPOTS = [
  al([-119, -4807], 4), al([-94, -4631], 4, undefined, 1), al([-92, -4738], 4, undefined, 1), al([-42, -4824], 4), al([-137, -4679], 4), al([-16, -4672], 4, undefined, 1), al([-22, -4737], 3), al([26, -4729], 3, undefined, 1), al([-25, -4894], 3), al([-150, -4736], 4), al([29, -4876], 3, undefined, 1), al([-97, -4871], 3, undefined, 1),
  tu([-4663, -2527], .51), tu([-4488, -2524], .53), tu([-4549, -2417], .52), tu([-4568, -2529], .46), tu([-4599, -2443], -.09), tu([-4589, -2488], .46), tu([-4734, -2334], .31), tu([-4790, -2162], .11),
  bld([-2027, -1358], 11.2, 0xf0eee8, { m: M.stucco, rc: WR, par: .7, hvac: 18, all: [only(6, bays(SO, { st: 5, fh: 3.05, dn: 2.2 })), foot2(0x8a5a48, M.brick, 1.4), band(-.1, .3, 0x3a3f44, .14)] }, [[side(-1960, -1351, 87, .01), cano(.44, .56, 3, 2.6, 0x3a3f44, { n: 2 }), glassy(.45, .55, 4, { door: [1], h: 2.7, k: 'lobby' })]]),
  bld([-2017, -1340], 9.6, 0xc9c4b8, { m: M.concrete, rc: 0xcfcdc6, par: 0, hvac: 0, all: [levels({ fh: 3.05 })] }),
  bld([-1996, -1434], 9, 0xf0eee8, { m: M.stucco, rc: WR, par: .6, hvac: 8, all: [bays([SO[0], SO[4], SO[2], SO[1]], { st: 4.6, fh: 3, dn: 2.2 }), foot2(0x8a5a48, M.brick, 1.2)] }),
  // three square blocks of four floors joined at the corners, slate hip roofs
  bld([638, -2108], 12.4, 0xb9a48a, { m: M.brick, r: { c: 0x4c565a, rise: 4.6, hip: 1, m: SH, over: .8, wc: 0xb9a48a }, all: [skirt(0x9a846c), only(8, bays([[0xb9a48a, M.brick, 'w'], [0xd8ccb6, M.stucco, 'b']], { st: 4.6, fh: 3, dn: 2.2, rail: 0x5a4a3c, f: 0x5a4a3c })), band(-.3, .4, 0x5a4a3c, .3)] }),
  // Myron Drive walk-ups
  gard([-4867, -2665], 2, 0x8f5a45, 0x5f6b68, { m: M.brick, a: -.7, hip: 0, rise: 2 }), my([-4772, -2594], .49), my([-4758, -2625], .49), my([-4765, -2662], -.51),
  bld([-4756, -2713], 7.8, 0x8a5240, { m: M.brick, r: { c: 0x6a625c, rise: 3, hip: 1, m: SH, over: .9, wc: 0x8a5240 }, all: [skirt(0x74432f), only(8, flat(3.6, 2, { st: 3.4, w: 1.5, h: 1.7, f: DK, sill: 0xcfc4b0 }))] }, [[side(-4771, -2712, 16, 3.14), cano(.35, .65, 3, 3, W, { n: 2 }), glassy(.4, .6, 3, { door: [1], h: 2.6, k: 'lobby' })]]),
  // cream and lap flats' deck: long solid rails, louvered openings, roof over the stair
  bld([-2239, -4791], 6.4, 0xcfcac0, { m: M.concrete, rc: 0xcfcdc6, par: 0, hvac: 0, all: [levels({ c: 0xcfcac0, fh: 3.1, bay: 8 }), only(30, (k, q) => { k.box(q.X(.9), q.X(1), low(q) - 1, q.top + 1.2, 0, .5, 0xc4bfb4, M.concrete); for (const f of [.91, .99]) k.box(q.X(f) - .1, q.X(f) + .1, q.top + 1.2, q.top + 3.6, .1, .3, DK); k.box(q.X(.89), q.X(1) + .3, q.top + 3.6, q.top + 3.85, -4, .8, 0x4a4f55); }, 45)] }),
];
export const NOPARK = [];
export const CLEAR = [[-125, -4893, 8], [-70, -4902, 8], [-20, -4913, 7], [38, -4896, 7], [-125, -4650, 7], [-125, -4636, 6], [-4622, -2442, 6], [-4500, -2560, 6], [-4570, -2400, 6], [-1996, -1414, 7], [-2028, -1301, 7]];
export const ROWS = [];
export const EXTRAS = [entry(-143, -4893, 2.6, 'ALLISTER', 5, { c: 0x8f4c3a, h: 1.5 }), pool(-15, -4818, .18, 14, 7), pool(80, -4790, .5, 14, 7), pool(-4568, -2585, .46, 12, 6)];
