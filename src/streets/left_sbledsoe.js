// Bledsoe Avenue. Homes with a street photo are matched to it; the rest follow the city's record of year, size and wall. No names, no house numbers.
import { home, street } from './house_parts.js';
import { patio } from './left_sparts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Bledsoe Avenue', [1,0], [190,530], [
  home([214,2423], [216, 2415, -1.52, 6.8, 216.7, 1], { s: 'bun', c: 'bb', rc: 'k', d: '', n: 3, p: { eng: 1, post: 'sq', rail: 0 }, ch: '', y: 'r', pitch: .45 }),
  home([298,2420], [299, 2413, -1.52, 1.6], { s: 'ran', c: 'rb', rc: 'k', n: 3, sh: 0, aw: 0xf3f2ea, e: 'flat', bl: 0, ch: 'C.2' }),
  home([314,2420], [313, 2412, -1.55, 0], { s: 'cft', c: 'tn', rc: 'b', orn: 'truss', n: 2, p: { a: -.5, b: .5, post: 'brick', pb: 'st', rail: 0 }, ch: '', t: 0xf3f2ea }),
  home([327,2420], [328, 2414, -1.49, 1.7, 328.4, 1], { s: 'bun', c: 'ts', rc: 'k', d: 'g1', p: { eng: 1, post: 'brick', pb: 'rb' }, ch: 'C.2', y: 'b' }),
  home([355,2421], [355, 2415, -1.52, 1.7], { s: 'cft', c: 'yg', rc: 'm', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'tn' }, ch: 'C.1', pitch: .85 }),
  home([362,2423], [362, 2415, -1.51, 1.5], { s: 'cft', c: 'w', rc: 'm', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'tn', br: 'corner' }, ch: 'C.1', pitch: .85, dc: 0x3a6a5a }),
  home([372,2421], [371, 2416, -1.58, 1.8], { s: 'col', c: 'Spb', rc: 'g', n: 2, sh: 0, p: { a: -.5, b: .5, post: 'rd' }, ch: 'C.1' }),
  home([464,2433], [463, 2424, -1.54, 6], { s: 'ran', c: 'ob', rc: 'k', d: '', n: 3, sh: 0x5a2c30, ch: 'R', r: 'hip', e: 'none', x: patio(-.2, .2, 2, 0xf4f3ee, 2), dc: 0x35506a }),
  home([479,2431], [479, 2427, -1.51, 7.3, 480, 1], { s: 'cape', c: 'g', rc: 'b', d: '', n: 4, sh: 0, ch: '', pitch: .5, e: 'flat', bl: 0, dc: 0x3a6a5a, y: 'p' }),
  home([494,2432], [494, 2422, -1.55, 2.3], { s: 'bun', c: 'cr', rc: 'k', d: 's.4', p: { eng: 1, post: 'sq' }, ch: 'R' }),
  home([509,2433], [508, 2423, -1.51, 2.8], { s: 'bun', c: 'Ssg', rc: 'b', d: 'h1', p: { eng: 1, post: 'sq' }, ch: 'C.2' }),
  home([293,2385], [293, 2392, 1.62, 3.8, 292.5, 1], { s: 'cft', c: 'w', rc: 'b', orn: 'oval', n: 2, pr: 0, sh: 1, p: { a: -.22, b: .22, post: 'sq', g: [0, 1, .9, 0] }, ch: '', y: 's', pitch: .7 }),
  home([306,2386], [305, 2393, 1.61, 2.4, 304.6, 1], { s: 'cft', c: 'w', rc: 'b', orn: 'oval', n: 2, pr: 0, sh: 1, p: { a: -.22, b: .22, post: 'sq', g: [0, 1, .9, 0] }, ch: '', y: 's', pitch: .7 }),
  home([320,2381], [320, 2391, 1.6, 5.3], { s: 'col', fl: 2, c: 'Swb', rc: 'd', t: 0x2b2e33, n: 3, sh: 0, g: [[.22, .46, 0, .5]], p: { a: -.5, b: .02, post: 'sq', rail: 0 }, ch: '', dc: 0x33445c, sb: 1, sun: 0 }),
  home([349,2388], [348, 2395, 1.59, 2.8], { s: 'cft', fl: 2, c: 'Ste', rc: 'k', orn: 'one', n: 2, p: { a: -.5, b: .5, post: 'sq' }, ch: 'C.2', pitch: .7 }),
  home([361,2388], [361, 2395, 1.59, 2.8], { s: 'cft', fl: 2, c: 'Snv', rc: 'k', orn: 'tri', n: 2, p: { a: -.5, b: .5, post: 'sq', rail: 0 }, ch: '', t: 0xf3f2ea, dc: 0xd8a83a }),
  home([371,2389], [371, 2396, 1.63, 1.9], { s: 'col', fl: 2, r: 'flat', c: 'ch', c2: 'Swb', rc: 'k', t: 0x2b2e33, n: 2, sh: 0, e: 'flat', bl: 0, ch: '', dc: 0xa8322a, sb: 1, sun: 0 }),
  home([454,2400], [452, 2405, 1.61, 0], { s: 'cft', c: 'rb', gc: 'g', rc: 'g', orn: 0, n: 2, p: { a: -.5, b: .5, post: 'tn', br: 'lace' }, ch: '', pitch: .5 }),
]);
