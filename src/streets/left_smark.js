// Mark Street: bungalows, and the brick and siding duplexes of the 1980s. Homes with a street photo are matched to it; the rest follow the city's record of year, size and wall. No names, no house numbers.
import { home, street } from './house_parts.js';
import { door2, doors, panel, both } from './left_sparts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Mark Street', [0,1], [2390,2700], [
  home([202,2444], [195, 2445, -3.11, 1.2, 2444.6, 1], { s: 'bun', c: 'db', rc: 'k', d: 'g1', p: { eng: 1, post: 'brick', pb: 'db' }, ch: 'C.2', y: 's' }),
  home([205,2466], [200, 2465, -3.1, 7.3], { s: 'col', c: 'rb', c2: 'cr', rc: 'b', n: 3, sh: 0x5a2c30, t: 0x6a3038, e: 'none', ch: '', pitch: .55, x: door2(-.36, 0x5a2c30, { hood: 0 }) }),
  home([204,2489], [199, 2489, -3.11, 7.3], { s: 'col', c: 'rb', c2: 'Ssa', rc: 'b', n: 3, sh: 0x5a2c30, t: 0x6a3038, e: 'none', ch: '', pitch: .55, x: door2(-.36, 0x5a2c30, { hood: 0 }), yd: 0 }),
  home([197,2583], [193, 2582, -3.12, 9.9], { s: 'ran', r: 'side', c: 'Scp', rc: 'b', n: 3, sh: 0, p: { a: -.3, b: .2, post: 'sq', rail: 0 }, ch: '', pitch: .5 }),
  home([199,2600], [194, 2600, -3.11, 14], { s: 'ran', r: 'side', c: 'rb', rc: 'k', n: 5, sh: 0, e: 'hood', ch: '', x: door2(.4, 0xf0eee6), pitch: .5 }),
  home([193,2651], [187, 2651, -3.12, 0], { s: 'cft', c: 'w', rc: 'g', orn: 'one', n: 3, pr: 0, p: { a: -.5, b: .2, post: 'brick', pb: 'rb' }, ch: 'C.2' }),
  home([187,2680], [182, 2680, -3.09, 0], { s: 'cft', c: 'w', rc: 'k', orn: 'pair', n: 2, p: 0, e: 'hood', ch: 'C.2', pitch: 1.1 }),
  home([168,2419], [172, 2419, 0.02, 7.2], { s: 'ran', r: 'side', c: 'rb', rc: 'b', n: 6, sh: 0x5a2c30, e: 'none', dr: -.16, ch: '', x: door2(.17, 0x5a2c30), pitch: .5 }),
  home([173,2445], [179, 2445, 0.03, 0], { s: 'vic', fl: 1, c: 'w', rc: 'Sgr', n: 3, sh: 0, r: 'side', g: [[-.25, .4, 'one', 0]], p: { a: -.02, b: .5, post: 'sq' }, ch: '' }),
  home([165,2463], [171, 2463, 0.03, 6.8], { s: 'col', c: 'rb', c2: 'tn', rc: 'b', n: 3, sh: 0x5a2c30, t: 0x6a3038, e: 'none', ch: '', pitch: .55, x: door2(-.36, 0x5a2c30, { hood: 0 }) }),
  home([164,2487], [170, 2487, 0.05, 6.6], { s: 'col', c: 'rb', c2: 'tp', rc: 'b', n: 3, sh: 0x5a2c30, t: 0x6a3038, e: 'none', ch: '', pitch: .55, x: door2(-.36, 0x5a2c30, { hood: 0 }) }),
  home([164,2514], [169, 2514, 0.05, 6], { s: 'col', c: 'rb', c2: 'tn', rc: 'b', n: 8, sh: 0x5a2c30, t: 0x6a3038, e: 'none', dr: -.062, ch: '', pitch: .55, x: doors([-.435, .435, .065], 0x5a2c30, { hood: 0 }) }),
  home([170,2557], [173, 2557, 0.03, 0], { s: 'col', r: 'flat', c: 'ch', c2: 'Swb', rc: 'k', t: 0x2b2e33, n: 6, sh: 0, e: 'flat', bl: 0, dr: -.33, ch: '', dc: 0xa8322a, x: door2(.33, 0xa8322a, { hood: 0x2b2e33 }), sb: 1, sun: 0 }),
  home([161,2587], [165, 2587, 0.04, 0.7], { s: 'ran', r: 'side', c: 'bb', gc: 'Slm', rc: 'k', n: 6, sh: 0, e: 'none', dr: -.17, ch: '', x: both(door2(.17, 0x4a3a30), panel(-.5, .5, 2.55, 3.1, 0xcfd8b4)), pitch: .5 }),
  home([160,2611], [164, 2611, 0.05, 0.5], { s: 'ran', r: 'side', c: 'bb', gc: 'Slm', rc: 'k', n: 6, sh: 0, e: 'none', dr: -.17, ch: '', x: both(door2(.17, 0x4a3a30), panel(-.5, .5, 2.55, 3.1, 0xcfd8b4)), pitch: .5 }),
  home([162,2629], [169, 2629, 0.05, 0], { s: 'cft', c: 'tp', rc: 'g', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq' }, t: 0xe6dcc4, fy: 1.3, ch: 'C.2', pitch: .7, yd: 0 }),
  home([158,2644], [166, 2644, 0.06, 5.1], { s: 'cape', c: 'rb', rc: 'k', n: 3, d: 'g2', sh: 0, p: { a: -.5, b: .5, post: 'sq', rail: 0 }, ch: '' }),
]);
