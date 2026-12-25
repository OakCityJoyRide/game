// Bladen Street, Coleman Street, Quarry Street and the last homes near East Hargett and East Martin Streets. Modelled by eye from street photographs, 2018-2026; homes no photograph shows go by their year, height and plan.
import { lot, oaks } from './left_sd_parts.js';
export const BLADEN = oaks('Bladen Street', [0, 1], [1363, 1493], [
  lot([1282.5,1383.4], [1283.3, 1389, 1.59, 12, 1389], 'ran', { c: 'rb', rc: 'g', sh: 1 }),
  lot([1302,1390.2], [1296.2, 1396.8, 2.09, 12, 1396.8], 'ran', { c: 'ob', rc: 'b' }),
  lot([1262.1,1397.1], [1264.4, 1398.9, 0.02, 12, 1398.9], 'ng', { c: 'g', rc: 'k' }),
  lot([1304.6,1414.4], [1301.5, 1414.4, 3.13, 10, 1414.4], 'dup', { c: 'rb', rc: 'k', dr: -0.25, dr2: 0.25 }),
  lot([1303.8,1438], [1300.4, 1437.8, -3.1, 7.5, 1437.8], 'gi', { c: 'w', rc: 'g', n: 4 }),
  lot([1272.9,1442.2], [1277.7, 1442.4, 0.04, 2, 1442.4], 'dup', { c: 'bf2', rc: 'g', dr: -0.25, dr2: 0.25 }),
  lot([1302.8,1463.6], [1298.4, 1463.4, -3.09, 6.3, 1463.4], 'ran', { c: 'bb', rc: 'g', r: 'hip' }),
  lot([1272.1,1472.3], [1276.8, 1472.4, 0.03, 1.5, 1472.4], 'gi', { c: 'tn', rc: 'bm', sh: 0, n: 4 }),
], { sides: ['E', 'W'] });
export const COLEMAN = oaks('Coleman Street', [0, 1], [1843, 1932], [
  lot([1605.7,1863.6], [1597.4, 1863.6, 3.14, 9.3, 1863.6], 'gi', { c: 'y', rc: 'b' }),
  lot([1600.9,1879.3], [1596.1, 1877.6, -3.11, 8.1, 1877.6], 'ran', { c: 'rb', rc: 'g', r: 'front', gc: 'w', n: 3, p: { post: 'sq', a: -0.35, b: 0.35, d: 1.7 } }),
  lot([1561,1884.2], [1566.1, 1882.4, 0, 8.7, 1882.4], 'cft', { c: 'w', rc: 'g', p: { post: 'sq', a: -0.3, b: 0.3 } }),
  lot([1601,1894.2], [1596.1, 1894, -3.11, 8.1, 1894], 'nt', { c: 'sl', rc: 'k' }),
  lot([1557.6,1903.1], [1563.8, 1903.2, 0.02, 10.9, 1903.2], 'ran', { c: 'cr', rc: 'b', r: 'hip', ch: 'C.2', sh: 0 }),
  lot([1601.4,1911.9], [1595.6, 1909.1, -2.69, 7.7, 1909.1], 'nt', { c: 'sf', rc: 'k' }),
], { sides: ['E', 'W'] });
export const QUARRY = oaks('Quarry Street', [0, 1], [1938, 1979], [
  lot([1493.2,1958.9], [1498, 1959.1, 0.05, 4.3, 1959.1], 'hip', { c: 'tp', rc: 'g', ch: 'C.3' }),
], { sides: ['E', 'W'] });
export const HARGETT = oaks('East Hargett Street', [1, 0], [1307, 1348], [
  lot([1327.6,1307.4], [1327.7, 1312.8, 1.56, 3, 1327.7], 'gi', { c: 'cr', rc: 'g', sh: 0 }),
], { sides: ['N', 'S'] });
export const MARTIN = oaks('East Martin Street', [1, 0], [1099, 1551], [
  lot([1119.3,1524], [1119.6, 1515.9, -1.53, 12, 1119.6], 'ng', { c: 'w', rc: 'k' }),
  lot([1176.9,1536.9], [1177.1, 1533, -1.52, 3, 1177.1], 'hip', { c: 'pb', rc: 'k' }),
  lot([1285.8,1557.7], [1285.7, 1551.2, -1.59, 3, 1285.7], 'cot', { c: 'omt', rc: 'g', ch: 'C.2', cc: 'gn' }),
  lot([1512.9,1531], [1513, 1526.9, -1.54, 8.8, 1513], 'tri', { c: 'pb', rc: 'k', gg: 'br', dc: 0x2f8f8c, p: { post: 'sq', br: undefined } }),
  lot([1530.2,1557.7], [1530.3, 1553.4, -1.55, 3, 1530.3], 'cot', { c: 'w', rc: 'b' }),
], { sides: ['N', 'S'] });
