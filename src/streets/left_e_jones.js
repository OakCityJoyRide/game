// East Jones Street, East Lane Street, East North Street and East Edenton Street.
// Homes seen in a street photo are matched to it; the rest are picked from the kit by age, size and wall. No names, no house numbers.
import { oak, oaks } from './oakwood_parts.js';
import { gar, both, deck, metalAwn } from './left_e_parts.js';
import { garden, office, door } from './village_parts.js';
import { M, W, K, over, coping } from '../street_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = oaks('East Jones Street', [1,0], [500,1545], [
  oak([516,870], [520, 861, -1.52, 6], { s: 'ell2', c: 'tn', rc: 'br2', t: 0x7a2f2a, orn: 'one', p: { post: 'sq' } }),
  oak([573,896], [573, 893, -1.55, 34.7], { s: 'cape', c: 'w', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  garden([954,893], [956, 883, -1.53], { c: 0x9a5a45, n: 3 }),
  oak([1243,894], [1243, 887, -1.54, 4.3], { s: 'cft', c: 'cr', rc: 'b', fl: 2, orn: 'vent', gc: 'ce', p: { post: 'brick' }, ch: '' }),
  oak([1258,894], [1258, 887, -1.51, 3.6], { s: 'tri', c: 'te', rc: 'k', p: { a: -.5, b: .5, post: 'sq' }, ch: '' }),
  oak([1279,892], [1279, 887, -1.53, 2.6], { s: 'geo', c: 'w', rc: 'd', r: 'side', pitch: .75, n: 3, t: 0x24272b, sh: 0, e: 'none', ch: '', dr: .1, g: [[-.24, .44, 0, 0]], x: both(metalAwn([.1]), (k, e) => { const u = e.U(.32); k.box(u - .5, u + .5, e.y + .3, e.R.y1 - .4, e.zf, e.zf + .06, 0x24272b, M.seam); }, deck(-.24, 3.4, 1, 1.3)) }),
  oak([1317,897], [1317, 891, -1.54, 5.3], { s: 'cft', c: 'y', rc: 'k', orn: 'tri', p: { post: 'sq', g: [0, .5, 1.2, 'vent'] }, ch: '', fc: 0x9b4a38 }),
  oak([1337,901], [1334, 892, -1.55, 5.4], { s: 'cft', c: 'tp', rc: 'b', orn: 'vent', gc: 'bs', p: { post: 'brick' }, ch: '' }),
  oak([1353,903], [1352, 893, -1.53, 6], { s: 'pyr2', c: 'omt', rc: 's', p: { a: -.5, b: .5, post: 'sq' }, ch: '' }),
  oak([1419,904], [1419, 898, -1.51, 8.3, 1419.8, 1], { s: 'ran', c: 'onv', rc: 'k', r: 'side', pitch: .55, n: 5, sh: 0, p: { a: -.18, b: .18, post: 'sq', g: [0, 1, 1.2, 'vent'] }, ch: '', y: 'p' }),
  oak([1173,852], [1174, 857, 1.64, 7.7], { s: 'gf2', c: 'sl', rc: 'k', gc: 'te', orn: 'vent', p: { post: 'sq', br: 0 }, ch: '' }),
  oak([1268,855], [1269, 864, 1.61, 5.3], { s: 'cft', c: 'tp', rc: 'b', orn: 'oval', gc: 'bs', fl: 1.5, p: { post: 'brick' }, ch: '' }),
  oak([1323,862], [1322, 865, 1.58, 5.4], { s: 'pyr', c: 'w', rc: 'l', d: '', g: [], p: { a: -.5, b: .5, post: 'sq' }, ch: 'C.1', cc: 'rb' }),
  oak([1347,859], [1347, 866, 1.59, 5.9], { s: 'gf', c: 'w', rc: 's', d: 'g1', p: { eng: 1, post: 'brick' }, cc: 'ob', yd: 0 }),
  oak([1410,865], [1405, 870, 1.62, 4.4, 1404.5, 1], { s: 'bun', c: 'rb', rc: 'g', p: { post: 'rd' }, cc: 'rb', y: 'p' }),
  oak([1512,871], [1511, 876, 1.57, 2.7], { s: 'bun', c: 'sk', rc: 'm', d: 'g1', p: { eng: 1, post: 'sq' } }),
  oak([1529,854], [1527, 867, 1.62, 12.4], { s: 'ran', c: 'cr', n: 3, r: 'side', pitch: .55, g: [[-.27, .34, 'vent', .8]], dr: .12, p: { a: -.22, b: .22, post: 'sq' }, sh: 1, rc: 'h', ch: 'C.2', lp: 1 }),
]);
export const LANE = oaks('East Lane Street', [1,0], [385,1470], [
  office([597,716], [598, 709, -1.53], 16, 0xcaa08c, { m: M.brick, h: 7.4, bays: [{ w: 9, h: 7.4, c: 0xcaa08c, m: M.brick, dep: 3, shop: { h: 3, k: 'retail', f: K, n: 4, door: [3] }, up: { y: 4.5, w: 1.5, h: 1.7, n: 3, nx: 3, ny: 3, f: K }, sign: [over('East Lane Parlour', 4.6, { y: 3.8, h: .6, fg: '#2a2522', font: 'serif' })], cap: coping(0xb98f7c) }, { w: 7, h: 7.4, c: 0xc49a86, m: M.brick, dep: 3, up: [{ y: 4.5, w: 1.5, h: 1.7, n: 2, nx: 3, ny: 3, f: K }, { y: 1, w: 1.5, h: 1.7, n: 1, pad: 3, nx: 3, ny: 3, f: K }], cap: coping(0xb98f7c), add(k, b) { door(k, b.u1 - 1.1, b.y + .1, 0x1c1e21); } }] }),
  oak([1367,752], [1363, 747, -1.55, 7.2], { s: 'ran', c: 'yg', n: 5, r: 'side', pitch: .55, g: [[.27, .34, 'vent', .8]], dr: -.1, p: { a: -.22, b: .22, post: 'sq' }, sh: 0x2f5a44, rc: 'b', ch: 'L' }),
  oak([1420,757], [1421, 750, -1.51, 7.5], { s: 'gf', c: 'olb', rc: 'k', p: { post: 'tn' }, lp: 1 }),
  oak([1435,758], [1435, 750, -1.55, 7.4, 1435.5, 1], { s: 'bun', c: 'te', rc: 'h', p: { post: 'rd', a: -.5, b: .5 }, d: 'g1', g: [], cc: 'rb', y: 's' }),
  oak([1451,759], [1451, 750, -1.53, 7], { s: 'cft', c: 'sg', rc: 'g', orn: 'vent', d: '', p: { a: -.5, b: .1, post: 'sq' }, dr: -.2, ch: '' }),
  oak([402,668], [402, 675, 1.6, 6.4, 401.6, 1], { s: 'col', c: 'rb', rc: 'k', n: 5, sh: 0, d: 'g3', ch: 'LR', e: 'arch', y: 'b', yw: 12 }),
  oak([422,668], [421, 679, 1.58, 2.5, 420.4, 1], { s: 'col', c: 'w', rc: 'k', n: 4, sh: 0, d: 'g1', p: { a: -.5, b: .5, post: 'rd' }, p2: 1, y: 'i', ch: 'L', yw: 12 }),
  oak([441,670], [441, 681, 1.6, 2, 440.7, 1.04], { s: 'col', c: 'rb', rc: 'g', n: 4, sh: 0, e: 'two', y: 'r', ch: 'L', x: deck(0, 3, 1, 1.4, W), yw: 12 }),
  oak([749,730], [750, 727, -1.1, 12], { s: 'cape', c: 'g', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.5, { nd: 1 }), yd: 0 }),
  oak([1354,712], [1353, 719, 1.59, 5], { s: 'cft', c: 'bf2', rc: 'g', orn: 'vent', d: '', p: { a: 0, b: .5, post: 'sq' }, dr: .22, ch: '' }),
]);
export const NORTH = oaks('East North Street', [1,0], [360,460], [
  oak([408,638], [408, 630, -1.52, 10.7], { s: 'cape', c: 'ob', rc: 'k', d: '', r: 'front', n: 2, sh: 0, e: 'none', ch: 'C.2' }),
  oak([443,631], [444, 625, -1.52, 4.7], { s: 'geo', c: 'bb', rc: 'k', fl: 3, n: 5, sh: 0, t: 0xe9dfc6, e: 'flat', bl: 0, ch: 'L' }),
  oak([431,585], [433, 598, 1.6, 1.7], { s: 'pyr2', c: 'rb', rc: 'g', p: { a: -.5, b: .5, post: 'sq' }, ch: 'LR' }),
]);
export const EDEN = oaks('East Edenton Street', [1,0], [365,885], [
  oak([390,1010], [392, 1002, -1.5, 2.9], { s: 'gf', c: 'w', rc: 'g', p: 0, e: 'none', ch: '' }),
  oak([397,1028], [397, 1023, -1.58, 24.1], { s: 'cape', c: 'w', rc: 'g', d: '', r: 'front', n: 2, e: 'none', sh: 0, ch: '' }),
  oak([552,963], [554, 980, 1.61, 5.7], { s: 'sq', c: 'rb', rc: 'g', d: 'h1', p: { a: -.5, b: .5, post: 'sq' }, ch: 'L' }),
  oak([572,972], [572, 982, 1.59, 5.1], { s: 'tri', c: 'tp', rc: 'g', p: { a: -.5, b: .5, post: 'sq' } }),
  oak([866,975], [867, 978, 1.08, 22.5], { s: 'cape', c: 'tn', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.6, { nd: 1 }), yd: 0 }),
]);
