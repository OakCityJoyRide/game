// East Lee Street, old bungalows with new homes between them. Homes with a street photo are matched to it; the rest follow the city's record of year, size and wall. No names, no house numbers.
import { home, street } from './house_parts.js';
import { door2 } from './left_sparts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('East Lee Street', [1,0], [130,530], [
  home([155,2553], [155, 2544, -1.53, 0], { s: 'sq', fl: 1, c: 'Spp', rc: 'k', d: '', n: 3, pr: 0, p: { a: -.5, b: .5, post: 'tn' }, ch: 'C.15' }),
  home([208,2559], [208, 2549, -1.54, 1.1, 205.9, 1], { s: 'col', fl: 2, n: 3, g: [[.24, .44, 0, .5]], p: { a: -.5, b: .02, post: 'sq', rail: 0 }, c: 'Sgb', rc: 'd', t: 0x2b2e33, sh: 0, ch: '', dc: 0x33445c, y: 's', sb: 1, sun: 0 }),
  home([306,2558], [306, 2552, -1.52, 0], { s: 'cft', c: 'Sbg', rc: 'k', orn: 'truss', n: 2, p: { a: -.5, b: .15, post: 'brick', g: [0, .95, 1.1, 0] }, ch: 'C.3' }),
  home([316,2560], [317, 2552, -1.52, 0], { s: 'cft', c: 'gg', rc: 'g', orn: 'tri', n: 2, p: { a: -.5, b: .5, post: 'brick' }, ch: 'C.3' }),
  home([328,2562], [329, 2554, -1.54, 1], { s: 'cape', c: 'g', rc: 'b', d: '', n: 3, sh: 1, ch: 'L', pitch: .5, e: 'flat', bl: 0, dc: 0x35506a }),
  home([359,2561], [359, 2556, -1.49, 2.7], { s: 'cape', c: 'w', rc: 'g', d: '', n: 4, sh: 0, ch: 'C.2', pitch: .5, p: { a: -.5, b: .1, post: 'tn' } }),
  home([464,2567], [464, 2558, -1.51, 0.8], { s: 'col', fl: 2, c: 'Swb', rc: 'k', t: 0x2b2e33, n: 3, sh: 0, e: 'flat', bl: 0, ch: '', dc: 0xa8322a, r: 'flat', c2: 'Scb', sb: 1, sun: 0 }),
  home([476,2569], [477, 2559, -1.54, 1.3, 479, 1], { s: 'col', fl: 2, n: 3, g: [[-.24, .44, 0, .5]], p: { a: -.02, b: .5, post: 'sq', rail: 0 }, c: 'Sbb', rc: 'k', t: 0x2b2e33, sh: 0, ch: '', dc: 0x33445c, y: 's', sb: 1, sun: 0 }),
  home([488,2568], [488, 2561, -1.54, 3.2], { s: 'cft', fl: 2, c: 'ch', rc: 'k', t: 0xf3f2ea, n: 3, sh: 0, e: 'flat', bl: 0, ch: '', dc: 0xd8a83a, orn: 0, pitch: .9, p: 0, sb: 1, sun: 0 }),
  home([504,2568], [504, 2562, -1.57, 2.9], { s: 'cft', c: 'Spp', rc: 'g', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'tn' }, ch: 'C.1', pitch: .85, dc: 0x2b2f33 }),
  home([210,2522], [209, 2528, 1.66, 4], { s: 'cape', c: 'cr', rc: 'k', d: '', n: 4, sh: 0, p: { a: -.5, b: .5, post: 'sq', g: [0, .55, 1.3, 'one'] }, ch: 'C.2', dr: -.12, x: door2(.12, 0x2b2f33, { porch: 1 }), pitch: .75 }),
  home([293,2526], [293, 2530, 1.6, 5.5], { s: 'cft', fl: 2, orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq', rail: 0 }, pitch: .95, c: 'w', rc: 'd', t: 0x2b2e33, sh: 0, ch: '', dc: 0x33445c, sb: 1, sun: 0 }),
  home([310,2524], [310, 2531, 1.59, 5.3], { s: 'col', fl: 2, n: 3, g: [[.24, .44, 0, .5]], p: { a: -.5, b: .02, post: 'sq', rail: 0 }, c: 'Swb', rc: 'k', t: 0x2b2e33, sh: 0, ch: '', dc: 0xa8322a, sb: 1, sun: 0 }),
  home([324,2527], [324, 2534, 1.6, 2.5], { s: 'cft', fl: 2, c: 'Ssg', rc: 'k', orn: 'tri', n: 2, p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .7 }),
  home([326,2498], [325, 2503, 1.61, 34.1], { s: 'cft', fl: 2, c: 'Ssb', rc: 'k', orn: 0, n: 3, pr: 0, p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .7 }),
  home([340,2529], [339, 2533, 1.65, 4.1], { s: 'col', fl: 1.5, n: 3, sh: 1, c: 'Ssa', rc: 'b', p: { a: -.02, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0x3a6a5a, g: [[-.26, .44, 'one', .5]] }),
  home([359,2531], [359, 2538, 1.56, 0.3], { s: 'bun', c: 'rb', rc: 'b', d: 'g1', p: { eng: 1, post: 'brick' }, ch: 'R' }),
  home([451,2537], [451, 2540, 1.56, 0.7], { s: 'cape', c: 'w', rc: 'g', d: '', n: 5, sh: 1, e: 'hood', dr: -.15, ch: '', x: door2(.21, 0x2b2f33), pitch: .5 }),
  home([475,2534], [477, 2543, 1.61, 0], { s: 'cape', c: 'cr', rc: 'b', d: '', n: 4, sh: 0, ch: 'L', pitch: .62, p: { a: -.5, b: .1, post: 'tn' }, yd: 0 }),
  home([488,2537], [488, 2542, 1.55, 0.8, 487.6, 1], { s: 'cft', c: 'g', rc: 'k', orn: 'one', n: 2, p: { a: -.5, b: .5, post: 'brick' }, ch: 'C.3', y: 'k', yw: 12 }),
  home([500,2537], [499, 2544, 1.59, 0], { s: 'bun', c: 'gg', rc: 'k', d: 'g1', p: { eng: 1, post: 'brick' }, ch: 'R' }),
]);
