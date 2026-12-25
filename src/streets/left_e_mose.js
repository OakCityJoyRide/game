// Moseley Lane, Ray Street, Leonidas Court and Latham Way.
// Homes seen in a street photo are matched to it; the rest are picked from the kit by age, size and wall. No names, no house numbers.
import { oak, oaks } from './oakwood_parts.js';
import { gar } from './left_e_parts.js';
import { M } from '../street_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = oaks('Moseley Lane', [1,0], [800,1000], [
  oak([864,957], [863, 949, -1.67, 3.1], { s: 'cft', c: 'g', rc: 'b', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent' }),
  oak([881,957], [881, 950, -1.53, 2.3], { s: 'cft', c: 'cr', rc: 'b', orn: 'vent', p: { a: -.5, b: 0, post: 'sq' }, dr: -.25, ch: '' }),
  oak([894,957], [894, 950, -1.52, 2.5], { s: 'gf', c: 'w', rc: 'g', p: { a: -.5, b: .5, post: 'sq' }, ch: '' }),
  oak([907,958], [908, 951, -1.53, 2.5, 908.4, 1.03], { s: 'cft', c: 'tp', t: 0xe9dfc6, rc: 'g', orn: 'tri', p: { a: -.5, b: .5, post: 'sq', rail: 1 }, y: 'i', ch: '', yw: 12 }),
  oak([966,958], [966, 954, -1.55, 3.3], { s: 'ran', c: 'bf2', rc: 'g', r: 'side', pitch: .65, n: 4, sh: 0, p: { a: -.22, b: .22, post: 'sq', g: [0, 1, 1.3, 'vent'] }, ch: '' }),
  oak([981,958], [984, 953, -1.56, 2], { s: 'tri', c: 'y', rc: 'k', p: { a: -.5, b: .5, post: 'sq' }, ch: '' }),
  oak([807,909], [811, 909, 0.03, 38.4], { s: 'cape', c: 'w', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.8, { nd: 1 }), yd: 0 }),
  oak([814,955], [822, 955, 0.03, 12.2], { s: 'cft', c: 'tp', rc: 'k', fl: 2, orn: 'vent', p: { post: 'brick' }, ch: '' }),
  oak([815,939], [824, 939, 0.03, 8.8], { s: 'geo', c: 'wb', fl: 1, r: 'flat', rise: .1, rc: 'fw', t: 0x24272b, sh: 0, ch: '', n: 5, pr: 1, e: 'none', dr: .02, x: (k, e) => { const { B, R, zf, y } = e, m = B[0] + (B[1] - B[0]) * .46; k.box(B[0] - .2, m, R.y1 - .05, R.y1 + 2.7, zf - 6.5, zf + .9, 0x2c2f33, M.batten); k.box(B[0] - .3, m + .1, R.y1 + 2.7, R.y1 + 2.9, zf - 6.6, zf + 1, 0x1d1f22); k.glass(B[0] + .6, m - .8, R.y1 + .7, R.y1 + 2, zf + .92, "win", y); k.box(B[0] - .2, m, y - .1, R.y1 - .05, zf, zf + .07, 0x24272b); for (const u of [B[0], m - .2]) k.box(u, u + .2, y - 1.2, R.y1, zf + .7, zf + .9, 0x24272b); for (let i = 0; i < 6; i++) k.box(m + .4, B[1], y - .5 + i * .28, y - .32 + i * .28, zf + 2.4, zf + 2.46, 0x24272b); for (const u of [m + .5, B[1] - .1]) k.box(u - .05, u + .05, y - 1.4, y + 1.1, zf + 2.3, zf + 2.4, 0x24272b); } }),
  oak([861,921], [861, 929, 1.59, 1.4, 859.9, 1], { s: 'col', c: 'sl', rc: 'k', n: 4, sh: 0, p: { a: -.5, b: .5, post: 'sq' }, p2: 1, ch: '', y: 'k', yw: 12 }),
  oak([983,930], [983, 934, 1.6, 1.3, 982.7, 1], { s: 'tri', c: 'omt', rc: 's', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent', y: 'i' }),
]);
export const RAY = oaks('Ray Street', [0,1], [945,970], [
  oak([948,960], [945, 960, -3.12, 1.9], { s: 'cft', c: 'cr', rc: 'b', orn: 'vent', p: { a: -.5, b: .5, post: 'sq' }, ch: '' }),
  oak([923,957], [928, 957, 0.05, 0.2], { s: 'gf', c: 'y', rc: 'b', orn: 'vent', p: { post: 'sq', br: 0, a: -.5, b: .5 }, ch: '' }),
]);
export const LEON = oaks('Leonidas Court', [1,0], [925,1030], [
  oak([979,327], [978, 321, -1.51, 8.6, 978.6, 1], { s: 'cft', c: 'te', rc: 's', ch: '', fl: 2, orn: 'dia', p: { post: 'brick', g: [.2, .5, 1.2, 'vent'] }, y: 'i' }),
  oak([1012,322], [1012, 316, -1.54, 3.4], { s: 'ell2', c: 'sl', rc: 'k', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent', lp: 1 }),
  oak([931,295], [935, 298, 0.19, 33.2], { s: 'cape', c: 'g', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.1, { nd: 1 }), yd: 0 }),
  oak([938,278], [942, 278, 0.03, 34.7], { s: 'cape', c: 'tn', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.9, { nd: 1 }), yd: 0 }),
  oak([952,292], [961, 293, 0.23, 10.8], { s: 'gf2', c: 'cr', rc: 'k', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent', p2: 1, c2: 'ls' }),
  oak([954,272], [953, 276, 1.64, 28.4], { s: 'cape', c: 'g', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.3, { nd: 1 }), yd: 0 }),
  oak([962,316], [964, 305, 0.01, 3.6], { s: 'bun', c: 'tp', rc: 'k', ch: '', d: 'g1', p: { eng: 1, post: 'sq' }, lp: 1 }),
  oak([967,279], [970, 285, 0.98, 12.6, 978.9, 1.22], { s: 'tri', c: 'te', rc: 's', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent', y: 's' }),
  oak([986,281], [986, 289, 1.62, 7.5, 985.4, 1], { s: 'cft', c: 'olb', rc: 'b', ch: '', orn: 'tri', p: { post: 'sq' }, y: 'p' }),
  oak([1013,290], [1014, 296, 1.63, 1.8, 1015.3, 1], { s: 'ell2', c: 'cr', rc: 'g', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent', y: 'i' }),
]);
export const LATHAM = oaks('Latham Way', [1,0], [945,1025], [
  oak([975,399], [976, 392, -1.52, 4], { s: 'gf2', c: 'w', rc: 'k', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent', p2: 1, lp: 1 }),
  oak([1005,398], [1009, 392, -1.5, 1.8, 1005.5, 1], { s: 'ell2', c: 'w', rc: 'g', p: { a: -.5, b: .6, post: 'sq', br: 0 }, y: 'i', ch: '', yw: 12 }),
  oak([961,358], [963, 358, 0.07, 10.6], { s: 'ell2', c: 'gg', rc: 'k', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent' }),
  oak([978,355], [978, 363, 1.59, 0], { s: 'cft', c: 'cr', rc: 'g', ch: '', fl: 2, orn: 'truss', p: { post: 'sq' } }),
  oak([1009,368], [1007, 374, 1.61, 1.3, 1003.5, 1], { s: 'gf2', c: 'g', rc: 'b', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent', p2: 1, y: 'h' }),
]);
