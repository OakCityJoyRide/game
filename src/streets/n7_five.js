// Five Points, second pass on the open ground: paved walks in front of the shops, the brick apron of the church and the brick corner by the bank, planted islands and hedges in the shopping center lot.
import { put, isle, hedges, pole, sapling, K } from './n7_parts.js';
export const CFG = { name: 'Five Points second pass', ax: [1, 0], x0: 0, x1: 1 };
export const SPOTS = [], ROWS = [];
const WK = '#c9c2b4', BR = '#9a6e5c';
export const PAINT = [ [WK, [[-418.4, -1562.5], [-442.6, -1531]], 3.2], [WK, [[-446.7, -1525], [-453.9, -1515.7]], 3.2], [WK, [[-426.7, -1581.3], [-418.6, -1561]], 3],
  [WK, [[-622, -1642.5], [-556, -1590.3]], 7], [WK, [[-637, -1629.5], [-563, -1571]], 7], [WK, [[-603, -1697], [-590, -1669], [-574.5, -1635], [-558, -1599]], 6], [WK, [[-520.5, -1498], [-521, -1441]], 5], [WK, [[-546, -1498], [-547.5, -1450]], 5],
  [BR, [[-541, -1622], [-533, -1622], [-521, -1604], [-518, -1593], [-498, -1588], [-496, -1582], [-520, -1574], [-528, -1580]]], [BR, [[-569, -1572], [-553, -1565], [-549, -1560], [-565, -1544], [-569.5, -1547]]], ['#4f7a40', [[-562, -1559], [-554, -1558], [-562, -1551]]],
];
const ISL = [[-459.5, -1540], [-441, -1573.5], [-468.5, -1529]];
export const NOPARK = [...ISL.map((p) => [...p, 4.6]), [-452, -1590, 4]];
export const CLEAR = [[-453, -1529, 7], [-461, -1520, 6], [-521, -1584, 6], [-560, -1557, 6]];
export const EXTRAS = [
  ...ISL.map(([x, z]) => isle(x, z, .62, 8, 3.2, { n: 2, h: 7 })), pole(-450, -1557, .62, 8),
  ...hedges([[[-478, -1573.5], [-466, -1578]], [[-477.5, -1536], [-472, -1531.5]]], { h: .8, d: 1.2 }),
  /* maples at the bank corner, benches on the church's brick apron */
  ...[[-566, -1564], [-566.5, -1552]].map(([x, z]) => put(x, z, 0, (k, y) => sapling(k, 0, y, 0, 7), .3)),
  ...[[-533, -1604, 2], [-527, -1592, 2.2]].map(([x, z, a]) => put(x, z, a, (k, y) => { k.box(-.95, .95, y + .42, y + .5, -.25, .25, 0x6a4a34); k.box(-.95, .95, y + .62, y + .95, -.28, -.2, 0x6a4a34); for (const s of [-.8, .8]) k.box(s - .05, s + .05, y - .2, y + .95, -.26, .22, K); }, .6)),
];
