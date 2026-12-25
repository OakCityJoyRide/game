// Pell Street, John Haywood Way, and the town houses and apartments beside Peace Street.
// Homes seen in a street photo are matched to it; the rest are picked from the kit by age, size and wall. No names, no house numbers.
import { oak, oaks } from './oakwood_parts.js';
import { town } from './left_e_parts.js';
import { house, garden, office, apt, door } from './village_parts.js';
import { M, W, over, coping, floors } from '../street_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = oaks('Pell Street', [1,0], [540,645], [
  oak([555,314], [555, 306, -1.51, 3], { s: 'pyr2', c: 'bf2', rc: 'g', g: [[0, .5, 'vent', 0]], p: { a: -.5, b: .5, post: 'sq', full: 1 }, dc: 0x5b3a26, ch: '' }),
  oak([571,314], [571, 306, -1.55, 3.3], { s: 'cft', c: 'rb', rc: 'h', p: { post: 'tn', a: -.5, b: .5 }, d: 'g1', cc: 'rb', yd: 0 }),
  oak([581,317], [581, 308, -1.54, 4.2, 581.6, 1], { s: 'gf', c: 'cr', rc: 'l', p: { post: 'sq', a: -.5, b: .5 }, orn: 'one', y: 's', lp: 1 }),
  oak([590,317], [591, 308, -1.54, 4.2], { s: 'cft', c: 'gg', rc: 'g', p: { post: 'tn', a: -.5, b: .5 }, orn: 'one', cc: 'rb' }),
  oak([625,313], [627, 307, -1.53, 1.4, 627.3, 1], { s: 'tri', c: 'g', rc: 'k', p: { a: -.4, b: .4, post: 'sq', n: 3 }, y: 'p' }),
  oak([581,282], [583, 291, 1.63, 0.7], { s: 'bun', c: 'olb', rc: 'b', p: { post: 'tn' }, flip: 1, lp: 1 }),
  oak([597,282], [595, 291, 1.62, 0.7], { s: 'gf', c: 'pe', rc: 'k', p: { post: 'rd', a: -.5, b: .5 }, d: 'h1' }),
  oak([629,285], [629, 295, 1.6, 0], { s: 'tri2', c: 'w', rc: 'g', p: { post: 'sq' }, fy: .3 }),
]);
export const HAYW = oaks('John Haywood Way', [0,1], [290,440], [
  oak([443,308], [438, 308, -3.1, 0], { s: 'geo', r: 'side', pitch: .5, n: 2, e: 'none', sh: 0, ch: '', yd: 0, dr: -.42, c: 'tv', fl: 3, rc: 'g', fy: .15, x: town([[1, 'tv', -1, { bay: 1 }], [1, 'cr', 1, { bay: 1, g: 1 }], [1, 'tv', -1, { bay: 1 }], [1, 'cr', 1, { bay: 1, g: 1 }]], { st: .3 }) }),
  oak([441,345], [436, 345, -3.1, 0], { s: 'geo', r: 'side', pitch: .5, n: 2, e: 'none', sh: 0, ch: '', yd: 0, dr: -.42, c: 'cr', fl: 3, rc: 'g', fy: .15, x: town([[1, 'cr', -1, { bay: 1, g: 1 }], [1, 'tn', 1, { bay: 1 }], [1, 'tv', -1, { bay: 1, g: 1 }], [1, 'cr', 1, { bay: 1 }]], { st: .3 }) }),
  oak([441,376], [434, 376, -3.09, 0], { s: 'geo', r: 'side', pitch: .5, n: 2, e: 'none', sh: 0, ch: '', yd: 0, dr: -.42, c: 'tn', fl: 3, rc: 'k', fy: .15, x: town([[1, 'tn', -1, { bay: 1 }], [1, 'tv', 1, { bay: 1, g: 1 }], [1, 'cr', -1, { bay: 1 }], [1, 'tn', 1, { bay: 1, g: 1 }]], { st: .3 }) }),
  oak([438,414], [431, 413, -3.09, 0], { s: 'geo', r: 'side', pitch: .5, n: 2, e: 'none', sh: 0, ch: '', yd: 0, dr: -.42, c: 'tv', fl: 3, rc: 'k', fy: .15, x: town([[1, 'tv', -1, { bay: 1, g: 1 }], [1, 'cr', 1, { bay: 1 }], [1, 'tn', -1, { bay: 1 }], [1, 'tv', 1, { bay: 1, g: 1 }]], { st: .3 }) }),
  oak([418,329], [424, 330, 0.04, 0.4], { s: 'geo', r: 'side', pitch: .5, n: 2, e: 'none', sh: 0, ch: '', yd: 0, dr: -.42, c: 'rb', fl: 2, rc: 'k', fy: .3, d: 'g3', x: town([[1, 'rb', -1, { pb: 1 }], [1, 'db', 1, {}], [1, 'rb', 1, { pb: 1 }]], { rl: W, sh: 0x24272b, st: .9 }) }),
  oak([416,379], [421, 379, 0.03, 0.6], { s: 'geo', r: 'side', pitch: .5, n: 2, e: 'none', sh: 0, ch: '', yd: 0, dr: -.42, c: 'db', fl: 3, rc: 'g', fy: .3, x: town([[1, 'db', -1, {}], [1, 'rb', 1, { pb: 1 }], [1, 'db', 1, {}]], { rl: W, sh: 0x24272b, st: .9 }) }),
  garden([398,386], [407, 385, 0.04], { c: 0x8f4f40, n: 3, h: 4.6, up: [{ y: 1, w: 1.1, h: 1.6, n: 3, ny: 4, sill: 0xd8cdb4 }] }),
  oak([415,402], [420, 402, 0.04, 0], { s: 'geo', r: 'side', pitch: .5, n: 2, e: 'none', sh: 0, ch: '', yd: 0, dr: -.42, c: 'rb', fl: 2, rc: 'k', fy: .3, d: 'g3', x: town([[1, 'rb', -1, { pb: 2 }], [1, 'rb', 1, {}], [1, 'db', 1, { pb: 1 }]], { rl: W, sh: 0x24272b, st: .8 }) }),
  oak([414,422], [419, 422, 0.03, 0], { s: 'geo', r: 'side', pitch: .5, n: 2, e: 'none', sh: 0, ch: '', yd: 0, dr: -.42, c: 'db', fl: 2, rc: 'k', fy: .3, x: town([[1, 'db', -1, {}], [1, 'rb', 1, { pb: 2 }]], { rl: W, sh: 0x24272b, st: .8 }) }),
]);
export const DRUM = oaks('William Drummond Way', [1,0], [390,420], [
  oak([406,268], [405, 279, 1.67, 0], { s: 'geo', r: 'front', pitch: .5, n: 2, e: 'none', sh: 0, ch: '', yd: 0, dr: -.42, c: 'cr', fl: 3, rc: 'g', fy: .2, x: town([[1, 'cr', -1, { bay: 1 }], [1, 'tn', 1, {}]], { st: .5 }) }),
]);
export const MERR = oaks('Augustus Merrimon Way', [0,1], [310,380], [
  office([243,344], [261, 345, 0.03], 59, 0xbdb8ab, { m: M.concrete, h: 10.6, x: { st: 8, cw: 5, fh: 2.9 }, bays: [0, 1, 2, 3, 4, 5].map((i) => ({ w: 10, h: 10.6, c: 0xbdb8ab, m: M.concrete, dep: 1, add(k, b) { for (let f = 0; f < 3; f++) k.box(b.u0 + .5, b.u1 - .5, b.y + 1.2 + f * 3.1, b.y + 2.7 + f * 3.1, 0, .06, 0x24272b); k.box(b.u0 - .3, b.u0 + .3, b.y - 1, b.top, 0, .3, 0xa65f49, M.brick); }, cap: coping(0x9d988b) })) }),
  office([242,374], [273, 328, 0.03], 31, 0xa65f49, { m: M.brick, h: 15.3, x: { st: 12, cw: 3.2, fh: 3.05 }, bays: [apt(8, 15.3, 0xa65f49, { bal: 1 }), apt(7, 14.6, 0xd9d3c4, { m: M.stucco, z: .4, n: 2, sign: [over('Elan City Center', 5.4, { y: 3.7, h: .7, fg: '#2a2f36' })], shop: { n: 4, door: [1, 2], k: 'lobby' } }), apt(8, 15.3, 0xa65f49, { bal: 1 }), apt(8, 14.6, 0x8d9296, { m: M.corrugated, z: .3 })] }),
]);
export const HARP = oaks('Harp Street', [1,0], [240,320], [
  house([258,114], [263, 128, 0.04], 0x95493a, { h: 11, m: M.brick, st: 12, cw: 3, fh: 3.2, r: { c: 0x5c6064, rise: 3.4, wc: 0x95493a }, up: floors(1.1, 3.2, 3, { w: 1.1, h: 1.8, n: 2, ny: 4 }) }),
  house([299,100], [289, 115, 1.61], 0x9a5040, { h: 11.4, m: M.brick, st: 12, cw: 3, fh: 3.4, r: { hip: 1, c: 0x5c6064, rise: 4 }, base: [.8, 0xd8cdb4, M.stone], up: floors(1.2, 3.4, 3, { w: 1.2, h: 2, n: 4, ny: 4 }), bay(k, b) { k.box(b.um - 1.8, b.um + 1.8, b.y + 3.1, b.y + 3.5, 0, 1.9, W); for (const s of [-1, 1]) k.cyl(b.um + s * 1.5, b.y, 1.6, .2, .17, 3.1, W, 8); k.box(b.um - 1.8, b.um + 1.8, b.y - .8, b.y, 0, 1.9, 0xc3bcae, M.concrete); door(k, b.um, b.y, 0x2b2f33); } }),
]);
