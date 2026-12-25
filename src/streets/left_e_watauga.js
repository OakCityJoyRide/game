// Watauga Street, Peakland Place, Honey Lane and Dart Lane: old cottages and new town houses.
// Homes seen in a street photo are matched to it; the rest are picked from the kit by age, size and wall. No names, no house numbers.
import { oak, oaks } from './oakwood_parts.js';
import { gar, mod, shed, both, town } from './left_e_parts.js';
import { M } from '../street_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = oaks('Watauga Street', [0,1], [-175,550], [
  oak([1061,-146], [1057, -146, -3.1, 4.9], { s: 'ran', c: 'onv', rc: 'g', r: 'side', pitch: .5, n: 5, sh: 0, e: 'none', ch: 'R', cc: 'rb' }),
  oak([1064,-127], [1060, -124, 2.78, 9.3], { s: 'cape', c: 'g', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  oak([1060,-96], [1055, -96, -3.12, 4.8, -97.1, 1], { s: 'pyr', c: 'cr', rc: 'g', d: '', g: [], p: { a: -.5, b: .5, post: 'sq' }, y: 'p' }),
  oak([1060,-48], [1052, -49, -3.12, 4.8], { s: 'bun', c: 'w', rc: 'g', orn: 'truss', p: { post: 'brick' }, cc: 'ob' }),
  oak([1060,-35], [1052, -35, -3.1, 6], { s: 'cft', c: 'w', rc: 'k', orn: 'tri', gc: 'ts', p: { post: 'sq' }, dc: 0xc2502a }),
  oak([1059,96], [1052, 96, -3.13, 5], { s: 'geo', r: 'side', pitch: .5, n: 2, e: 'none', sh: 0, ch: '', yd: 0, dr: -.42, c: 'wv', fl: 3, rc: 'k', fy: .3, x: town([[1, 'wv', -1, { b: 1, up: 'w' }], [1, 'gv', -1, { b: 1, g: 1, z: .5 }], [1, 'cr', 1, { b: 1, up: 'wv' }], [1, 'w', 1, { b: 1 }]], { br: 1 }) }),
  oak([1058,205], [1051, 205, -3.14, 6], { s: 'geo', r: 'side', pitch: .5, n: 2, e: 'none', sh: 0, ch: '', yd: 0, dr: -.42, c: 'cr', fl: 2, rc: 'k', x: town([[1, 'cr', -1, { up: 'tv', h: 'm', dc: 0x8a3a2c }], [1, 'sg', 1, { h: 'f', b: 1 }], [1, 'g', -1, { g: 1, z: .6, h: 'm' }], [1, 'cr', 1, { up: 'tv', h: 'b' }]], { t: 0x2b2e33 }) }),
  oak([1028,-154], [1033, -154, 0.03, 4.1], { s: 'pyr', c: 'sl', rc: 's', p: { post: 'tn', a: -.5, b: .5 }, d: '' }),
  oak([1008,-118], [1012, -118, 0, 23.6], { s: 'cape', c: 'w', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.9, { nd: 1 }), yd: 0 }),
  oak([1026,-117], [1032, -118, 0.06, 3.4], { s: 'cape', c: 'w', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.4, { nd: 1 }), yd: 0 }),
  oak([1021,-100], [1030, -99, 0.04, 4.2, -100.5, 1], { s: 'col', c: 'w', n: 3, e: 'flat', rc: 'l', ch: 'C.2', y: 's', sh: 1 }),
  oak([1024,-47], [1028, -47, 0.04, 3.7], { s: 'gf2', c: 'wv', rc: 'd', fl: 3, orn: 0, t: 0x2b2e33, p: { post: 'sq', br: 0 }, ch: '' }),
  oak([1021,-34], [1026, -32, 0.03, 5.1], { s: 'cape', c: 'g', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.5, { nd: 1 }), yd: 0 }),
  oak([919,532], [923, 532, -0.01, 35.1], { s: 'gf', c: 'sl', rc: 'k', p: { post: 'sq', a: -.5, b: .5 }, orn: 'one', yd: 0 }),
]);
export const PEAK = oaks('Peakland Place', [0,1], [180,235], [
  oak([1089,205], [1096, 205, 0.01, 3.8], { s: 'geo', r: 'side', pitch: .5, n: 2, e: 'none', sh: 0, ch: '', yd: 0, dr: -.42, c: 'g', fl: 2, rc: 'g', x: town([[1, 'g', -1, { h: 'm', dc: 0x8a3a2c }], [1, 'cr', 1, { up: 'tv', h: 'b' }], [1, 'sl', -1, { b: 1 }], [1, 'sg', 1, { g: 1, z: .6, h: 'm' }]], { t: 0x2b2e33 }) }),
]);
export const HONEY = oaks('Honey Lane', [1,0], [945,1040], [
  oak([964,92], [962, 101, 1.6, 2.7, 966.4, 1], { s: 'geo', c: 'kv', r: 'flat', rise: .1, rc: 'fw', t: 0x2b2e33, sh: 0, ch: '', n: 3, e: 'flat', bl: 0, x: mod(.2, .5), y: 'i' }),
  oak([977,93], [978, 103, 1.59, 1.2], { s: 'geo', c: 'gv', r: 'flat', rise: .1, rc: 'fw', t: 0x2b2e33, sh: 0, ch: '', n: 3, e: 'flat', bl: 0, x: mod(.2, .5) }),
  oak([992,93], [993, 103, 1.61, 0], { s: 'cft', c: 'wv', rc: 'd', ch: '', p: { post: 'sq', br: 0 }, orn: 0, fy: .3 }),
  oak([1020,88], [1020, 94, 1.61, 3.1], { s: 'geo', c: 'cr', rc: 'tq', n: 3, sh: 0, e: 'hood', ch: '' }),
]);
export const DART = oaks('Dart Lane', [1,0], [1390,1500], [
  oak([1475,820], [1477, 815, -1.51, 0], { s: 'geo', c: 'bv', rc: 'd', r: 'flat', rise: .1, n: 4, sh: 0, t: 0xf4f1e8, e: 'none', fy: .1, ch: '', x: both(shed(1.5, 0x3b3e42, 0x7f95a6), (k, e) => { const u = e.U(.1); k.quad(u - .9, u + .9, e.y + 2.8, e.R.y1, e.zf + .08, 0x9b6b43, M.wood); }) }),
  oak([1404,790], [1399, 790, -3.07, 6.6], { s: 'tri', c: 'olv', rc: 'k', p: { post: 'tn', a: -.5, b: .5 }, orn: 'one' }),
  oak([1406,799], [1406, 802, 1.59, 0], { s: 'geo', c: 'sw', rc: 'fw', ch: '', orn: 'tri', p: { post: 'sq' }, c2: 'wdv', r: 'flat', rise: .1, n: 4, sh: 0, t: 0x24272b, e: 'none', fy: .1 }),
  oak([1436,792], [1436, 800, 1.62, 0.8], { s: 'cft', c: 'omt', rc: 'g', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent', fy: .3 }),
  oak([1450,793], [1451, 802, 1.59, 0], { s: 'gf', c: 'w', rc: 'k', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent', fy: .3 }),
  oak([1480,802], [1480, 806, 1.6, 0], { s: 'tud', c: 'ob', rc: 'b', p: { post: 'rd' }, cc: 'ob', fy: .15 }),
]);
