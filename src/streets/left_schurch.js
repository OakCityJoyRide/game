// Church Street and Tipton Street. Homes with a street photo are matched to it; the rest follow the city's record of year, size and wall. No names, no house numbers.
import { home, street } from './house_parts.js';
import { gdoor, patio } from './left_sparts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Church Street', [0,1], [1970,2190], [
  home([1315,1992], [1308, 1992, -3.08, 5.8], { s: 'ran', r: 'side', c: 'w', rc: 'Stb', n: 4, sh: 0, g: [[-.24, .42, 0, 0]], p: { a: -.45, b: -.02, post: 'sq', rail: 0 }, ch: 'C.2', pitch: .5 }),
  home([1319,2010], [1309, 2008, -3.11, 8.3], { s: 'cft', fl: 2, c: 'w', rc: 'k', t: 0x2b2e33, orn: 0, n: 2, p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .8, sb: 1, sun: 0 }),
  home([1313,2024], [1307, 2024, -3.08, 6.4, 2023.3, 1], { s: 'cft', c: 'w', rc: 'g', orn: 'one', n: 2, pr: 0, sh: 0x5a2c30, p: 0, e: 'hood', ch: '', y: 'p', fy: .9, pitch: .85 }),
  home([1310,2040], [1304, 2040, -3.11, 4.1, 2037.3, 1], { s: 'bun', c: 'Spp', rc: 'g', d: '', n: 3, p: { a: -.5, b: .5, post: 'rd', rail: 0 }, ch: 'C.2', y: 'r', pitch: .75 }),
  home([1310,2057], [1303, 2057, -3.11, 4], { s: 'cape', c: 'g', rc: 'k', d: '', n: 3, sh: 0, p: { a: -.22, b: .22, post: 'sq', g: [0, 1, 1.1, 0] }, ch: '', pitch: .5 }),
  home([1308,2069], [1301, 2069, -3.11, 2.5], { s: 'cft', c: 'Smi', rc: 'm', orn: 0, n: 2, p: { a: -.5, b: .5, post: 'sq' }, t: 0x5a8268, ch: 'C.2', pitch: .7, sb: 1, sun: 0, yd: 0 }),
  home([1306,2085], [1302, 2085, -3.06, 3.6], { s: 'bun', c: 'Sgo', rc: 'Sbr', d: '', n: 3, p: { eng: 1, post: 'sq' }, ch: 'C.2', d2: 0, yd: 0 }),
  home([1309,2102], [1300, 2101, -3.13, 2.7], { s: 'cape', c: 'w', rc: 'b', d: '', n: 4, sh: 0, p: { a: -.5, b: .5, post: 'tn', br: 'lace' }, ch: 'C.2', pitch: .8 }),
  home([1306,2117], [1301, 2117, -3.11, 3.7, 2116.6, 1], { s: 'ran', r: 'side', c: 'tb', rc: 'k', n: 4, sh: 0, e: 'hood', ch: 'R', y: 'b', pitch: .5 }),
  home([1307,2133], [1300, 2133, 3.14, 3.3], { s: 'cft', fl: 2, c: 'Ssg', rc: 'k', orn: 'tri', n: 2, p: { a: -.5, b: .5, post: 'brick', pb: 'st' }, ch: '', pitch: .7 }),
  home([1310,2148], [1299, 2145, -3.11, 3.3], { s: 'cape', c: 'tn', rc: 'm', d: '', n: 4, sh: 0, p: { a: -.5, b: .5, post: 'sq' }, ch: 'C.2', pitch: .8 }),
  home([1305,2163], [1300, 2163, -3.08, 5.4], { s: 'ran', r: 'side', c: 'rb', rc: 'g', n: 4, e: 'hood', ch: '', pitch: .5 }),
]);
export const TIPTON = street('Tipton Street', [1,0], [1280,1660], [
  home([1301,2179], [1294, 2178, -3.11, 0], { s: 'cft', fl: 1.5, c: 'Snv', rc: 'k', orn: 'truss', n: 2, p: { a: -.5, b: .5, post: 'brick', pb: 'st' }, ch: '', t: 0xf3f2ea }),
  home([1517,2209], [1518, 2207, -1.49, 1.8], { s: 'col', r: 'hip', c: 'Slm', c2: 'tp', rc: 'k', t: 0xf3f2ea, n: 5, sh: 0, p: { a: -.5, b: .5, post: 'sq' }, ch: '', dc: 0xa8322a }),
  home([1518,2217], [1508, 2218, -3.09, 2.6], { s: 'col', r: 'hip', c: 'Slm', c2: 'tp', rc: 'k', t: 0xf3f2ea, n: 3, sh: 0, p: { a: -.5, b: .5, post: 'sq' }, ch: '', dc: 0xa8322a }),
  home([1545,2211], [1549, 2205, -1.51, 0], { s: 'col', fl: 2, n: 3, g: [[.24, .42, 'truss', .5]], p: { a: -.5, b: .02, post: 'brick', pb: 'w' }, c: 'Ssb', rc: 'g', t: 0xf3f2ea, sh: 0, ch: '', dc: 0x5a3a28, yd: 0 }),
  home([1567,2215], [1567, 2208, -1.53, 0], { s: 'col', fl: 2, n: 3, g: [[.24, .44, 0, .5]], p: { a: -.5, b: .02, post: 'sq', rail: 0 }, c: 'Swb', rc: 'd', t: 0x2b2e33, sh: 0, ch: '', dc: 0x2b2f33, sb: 1, sun: 0 }),
  home([1481,2215], [1488, 2215, 0.05, 2.1], { s: 'cft', c: 'w', rc: 'g', orn: 'oval', n: 2, p: { a: -.5, b: .5, post: 'sq', pb: 'w' }, fy: 1.3, ch: '', pitch: .75 }),
  home([1532,2186], [1532, 2188, 1.6, 1.2], { s: 'cape', c: 'w', rc: 'g', d: '', n: 3, sh: 0, r: 'side', e: 'none', ch: '', fy: .1, yd: 0, dr: .4, x: gdoor(-.2, 2.6) }),
  home([1566,2188], [1568, 2192, 1.59, 0.2], { s: 'ran', c: 'tn', rc: 'g', n: 5, sh: 0, e: 'none', ch: 'C.2', x: patio(-.16, .16, 1.8, 0xf4f3ee, 2) }),
  home([1639,2157], [1639, 2164, 1.65, 3.8], { s: 'ran', c: 'rb', rc: 'Stb', d: '', n: 3, sh: 1, ch: 'L', r: 'hip', p: { a: -.2, b: .2, post: 'sq', g: [0, 1, 1, 0] } }),
]);
