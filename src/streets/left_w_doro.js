// Dorothea Drive and Effie Way below Western Boulevard: old cottages on raised porches between tall narrow homes of the 2010s.
// Homes with a street photo are matched to it; the rest go by year, size and neighbors. No names, no house numbers.
import { home, street, shed, up2, both, W, M } from './left_w_parts.js';
const S = street('Dorothea Drive', [1,0], [-1100,-755], [
  home([-1069.4,2061.3], [-1068.3,2057.4,-1.28,15.9,NaN,1], { s: 'bun', c: 'w', rc: 'g', d: 'h1', p: { eng: 1, post: 'sq' }, ch: 'C.2', cc: 'rb', y: 's' }),
  shed([-1070.6,2086.3], [-1069.4,2082.5,-1.27,26], { c: 'tn', rc: 'b', d: 'barn', dc: 0x7a5c45 }),
  home([-889.1,2059.6], [-889.6,2063.6,1.71,8.6,NaN,1], { s: 'bun', r: 'front', c: 'cr', rc: 'g', d: '', orn: 'vent', fy: 1.5, p: { post: 'sq' }, ch: 'C.2', cc: 'rb' }),
  home([-876.6,2067.3], [-876.8,2071.3,1.61,2.3,NaN,1], { s: 'col', r: 'front', c: 'g', rc: 'k', sh: 0, n: 2, fl: 2, fy: 1.2, orn: 'vent', p: { post: 'sq' }, dr: .2, ch: 'R', cc: 'gd' }),
  home([-868.5,2067.9], [-868.6,2071.8,1.59,2.4,NaN,1], { s: 'col', r: 'front', c: 'db2', rc: 'm', sh: 0, n: 2, fl: 2, fy: 1.2, orn: 'one', p: { post: 'sq' }, dr: -.2, ch: '' }),
  home([-860,2066.9], [-860.1,2070.8,1.59,3.9,NaN,1], { s: 'col', r: 'front', c: 'gg', rc: 'k', sh: 0, n: 2, fl: 2, fy: 1.5, orn: 'tri', p: { post: 'tn' }, dr: .2, ch: '' }),
  home([-852.6,2068.2], [-852.6,2072.2,1.59,2.9,NaN,1], { s: 'bun', r: 'front', c: 'w', rc: 'l', d: '', orn: 'vent', fy: 1.3, p: { post: 'tn' }, ch: 'C.2', cc: 'rb' }),
  home([-844.3,2068.5], [-844.2,2072.5,1.56,2.8,NaN,1], { s: 'bun', r: 'side', c: 'g', rc: 'k', d: '', g: [[0, .6, 'vent', 0]], fy: 1.1, p: { post: 'sq' }, ch: 'C-.2', cc: 'rb' }),
  home([-835.9,2068.7], [-835.9,2072.7,1.58,2.8,NaN,1], { s: 'col', r: 'front', c: 'w', rc: 'k', sh: 0, n: 2, fl: 2, fy: .9, orn: 'one', p: { post: 'sq', a: -.5, b: .1 }, dr: -.2, ch: '' }),
  home([-826.7,2067.2], [-826.8,2071.2,1.59,4.6,NaN,1], { s: 'col', r: 'side', c: 'pk', rc: 'k', sh: 0, n: 3, fl: 3, fh: 2.8, d: 'g1', p: { post: 'sq' }, dr: .2, ch: '' }),
  home([-838.9,2096.2], [-838.8,2092.2,-1.55,3.4,NaN,1], { s: 'col', r: 'front', c: 'ch', rc: 'd', sh: 0, n: 2, fl: 3, fh: 2.75, orn: 'one', p: { post: 'sq' }, dr: .2, ch: '' }),
  home([-830.7,2094.6], [-830.6,2090.7,-1.55,1.7,NaN,1], { s: 'col', r: 'front', c: 'jl', c2: 'w', rc: 'k', sh: 0, n: 2, fl: 3, fh: 2.75, orn: 'one', p: { post: 'sq' }, dr: -.2, ch: '' }),
  home([-772.3,2096], [-772.2,2092,-1.55,1.8,NaN,1], { s: 'ran', r: 'side', c: 'w', rc: 'g', sh: 1, n: 3, p: { post: 'sq', d: 1.8 }, ch: 'C0', cc: 'rb', y: 's', yw: 12 }),
]);
export const { CFG, SPOTS, ROWS, EXTRAS } = S;
export const EFFIE = street('Effie Way', [0,1], [2080,2140], [
  home([-902.3,2120.8], [-902.2,2116.8,-1.54,3.9,NaN,1], { s: 'col', r: 'front', c: 'sl', rc: 'k', sh: 0, n: 2, fl: 3, fh: 2.8, orn: 'vent', p: { post: 'sq' }, dr: .2, ch: '', x: up2({ d: 1.8 }) }),
  home([-821.5,2098.4], [-817.5,2098.5,0.03,1,NaN,1], { s: 'col', r: 'side', c: 'nv', rc: 'k', sh: 0, n: 4, fl: 3, fh: 2.75, g: [[-.22, .45, 'one', 0]], p: { post: 'sq', d: 1.6 }, dr: .15, ch: '', x: up2({ d: 1.6 }) }),
  home([-819.2,2123.1], [-819,2119.2,-1.54,1,NaN,1], { s: 'col', r: 'front', c: 'lb', rc: 'g', sh: 0, n: 2, fl: 2, orn: 'vent', p: { post: 'sq', d: 1.6 }, dr: -.2, ch: '', x: up2({ d: 1.6 }) }),
]);
