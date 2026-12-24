// Worth Street, Ellington Street and Cape Avenue: the 1990s neighborhood of painted porch houses, and the old shotgun rows by Cape Avenue. Homes with a street photo are matched to it; the rest follow the city's record of year, size and wall. No names, no house numbers.
import { home, street } from './house_parts.js';
import { M } from './left_sparts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Worth Street', [1,0], [420,760], [
  home([440,2178], [441, 2170, -1.51, 1.1], { s: 'col', fl: 2, n: 3, sh: 1, c: 'rb', rc: 'k', p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x8a2f2a, g: [[-.24, .42, 'one', 0]], c2: 'Ste' }),
  home([453,2178], [453, 2173, -1.52, 3.7], { s: 'col', fl: 2, n: 3, sh: 0, c: 'Sbg', rc: 'b', p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', pitch: .72, dc: 0x5a3a28, yd: 0 }),
  home([465,2177], [465, 2171, -1.53, 1.9], { s: 'col', fl: 2, n: 3, sh: 0x33445c, c: 'cr', rc: 'k', p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x3a6a5a, g: [[-.24, .42, 'oval', 0]] }),
  home([519,2179], [518, 2173, -1.54, 2.6], { s: 'col', fl: 2, n: 3, sh: 1, c: 'w', rc: 'b', p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x5a3a28 }),
  home([702,2176], [703, 2168, -1.53, 8, 702.8, 1], { s: 'col', fl: 2, n: 3, g: [[.24, .42, 'truss', .5]], p: { a: -.5, b: .02, post: 'brick', pb: 'w' }, c: 'Ssg', rc: 'g', t: 0xf3f2ea, sh: 0, ch: '', dc: 0x3a6a5a, y: 's' }),
  home([712,2177], [712, 2169, -1.54, 8.4], { s: 'cft', fl: 1.5, c: 'cr', rc: 'g', orn: 'one', n: 2, pr: 0, p: { a: -.5, b: .5, post: 'tn', br: 'corner' }, ch: 'C.1', pitch: .85 }),
  home([441,2143], [441, 2150, 1.6, 3.6, 440.7, 1], { s: 'col', c: 'cr', rc: 'Stb', n: 3, sh: 0, p: { a: -.62, b: .5, post: 'pr' }, ch: '', y: 'h' }),
  home([453,2144], [452, 2150, 1.61, 3.6], { s: 'col', c: 'Sbg', rc: 'k', n: 3, sh: 0, g: [[.2, .6, 0, 0], [.27, .34, 'one', .5]], p: { a: -.5, b: .1, post: 'sq' }, ch: '', yd: 0 }),
  home([466,2143], [464, 2150, 1.64, 3.3], { s: 'col', c: 'Ssb', rc: 'b', n: 3, sh: 0, g: [[-.2, .6, 0, 0], [-.27, .34, 'one', .5]], p: { a: -.08, b: .5, post: 'sq' }, ch: '' }),
  home([478,2144], [478, 2149, 1.61, 5.2], { s: 'col', fl: 2, n: 3, sh: 1, c: 'Slm', rc: 'g', p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', pitch: .72, dc: 0x2b2f33, g: [[.24, .42, 'oval', 0]] }),
  home([490,2144], [489, 2151, 1.62, 3], { s: 'col', fl: 2, n: 3, sh: 0x33445c, c: 'Ssa', rc: 'k', p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', pitch: .72, dc: 0x8a2f2a }),
  home([502,2141], [499, 2151, 1.61, 3.3], { s: 'col', fl: 2, n: 3, sh: 0, c: 'tb', rc: 'g', p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', pitch: .72, dc: 0xf0eee6, g: [[-.24, .42, 'one', 0]], c2: 'w' }),
  home([515,2145], [514, 2151, 1.63, 4.2, 513.6, 1], { s: 'cft', fl: 2, orn: 0, n: 2, c: 'Smy', rc: 'b', p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', pitch: .72, dc: 0x2b2f33, y: 'p' }),
  home([710,2141], [710, 2148, 1.59, 0], { s: 'cft', c: 'w', rc: 'm', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'tn' }, ch: 'C.1', pitch: .85, dc: 0x8a2f2a }),
  home([721,2140], [720, 2148, 1.61, 0], { s: 'cft', c: 'Spp', rc: 'm', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'tn' }, ch: 'C.1', pitch: .85, dc: 0x35506a }),
  home([731,2139], [733, 2149, 1.62, 0], { s: 'cft', c: 'Smi', rc: 'm', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'tn' }, ch: 'C.1', pitch: .85, dc: 0x4a3a30 }),
]);
export const ELLINGTON = street('Ellington Street', [0,1], [2050,2410], [
  home([509,2073], [504, 2073, -3.11, 11.6, 2072.3, 1.04], { s: 'col', fl: 1.5, n: 3, sh: 0, c: 'Ste', rc: 'g', p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', pitch: .72, dc: 0xd8a83a, g: [[.24, .42, 'one', 0]], y: 'h' }),
  home([510,2090], [506, 2090, -3.1, 14.5], { s: 'col', fl: 1.5, n: 3, sh: 1, c: 'ob', rc: 'k', p: { a: -.02, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0xf0eee6, g: [[-.26, .44, 'one', .5]], c2: 'tn' }),
  home([508,2179], [503, 2179, -3.11, 2.1, 2178.7, 1.05], { s: 'col', fl: 2, n: 3, c: 'ob', rc: 'b', p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x8a2f2a, c2: 'y', y: 'p' }),
  home([514,2197], [504, 2197, -3.1, 3.7], { s: 'cft', fl: 2, c: 'tb', rc: 'k', t: 0x2b2e33, n: 3, sh: 0, e: 'flat', bl: 0, ch: '', dc: 0xa8322a, orn: 0, pitch: .9, p: 0, sb: 1, sun: 0 }),
  home([514,2213], [508, 2213, -3.05, 8.3, 2212, 1], { s: 'cft', fl: 2, orn: 'oval', n: 2, c: 'g', rc: 'b', p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x8a2f2a, y: 'p' }),
  home([509,2225], [501, 2223, -3.07, 1.7], { s: 'col', fl: 2, n: 3, sh: 0x33445c, c: 'rb', rc: 'g', p: { a: -.02, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x3a6a5a, g: [[-.26, .44, 'one', .5]], c2: 'cr' }),
  home([508,2240], [500, 2238, -3.11, 1.4, 2239.1, 0.98], { s: 'col', fl: 2, n: 3, sh: 1, c: 'Smy', rc: 'k', p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x5a3a28, y: 'p' }),
  home([478,2178], [482, 2178, 0.04, 4], { s: 'cft', fl: 2, orn: 0, n: 2, c: 'Sbg', rc: 'b', p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', pitch: .72, dc: 0x2b2f33 }),
  home([475,2197], [482, 2196, 0.05, 3.6], { s: 'col', fl: 1.5, n: 3, sh: 0x33445c, c: 'w', rc: 'k', p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', pitch: .72, dc: 0x8a2f2a, d: 'g2' }),
  home([473,2208], [479, 2208, 0.05, 5.5], { s: 'col', fl: 2, n: 3, c: 'tb', rc: 'b', p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', pitch: .72, dc: 0x3a6a5a, c2: 'tn' }),
  home([473,2224], [481, 2224, 0.04, 2.5], { s: 'sq', fl: 1, c: 'Smi', rc: 'g', d: '', n: 3, pr: 0, p: { a: -.5, b: .5, post: 'tn' }, ch: 'C.15' }),
  home([468,2352], [476, 2352, 0.05, 1.6], { s: 'cft', c: 'Ssg', rc: 'm', orn: 'oval', n: 2, pr: 0, p: { a: -.5, b: .5, post: 'tn' }, ch: 'C.1', pitch: .85, dc: 0x8a2f2a }),
  home([469,2363], [477, 2363, 0.04, 0.4], { s: 'bun', c: 'Sbg', rc: 'b', d: 'h1', p: { eng: 1, post: 'rd' }, ch: 'C.2' }),
  home([467,2376], [476, 2376, 0.04, 1.3], { s: 'cft', fl: 2, orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq', rail: 0 }, pitch: .95, c: 'Swb', rc: 'd', t: 0x2b2e33, sh: 0, ch: '', dc: 0xa8322a, sb: 1, sun: 0 }),
  home([468,2388], [475, 2388, 0.05, 1.9], { s: 'cape', c: 'Spp', rc: 'g', d: '', n: 3, sh: 0, p: { a: -.4, b: .4, post: 'brick', pb: 'wb', g: [0, 1, 1, 0] }, ch: 'R', pitch: .5 }),
]);
export const CAPE = street('Cape Avenue', [0,1], [2150,2300], [
  home([723,2271], [723, 2262, -1.54, 7.8], { s: 'col', fl: 2, c: 'Snv', rc: 'k', t: 0x2b2e33, n: 3, sh: 0, e: 'flat', bl: 0, ch: '', dc: 0xc87a3a, r: 'flat', c2: 'Swb', sb: 1, sun: 0 }),
  home([719,2178], [720, 2170, -1.5, 9.2], { s: 'cft', c: 'w', rc: 'g', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: 'C.1', pitch: .85, dc: 0x3a6a5a }),
  home([729,2178], [729, 2171, -1.53, 6.8], { s: 'cft', c: 'Smi', rc: 'm', orn: 'oval', n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: 'C.1', pitch: .85, dc: 0xd8a83a }),
  home([722,2202], [729, 2201, -0.01, 4.4], { s: 'bun', c: 'Spp', rc: 'b', d: 'g1', p: { eng: 1, post: 'sq' }, ch: 'L', yd: 0 }),
  home([722,2222], [727, 2222, 0.05, 4.5, 2223.2, 1], { s: 'cft', c: 'gg', rc: 'b', orn: 'truss', n: 2, p: { a: -.5, b: .15, post: 'brick', g: [0, .95, 1.1, 0] }, ch: 'C.3', y: 's' }),
  home([709,2229], [708, 2235, 1.62, 4.2], { s: 'bun', c: 'tn', rc: 'g', d: 'g1', p: { eng: 1, post: 'sq' }, ch: 'L' }),
]);
