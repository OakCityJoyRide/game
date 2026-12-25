// North Bloodworth, North East, North Boundary and the last few lots near East Morgan Street.
// Homes seen in a street photo are matched to it; the rest are picked from the kit by age, size and wall. No names, no house numbers.
import { pane } from './person.js';
import { oak, oaks } from './oakwood_parts.js';
import { gar } from './left_e_parts.js';
import { office } from './village_parts.js';
import { M, K, over, coping, floors } from '../street_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = oaks('North Bloodworth Street', [0,1], [-180,645], [
  oak([718,-108], [711, -108, -3.09, 9.2], { s: 'cape', c: 'ob', rc: 'g', d: '', p: { eng: 1, post: 'rd' }, cc: 'ob' }),
  oak([683,342], [679, 342, -3.07, 22.4], { s: 'cape', c: 'onv', rc: 'k', d: '', n: 3, sh: 0xf1ede2, dc: 0xe2b93c, e: 'none', ch: '' }),
  oak([662,632], [659, 632, -3.11, 14.5], { s: 'cape', c: 'w', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  oak([705,-168], [713, -166, 0.45, 7.5], { s: 'bun', c: 'gg', rc: 'g', p: { post: 'tn', a: -.5, b: .5 }, d: 'g1', g: [], cc: 'ob' }),
  oak([680,-163], [684, -162, 0.47, 28.7], { s: 'cape', c: 'w', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  oak([695,-155], [703, -154, 0.48, 8.6], { s: 'cft', c: 'cr', rc: 'l', p: { post: 'sq', a: -.5, b: .5 }, d: 'g1', g: [], cc: 'wb', lp: 1 }),
  oak([688,-143], [696, -139, 0.44, 5.4, -131.6, 0.84], { s: 'pyr', c: 'w', rc: 'b', p: { post: 'rd', a: -.5, b: .5 }, d: 'h1', g: [], y: 'p' }),
  oak([658,-132], [661, -130, 0.46, 29.1], { s: 'cape', c: 'g', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 2.9, { nd: 1 }), yd: 0 }),
  oak([681,-130], [684, -128, 0.47, 9], { s: 'bun', c: 'olb', rc: 'k', p: { post: 'sq' } }),
  oak([670,-117], [678, -113, 0.47, 5.9], { s: 'dut', c: 'g', rc: 'k', n: 3, p: { a: -.5, b: .5, post: 'sq' } }),
  oak([628,-98], [633, -95, 0.39, 34.3], { s: 'cape', c: 'g', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.4, { nd: 1 }), yd: 0 }),
]);
export const EAST = oaks('North East Street', [0,1], [15,1050], [
  oak([765,35], [758, 39, -3.13, 5.1], { s: 'bun', c: 'w', rc: 'g', d: 'g1', n: 4, p: { eng: 1, post: 'sq' }, bw: [], ch: '' }),
  oak([768,57], [758, 57, -3.13, 5.4], { s: 'cft', c: 'gg', rc: 'g', orn: 'truss', d: '', e: 'hood', p: 0, ch: 'F.3', cc: 'rb' }),
  oak([767,70], [758, 70, -3.12, 6.2], { s: 'bun', c: 'gg', rc: 'k', d: 's.5', p: { eng: 1, post: 'sq' } }),
  oak([760,787], [756, 786, -3.1, 34.3], { s: 'cape', c: 'cr', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.0, { nd: 1 }), yd: 0 }),
  oak([728,32], [735, 31, 0.03, 2.8, 31.5, 1], { s: 'bun', c: 'g', rc: 'g', d: 'h1', p: { eng: 1, post: 'sq' }, y: 'h' }),
  oak([720,60], [728, 60, 0.05, 8.2], { s: 'pyr', c: 'onv', rc: 'k', d: '', g: [], p: { a: -.5, b: .5, post: 'sq' } }),
  oak([715,76], [728, 75, 0.02, 8.3, 75.5, 1], { s: 'cft', c: 'yg', rc: 'g', fl: 2, orn: 'vent', p: { post: 'sq', g: [0, .5, 1.2, 'vent'] }, dc: 0x9c2f2a, y: 'k' }),
  oak([721,91], [727, 91, 0.05, 8.3, 91.8, 1.03], { s: 'col', c: 'mr', rc: 'n', n: 3, sh: 0, t: 0xe9dfc6, p: { a: -.5, b: .5, post: 'sq' }, y: 'r' }),
  oak([667,962], [671, 962, 0.06, 23.2], { s: 'cape', c: 'y', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.8, { nd: 1 }), yd: 0 }),
  oak([681,1028], [685, 1029, 0.04, 6.1], { s: 'cape', c: 'tn', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.3, { nd: 1 }), yd: 0 }),
  oak([681,1038], [691, 1038, 0.01, 0.5], { s: 'sq', c: 'cr', rc: 'g', ch: 'L' }),
]);
export const BOUND = oaks('North Boundary Street', [1,0], [540,810], [
  oak([783,260], [783, 257, -1.53, 28], { s: 'cape', c: 'g', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  office([557,187], [555, 200, 1.59], 12, 0x9a5a45, { m: M.brick, h: 9.6, bays: [{ w: 6, h: 9.6, c: 0x9a5a45, m: M.brick, dep: 3, shop: { h: 3, k: 'lobby', f: K, n: 3, door: [1] }, up: floors(4.5, 3, 2, { w: 1.7, h: 1.9, n: 2, f: K, sill: 0 }), cap: coping(0x3a3d42) }, { w: 6, h: 9, c: 0xd9d5ca, m: M.stucco, dep: 3, up: floors(1.2, 3, 3, { w: 1.7, h: 1.8, n: 2, f: K, sill: 0 }), cap: coping(0x3a3d42) }] }),
  oak([558,169], [558, 172, 1.61, 31.2], { s: 'cape', c: 'w', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  oak([611,169], [610, 173, 1.62, 32], { s: 'gf2', c: 'te', rc: 'g', p: { post: 'sq' }, cc: 'rb', lp: 1 }),
  oak([793,170], [793, 173, 1.6, 41.2], { s: 'cape', c: 'tv', rc: 'g', d: 's.6', sh: 0, n: 2, dr: 0, dc: 0x4c78a0, e: 'none', ch: '' }),
]);
export const POLK = oaks('Polk Street', [1,0], [780,820], [
  oak([801,512], [800, 508, -1.58, 52.5], { s: 'cape', c: 'tn', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.4, { nd: 1 }), yd: 0 }),
]);
export const OAKW = oaks('Oakwood Avenue', [1,0], [755,1235], [
  oak([1220,647], [1220, 643, -1.56, 34.1], { s: 'cape', c: 'g', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  oak([770,548], [770, 552, 1.59, 32.1], { s: 'cape', c: 'cr', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.3, { nd: 1 }), yd: 0 }),
]);
export const SWAIN = oaks('North Swain Street', [0,1], [1025,1060], [
  oak([1010,1043], [1005, 1043, -3.1, 2], { s: 'cft', c: 'cr', rc: 'g', orn: 'vent', d: '', sh: 1, p: { post: 'brick' }, ch: '' }),
  oak([981,1044], [987, 1045, 0.06, 0.5], { s: 'geo', c: 'kv', fl: 3, r: 'flat', rise: .1, rc: 'fw', t: 0x1d1f22, sh: 0, n: 3, pr: 1, e: 'none', dr: -.2, ch: '', x: (k, e) => { const { B, R, zf, y } = e, u = B[1] - 2.8; k.box(u, B[1] + .1, y + .2, R.y1 - .4, zf, zf + .1, 0x1d1f22); for (let f = 0; f < 3; f++) pane(k, [0, zf + .1], [1, 0], (u + B[1]) / 2, y + .4 + f * 2.95, 2.5, 2.3, { t: 0x1d1f22 }); k.poly([[B[0] - .5, R.y1 + .1, zf + 1.3], [B[1] + .8, R.y1 + 1, zf + 1.3], [B[1] + .8, R.y1 + 1, zf - 6], [B[0] - .5, R.y1 + .1, zf - 6]], 0x3b3e42, M.seam); k.poly([[B[0] - .5, R.y1 - .05, zf + 1.3], [B[1] + .8, R.y1 + .85, zf + 1.3], [B[1] + .8, R.y1 + 1, zf + 1.3], [B[0] - .5, R.y1 + .1, zf + 1.3]], 0x24272b); k.box(e.dr - 1.1, e.dr + 1.1, y + 2.55, y + 2.7, zf, zf + 1.2, 0x9b6b43, M.wood); } }),
]);
export const MORGAN = oaks('East Morgan Street', [1,0], [320,400], [
  oak([338,1144], [337, 1150, 1.62, 2.2], { s: 'tri', c: 'w', rc: 'g', sh: 1, t: 0xd98873, p: { post: 'tn', br: 'lace' } }),
  oak([385,1109], [383, 1117, 1.62, 11.5], { s: 'gf2', c: 'yg', rc: 'g', orn: 'one', p: { a: -.5, b: .5, post: 'tn', full: 1 } }),
]);
export const SBL = oaks('South Blount Street', [0,1], [1095,1122], [
  oak([340,1109], [333, 1111, -3.07, 4.8], { s: 'geo', c: 'db', rc: 'k', t: 0xe9dfc6, sh: 0, n: 4, g: [[-.25, .4, 'oval', .5]], p: { a: -.05, b: .5, post: 'sq' }, dr: .2, ch: 'R', yd: 0 }),
]);
export const SBW = oaks('South Bloodworth Street', [0,1], [1135,1165], [
  oak([631,1150], [624, 1150, -3.13, 1, 1147.5, 1], { s: 'gf2', c: 'tp', rc: 'k', orn: 'vent', p: { a: -.5, b: .5, post: 'sq' }, y: 'h' }),
]);
export const MORSON = oaks('Morson Street', [1,0], [640,670], [
  oak([655,1139], [655, 1144, 1.58, 25.9], { s: 'cape', c: 'g', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.5, { nd: 1 }), yd: 0 }),
]);
export const SEAST = oaks('South East Street', [0,1], [1128,1158], [
  oak([675,1142], [685, 1142, 0.04, 1.1, 1144.3, 0.88], { s: 'gf2', c: 'w', rc: 'g', orn: 'one', p: { a: -.5, b: .5, post: 'rd' }, y: 'r', yw: 12 }),
]);
export const NEWB = oaks('New Bern Avenue', [1,0], [515,565], [
  oak([4746,503], [4744, 500, -2.12, 20.4], { s: 'cape', c: 'ob', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 3, dr: .36, x: gar(-.14, 4.4, { nd: 1 }), yd: 0 }),
  office([540,1039], [539, 1060, 1.61], 44, 0xc2bcae, { m: M.concrete, h: 6.8, x: { own: 1 }, bays: [{ w: 17, h: 6.8, c: 0xc2bcae, m: M.concrete, dep: 3, up: [{ y: 1, w: 6.6, h: 1.5, n: 2, nx: 5, ny: 1, f: K, sill: 0 }, { y: 4.2, w: 6.6, h: 1.4, n: 2, nx: 5, ny: 1, f: K, sill: 0 }], cap: coping(0xa9a497) }, { w: 10, h: 7.4, c: 0xb1a999, m: M.concrete, dep: 3, shop: { h: 3.1, k: 'lobby', f: K, n: 5, door: [2, 3] }, sign: [over('United States Post Office', 7.4, { y: 5.2, h: .8, fg: '#24407a' })], cap: coping(0xa9a497), add(k, b) { k.box(b.um - 3.4, b.um + 3.4, b.y + 3.3, b.y + 3.65, 0, 2.2, 0x8f897b, M.concrete); } }, { w: 17, h: 6.8, c: 0xc2bcae, m: M.concrete, dep: 3, up: [{ y: 1, w: 6.6, h: 1.5, n: 2, nx: 5, ny: 1, f: K, sill: 0 }, { y: 4.2, w: 6.6, h: 1.4, n: 2, nx: 5, ny: 1, f: K, sill: 0 }], cap: coping(0xa9a497) }] }),
]);
