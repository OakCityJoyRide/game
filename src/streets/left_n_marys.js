// The rest of Saint Marys Street, Fairview Road and Glenwood Avenue, and their short side streets.
// Homes seen in a street photo are matched to it; the rest follow the measured roof shape, the year and the size on record. No names, no house numbers.
import { home, street } from './house_parts.js'; import { shed } from './left_n_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Saint Marys Street', [0,1], [-2190,-980], [
  shed([-1157,-2153], [-1159.9,-2155.2, -2.6], 'y', 'g', { lo: 1 }),
  home([-1186,-2146], [-1191, -2148, -2.58, 13.2, -2160.3, 0.84], { s: 'col', c: 'y', rc: 'g', g: [[-.25, .34, 0, .6], [.25, .34, 0, .6]], sh: 0, ch: 'R', cc: 'wb', y: 'h', e: 'flat' }),
  home([-1215,-2115], [-1219, -2116, -2.6, 7], { s: 'geo', r: 'side', c: 'wb', rc: 'k', n: 5, e: 'pil', ch: 'LR', cc: 'wb', rise: 2.1, yd: 0 }),
  shed([-1286,-2084], [-1282.5,-2081.1, 0.68], 'w', 'g', { r: 'hip', d: 1, dc: 0x5b4636 }),
  home([-1238,-2070], [-1232, -2078, -0.94, 9.3], { s: 'dut', c: 'bs', rc: 'g', p: { post: 'rd' } }),
  home([-1251,-2040], [-1257, -2043, -2.61, 12.7], { s: 'col', c: 'rb', rc: 'g', pitch: .95, ch: 'L', e: 'hood', sh: 1, rise: 2.8 }),
  home([-1262,-2021], [-1267, -2021, -2.95, 12.7], { s: 'col', c: 'w', rc: 'g', p: { a: -.3, b: .3, post: 'rd' }, rise: 1.7 }),
  shed([-1244,-2016], [-1247.4,-2017.2, -2.94], 'w', 'g', { r: 'hip', lo: 1 }),
  home([-1259,-1998], [-1270, -2000, -3.11, 12.7, -2001.5, 1], { s: 'bun', c: 'ls', rc: 'b', r: 'hip', rise: 4.3, p: { post: 'sq' }, d: '', y: 's' }),
  home([-1259,-1974], [-1269, -1976, -3.13, 15.2], { s: 'ran', c: 'gb', rc: 'k' }),
  shed([-1243,-1930], [-1248,-1930.5, -3.13], 'cb', 'g', { r: 'side', dc: 0x5b4636 }),
  shed([-1242,-1759], [-1244.8,-1758.8, 2.9], 'ob', 't'),
  shed([-1230,-1734], [-1234.1,-1732.6, 2.69], 'tp', 'g', { lo: 1, d: 1 }),
  shed([-1212,-1732], [-1215.2,-1731.1, 2.8], 'tp', 'g', { r: 'side', lo: 1, d: 1 }),
  shed([-1185,-1469], [-1188.2,-1471.2, -2.62], 'cr', 'k', { r: 'hip' }),
  shed([-1181,-1214], [-1185,-1213.4, 3.02], 'g', 'g', { dc: 0x2f3a46 }),
  shed([-1155,-1201], [-1157.2,-1202.4, -2.72], 'st', 'o', { r: 'side', d: 1, dc: 0x2f3a46 }),
  shed([-1154,-1019], [-1161.5,-1018.5, 3.04], 'wb', 'g', { r: 'hip', dc: 0x5b4636 }),
]);
export const FAIRVIEW = street('Fairview Road', [1,0], [-1310,-660], [
  home([-1275,-2101], [-1274, -2107, -0.9, 11.2, -1262.1, 1.04], { s: 'col', c: 'w', rc: 'g', ch: 'C-.2', cc: 'rb', y: 'h', e: 'ped', rise: 4.3 }),
  shed([-1215,-2036], [-1212.9,-2039.4, -0.92], 'st', 'g', { dc: 0x5b4636 }),
  shed([-1195,-2020], [-1193.4,-2022.1, -0.89], 'cr', 'k', { d: 1 }),
  shed([-1062,-2025], [-1064.2,-2022.4, 2.18], 'tb', 'l', { r: 'hip', dc: 0x5b4636 }),
  shed([-884,-1776], [-882.1,-1778.3, -0.94], 'w', 'b', { r: 'side' }),
  shed([-866,-1754], [-863.5,-1756.5, -0.94], 'w', 'k', { r: 'hip', dc: 0x3d4a45 }),
  shed([-857,-1739], [-854.7,-1741.6, -0.89], 'bb', 'k', { dc: 0x5b4636 }),
  shed([-764,-1799], [-765.9,-1796, 2.21], 'rb', 'g', { d: 1, dc: 0x3d4a45 }),
  shed([-764,-1789], [-766.3,-1786.6, 2.25], 'rb', 'g', { lo: 1 }),
  shed([-695,-1741], [-697.2,-1738.7, 2.24], 'rb', 'g'),
]);
export const GLENWOOD = street('Glenwood Avenue', [0,1], [-2270,-1360], [
  shed([-911,-2232], [-908.9,-2235.7, -0.88], 'w', 'b', { dc: 0x2f3a46 }),
  shed([-858,-2076], [-854.4,-2078.3, -0.53], 'w', 'g', { d: 1 }),
  shed([-725,-2062], [-727.5,-2059.3, 2.36], 'rb', 'k'),
  home([-821,-2034], [-814, -2037, -0.45, 32.9], { s: 'bun', c: 'w', rc: 'n', p: { eng: 1, post: 'sq' }, d: 'g1', lp: 1 }),
  shed([-767,-1950], [-763.3,-1951.4, -0.46], 'bb', 'g'),
  shed([-726,-1816], [-723.5,-1817.1, -0.43], 'tn', 'k', { d: 1 }),
  shed([-718,-1800], [-715.8,-1801.3, -0.57], 'cr', 'g', { r: 'side', dc: 0x2f3a46 }),
  shed([-709,-1791], [-706.3,-1791.9, -0.4], 'g', 'k', { d: 1, dc: 0x3d4a45 }),
  shed([-555,-1772], [-558.9,-1768.7, 2.44], 'st', 'k', { d: 0, dc: 0x5b4636 }),
  shed([-674,-1744], [-671.4,-1746.1, -0.54], 'w', 'l', { r: 'side', dc: 0x5b4636 }),
  shed([-550,-1713], [-552.1,-1709.7, 2.11], 'cr', 'l', { lo: 1 }),
  shed([-568,-1685], [-569.1,-1683.8, 2.18], 'sl', 'g', { r: 'side', d: 'p', dc: 0x5b4636 }),
  shed([-589,-1390], [-585.8,-1389.9, 0.05], 'w', 'k', { r: 'side', d: 1, dc: 0x2f3a46 }),
]);
export const PINEVIEW = street('Pineview Street', [0,1], [-1100,-1010], [
  home([-1281,-1064], [-1289, -1064, 2.99, 9.7], { s: 'tud', c: 'ob', rc: 'k', fl: 2, g: [[.24, .36, 'tri', 1.1]], dr: -.06, ch: 'L', sw: 1 }),
  home([-1279,-1042], [-1284, -1041, 2.96, 11.3], { s: 'col', c: 'w', rc: 'l', rise: 2.9, ch: 'R', p: { post: 'rd' }, n: 4 }),
]);
export const ARLINGTON = street('Arlington Street', [1,0], [-1290,-1220], [
  home([-1254,-1224], [-1272, -1216, 2.95, 1.2], { s: 'col', c: 'rb', rc: 'k', ch: '', sh: 0, t: 0x2b2e33, p: { a: -.3, b: .2, post: 'sq' }, n: 4, lp: 1 }),
]);
export const WILLIAMSON = street('Williamson Drive', [0,1], [-1080,-1010], [
  shed([-996,-1043], [-998.1,-1039.5, 2.06], 'tb', 'g'),
]);
export const WHITAKER = street('West Whitaker Mill Road', [1,0], [-470,-400], [
  home([-439,-1642], [-445, -1631, 1.98, 25.2], { s: 'ran', c: 'rb', rc: 'k', r: 'hip', rise: 3.3, p: { post: 'rd' }, d: '', sh: 0, ch: '' }),
]);
