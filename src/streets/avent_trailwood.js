// Avent Ferry Road between Varsity Drive and Gorman Street: tan brick flats on the pine bank at Trailwood Drive, buff brick apartments with iron balconies, the gray-blue flats over their carports, and the small places near Centennial.
import { M, W, K, bld, glassy, wins, rw, cano } from './capital_parts.js';
import { xz, hedge, side, cars, rails } from './wfs_parts.js'; import { apt, king } from './hbw_parts.js';
export const CFG = { name: 'Avent Ferry Road', ax: [1, 0], sides: ['N', 'S'], x0: -4720, x1: -4285, cov: 13, q: [1960, 2420] };
const TAN = 0xa88468, BUFF = 0xd2b487, BGR = 0x8f9fae, WH = 0xeeece6, BR = 0x9a4f3e, GR = 0x5b6066, BN = 0x8a8178;
// flat-roofed three-storey flats, pale bands at the floors
const kens = (at, o = {}) => apt(at, 8.2, TAN, { p: 'wbwsw', rc: 0xe8e8e4, par: .45, pc: 0x7a6250, f: { fl: 3, ww: 1.8, wh: 1.3, f: 0xe6e0d2, sc: 0xd8d0bf }, more: [(k, q) => { for (const y of [2.75, 5.45]) k.box(q.X(0), q.X(1), q.base + y, q.base + y + .22, 0, .05, 0xd8c8ac); }], ...o });
const brig = (at, o = {}) => apt(at, 5.5, BUFF, { p: 'wbsbw', r: { c: BN, rise: 2.4, over: .7, m: M.shingle, wc: 0xf0ece0 }, f: { fl: 2, sc: 0xcfc6b2, rc: K, stair: 0 }, ...o });
const brick = (at, h, o = {}) => apt(at, h, BR, { p: 'wdwbw', r: { c: GR, rise: 2.3, over: .5, m: M.shingle, wc: W }, f: { dc: [0x2f4a5a, 0x6a2f2a] }, ...o });
// one section of the flats over parking: five bays below (one a stair), four white window strips above
const carport = (k, q) => { for (const u of [q.X(0) + .12, q.X(1) - .12]) k.box(u - .14, u + .14, q.g(u) - 1, q.top, 0, .1, W); for (let i = 0; i < 5; i++) { const u = q.X((i + .5) / 5), g = q.g(u); if (i === 2) { k.box(u - .8, u + .8, g, g + 2.6, .02, .06, W); k.box(u - .65, u + .65, g, g + 2.45, .06, .08, 0x24272b); k.bar([u - .6, g + .1, .12], [u + .6, g + 2.2, .12], .1, 0xb8b4a8); } else { k.box(u - 1.5, u + 1.5, g - .1, g + 2.6, .02, .06, W); k.box(u - 1.36, u + 1.36, g - .1, g + 2.45, .06, .08, 0x1d2023); if (i & 1) { k.box(u - .8, u + .8, g + .3, g + 1, .08, .1, 0x5a6470); for (const s of [-.55, .55]) k.box(u + s - .14, u + s + .14, g + .65, g + .8, .1, .12, 0x9a2a24); } } } for (let i = 0; i < 4; i++) { const u = q.X((i + .5) / 4), b = q.top - 5.2; k.box(u - .55, u + .55, b, b + 4.5, 0, .05, W); k.glass(u - .42, u + .42, b + .1, b + 1.25, .07, 'win', b - 1); k.glass(u - .42, u + .42, b + 2.9, b + 4.35, .07, 'win', b + 2); k.box(u - .42, u + .42, b + 3.6, b + 3.66, .07, .1, W); } };
export const SPOTS = [
  kens([-4656, 2267]), kens([-4609, 2260]), kens([-4614, 2213]), kens([-4608, 2167]), kens([-4590, 2124]), kens([-4592, 2055]),
  brig([-4444, 2158]), brig([-4468, 2130]), brig([-4503, 2082]), brig([-4496, 2032]), brig([-4477, 1987]), brig([-4391, 2137]), brig([-4421, 2090]), brig([-4441, 2029]), brig([-4328, 2044]), brig([-4308, 1972]), brig([-4405, 2003]),
  king([-4712, 2293], .11), king([-4740, 2251], 1.68), king([-4689, 2213], .48), king([-4701, 2166], 2.04), king([-4651, 2096], .09), king([-4699, 2126], 1.66), king([-4684, 2074], 1.67), king([-4667, 2043], 1.66), king([-4719, 2056], .1), king([-4624, 2014], .08), king([-4673, 1990], 1.66),
  // gray-blue lap flats over open carports, windows paired up in white strips
  bld([-4369, 2197], 8.6, BGR, { a: -1.68, m: M.lap, hvac: 0, wide: 54, r: { c: GR, rise: 1.9, over: .35, m: M.shingle, wc: BGR } }, [...[[-4386.35, 2193.43, 17.8, -1.677], [-4369.23, 2189.38, 17.2, -1.677], [-4352.25, 2189.73, 16.5, -1.677]].map((e) => [side(...e), carport]), ...[[-4385.25, 2203.77, 17.8, 1.464], [-4368.17, 2199.22, 17.2, 1.464], [-4351.15, 2200.07, 16.5, 1.464]].map((e) => [side(...e), rw(4, { w: 1, h: 1.5, y: -2.2 }), rw(4, { w: 1, h: 1.5, y: -5 })]), [3.04, wins(1, .3, .7, { y: -2.2, w: 1 })], [-.11, wins(1, .3, .7, { y: -2.2, w: 1 })]]),
  // low day school on the Trailwood corner
  bld([-4664, 2383], 3.4, 0xb08a6c, { a: .76, rc: 0x8f9498, hvac: 1, all: [(k, q) => k.box(q.X(0), q.X(1), q.top - .3, q.top + .4, 0, .3, 0xe6e0d2)] }, { F: [glassy(.35, .65, 3, { door: 1, h: 2.5, f: W, k: 'lobby' }), cano(.25, .75, 2.65, 2.4, 0x2f6a8a, { n: 2, t: .25 })], R: wins(6, .05, .95, { w: 1.8, h: 1.4, f: W }), L: wins(2, .1, .9, { w: 1.8, h: 1.4, f: W }), B: wins(2, .1, .9, { w: 1.8, h: 1.4, f: W }) }),
  // near Centennial: white houses-turned-flats, brick apartments, a gray hip-roofed trio
  apt([-4052, 1894], 6, WH, { box: -1.93, m: M.lap, p: 'wdw', r: { c: 0x6a6f74, rise: 1.8, over: .4, m: M.shingle }, f: { fl: 2, ww: 1, dc: 0x4a5a6a } }),
  apt([-4081, 1917], 6, WH, { box: -.18, m: M.lap, p: 'wdw', r: { c: 0x6a6f74, rise: 1.8, over: .4, m: M.shingle }, f: { fl: 2, ww: 1, dc: 0x4a5a6a } }),
  apt([-4023, 1879], 3.4, BR, { box: 1.15, p: 'wdwv', r: { c: 0x8a8d90, rise: 1.8, over: .7, m: M.shingle }, f: { fl: 1, sh: 0x2f4a3a } }), apt([-3993, 1861], 4.6, BR, { box: .99, p: 'wdwv', r: { c: 0x74797c, rise: 1.8, over: .6, m: M.shingle, wc: WH }, f: { fl: 1, lift: 1 } }), apt([-3967, 1844], 4.8, BR, { box: .98, p: 'wdwv', r: { c: 0x74797c, rise: 1.8, over: .6, m: M.shingle, wc: WH }, f: { fl: 1 } }), apt([-3940, 1828], 4.8, 0xc9c4b4, { box: .7, m: M.lap, p: 'wdwv', r: { c: 0x74797c, rise: 1.8, over: .6, m: M.shingle }, f: { fl: 1 } }),
  brick([-4073, 1839], 6), brick([-4080, 1754], 6), brick([-3978, 2047], 6.4, { box: 1.16 }), brick([-4017, 2066], 6.4, { box: 1.16 }), brick([-4006, 1976], 4.4, { box: -.45, f: { fl: 1 } }), brick([-3983, 2018], 5, { box: .99, f: { fl: 1 } }), brick([-3888, 2015], 6.4, { box: .98 }), apt([-4054, 1796], 7.2, 0x8c5a48, { p: 'wbwsw', rc: 0x55595e, f: { fl: 2 } }),
  ...[[-3861, 1862, 6.9], [-3830, 1889, 8.6], [-3786, 1887, 8.6]].map(([x, z, h]) => apt([x, z], h, 0xa99a86, { m: M.lap, p: 'wbw', r: { hip: 1, c: 0x5a5f66, rise: 2.6, over: .6, m: M.shingle }, f: { sc: W, rc: W, wh: 1.4 }, more: [(k, q) => k.box(q.X(0), q.X(1), q.base - 1.5, q.base + 2.7, 0, .04, BR, M.brick)] })),
];
export const CLEAR = [[-4395, 2186, 7], [-4384, 2184, 7], [-4372, 2183, 7], [-4360, 2182, 7], [-4348, 2182, 7], [-4638, 2330, 7], [-4630, 2300, 5]];
export const NOPARK = [];
export const ROWS = [];
export const EXTRAS = [
  ...[[-4379, 2182.6], [-4376.4, 2182.2]].map(([x, z]) => xz(x, z, -.1, (k, y) => { k.box(-1, 1, y + .25, y + 1.6, -.75, .75, 0x1f4f9a); k.box(-1.08, 1.08, y + 1.6, y + 1.75, -.82, .82, 0x1a3f7a); for (const s of [-.75, .75]) k.cyl(s, y, .55, .18, .18, .25, K, 6); }, 1)),
  // stone entrance block, pole flag of the flats, playground fence
  xz(-4575, 2268, -.52, (k, y) => { k.box(-1.6, 1.6, y - .5, y + 1.3, -.35, .35, 0xd8cfba, M.stone); for (const s of [1, -1]) k.flat([[-s * 1.4, y + .3, s * .37], [s * 1.4, y + .3, s * .37], [s * 1.4, y + 1.1, s * .37], [-s * 1.4, y + 1.1, s * .37]], { t: 'KENSINGTON', fg: '#5a3a24', font: 'serif' }, 2.8, .8); }, 1.5),
  ...hedge([[-4648, 2286], [-4640, 2276]], .6), ...rails([[-4680, 2400], [-4668, 2410], [-4655, 2404]]), ...cars([[-4649, 2362], [-4640, 2374]], .76, { gap: .2 }),
];
