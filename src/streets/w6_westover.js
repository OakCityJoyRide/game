// Westover off Hillsborough and Chapel Hill Road: the white cottage with the arched door, the brick bungalow with the hipped dormer, new white boxes with black balconies, navy gables. Matched to street photos.
import { OFF } from './nx5_parts.js'; import { hm } from './w6_parts.js';
export const CFG = OFF('Westover and Mount Vernon Park (w6)');
export const SPOTS = [
  hm([-6975, -515], [-6971.6, -511.1, 0.83, 8.2], { s: 'bun', c: 'rb', rc: 'k', r: 'hip', d: 'h1', dg: 'w', sh: 0, p: { a: -.5, b: .15, post: 'sq' }, ch: 'R' }),
  hm([-6990, -530], [-6993.6, -527.4, 2.40, 9.8], { s: 'cape', c: 'w', rc: 'g', d: '', n: 3, sh: 0, aw: 0xe9ebe6, e: 'hood', ch: '' }),
  hm([-6954, -97], [-6950.0, -84.9, 1.20, 19.3], { s: 'tud', c: 'w', rc: 'g', g: [[.2, .5, 'vent', .9]], t: 0xf3f1ea, dr: -.05, sh: 0x6c7475, sw: -1, ch: 'R', cc: 'wb', fen: 'h', fb: -5 }),
  hm([-6808, -323], [-6814.2, -318.0, 2.44, 5.1], { s: 'cft', c: 'gb', rc: 'k', orn: 'vent', p: { post: 'sq' }, sh: 0, dr: 0, ch: 'R', cc: 'rb' }),
  hm([-6798, -311], [-6804.6, -306.4, 2.55, 4.8], { s: 'cft', c: 'w', rc: 'k', orn: 'vent', p: { a: -.5, b: .3, post: 'sq' }, sh: 0, ch: 'R', cc: 'rb' }),
  hm([-6818, -334], [-6824.1, -329.6, 2.42, 5.3], { s: 'col', c: 'w', rc: 'd', r: 'side', pitch: .16, n: 2, sh: 0, t: 0x23272a, p: { post: 'sq', rise: .2, rail: 0 }, ch: '', x(k, e) { const z = e.zf + 2, y = e.y + 2.9, [a, b] = e.B; for (const h of [.35, .65, .95]) k.box(a, b, y + h, y + h + .05, z, z + .05, 0x23272a); for (let u = a; u <= b + .1; u += (b - a) / 4) k.box(u - .04, u + .04, y, y + 1, z, z + .05, 0x23272a); } }),
  hm([-6828, -344], [-6832.5, -339.9, 2.39, 5.8], { s: 'col', c: 'w', rc: 'd', r: 'side', pitch: .16, n: 2, sh: 0, t: 0x23272a, p: { post: 'sq', rise: .2, rail: 0 }, ch: '', x(k, e) { const z = e.zf + 2, y = e.y + 2.9, [a, b] = e.B; k.box(a, b, y, y + 1, z, z + .06, 0x23272a); } }),
  hm([-6788, -294], [-6795.3, -291.2, 2.71, 4.4], { s: 'bun', c: 'db', rc: 'o', r: 'hip', d: '', sh: 0, p: { post: 'brick' }, ch: 'C.1' }),
  hm([-6782, -278], [-6780.6, -275.4, 1.18, 5.5], { s: 'cft', c: 'w', rc: 'k', fl: 2, sh: 0, orn: 0, p: { post: 'sq' }, ch: '' }),
  hm([-6863, -389], [-6867.1, -385.2, 2.46, 10.0], { s: 'cape', c: 'rb', rc: 'b', r: 'front', d: '', n: 3, sh: 0, orn: 'vent', e: 'hood', ch: 'L' }),
  hm([-6839, -359], [-6845.0, -354.1, 2.44, 5.9], { s: 'cape', c: 'cr', rc: 'g', d: '', n: 3, sh: 1, e: 'hood', ch: 'L', fen: 'h' }),
  hm([-6850, -369], [-6854.0, -366.4, 2.44, 7.3], { s: 'cft', c: 'gg', rc: 'g', orn: 'vent', p: { post: 'brick' }, sh: 0, ch: '' }),
  hm([-6908, -274], [-6913.4, -270.3, 2.55, 10.4], { s: 'cft', c: 'w', rc: 'l', orn: 'vent', p: { a: -.5, b: .2, post: 'sq', rise: .3 }, sh: 0, aw: 0x4f8a62, ch: '' }),
  hm([-6932, -303], [-6938.0, -299.4, 2.58, 11.6], { s: 'cft', c: 'w6y', rc: 'g', orn: 'one', p: { post: 'sq' }, sh: 0, ch: 'R', cc: 'rb' }),
  hm([-6955, -329], [-6960.4, -326.2, 2.42, 12.5], { s: 'cft', c: 'w6v', rc: 'g', orn: 'vent', p: { post: 'sq' }, sh: 0, ch: '' }),
  hm([-6918, -288], [-6924.0, -285.9, 2.59, 13.1], { s: 'ran', c: 'cr', rc: 'o', r: 'hip', n: 4, sh: 0, ch: 'C.2' }),
  hm([-6808, -231], [-6809.9, -236.8, -1.93, 8.7], { s: 'geo', c: 'w6n', rc: 'l', n: 4, sh: 0, pitch: .4, e: 'hood', ch: '' }),
  hm([-6982, -459], [-6985.9, -464.8, -2.29, 6.8], { s: 'cft', c: 'w6n', rc: 'k', fl: 2, sh: 0, orn: 'truss', p: { a: -.1, b: .5, post: 'sq', rail: 0 }, ch: '' }),
  hm([-6795, -206], [-6785.6, -209.4, -0.35, 5.5], { s: 'cft', c: 'w', rc: 'k', fl: 2, sh: 0, orn: 0, p: { post: 'sq' }, ch: '' }),
  hm([-6799, -217], [-6790.4, -220.1, -0.31, 6.6], { s: 'geo', c: 'w6n', c2: 'w', rc: 'k', n: 3, sh: 0, pitch: .4, p: { a: -.5, b: 0, post: 'sq', rail: 0 }, ch: '' }),
  hm([-7033, -348], [-7027.1, -353.9, -0.70, 8.8], { s: 'bun', c: 'w', rc: 'g', d: 'g1', sh: 0, ch: 'L', fen: 'r' }),
  hm([-7019, -336], [-7016.4, -338.6, -0.71, 11.0], { s: 'cape', c: 'gg', rc: 'g', d: '', n: 3, sh: 0, p: { a: -.4, b: .2, post: 'sq' }, ch: '' }),
  hm([-7003, -319], [-6999.5, -319.9, -0.73, 10.9], { s: 'cape', c: 'rb', rc: 'g', d: '', n: 3, g: [[-.25, .42, 'vent', .8]], e: 'hood', sh: 0, ch: 'R' }),
  hm([-6900, -115], [-6896.6, -104.1, 1.22, 18.4], { s: 'ran', c: 'rb', rc: 'k', r: 'side', n: 4, sh: 0x7a3a34, pitch: .7, e: 'two', tw: 4.6, dr: -.1, ch: '' }),
  hm([-7055, -437], [-7052.2, -433.2, 0.82, 3.9], { s: 'ran', c: 'wb', rc: 'k', r: 'side', n: 4, sh: 0, ch: 'C.2', fen: 'h' }),
  hm([-6943, -482], [-6943.7, -480.1, 2.41, 15.7], { s: 'ran', c: 'rb', rc: 'l', r: 'hip', n: 4, sh: 0, ch: 'C.1' }),
];
export const NOPARK = [];
export const CLEAR = [];
export const ROWS = [];
export const EXTRAS = [];
