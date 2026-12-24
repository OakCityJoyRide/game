// Fuller Street and Curfman Street off Lake Wheeler Road, the South Saunders rear lots, and the last mill cottages by Maywood, Summit and Thompson in Caraleigh.
// Homes with a street photo are matched to it; the rest go by year, size and neighbors. No names, no house numbers.
import { home, street, shed, W, M } from './left_w_parts.js';
const ramp = (k, e) => { const z = e.zf + 2.6, u0 = e.U(-.5), u1 = e.U(.35); for (let i = 0; i < 6; i++) { const a = u0 + (u1 - u0) * i / 6, b = u0 + (u1 - u0) * (i + 1) / 6, y = e.y - .1 - (5 - i) * .11; k.box(a, b, y - .6, y, z, z + 1.2, 0x9a7a55, M.wood); k.box(a, a + .08, y, y + .95, z + 1.12, z + 1.2, 0x9a7a55); k.box(a, b, y + .85, y + .95, z + 1.12, z + 1.2, 0x9a7a55); } };
const stripes = (c) => (k, e) => { for (const q of [-.3, .3]) k.awn(e.U(q) - 1.5, e.U(q) + 1.5, e.y + 2.35, { c, c2: 0xf1efe8, d: 1.1, h: .6 }); };
const S = street('Fuller Street', [0,1], [2575,2715], [
  home([-1063.2,2552.5], [-1065.6,2549.3,-2.23,8.2,NaN,1], { s: 'cft', r: 'front', c: 'rb', gc: 'w', rc: 'g', orn: 'vent', p: { post: 'sq' }, dr: .1, ch: 'R', y: 's' }),
  home([-1048.9,2630.8], [-1045.4,2628.8,-0.5,6.1,NaN,1], { s: 'ran', r: 'side', c: 'g', rc: 'g', sh: 0, n: 4, p: { a: -.2, b: .2, post: 'sq', d: 1.6 }, ch: '', x: ramp }),
  home([-1035.9,2585], [-1039,2587.5,2.47,14,NaN,1], { s: 'ran', r: 'side', c: 'cr', rc: 'k', sh: 1, n: 3, e: 'hood', ch: 'C.2', cc: 'rb' }),
  home([-1028,2667.1], [-1030.5,2664,-2.25,10.6,NaN,1], { s: 'bun', r: 'side', c: 'gg', rc: 'k', d: '', p: { a: -.25, b: .25, post: 'sq', d: 1.8 }, ch: 'R', cc: 'rb' }),
  home([-1010.5,2604], [-1013.9,2606,2.6,21.5,NaN,1], { s: 'ran', r: 'hip', c: 'tr', rc: 'b', sh: 1, n: 5, p: { a: -.15, b: .25, post: 'sq', d: 1.6 }, dr: .05, ch: 'C.2', y: 's' }),
  home([-1003.2,2697.7], [-1000,2695.3,-0.65,13.4,NaN,1], { s: 'cape', c: 'w', rc: 'k', sh: 1, n: 4, d: '', e: 'hood', ch: 'L', cc: 'rb' }),
  shed([-988.7,2643.8], [-991.9,2646.2,2.49,12.7], { c: 'wb', rc: 'l', d: 'roll', dn: 2, dc: 0x5a6a62, h: 3.9, r: 'front', rise: 1.2 }),
  home([-977.5,2657.2], [-980.5,2659.9,2.42,12.7,NaN,1], { s: 'ran', r: 'front', c: 'w', rc: 'g', sh: 0, n: 2, fh: 3.3, orn: 'vent', e: 'hood', ch: '', x: stripes(0x2f4a3c) }),
  home([-947.8,2641.9], [-951,2644.3,2.51,26,NaN,1], { s: 'col', r: 'side', c: 'w', rc: 'g', sh: 0, n: 5, fl: 2, e: 'hood', ch: '', x: stripes(0x2b2f33) }),
]);
export const { CFG, SPOTS, ROWS, EXTRAS } = S;
export const SAUNDERS = street('South Saunders Street', [0,1], [2480,2560], [
  shed([-780.4,2511.9], [-783.1,2509,-2.33,13.5], { c: 'rb', rc: 'g', d: 'roll', h: 2.7 }),
  home([-769.9,2528.3], [-772.9,2531,2.4,26,NaN,1], { s: 'ran', c: 'tr', rc: 'g', sh: 1, n: 4, e: 'hood', ch: 'C.2' }),
  shed([-759.9,2524.1], [-761.5,2525.3,2.52,26], { c: 'w', rc: 'l', d: 'man', h: 2.4 }),
]);
export const CARALEIGH = street('Summit Avenue', [1,0], [-840,-740], [
  home([-929,3260.3], [-929.2,3256.3,-1.62,11.5,NaN,1], { s: 'cape', c: 'w', rc: 'k', sh: 0, n: 3, d: '', p: { a: -.32, b: .32, post: 'sq', d: 1.9 }, ch: 'C.2', cc: 'rb' }),
  home([-796.4,3139.4], [-796.3,3135.4,-1.55,5.9,NaN,1], { s: 'vic', fl: 1, r: 'side', c: 'cr', rc: 'l', n: 4, g: [[-.28, .36, 'vent', .4]], p: { a: -.08, b: .5, post: 'tn' }, dr: .15, ch: 'C.1', cc: 'rb', y: 's' }),
  home([-768.4,3092.2], [-768.6,3096.2,1.61,22.2,NaN,1], { s: 'ran', r: 'hip', pitch: .9, c: 'w', rc: 'g', sh: 0, n: 2, p: { post: 'sq', d: 1.5 }, ch: '' }),
  home([-913.8,3473.2], [-917.8,3473.1,-3.11,26,NaN,1], { s: 'ran', r: 'hip', pitch: .95, c: 'y', rc: 'g', sh: 0, n: 3, p: { post: 'sq', d: 2.2 }, ch: 'C.2', cc: 'rb' }),
  shed([-908,3455.7], [-912,3455.7,-3.14,26], { c: 'g', rc: 'l', d: 'barn', h: 2.9 }),
  shed([-882.6,3737.5], [-878.6,3737.4,-0.01,26], { c: 'gb', rc: 'm', d: 'roll', h: 3.2, r: 'lean' }),
]);
