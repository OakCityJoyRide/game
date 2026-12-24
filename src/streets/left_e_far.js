// Laurelbrook Street and the scattered lots out toward Holston Lane and Falstaff Road.
// Homes seen in a street photo are matched to it; the rest are picked from the kit by age, size and wall. No names, no house numbers.
import { oak, oaks } from './oakwood_parts.js';
import { gar } from './left_e_parts.js';
import { house, garden, office, door } from './village_parts.js';
import { M, K, over, coping, floors } from '../street_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = oaks('Laurelbrook Street', [0,1], [-2510,-2360], [
  oak([2287,-2493], [2293, -2489, 0.58, 15.9, -2476.2, 0.84], { s: 'ran', c: 'ob', n: 5, r: 'side', pitch: .55, p: { a: -.22, b: .22, post: 'sq' }, sh: 0x33475c, rc: 'h', ch: 'R', y: 'h' }),
  office([2268,-2463], [2281, -2455, 0.55], 18, 0xeceae2, { m: M.brick, h: 4.8, x: { rc: 0xb9b6ae }, bays: [{ w: 7, h: 4.8, c: 0xeceae2, m: M.brick, dep: 3, up: { y: 1, w: 1.8, h: 1.6, n: 2, f: K }, cap: coping() }, { w: 5, h: 5.2, c: 0xeceae2, m: M.brick, dep: 3, shop: { h: 3, k: 'lobby', f: K, n: 4, door: [2] }, sign: [over('Garden Works', 4, { y: 4.1, h: .7, fg: '#2f5a44' })], cap: coping(0x3a3d42) }, { w: 6, h: 4.8, c: 0x6f8f72, m: M.stucco, dep: 3, cap: coping() }] }),
  office([2211,-2406], [2217, -2373, 0.54], 87, 0x9a5a45, { m: M.brick, h: 7.6, x: { rc: 0xc3c1ba }, bays: [{ w: 17, h: 6, c: 0x9a5a45, m: M.brick, dep: 3, shop: { h: 3, k: 'lobby', f: K, n: 6, door: [2, 3] }, sign: [over('Alpha Omega', 6, { y: 4.7, h: .9 })], cap: coping() }, ...[0, 1, 2, 3, 4].map((i) => ({ w: 14, h: 7.6, c: i % 2 ? 0x9a5a45 : 0xa3634c, m: M.brick, dep: 3, cap: coping(), add(k, b) { k.box(b.u0, b.u1, b.y + 4.2, b.y + 4.5, 0, 2.2, 0xd8d5cc); for (const q of [-3.4, 3.4]) { k.box(b.um + q - 1.75, b.um + q + 1.75, b.y - .4, b.y + 3.6, 0, .12, 0x5b5f63); k.box(b.um + q - 1.55, b.um + q + 1.55, b.y - .4, b.y + 3.4, .12, .18, 0xdedcd4, M.seam); } } }))] }),
]);
export const HOLSTON = oaks('Holston Lane', [1,0], [4880,5000], [
  garden([4897,576], [4894, 571, -2.12], { c: 0x9a5a45, n: 6 }),
  garden([4978,667], [4976, 662, -1.90], { c: 0x9a5a45, n: 8, h: 8.6, up: floors(1, 2.8, 3, { w: 1.3, h: 1.5, n: 8 }) }),
  house([4904,602], [4922, 596, -0.55], 0xa86a50, { h: 3.4, m: M.brick, r: { c: 0x64686c, rise: 2.2 }, up: [{ y: .9, w: 1.4, h: 1.5, n: 2 }], bay(k, b) { door(k, b.um, b.y + .1, 0x33424c, { hood: 1 }); } }),
]);
export const FAL = oaks('Falstaff Road', [1,0], [4680,4765], [
  house([4693,977], [4702, 956, -1.17], 0x9a5a45, { h: 3.8, m: M.brick, r: { c: 0x5b4f46 }, up: [{ y: .9, w: 1.4, h: 1.6, n: 2, pad: 1 }], bay(k, b) { door(k, b.um, b.y + .1, 0x5b3a26, { hood: 1 }); } }),
  house([4747,924], [4735, 930, 2.57], 0xb08468, { h: 3.8, m: M.brick, r: { c: 0x64686c, hip: 1 }, up: [{ y: .9, w: 1.4, h: 1.6, n: 4 }], bay(k, b) { door(k, b.um, b.y + .1, 0x33424c, { hood: 1 }); } }),
]);
export const SWIN = oaks('Swinburne Street', [0,1], [745,780], [
  office([4761,763], [4765, 761, -0.56], 18, 0xb79c7c, { m: M.brick, h: 5.4, bays: [{ w: 6, h: 5.4, c: 0xb79c7c, m: M.brick, dep: 3, up: { y: 1, w: 4, h: 2.6, n: 1, nx: 3, ny: 2, f: 0x3a3330 }, cap: coping(0x5b4f46) }, { w: 6, h: 6, c: 0xad9171, m: M.brick, dep: 3, shop: { h: 2.9, k: 'lobby', f: 0x3a3330, n: 3, door: [1] }, cap: coping(0x5b4f46) }, { w: 6, h: 5.4, c: 0xb79c7c, m: M.brick, dep: 3, up: { y: 1, w: 4, h: 2.6, n: 1, nx: 3, ny: 2, f: 0x3a3330 }, cap: coping(0x5b4f46) }] }),
]);
export const HUNTER = oaks('Sarah Hunter Lane', [1,0], [1575,1600], [
  house([1589,490], [1588, 496, 1.67], 0x9a5a45, { h: 5.8, m: M.brick, r: { c: 0x5c6064, hip: 1 }, up: floors(1, 2.9, 2, { w: 1.1, h: 1.6, n: 4 }), bay(k, b) { door(k, b.um, b.y + .1, 0x2f4f7d, { hood: 1 }); } }),
]);
export const LIBR = oaks('Prezell R Robinson Library Circle', [0,1], [380,400], [
  oak([1791,392], [1793, 391, -0.45, 6], { s: 'cape', c: 'g', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.7, { nd: 1 }), yd: 0 }),
]);
export const SANSOM = oaks('J J Sansom Jr Drive', [1,0], [1890,1920], [
  oak([1907,361], [1907, 358, -1.53, 17], { s: 'cape', c: 'tn', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
]);
