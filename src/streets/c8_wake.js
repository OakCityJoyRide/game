// Creekside Crossing and Wake Forest Road, second pass on the open ground: paved shop walks, planted islands and tall lights in the lot, hedges by the street, the Valero price sign, the high-water sign by the creek.
import { put, isles, isle, pole, hedges, bench, corral, K, M, BLK } from './n7_parts.js';
export const CFG = { name: 'Creekside Crossing second pass', ax: [1, 0], x0: 0, x1: 1 };
export const SPOTS = [], ROWS = [];
const R = .39, A = 1.95, CO = '#c6c0b3';
/* ends of the parking rows by the back drive, the breaks half way, the ends by the shops */
const N = [[1219.5, -3310], [1236.6, -3304], [1253.7, -3295.8], [1270, -3289.5], [1286.5, -3282.6], [1303.6, -3275.8], [1320.7, -3267.8], [1336.9, -3261.4]], MID = [[1229.8, -3282.6], [1262, -3269], [1295.4, -3254.6], [1329, -3241.6]], S = [[1203.8, -3271], [1238, -3257], [1271.5, -3243], [1305.7, -3229.7]], SM = [[1312, -3200.5, 8], [1298, -3164, 8]];
const ISL = [...N, ...MID, ...S, ...SM];
export const NOPARK = [...ISL.flatMap(([x, z]) => [-3.5, 0, 3.5].map((t) => [x + Math.cos(R) * t, z + Math.sin(R) * t, 3.2])), [1344, -3236, 4], [1340, -3227, 4], [1348, -3246, 4]];
export const CLEAR = [...ISL.map(([x, z]) => [x, z, 3.5]), [1010, -3466, 5], [1016, -3462, 5], [1005, -3470, 5], [1292, -3222, 4], [1300, -3216, 4]];
export const PAINT = [
  ['#7b7e84', [[1188, -3270], [1290, -3229.8]], 5],
  [CO, [[1190, -3265], [1263, -3237], [1296.8, -3223.4], [1301.8, -3216], [1284.4, -3169.4], [1262, -3176], [1268, -3214], [1190, -3244]]],
];
/* price sign: two blue panels side by side on a low brick foot */
const price = (k, y) => { k.box(-1.9, 1.9, y - .6, y + .9, -.3, .3, 0x8f5a44, M.brick); for (const u of [-1.5, 1.5]) k.box(u - .1, u + .1, y + .9, y + 2.2, -.1, .1, 0xb9c0c5); k.box(-2, 2, y + 2.1, y + 4.3, -.2, .2, 0xf4f4f0); for (const s of [1, -1]) for (const [a, b, t, bg, o] of [[-1.9, -.05, ['2.85', '3.49'], '#1d4f94', { lines: 2 }], [.05, 1.9, 'Valero', '#2468b4', {}]]) k.flat([[s * a, y + 2.2, s * .22], [s * b, y + 2.2, s * .22], [s * b, y + 4.2, s * .22], [s * a, y + 4.2, s * .22]], { t, bg, fg: '#fff', font: 'sans', ...o }, 1.85, 2); };
const water = (k, y) => { k.box(-.05, .05, y - .3, y + 3.9, -.05, .05, 0x9aa1a6); for (const [r, c, z] of [[1, 0x24272c, .06], [.92, 0xf2b322, .08]]) { const p = [[0, y + 2.9 - r, z], [r, y + 2.9, z], [0, y + 2.9 + r, z], [-r, y + 2.9, z]]; k.poly(p, c); if (r === 1) k.poly(p.map(([u, v]) => [u, v, -.06]).reverse(), 0x8d9296); } k.sign(0, y + 2.9, 1.05, .95, { t: ['HIGH', 'WATER', 'WHEN', 'FLASHING'], fg: '#24272c', font: 'cond', lines: 4 }, .1); k.box(-.4, .4, y + 4, y + 4.06, -.3, .3, 0x2b3a5a); };
export const EXTRAS = [
  ...isles(N, R, 11, 4.6, { n: 1, h: 8, g: 0x5a4032 }), ...isles(MID, R, 10, 4.4, { n: 1, h: 8, g: 0x5a4032 }), ...isles(S, R, 11, 4.6, { n: 1, h: 7.5, g: 0x5a4032 }), ...isles(SM, R, 8, 4, { n: 1, h: 7 }),
  isle(1344, -3236, A, 32, 2.4, { n: 3, h: 7 }),
  ...[[1246, -3276], [1312, -3249]].map(([x, z]) => pole(x, z, R, 11)),
  /* bed by the end of the shops, hedge at the street, shrubs on the drive in */
  ...hedges([[[1304, -3216.5], [1319, -3210.5]]], { h: .9, d: 1.6 }), ...hedges([[[1291, -3342.5], [1304, -3336.5]], [[1324, -3330.5], [1344, -3322.5], [1366, -3314.5]], [[1236, -3315.5], [1258, -3306.5], [1281, -3297]]], { h: .85, d: 1.5 }), ...hedges([[[1199, -3318], [1190, -3288]]], { h: 1.2, d: 1.6 }),
  ...[[1234, -3245.4], [1286.5, -3222.6]].map(([x, z]) => put(x, z, -1.18, bench, .4)), corral(1213, -3282, A), corral(1256, -3262, A),
  /* tall hedge in front of the Hilton's lot */
  ...hedges([[[1840.5, -4353], [1829, -4325]]], { h: 1.7, d: 1.5 }),
  put(1009, -3467, R, price, [[-1.9, 1.9, 0]]), put(1352.5, -3096, -1.1, water, .2),
];
