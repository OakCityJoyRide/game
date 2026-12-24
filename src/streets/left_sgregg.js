// Gregg Street, Dorothy Sanders Way and Spaulding Street. Homes with a street photo are matched to it; the rest follow the city's record of year, size and wall. No names, no house numbers.
import { home, street } from './house_parts.js';
import { patio } from './left_sparts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Gregg Street', [0,1], [2490,2670], [
  home([1228,2514], [1221, 2511, -3.1, 8.5, 2512.8, 0.97], { s: 'ran', c: 'tb', rc: 'g', d: '', n: 4, sh: 0, ch: '', r: 'hip', e: 'flat', bl: 0, dc: 0xd8a83a, y: 's' }),
  home([1224,2539], [1219, 2539, -3.1, 8.3], { s: 'cft', fl: 3, c: 'Swb', rc: 'k', t: 0x2b2e33, n: 3, sh: 0, e: 'flat', bl: 0, ch: '', dc: 0xa8322a, orn: 0, pitch: .9, p: 0, sb: 1, sun: 0 }),
  home([1223,2586], [1217, 2586, -3.08, 7.8], { s: 'cape', c: 'w', rc: 'g', d: '', n: 4, sh: 1, ch: 'L', pitch: .5, e: 'flat', bl: 0 }),
  home([1231,2602], [1220, 2600, -3.09, 11.3], { s: 'cft', fl: 2, c: 'ch', rc: 'k', t: 0xf3f2ea, n: 3, sh: 0, e: 'flat', bl: 0, ch: '', dc: 0xc87a3a, orn: 0, pitch: .9, p: 0, sb: 1, sun: 0, yd: 0 }),
  home([1219,2617], [1215, 2617, -3.12, 7.6, 2616.5, 1], { s: 'cape', c: 'gg', rc: 'g', d: 'g2', n: 4, sh: 1, ch: 'R', pitch: .85, e: 'none', x: patio(-.2, .2, 2, 0xf4f3ee, 2), y: 'p' }),
  home([1223,2632], [1215, 2632, -3.09, 7.7, 2631.3, 1], { s: 'cft', fl: 2, orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq', rail: 0 }, pitch: .95, c: 'Sbb', rc: 'd', t: 0x2b2e33, sh: 0, ch: '', dc: 0x2b2f33, y: 'k', sb: 1, sun: 0 }),
  home([1221,2646], [1213, 2646, -3.1, 6.3, 2645.4, 1], { s: 'ran', c: 'Swp', rc: 'g', d: '', n: 4, sh: 1, ch: 'L', pitch: .5, r: 'side', e: 'flat', bl: 0, y: 's' }),
  home([1178,2582], [1185, 2582, 0.01, 8.7], { s: 'ran', c: 'db', rc: 'k', d: '', n: 5, sh: 0, ch: 'C.2', r: 'hip', p: { a: -.5, b: .1, post: 'tn' } }),
  home([1176,2632], [1183, 2632, 0.04, 8.8], { s: 'ran', c: 'Spk', rc: 'g', d: '', n: 4, sh: 0x5a2c30, ch: 'L', pitch: .5, r: 'side', e: 'flat', bl: 0 }),
  home([1182,2644], [1191, 2644, 0.05, 0.5], { s: 'cft', c: 'cr', rc: 'b', orn: 'tri', n: 2, p: { a: -.5, b: .15, post: 'brick', g: [0, .95, 1.1, 0] }, ch: 'C.3' }),
]);
export const SANDERS = street('Dorothy Sanders Way', [1,0], [1410,1520], [
  home([1433,2634], [1433, 2626, -1.56, 6.7, 1434.3, 1], { s: 'col', fl: 1.5, n: 3, sh: 0x33445c, c: 'ob', rc: 'g', p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x3a6a5a, g: [[-.24, .42, 'one', 0]], c2: 'cr', y: 'p' }),
  home([1455,2644], [1456, 2637, -1.41, 10.5], { s: 'col', fl: 2, n: 3, sh: 0, c: 'tb', rc: 'k', p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x2b2f33, c2: 'Ste' }),
  home([1473,2654], [1472, 2643, -1.61, 12.3, 1474, 1.01], { s: 'bun', d: 's.5', p: { eng: 1, post: 'brick', pb: 'rb' }, c: 'w', rc: 'g', t: 0xf3f2ea, sh: 0, ch: '', dc: 0xd8a83a, y: 'k' }),
  home([1493,2646], [1488, 2641, -2.19, 15.2], { s: 'cft', fl: 2, orn: 'truss', n: 2, p: { a: -.5, b: .5, post: 'brick', pb: 'w' }, pitch: .72, c: 'Ssb', rc: 'b', t: 0xf3f2ea, sh: 0, ch: '', dc: 0x35506a }),
  home([1498,2608], [1492, 2612, 2.6, 14.3], { s: 'col', fl: 2, n: 3, sh: 1, c: 'tb', rc: 'k', p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', pitch: .72, dc: 0x3a6a5a, g: [[.24, .42, 'one', 0]], c2: 'Ssg' }),
  home([1499,2627], [1492, 2626, -3.03, 11.4], { s: 'sq', fl: 1, c: 'rb', rc: 'b', d: 'h1', n: 3, pr: 0, p: { a: -.5, b: .5, post: 'brick' }, ch: 'C.15' }),
  home([1463,2596], [1462, 2604, 1.67, 7], { s: 'col', fl: 2, n: 3, g: [[.24, .42, 'truss', .5]], p: { a: -.5, b: .02, post: 'brick', pb: 'w' }, c: 'cr', rc: 'k', t: 0xf3f2ea, sh: 0, ch: '', dc: 0x2b2f33 }),
  home([1482,2594], [1479, 2603, 1.79, 12.3], { s: 'cft', fl: 2, orn: 'tri', n: 2, p: { a: -.5, b: .5, post: 'brick', pb: 'st' }, pitch: .72, c: 'w', rc: 'b', t: 0xf3f2ea, sh: 0, ch: '', dc: 0xd8a83a }),
]);
export const SPAULDING = street('Spaulding Street', [1,0], [1230,1320], [
  home([1296,2636], [1289, 2634, -3.05, 5.3], { s: 'col', fl: 1.5, n: 3, sh: 1, c: 'cr', rc: 'b', p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', pitch: .72, dc: 0xf0eee6, d: 'g2' }),
  home([1298,2621], [1292, 2621, 3.14, 7.7], { s: 'ran', c: 'Srd', rc: 'g', d: '', n: 4, sh: 0, ch: 'L', pitch: .5, r: 'side', e: 'flat', bl: 0, dc: 0x35506a }),
  home([1253,2634], [1263, 2635, 0.04, 4.7], { s: 'col', fl: 2, n: 3, g: [[.24, .44, 0, .5]], p: { a: -.5, b: .02, post: 'sq', rail: 0 }, c: 'w', rc: 'd', t: 0x2b2e33, sh: 0, ch: '', dc: 0x2b2f33, sb: 1, sun: 0 }),
  home([1263,2617], [1267, 2617, 0.03, 2], { s: 'col', fl: 2, n: 3, g: [[.24, .42, 'truss', .5]], p: { a: -.5, b: .02, post: 'brick', pb: 'st' }, c: 'Swb', rc: 'k', t: 0xf3f2ea, sh: 0, ch: '', dc: 0x8a2f2a }),
  home([1274,2571], [1273, 2581, 1.62, 9.3], { s: 'col', fl: 2, n: 3, sh: 1, c: 'ob', rc: 'g', p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', pitch: .72, dc: 0xf0eee6, c2: 'cr' }),
]);
