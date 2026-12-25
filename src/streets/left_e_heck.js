// Heck Street.
// Homes seen in a street photo are matched to it; the rest are picked from the kit by age, size and wall. No names, no house numbers.
import { oak, oaks } from './oakwood_parts.js';
import { gar } from './left_e_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = oaks('Heck Street', [0,1], [600,1010], [
  oak([1411,627], [1405, 623, -3.09, 4.4, 628.4, 1], { s: 'ell', c: 'olb', rc: 'g', g: [[-.28, .36, 'dia', 1.2], [.2, .24, 'dia', 0]], y: 'p' }),
  oak([1433,657], [1428, 656, -3.08, 28.8], { s: 'cape', c: 'g', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.9, { nd: 1 }), yd: 0 }),
  oak([1412,667], [1404, 665, -3.11, 5, 664, 1], { s: 'pyr', c: 'gg', rc: 'g', p: { post: 'rd', a: -.5, b: .5 }, d: 'h1', cc: 'wb', y: 'i' }),
  oak([1432,685], [1422, 684, -3.1, 24.4], { s: 'ran', c: 'w', n: 3, p: { a: -.22, b: .22, post: 'sq' }, sh: 1, rc: 'b', ch: 'R' }),
  oak([1404,714], [1400, 714, -3.12, 4.3, 713.6, 1.03], { s: 'bun', c: 'mr', rc: 's', d: '', p: { eng: 1, post: 'rd' }, y: 'i' }),
  oak([1406,757], [1401, 755, -3.11, 6.3, 754.4, 1], { s: 'tri', c: 'w', rc: 'g', p: { a: -.4, b: .4, post: 'tn' }, y: 'p' }),
  oak([1405,831], [1396, 831, -3.08, 5.9], { s: 'cft', c: 'db', rc: 'k', orn: 'truss', p: { post: 'sq' } }),
  oak([1403,849], [1395, 848, -3.08, 5.3, 846.6, 1], { s: 'bun', c: 'cr', rc: 'b', d: '', p: { eng: 1, post: 'brick' }, y: 's' }),
  oak([1400,903], [1394, 901, -3.1, 5.4], { s: 'cft', c: 'omt', rc: 'br2', orn: 'vent', p: { a: -.5, b: .5, post: 'sq' } }),
  oak([1372,651], [1378, 651, 0.02, 6.3], { s: 'cape', c: 'sl', e: 'flat', d: '', n: 4, sh: 0, rc: 'k', ch: 'R' }),
  oak([1367,670], [1373, 671, 0.04, 9.9, 671.8, 1], { s: 'cft', c: 'gg', rc: 'g', ch: '', sh: 1, n: 3, p: { post: 'sq' }, c2: 'ts', y: 'i', lp: 1, fl: 2, orn: 'truss' }),
  oak([1372,714], [1379, 715, 0.04, 1.7], { s: 'cape', c: 'cr', rc: 'b', d: '', n: 3, sh: 0, p: { a: -.3, b: .3, post: 'sq' }, ch: 'L' }),
  oak([1365,766], [1376, 764, 0.01, 2.6, 766.9, 1], { s: 'pyr', c: 'w', rc: 's', p: { post: 'tn', a: -.5, b: .5 }, d: 'h1', g: [], cc: 'ob', y: 'r' }),
  oak([1368,783], [1372, 783, 0.03, 5.1], { s: 'ran', c: 'bb', e: 'hood', n: 3, r: 'side', pitch: .55, sh: 0, rc: 'k', ch: '' }),
  oak([1360,798], [1367, 796, 0.03, 9.6], { s: 'cape', c: 'rb', e: 'none', d: 'g2', n: 4, gc: 'w', sh: 0x2f5a44, rc: 'g', ch: 'R' }),
  oak([1366,815], [1372, 815, 0.03, 3.4], { s: 'ran', c: 'db', n: 3, p: { a: -.22, b: .22, post: 'sq' }, sh: 0x2f5a44, rc: 'k', ch: 'C.2' }),
  oak([1365,860], [1371, 863, 0.04, 2.5, 858.3, 1], { s: 'tri', c: 'y', rc: 'b', p: { post: 'rd' }, cc: 'wb', y: 's' }),
  oak([1364,900], [1368, 900, 0.05, 5], { s: 'cft', c: 'sl', rc: 's', orn: 'truss', p: { a: -.5, b: .5, post: 'sq' }, ch: '' }),
  oak([1365,930], [1372, 929, 0.02, 4.5], { s: 'cft', c: 'wv', rc: 'k', t: 0x24272b, orn: 0, p: { a: -.5, b: .5, post: 'sq' }, ch: '' }),
  oak([1366,946], [1372, 946, 0.03, 6], { s: 'gf2', c: 'onv', rc: 'k', orn: 'vent', p: { post: 'sq', br: 0 }, ch: '' }),
  oak([1363,972], [1368, 972, 0.05, 9.7, 972.8, 1], { s: 'ran', c: 'te', n: 5, r: 'side', pitch: .55, p: { a: -.22, b: .22, post: 'sq' }, sh: 0, rc: 'h', ch: 'R', y: 'r' }),
]);
