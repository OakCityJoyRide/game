// Fayetteville Street, second pass: the old Masonic Temple and Haywood buildings at Hargett Street, Exchange and Market Plazas, City Plaza. By eye from 2018-2026 street photographs.
import { OFF, M, W, K, bld, side, only, band, says, arches, flat, glassy, bays, planter, pergola, plazaTable, strings, awn } from './d7_parts.js';
export const CFG = OFF('Fayetteville center'), ROWS = [];
const BUFF = 0xcfc0a0, STN = 0xd9ccb0;
export const SPOTS = [
  // Masonic Temple, 1907: rusticated stone arches at the walk, buff floors above, broad cornice
  bld([99.6, 1284.4], 27.6, BUFF, { m: M.concrete, par: .5, pc: STN, hvac: 3, all: [(k, q) => k.box(q.X(0) - .02, q.X(1) + .02, q.base - 2, q.base + 7, 0, .16, STN, M.stone), only(8, (k, q) => { const n = Math.round(q.L / 4.6); for (let i = 0; i < n; i++) k.arch(q.X((i + .5) / n), q.base + .5, 3, 4.6, { z: .18, f: 0x3a3f44, k: 'lobby' }); }), band(6.9, .5, 0xe6d6b0, .4), only(8, flat(3.45, 6, { st: 4.6, y: 8, w: 2.2, h: 2.05, f: 0x5a4f3f, sill: 0xe6d6b0 })), band(-3.9, .3, 0xe6d6b0, .25), band(-.9, .5, 0xe6d6b0, .5), band(-.4, .5, 0xe6d6b0, .95)] }),
  // Haywood Building: periwinkle paint, dark steel windows
  bld([103, 1328], 13.8, 0x6a78a3, { m: M.oldBrick, par: .5, pc: 0x4d587c, hvac: 2 }, [[side(85.4, 1324.8, 13.3, 3.18), (k, q) => { k.box(q.X(0), q.X(1), q.base - 1, q.top, 0, .12, 0x7683ad); }, glassy(.05, .95, 6, { h: 3.4, k: 'retail', y: .3, door: [2], z: .12 }), (k, q) => { for (const y of [5.2, 9]) for (const f of [.2, .5, .8]) k.win(q.X(f), q.base + y, 3.1, 2.7, { z: .12, nx: 3, ny: 2, f: 0x24282d, sill: 0x4d587c }); }, band(3.9, .8, 0x2b2f38, .3), band(-.6, .6, 0x4d587c, .4)], [side(103.7, 1337.8, 18, 1.61), flat(3.7, 3, { st: 4.4, w: 1.2, h: 1.8, f: 0x4d587c })]]),
];
const RED = 0xc23a30, plz = (z, xs, s) => xs.map((x, i) => plazaTable(x, z + (i & 1 ? s : -s) * .9, RED));
export const EXTRAS = [
  // Exchange Plaza: planters with benches down both sides, a slatted pergola and lights overhead
  ...[96, 108, 128, 139].map((x) => planter(x, 1379.6 - (x - 100) * -.04, .04, 5, { seat: 1 })), ...[92, 104, 124, 136].map((x) => planter(x, 1389.4 + (x - 100) * .04, 3.18, 5, { seat: 1 })),
  pergola(117, 1388, .04, 7, 3), plazaTable(114.8, 1388, RED), plazaTable(119, 1388, RED), ...plz(1380.6, [101.5, 133.5], .4), strings([[90, 1378, 6.2], [100, 1391, 6.2], [110, 1378.6, 6.2], [120, 1391.6, 6.2], [130, 1379.2, 6.2], [140, 1392, 6.2]]),
  // Market Plaza: the same furniture, tables set out by the bank
  pergola(122, 1408.6, .04, 8, 3), plazaTable(119.6, 1408.6, RED), plazaTable(124.4, 1408.6, RED), ...[92, 104, 134].map((x) => planter(x, 1408 + (x - 100) * .04, 3.18, 5, { seat: 1 })), ...[97, 110, 131].map((x) => planter(x, 1417.2 + (x - 100) * .04, .04, 5, { seat: 1 })), ...plz(1416.4, [103.5, 117, 124.5], .3),
  strings([[90, 1406.4, 6.2], [100, 1418.2, 6.2], [110, 1407.2, 6.2], [120, 1418.8, 6.2], [130, 1408, 6.2], [140, 1419.4, 6.2]]),
];
