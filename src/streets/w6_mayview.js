// Houses on Barmettler Street, Mayview Road and Brooks Avenue: white farmhouses with black windows, one under a pale metal roof, brick ranches and cottages. Matched to street photos.
import { OFF } from './nx5_parts.js'; import { hm } from './w6_parts.js';
export const CFG = OFF('Mayview and Brooks Avenue (w6)');
export const SPOTS = [
  hm([-2835, -1155], [-2834.2, -1158.1, -1.29, 13.3], { s: 'ran', c: 'db', rc: 'l', r: 'side', n: 6, pitch: .4, sh: 0, ch: 'C-.2' }),
  hm([-2846, -977], [-2843.5, -979.8, 2.30, 26.0], { s: 'geo', c: 'cb', rc: 'o', n: 4, sh: 0, pitch: .4, e: 'hood', ch: 'C.1' }),
  hm([-2781, -791], [-2781.2, -792.0, -1.53, 16.6], { s: 'ran', c: 'w6k', rc: 'd', r: 'side', pitch: .25, n: 4, sh: 0, t: 0x23272a, dc: 0x8a5a34, ch: '' }),
  hm([-2558, -922], [-2559.8, -930.4, -1.60, 9.9], { s: 'ran', c: 'tb', rc: 'w6u', r: 'side', n: 3, sh: 0, dc: 0x9c2f33, p: { a: -.3, b: .1, post: 'sq' }, ch: 'C.3' }),
  hm([-2599, -823], [-2599.4, -823.2, 1.58, 16.6], { s: 'cape', c: 'wb', rc: 'b', d: 's.5', sh: 0, e: 'hood', ch: '' }),
  hm([-2560, -968], [-2560.0, -965.0, 1.57, 12.6], { s: 'cft', c: 'w', rc: 'k', fl: 2, sh: 0, t: 0x23272a, orn: 0, p: { post: 'sq' }, ch: '' }),
  hm([-2795, -973], [-2795.2, -968.5, 1.59, 11.2], { s: 'cft', c: 'w', rc: 'k', fl: 2, sh: 0, t: 0x23272a, orn: 0, g: 0, p: { a: -.5, b: .1, post: 'sq' }, ch: '' }),
  hm([-2668, -968], [-2668.4, -961.2, 1.59, 6.8], { s: 'cape', c: 'wb', rc: 'k', d: 's.5', sh: 0, p: { post: 'sq' }, pitch: 1, ch: 'L', cc: 'wb', fen: 'w', fb: -6 }),
  hm([-2809, -926], [-2808.5, -934.2, -1.56, 11.3], { s: 'ran', c: 'gb', rc: 'd', r: 'side', n: 3, sh: 0, e: 'ped', ch: 'R', cc: 'wb', fen: 'p' }),
  hm([-2806, -787], [-2809.1, -801.7, -1.59, 12.3], { s: 'cape', c: 'w', rc: 'w6w', d: 's.5', n: 3, sh: 0, dc: 0x8a4a2c, e: 0, p: { a: -.3, b: .3, eng: 1, post: 'sq', rail: 0 }, ch: '' }),
  hm([-2658, -820], [-2655.7, -816.2, 1.52, 10.4], { s: 'col', c: 'db', rc: 'b', n: 3, r: 'side', fy: 2.3, sh: 0, dc: 0x5a2f28, p: { post: 'sq' }, ch: 'R' }),
  hm([-2870, -909], [-2862.2, -909.1, -0.06, 9.6], { s: 'ran', c: 'w', rc: 'd', r: 'side', pitch: .2, n: 3, sh: 0, t: 0x33383c, ch: '' }),
  hm([-2978, -896], [-2970.9, -896.2, 0.02, 9.7], { s: 'cape', c: 'rb', rc: 'b', d: '', n: 3, pitch: .6, sh: 0xe8dfc4, g: [[-.24, .46, 'vent', .8]], p: { a: .03, b: .5, post: 'sq' }, stc: 0x9c4038, ch: 'R' }),
  hm([-2703, -1141], [-2702.8, -1145.2, -1.56, 6.3], { s: 'ran', c: 'rb', rc: 'l', r: 'hip', n: 3, pitch: .7, sh: 0, e: 0, p: { a: -.3, b: .15, post: 'sq' }, ch: '' }),
  hm([-2773, -929], [-2773.2, -933.8, -1.58, 11.0], { s: 'cape', c: 'rb', rc: 'b', d: 'g2', n: 3, sh: 0xd9d2b4, dc: 0xe8e6de, e: 'pil', ch: 'L' }),
  hm([-2980, -879], [-2973.6, -879.2, -0.01, 8.2], { s: 'cape', c: 'rb', rc: 'l', d: '', n: 3, pitch: .6, sh: 0, p: { a: -.05, b: .5, post: 'sq' }, dr: 0, ch: 'R', cc: 'wb' }),
  hm([-2858, -859], [-2852.9, -861.8, -0.17, 12.2], { s: 'col', c: 'w', rc: 'k', n: 2, sh: 0, t: 0x23272a, dr: .02, dc: 0xd9772c, g: [[.28, .42, 0, .8]], p: { a: -.5, b: .06, post: 'sq', rail: 0 }, ch: '' }),
  hm([-2865, -882], [-2860.8, -882.5, -0.21, 13.1], { s: 'ran', c: 'db', rc: 'b', r: 'side', n: 4, pitch: .4, sh: 0, p: { a: -.2, b: .3, post: 'sq', rail: 0 }, ch: 'C-.1' }),
  hm([-2522, -970], [-2521.5, -969.8, 1.50, 18.1], { s: 'ran', c: 'tp', rc: 'g', r: 'side', n: 4, sh: 0, ch: '', lp: 1 }),
  hm([-2578, -968], [-2577.9, -964.5, 1.56, 11.9], { s: 'ran', c: 'w', rc: 'g', r: 'side', n: 4, sh: 0, e: 'hood', ch: '' }),
  hm([-2542, -971], [-2542.2, -964.9, 1.59, 12.9], { s: 'ran', c: 'sl', rc: 'g', r: 'side', n: 4, sh: 1, ch: '', fen: 'p' }),
  hm([-2651, -1189], [-2651.3, -1189.0, -3.13, 16.4], { s: 'ran', c: 'rb', rc: 'b', r: 'side', n: 4, sh: 0, p: { a: 0, b: .5, post: 'sq', rail: 0 }, ch: '' }),
  hm([-2851, -837], [-2845.1, -837.7, -0.11, 14.2], { s: 'ran', c: 'rb', rc: 'g', r: 'side', sh: 0, ch: 'C.2', fen: 'h' }),
];
export const NOPARK = [];
export const CLEAR = [];
export const ROWS = [];
export const EXTRAS = [];
