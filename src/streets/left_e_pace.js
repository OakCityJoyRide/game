// Pace Street, Elm Street, Euclid Street, Linden Avenue and East Franklin Street.
// Homes seen in a street photo are matched to it; the rest are picked from the kit by age, size and wall. No names, no house numbers.
import { oak, oaks } from './oakwood_parts.js';
import { gar, town } from './left_e_parts.js';
import { house, office } from './village_parts.js';
import { M, K, w, over, coping } from '../street_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = oaks('Pace Street', [1,0], [400,615], [
  oak([418,125], [417, 114, -1.5, 5.2], { s: 'cft', c: 'cr', rc: 'g', fl: 1.5, orn: 'pair', p: { a: -.5, b: .5, post: 'sq' } }),
  oak([440,123], [441, 116, -1.48, 4.6], { s: 'gf2', c: 'w', rc: 'k', orn: 'vent', p: { post: 'sq', br: 0 }, ch: '' }),
  oak([449,124], [450, 117, -1.48, 4.4], { s: 'gf2', c: 'w', rc: 'k', orn: 'one', sh: 1, p: { post: 'tn' }, ch: 'C.2' }),
  oak([560,137], [561, 129, -1.54, 7.1, 561.5, 1], { s: 'cft', c: 'g', rc: 'h', d: 's.5', p: { eng: 1, post: 'sq' } }),
  oak([596,140], [596, 136, -1.55, 13.4], { s: 'cape', c: 'w', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.3, { nd: 1 }), yd: 0 }),
  oak([434,89], [432, 96, 1.65, 2.8], { s: 'pyr', c: 'w', rc: 'g', p: { post: 'rd', a: -.5, b: .5 }, d: 'g1', g: [], cc: 'wb' }),
  office([450,64], [449, 76, 1.64], 17, 0x9a5a45, { m: M.brick, h: 4.8, x: { own: 1 }, bays: [{ w: 5, h: 4.8, c: 0x9a5a45, m: M.brick, dep: 3, shop: { h: 2.7, k: 'lobby', f: K, n: 3, door: [0] }, sign: [over('Messer Transmission', 4.4, { y: 3.9, h: .55, bg: '#24407a' })], cap: coping() }, { w: 12, h: 4.8, c: 0x9a5a45, m: M.brick, dep: 3, cap: coping(), add(k, b) { for (const q of [-4, 0, 4]) { k.box(b.um + q - 1.7, b.um + q + 1.7, b.y - .3, b.y + 3.3, 0, .1, 0x5b5f63); k.box(b.um + q - 1.5, b.um + q + 1.5, b.y - .3, b.y + 3.1, .1, .16, 0xdedcd4, M.seam); } } }] }),
  oak([451,93], [450, 98, 1.69, 2.6], { s: 'bun', c: 'yg', rc: 'g', d: 's.6', p: { eng: 1, post: 'sq' } }),
  oak([469,92], [468, 101, 1.67, 1.6], { s: 'gf2', c: 'omt', rc: 'g', orn: 'vent', p: { post: 'tn' }, ch: 'C.1' }),
  oak([558,101], [558, 108, 1.62, 0.8], { s: 'ell2', c: 'y', rc: 'h', p: { post: 'rd' }, cc: 'ob', yd: 0 }),
  oak([592,69], [592, 73, 1.6, 37.9], { s: 'cape', c: 'cr', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.3, { nd: 1 }), yd: 0 }),
]);
export const ELM = oaks('Elm Street', [0,1], [-170,770], [
  oak([917,-155], [911, -155, -3.07, 5.2, -155.6, 1.03], { s: 'bun', c: 'br', rc: 'b', d: 's.4', p: { eng: 1, post: 'brick' }, y: 'h', ch: 'R', cc: 'wb' }),
  oak([990,157], [987, 157, -3.13, 28.8], { s: 'cape', c: 'tn', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  oak([914,275], [909, 274, -3.09, 18.3], { s: 'gf2', c: 'tn', rc: 's', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent' }),
  oak([880,-152], [884, -152, 0.05, 6, -154.3, 1], { s: 'col', c: 'omt', rc: 'g', n: 6, sh: 0, d: 's.5', e: 'hood', dr: .1, ch: '', y: 'p', x: gar(-.36, 4.6, {}) }),
  oak([882,-102], [886, -102, 0.01, 3.1], { s: 'ran', c: 'cr', rc: 'g', r: 'side', pitch: .55, n: 5, sh: 0, e: 'hood', ch: 'C.2', cc: 'rb' }),
  oak([855,384], [859, 384, 0.01, 10.9], { s: 'ran', c: 'rb', r: 'side', pitch: .55, rc: 'tq', n: 5, sh: 0, p: { a: -.15, b: .15, post: 'sq', g: [0, 1, 1.2, 'vent'] }, ch: '' }),
  house([857,412], [866, 416, 0.01], 0x7e4436, { own: 1, h: 6, m: M.brick, st: 0, r: { axis: 1, c: 0x4d5054, rise: 5.2, wc: 0x7e4436, over: .5 }, base: [.5, 0xd9d2c2, M.stone], up: [], bay(k, b) { const n = 5, s = b.w / n; for (let i = 0; i <= n; i++) { const u = Math.min(b.u1 - .35, Math.max(b.u0 + .35, b.u0 + s * i)); k.box(u - .35, u + .35, b.y - .8, b.y + 5, 0, .55, 0x7e4436, M.brick); k.poly([[u - .4, b.y + 5, .6], [u + .4, b.y + 5, .6], [u + .4, b.y + 5.6, 0], [u - .4, b.y + 5.6, 0]], 0xe9e2d0); k.box(u - .38, u + .38, b.y + 2.4, b.y + 2.6, 0, .6, 0xe9e2d0); } for (const i of [0, 1, 3, 4]) k.arch(b.u0 + s * (i + .5), b.y + 1.3, 1.3, 3.2, { z: .1, f: 0xe9e2d0, k: 'win' }); k.box(b.um - 1.5, b.um + 1.5, b.y - .5, b.y + 3.6, 0, .5, 0xe9e2d0, M.stone); k.arch(b.um, b.y + .1, 2, 3, { z: .52, f: 0x5b3426, k: 'win' }); k.box(b.um - 1.7, b.um + 1.7, b.y - .8, b.y + .1, 0, 1.7, 0xc3bcae, M.concrete); k.arch(b.um, b.y + 5.4, 1.6, 2.7, { z: .1, f: 0xe9e2d0, k: 'win' }); k.sign(b.um, b.y + 4.35, 5.6, 1, w(['Emmanuel Pentecostal', 'Holiness Church'], { font: 'serif' }), .12); } }),
  oak([826,750], [832, 750, 0.05, 22.8], { s: 'cape', c: 'w', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.2, { nd: 1 }), yd: 0 }),
]);
export const EUCLID = oaks('Euclid Street', [1,0], [745,880], [
  oak([759,315], [756, 310, -1.53, 2.2], { s: 'pyr', c: 'cr', rc: 'g', p: { a: -.5, b: .5, post: 'sq' } }),
  oak([792,317], [797, 310, -1.54, 0.5, 797.4, 1], { s: 'geo', c: 'sw', rc: 'fw', ch: '', d: 's.5', p: { eng: 1, post: 'sq' }, y: 's', lp: 1, fl: 1, r: 'flat', rise: .1, t: 0x2b2e33, sh: 0, n: 5, pr: 1, e: 'flat', bl: 0 }),
  oak([816,324], [817, 317, -1.53, 6.2], { s: 'cft', c: 'sl', rc: 's', p: { post: 'tn', a: -.5, b: .5 }, orn: 'vent', cc: 'wb', yd: 0 }),
  oak([833,325], [833, 318, -1.54, 6.3, 834.5, 0.97], { s: 'cape', c: 'w', e: 'hood', n: 3, r: 'side', pitch: .55, g: [[.27, .34, 'vent', .8]], dr: -.1, sh: 0, rc: 'g', ch: 'L', y: 'h', lp: 1 }),
  oak([857,322], [856, 318, -1.5, 5.5], { s: 'tud', c: 'w', rc: 'n', n: 3, g: [[-.12, .5, 'one', 1]], t: 0xf4f1e8, stn: 0xf1ede2, dr: .2, e: 'hood', p: 0, ch: 'R' }),
  oak([757,287], [755, 294, 1.6, 0], { s: 'tri', c: 'w', rc: 'g', fy: .3, p: { a: -.5, b: .5, post: 'sq' }, y: 0 }),
  oak([786,288], [788, 295, 1.65, 0], { s: 'geo', c: 'ob', rc: 's', ch: '', fl: 2, orn: 'vent', p: { post: 'sq', g: [-.2, .5, 1.2, 'vent'] }, c2: 'ls', lp: 1, r: 'side', pitch: .6, n: 6, fy: .15, e: 'none', sh: 0, x: town([[1, 'ob', -1, {}], [1, 'cr', 1, { g: 1 }], [1, 'cr', -1, { g: 1 }], [1, 'ob', 1, {}]], { st: .4 }) }),
  oak([809,286], [810, 293, 1.59, 1.6], { s: 'bun', c: 'w', rc: 'h', d: 'h1', p: { eng: 1, post: 'rd' }, cc: 'ob' }),
  oak([822,286], [820, 293, 1.59, 2], { s: 'gf', c: 'tb', rc: 'b', p: { post: 'tn', a: -.5, b: .5 }, orn: 'one', cc: 'rb' }),
  oak([837,288], [838, 293, 1.64, 2.9], { s: 'cft', c: 'g', rc: 'g', orn: 'tri', p: { post: 'sq' } }),
  oak([861,291], [860, 296, 1.62, 1.4, 859.6, 1], { s: 'cape', c: 'cr', rc: 'k', p: { post: 'rd' }, y: 'i' }),
]);
export const LINDEN = oaks('Linden Avenue', [0,1], [615,830], [
  oak([1007,811], [1003, 811, -3.12, 37.6], { s: 'gf', c: 'kv', rc: 'd', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent' }),
  oak([930,632], [933, 632, 0, 22.9], { s: 'cape', c: 'g', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  oak([938,633], [942, 634, 0.02, 13.7], { s: 'cape', c: 'w', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.8, { nd: 1 }), yd: 0 }),
]);
export const FRANK = oaks('East Franklin Street', [1,0], [330,885], [
  oak([474,28], [471, 18, -1.47, 12.7], { s: 'geo', c: 'sw', fl: 1.5, r: 'flat', rise: .1, rc: 'fw', t: 0x2b2e33, sh: 0, ch: '', n: 4, pr: 1, e: 'none', dr: .1, stc: 0xeeebe2, x: (k, e) => { const { B, R, zf } = e; k.poly([[B[0] - .7, R.y1 + .1, zf + 1.6], [B[1] + .7, R.y1 + .9, zf + 1.6], [B[1] + .7, R.y1 + .9, zf - 5], [B[0] - .7, R.y1 + .1, zf - 5]], 0xe9e7e0); k.poly([[B[0] - .7, R.y1 - .1, zf + 1.6], [B[1] + .7, R.y1 + .7, zf + 1.6], [B[1] + .7, R.y1 + .9, zf + 1.6], [B[0] - .7, R.y1 + .1, zf + 1.6]], 0xf4f1e8); k.poly([[B[0] - .7, R.y1 - .1, zf - 5], [B[1] + .7, R.y1 + .7, zf - 5], [B[1] + .7, R.y1 + .7, zf + 1.6], [B[0] - .7, R.y1 - .1, zf + 1.6]], 0xd8d5cc); } }),
  oak([614,36], [614, 31, -1.56, 15.6], { s: 'cape', c: 'cr', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.1, { nd: 1 }), yd: 0 }),
  oak([869,58], [869, 55, -1.52, 31.8], { s: 'cape', c: 'tn', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  oak([346,-38], [350, -27, 1.62, 3.3, 348, 1], { s: 'ran', c: 'rb', rc: 'k', r: 'front', pitch: .6, n: 3, sh: 0, e: 'none', dr: 0, ch: '', y: 's', x: (k, e) => { k.awn(e.dr - 1.4, e.dr + 1.4, e.y + 2.7, { c: 0x2f5a44, d: 1.6, h: .9 }); } }),
  office([592,-50], [591, -35, 1.61], 36, 0xb48a68, { m: M.brick, h: 4.8, bays: [0, 1, 2, 3].map((i) => ({ w: 9, h: 4.8 + (i === 1) * .5, c: 0xb48a68, m: M.brick, dep: 3, shop: { h: 2.9, k: 'lobby', f: 0x3a3330, n: 4, door: i === 1 ? [1, 2] : [] }, cap: coping(0x8d8f8e), add(k, b) { for (const u of [b.u0 + .3, b.u1 - .3]) k.box(u - .3, u + .3, b.y - .8, b.top, 0, .5, 0x9a9c9a, M.concrete); } })) }),
  oak([616,-36], [616, -31, 1.59, 31.1], { s: 'cape', c: 'w', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.1, { nd: 1 }), yd: 0 }),
]);
