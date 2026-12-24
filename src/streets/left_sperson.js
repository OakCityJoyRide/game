// South Person Street between the finished blocks, and the homes on Hoke Street. Homes with a street photo are matched to it; the rest follow the city's record of year, size and wall. No names, no house numbers.
import { home, street } from './house_parts.js';
import { door2, upper } from './left_sparts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('South Person Street', [0,1], [2070,2940], [
  home([445,2098], [440, 2099, 3.13, 5.8, 2097.5, 1], { s: 'col', c: 'Spb', rc: 'g', n: 3, sh: 0, p: { a: -.5, b: .5, post: 'sq', br: 'corner' }, ch: '', y: 'p' }),
  home([446,2108], [438, 2107, -3.13, 4.8], { s: 'col', c: 'rb', c2: 'Sgo', rc: 'k', n: 3, sh: 0, p: { a: -.5, b: .5, post: 'sq' }, g: [[.22, .42, 'one', 0]], dc: 0x2f7f7a, ch: '' }),
  home([445,2120], [438, 2119, -3.09, 5.3, 2118.3, 1], { s: 'col', c: 'Slm', rc: 'g', n: 3, sh: 1, p: { a: -.5, b: .5, post: 'sq' }, ch: '', y: 'p' }),
  home([442,2201], [435, 2201, -3.1, 7, 2200.4, 1], { s: 'cft', fl: 2, c: 'cr', rc: 'g', orn: 'one', n: 2, p: { a: -.5, b: .5, post: 'rd' }, ch: '', y: 'p', pitch: .7 }),
  home([440,2213], [435, 2215, -3.13, 7.2], { s: 'col', c: 'Sbg', rc: 'k', n: 3, sh: 0, g: [[-.24, .4, 'oval', 0]], p: { a: -.5, b: .5, post: 'sq' }, ch: '' }),
  home([443,2224], [434, 2227, -3.1, 6.6], { s: 'cft', fl: 2, c: 'Swb', rc: 'd', t: 0x2b2e33, orn: 0, n: 2, p: { a: -.5, b: .5, post: 'sq', rail: 0 }, ch: '', pitch: .95, sb: 1, sun: 0 }),
  home([452,2608], [448, 2608, -3.11, 37.6], { s: 'col', r: 'flat', c: 'Snv', c2: 'Swb', rc: 'k', t: 0x2b2e33, n: 3, sh: 0, e: 'flat', bl: 0, ch: '', sb: 1, sun: 0 }),
  home([408,2890], [399, 2889, -3.12, 0], { s: 'bun', c: 'rb', rc: 'k', d: 'g1', dg: 'Spb', p: { eng: 1, post: 'brick' }, ch: 'R' }),
  home([406,2907], [399, 2907, -3.08, 0], { s: 'cape', c: 'w', rc: 'n', d: '', n: 4, sh: 0, p: { a: -.3, b: .3, post: 'sq', g: [0, 1, 1.3, 'fan'], pb: 'rb' }, ch: '', fc: 0x9a3028, pitch: .75 }),
  home([409,2920], [402, 2920, -3.12, 1.6], { s: 'cft', c: 'Swp', gc: 'w', rc: 'g', orn: 0, n: 2, p: { a: -.5, b: .5, post: 'tn' }, ch: '', pitch: .45 }),
  home([371,2502], [386, 2502, 0.05, 11.3], { s: 'geo', c: 'rb', rc: 'k', n: 4, sh: 0, e: 'none', dr: -.13, ch: '', pitch: .5, x: door2(.13, 0x4a3a30) }),
]);
export const HOKE = street('Hoke Street', [1,0], [380,630], [
  home([409,2933], [401, 2932, -3.11, 1.3], { s: 'cft', fl: 2, c: 'Slm', c2: 'Sbb', rc: 'k', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq', rise: .1 }, ch: '', pitch: .4, x: upper() }),
  home([450,2923], [449, 2932, 1.61, 9.4], { s: 'col', r: 'flat', c: 'sw', c2: 'ch', rc: 'k', t: 0x2b2e33, n: 3, sh: 0, e: 'flat', bl: 0, ch: '', dc: 0x8a5a34, sb: 1, sun: 0 }),
  home([463,2929], [463, 2937, 1.61, 5.2, 461.8, 1], { s: 'ran', r: 'side', c: 'rb', rc: 'k', n: 4, e: 'flat', bl: 0, ch: 'C.2', y: 'k', pitch: .5 }),
  home([473,2926], [473, 2932, 1.62, 10.4, 472.4, 1], { s: 'ran', r: 'side', c: 'tb', rc: 'g', n: 3, sh: 0, e: 'hood', ch: 'R', y: 'k', pitch: .5 }),
  home([604,2937], [604, 2939, 1.61, 5.4, 603.6, 1], { s: 'col', c: 'ch', rc: 'k', t: 0xf3f2ea, n: 5, sh: 0, p: { a: -.5, b: .5, post: 'sq' }, d: 's.5', ch: '', pitch: .6, y: 'k' }),
]);
