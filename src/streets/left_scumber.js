// Cumberland, Hightower, Upchurch and Vardaman Streets, small brick houses of the 1950s and 1960s. Homes with a street photo are matched to it; the rest follow the city's record of year, size and wall. No names, no house numbers.
import { home, street } from './house_parts.js';
import { doors, patio } from './left_sparts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Cumberland Street', [0,1], [2270,2400], [
  home([1706,2315], [1699, 2314, -3.07, 7.8, 2312.7, 1], { s: 'ran', c: 'Srd', rc: 'Stb', d: '', n: 4, sh: 1, ch: '', pitch: .5, r: 'side', e: 'none', x: patio(-.2, .2, 2, 0xf4f3ee, 2), y: 's' }),
  home([1697,2334], [1693, 2334, -3.04, 3.1, 2333, 0.97], { s: 'ran', c: 'ob', rc: 'k', d: '', n: 4, sh: 0, ch: 'R', r: 'hip', p: { a: -.5, b: .1, post: 'tn' }, y: 'h' }),
  home([1694,2373], [1691, 2372, -3.06, 4.2], { s: 'cft', c: 'Ssg', rc: 'm', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'tn' }, ch: 'C.1', pitch: .85, dc: 0x5a3a28, yd: 0 }),
  home([1667,2290], [1671, 2291, 0.08, 7.2], { s: 'ran', c: 'rb', rc: 'Stb', d: '', n: 4, sh: 0, ch: '', r: 'hip', e: 'none', x: patio(-.2, .2, 2, 0xf4f3ee, 2), dc: 0x2b2f33 }),
  home([1665,2305], [1669, 2306, 0.11, 7.7, 2307.5, 1], { s: 'ran', c: 'Swp', rc: 'k', d: '', n: 4, sh: 1, ch: 'L', pitch: .5, r: 'side', e: 'hood', y: 'h' }),
  home([1664,2322], [1668, 2323, 0.09, 6.9], { s: 'ran', c: 'Srd', rc: 'Stb', d: '', n: 4, sh: 0, ch: 'C.2', r: 'hip', p: { a: -.2, b: .2, post: 'sq', g: [0, 1, 1, 0] } }),
  home([1658,2336], [1664, 2336, 0.09, 10.2], { s: 'col', fl: 2, n: 3, sh: 0x33445c, c: 'ob', rc: 'k', p: { a: -.02, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x8a2f2a, g: [[-.26, .44, 'one', .5]], c2: 'Sbg' }),
  home([1661,2362], [1665, 2362, 0.09, 6.8, 2364.3, 0.97], { s: 'ran', c: 'bb', rc: 'g', d: '', n: 5, sh: 1, ch: 'L', pitch: .5, r: 'side', p: { a: -.2, b: .2, post: 'sq', g: [0, 1, 1, 0] }, dc: 0x2b2f33, y: 's' }),
  home([1652,2377], [1660, 2377, 0.09, 10.7], { s: 'cft', fl: 2, orn: 'pair', n: 2, p: { a: -.5, b: .5, post: 'brick', pb: 'w' }, pitch: .72, c: 'ch', rc: 'k', t: 0xf3f2ea, sh: 0, ch: '', dc: 0x35506a, yd: 0 }),
]);
export const HIGHTOWER = street('Hightower Street', [1,0], [1580,1820], [
  home([1603,2270], [1603, 2266, -1.5, 0], { s: 'ran', c: 'db', rc: 'Stb', d: '', n: 5, sh: 0, ch: '', pitch: .5, r: 'side', p: { a: -.5, b: .1, post: 'tn' }, dc: 0xf0eee6 }),
  home([1639,2282], [1640, 2276, -1.48, 7.2], { s: 'col', fl: 2, n: 3, sh: 0x33445c, c: 'ob', rc: 'b', p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x3a6a5a, c2: 'Ste' }),
  home([1665,2276], [1665, 2272, -1.49, 1.7], { s: 'ran', c: 'rb', rc: 'Stb', d: '', n: 4, sh: 0, ch: 'L', pitch: .5, r: 'side', p: { a: -.5, b: .1, post: 'tn' }, dc: 0x2b2f33 }),
  home([1605,2246], [1603, 2251, 1.67, 0], { s: 'ran', c: 'Spk', rc: 'g', d: '', n: 4, sh: 1, ch: 'R', r: 'hip', e: 'none', x: patio(-.2, .2, 2, 0xf4f3ee, 2), dc: 0xf0eee6 }),
  home([1629,2241], [1629, 2247, 1.65, 5.2], { s: 'col', fl: 2, n: 3, sh: 0, c: 'ob', rc: 'k', p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x35506a, c2: 'Spb' }),
  home([1643,2243], [1643, 2247, 1.68, 6.5], { s: 'col', fl: 2, n: 3, g: [[.24, .42, 'truss', .5]], p: { a: -.5, b: .02, post: 'brick', pb: 'rb' }, c: 'cr', rc: 'b', t: 0xf3f2ea, sh: 0, ch: '', dc: 0x5a3a28 }),
  home([1669,2253], [1670, 2258, 1.66, 0], { s: 'ran', c: 'w', rc: 'g', d: '', n: 5, sh: 0x5a2c30, ch: 'R', r: 'hip', p: { a: -.5, b: .1, post: 'tn' }, dc: 0xf0eee6 }),
  home([1793,2261], [1792, 2265, 1.67, 0.3], { s: 'ran', c: 'Spb', rc: 'b', d: '', n: 4, sh: 0, ch: 'C.2', pitch: .5, r: 'side', e: 'none', x: patio(-.2, .2, 2, 0xf4f3ee, 2), dc: 0x8a2f2a }),
]);
export const UPCHURCH = street('Upchurch Street', [1,0], [1680,1800], [
  home([1707,2373], [1708, 2367, -1.48, 6.8], { s: 'ran', c: 'tb', rc: 'g', d: '', n: 5, sh: 0, ch: 'R', pitch: .5, r: 'side', p: { a: -.2, b: .2, post: 'sq', g: [0, 1, 1, 0] } }),
  home([1723,2375], [1723, 2371, -1.53, 9.7], { s: 'ran', c: 'Spk', rc: 'k', d: '', n: 5, sh: 1, ch: 'L', r: 'hip', p: { a: -.5, b: .1, post: 'tn' }, dc: 0x2b2f33 }),
  home([1750,2377], [1750, 2372, -1.45, 7.9], { s: 'ran', r: 'side', c: 'rb', rc: 'k', n: 9, sh: 0, e: 'none', dr: -.055, ch: '', x: doors([-.39, .055, .39], [0x7a3028, 0x35506a, 0x4a3a30]), pitch: .5 }),
  home([1778,2379], [1778, 2375, -1.48, 7.6, 1779.6, 0.99], { s: 'col', fl: 3, c: 'ch', rc: 'k', t: 0x2b2e33, n: 3, sh: 0, e: 'flat', bl: 0, ch: '', dc: 0xc87a3a, r: 'flat', c2: 'Swb', y: 'h', sb: 1, sun: 0 }),
  home([1714,2335], [1714, 2340, 1.67, 4.8], { s: 'ran', c: 'Sbg', rc: 'g', d: '', n: 5, sh: 0x5a2c30, ch: 'L', r: 'hip', e: 'flat', bl: 0, dc: 0x5a3a28, yd: 0 }),
  home([1732,2336], [1731, 2341, 1.65, 5.8], { s: 'cft', fl: 2, c: 'Swb', rc: 'k', t: 0x2b2e33, n: 3, sh: 0, e: 'flat', bl: 0, ch: '', dc: 0xa8322a, orn: 0, pitch: .9, p: 0, sb: 1, sun: 0 }),
  home([1757,2332], [1756, 2337, 1.66, 12.3], { s: 'ran', r: 'side', c: 'tb', rc: 'b', n: 8, sh: 0, e: 'none', dr: -.062, ch: '', x: doors([-.435, .435, .065], [0x4a3a30, 0x35506a]), pitch: .5 }),
]);
export const VARDAMAN = street('Vardaman Street', [0,1], [2200,2270], [
  home([1793,2224], [1797, 2224, 0.08, 8.2], { s: 'ran', c: 'rb', rc: 'g', d: '', n: 4, sh: 0, ch: 'R', r: 'hip', p: { a: -.2, b: .2, post: 'sq', g: [0, 1, 1, 0] }, dc: 0x35506a }),
  home([1794,2236], [1798, 2237, 0.07, 7.1, 2237.5, 1], { s: 'ran', c: 'db', rc: 'Stb', d: '', n: 4, sh: 1, ch: 'C.2', pitch: .5, r: 'side', e: 'flat', bl: 0, y: 'h' }),
  home([1794,2248], [1799, 2249, 0.07, 6.7], { s: 'ran', c: 'tn', rc: 'k', d: '', n: 4, sh: 0x5a2c30, ch: 'R', r: 'hip', p: { a: -.2, b: .2, post: 'sq', g: [0, 1, 1, 0] }, dc: 0xd8a83a }),
]);
