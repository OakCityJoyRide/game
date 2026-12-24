// Park Drive and Groveland Avenue at the edge of Cameron Park, the Oberlin Road back lots, and the old church on Enterprise Street that became a house.
// Homes with a street photo are matched to it; most of Park Drive is behind trees and goes by year, size and neighbors. No names, no house numbers.
import { home, street, shed, up2, W, M } from './left_w_parts.js';
const S = street('Park Drive', [1,0], [-1935,-1770], [
  home([-1912.1,255.2], [-1912.1,251.2,-1.57,22.5,NaN,1], { s: 'col', c: 'w', rc: 'g', n: 5, sh: 1, grp: 1, ch: 'LR', cc: 'rb', y: 's' }),
  home([-1882,248.6], [-1881.9,244.7,-1.55,17,NaN,1], { s: 'sq', c: 'gg', rc: 'k', n: 3, p: { post: 'brick' }, d: 'h1', ch: 'C.25', cc: 'rb', y: 'b' }),
  home([-1868.7,199.3], [-1868.6,203.3,1.55,12.6,NaN,1], { s: 'col', c: 'cr', rc: 'g', n: 5, sh: 0x2f5a48, e: 'arch', ch: 'R', cc: 'rb', y: 's' }),
  home([-1848.1,199.6], [-1848,203.6,1.54,11.7,NaN,1], { s: 'sq', c: 'sl', rc: 'k', n: 2, p: { post: 'sq' }, d: 'h1', ch: 'C-.25', cc: 'rb', y: 's' }),
  home([-1839.6,240.3], [-1839.7,236.3,-1.58,10.1,NaN,1], { s: 'col', c: 'mb', rc: 'm', n: 5, sh: 1, e: 'ped', ch: 'R', cc: 'rb', y: 's' }),
  home([-1830.8,199.4], [-1830.7,203.4,1.53,11.4,NaN,1], { s: 'geo', c: 'db', rc: 'g', n: 4, sh: 1, e: 'flat', ch: 'L', y: 'b' }),
  home([-1809,237.3], [-1809.2,233.3,-1.61,7.9,NaN,1], { s: 'bun', c: 'bs', rc: 'k', n: 2, p: { eng: 1, post: 'brick', pb: 'db' }, d: 's.45', ch: 'R', cc: 'db', y: 'r' }),
  home([-1792.8,239.1], [-1793,235.2,-1.6,10.4,NaN,1], { s: 'sq', c: 'bb', rc: 'b', n: 4, pr: 0, p: { post: 'sq' }, d: 'h1', ch: 'R', y: 's' }),
]);
export const { CFG, SPOTS, ROWS, EXTRAS } = S;
export const GROVE = street('Groveland Avenue', [0,1], [225,325], [
  home([-1838.2,261.8], [-1842.2,261.8,3.14,14.8,NaN,1], { s: 'dut', c: 'w', rc: 'g', n: 5, sh: 0x3f5a68, ch: 'R', cc: 'rb', y: 's' }),
  home([-1820.4,298.9], [-1822.3,298.2,-2.78,26,NaN,1], { s: 'sq', c: 'yg', rc: 'k', n: 3, pr: 0, p: { post: 'rd' }, d: 'h1', ch: 'C.2', cc: 'rb', y: 'h' }),
  shed([-1820.5,268.7], [-1824.5,268.7,-3.13,26], { c: 'w', rc: 'g', d: 'roll', dn: 1, h: 4.6, up: 1 }),
  shed([-1794.5,283.9], [-1791,285.7,0.49,26], { c: 'cr', rc: 'k', d: 'roll', dn: 2, h: 2.9, up: 1 }),
]);
export const OBERLIN = street('Oberlin Road', [0,1], [235,325], [
  home([-1995.8,284.4], [-1991.8,284.3,-0.02,26,NaN,1], { s: 'bun', c: 'w', rc: 'k', n: 3, p: { post: 'rd' }, d: 'g1', ch: 'C.2', cc: 'rb' }),
  home([-1987,270.4], [-1983,270.3,-0.02,20.9,NaN,1], { s: 'col', r: 'front', c: 'jl', rc: 'k', sh: 0, n: 3, fl: 2, orn: 'vent', p: { post: 'sq' }, dr: .2, ch: '', x: up2({ d: 2 }) }),
  shed([-1985.5,295.4], [-1981.5,295.6,0.05,26], { c: 'jl', rc: 'k', d: 'roll', dn: 2, h: 2.9, up: 1 }),
  shed([-1940.1,266.5], [-1944.1,266.5,3.14,1.8], { c: 'cr', rc: 'l', d: 'roll', dn: 3, h: 2.9, r: 'side' }),
]);
export const ENTER = street('Enterprise Street', [0,1], [265,320], [
  home([-2153.2,291.4], [-2157.2,291.4,-3.14,7.9,NaN,1], { s: 'col', c: 'w', rc: 'b', r: 'hip', n: 4, sh: 0, fh: 3.5, p: { post: 'rd', d: 3, n: 5 }, d: 'g3', ch: '', y: 's', stc: 0xc9c4b8, stm: M.concrete }),
]);
