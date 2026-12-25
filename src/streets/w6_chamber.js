// Houses on Chamberlain Street and Rosemont Avenue, west of Oberlin Road: dark brick bungalows with white dormers, new gabled two-stories, the red and yellow one, a gray modern box. Matched to street photos.
import { OFF } from './nx5_parts.js'; import { hm } from './w6_parts.js';
export const CFG = OFF('Chamberlain and Rosemont (w6)');
export const SPOTS = [
  hm([-2264, -148], [-2271.4, -148.2, -3.14, 8.8], { s: 'cft', c: 'cr', rc: 'l', n: 2, pr: 0, sh: 0, orn: 'vent', p: 0, e: 'hood', ch: 'R', cc: 'wb' }),
  hm([-2303, -271], [-2295.6, -270.8, 0.03, 7.7], { s: 'cft', c: 'tp', rc: 'g', fl: 2, n: 2, pr: 0, sh: 0, orn: 'half', p: { a: -.5, b: .5, post: 'sq', d: 1.2, rail: 0 }, ch: '' }),
  hm([-2303, -254], [-2296.8, -254.2, 0.01, 8.7], { s: 'cft', c: 'tp', rc: 'k', fl: 2, r: 'hip', n: 2, pr: 0, sh: 0, p: { a: -.5, b: .5, post: 'sq', d: 1.2, rail: 0 }, ch: '' }),
  hm([-2251, -301], [-2265.6, -301.0, -3.12, 9.8], { s: 'col', c: 'w', rc: 'g', fl: 1.5, n: 3, sh: 0, d: 'g2', dx: -.2, dc: 0xb5432f, g: [[.3, .36, 'tri', .8, , 1.6]], gg: 'st', p: { a: -.5, b: .1, post: 'sq' }, ch: '' }),
  hm([-2266, -132], [-2273.9, -131.9, 3.13, 6.3], { s: 'cft', c: 'gg', rc: 'g', orn: 'vent', p: { a: -.35, b: .45, post: 'sq' }, sh: 0, ch: '', fen: 's' }),
  hm([-2265, -162], [-2273.1, -161.8, -3.13, 7.0], { s: 'cft', c: 'rb', rc: 'l', orn: 'vent', gc: 'w', p: { post: 'brick' }, sh: 0, ch: 'C.2' }),
  hm([-2265, -89], [-2274.8, -89.2, -3.12, 6.1], { s: 'cft', c: 'cr', rc: 'k', orn: 'vent', p: { post: 'brick' }, sh: 0, ch: '' }),
  hm([-2267, -102], [-2274.8, -101.8, -3.14, 5.8], { s: 'bun', c: 'w', rc: 'l', r: 'hip', d: 'h1', p: { post: 'sq' }, sh: 0, ch: '' }),
  hm([-2252, -284], [-2263.3, -284.2, -3.12, 12.3], { s: 'ran', c: 'tn', rc: 'o', r: 'front', n: 2, pr: 1, sh: 0, orn: 0, p: { a: -.5, b: -.1, post: 'sq' }, dr: -.3, ch: '' }),
  hm([-2311, -130], [-2300.9, -130.2, 0.03, 8.5], { s: 'bun', c: 'db', rc: 'b', r: 'hip', d: 'h1', dg: 'w', dr: 0, sh: 0, p: { post: 'brick' }, ch: 'R' }),
  hm([-2310, -111], [-2300.9, -110.7, 0.01, 8.4], { s: 'bun', c: 'db', rc: 'b', d: 'g1', dg: 'w', dr: 0, sh: 0, p: { eng: 1, post: 'brick' }, ch: 'R' }),
  hm([-2356, -349], [-2363.1, -349.1, -3.13, 5.3], { s: 'col', c: 'y', c2: 'w6r', rc: 'g', n: 3, sh: 0, dr: -.2, g: [[.2, .5, 'tri', .7]], p: { a: -.5, b: 0, post: 'sq' }, ch: '' }),
  hm([-2076, -505], [-2075.8, -501.2, 1.68, 8.5], { s: 'ran', c: 'cr', rc: 'g', r: 'side', n: 4, sh: 0, dr: -.1, p: { a: -.2, b: .22, post: 'sq', rail: 0 }, ch: '', fen: 'w' }),
  hm([-2319, -223], [-2319.4, -207.2, 1.58, 7.1], { s: 'geo', c: 'y', rc: 'k', n: 3, sh: 1, pitch: .4, p: { post: 'rd' }, ch: '', dc: 0x23272a }),
  hm([-2301, -356], [-2291.9, -356.4, -0.00, 5.0], { s: 'cape', c: 'w', rc: 'g', d: '', n: 3, pitch: .8, dr: .02, g: [[.27, .46, 'oval', .8]], p: { a: -.5, b: .04, post: 'sq' }, sh: 0, ch: '' }),
  hm([-2305, -471], [-2290.8, -472.4, -0.00, 5.1], { s: 'cape', c: 'w', rc: 'l', fl: 2, sh: 0, t: 0x23272a, n: 3, p: { post: 'sq' }, d: '', ch: '' }),
  hm([-2301, -486], [-2291.4, -486.0, -0.01, 5.7], { s: 'ran', c: 'w', rc: 'd', fl: 2, r: 'side', pitch: .2, sh: 0, t: 0x23272a, ch: '' }),
  hm([-2305, -501], [-2308.9, -501.1, -0.00, 23.4], { s: 'col', c: 'gd', rc: 'd', r: 'side', pitch: .12, n: 2, sh: 0, t: 0x33383c, dc: 0x7a3a2a, e: 'flat', bl: 0, ch: '' }),
  hm([-2349, -438], [-2349.5, -430.8, 1.58, 6.7], { s: 'ran', c: 'ob', rc: 'v', r: 'side', n: 4, sh: 0, dr: .25, p: { a: .1, b: .5, post: 'sq', g: [0, .9, 1, 0] }, ch: 'L' }),
  hm([-2300, -369], [-2291.8, -368.9, 0.01, 5.1], { s: 'cape', c: 'w', rc: 'g', d: '', n: 4, sh: 1, dr: 0, p: { post: 'sq' }, ch: '' }),
  hm([-2350, -363], [-2363.3, -363.3, -3.14, 5.0], { s: 'cft', c: 'tp', rc: 'g', orn: 'vent', gc: 'ch', dr: 0, p: { post: 'brick' }, dc: 0x8a5a34, sh: 0, ch: '' }),
  hm([-2360, -322], [-2365.4, -321.9, -3.14, 3.2], { s: 'cft', c: 'cr', rc: 'g', fl: 2, sh: 0, orn: 0, p: { post: 'sq' }, ch: '' }),
  hm([-2300, -386], [-2294.0, -386.4, 0.02, 7.5], { s: 'cape', c: 'w', rc: 'g', d: '', n: 4, sh: 0, p: { a: -.3, b: .3, post: 'sq' }, ch: '' }),
  hm([-2301, -341], [-2297.3, -341.4, 0.02, 10.2], { s: 'ran', c: 'rb', rc: 'g', r: 'side', n: 4, sh: 0, p: { a: -.3, b: .2, post: 'sq', rail: 0 }, ch: '' }),
];
export const NOPARK = [];
export const CLEAR = [];
export const ROWS = [];
export const EXTRAS = [];
