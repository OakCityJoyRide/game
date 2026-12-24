// Reid Street and Stone Street, west of Five Points.
// Homes seen in a street photo are matched to it; the rest follow the measured roof shape, the year and the size on record. No names, no house numbers.
import { home, street } from './house_parts.js'; import { shed } from './left_n_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Reid Street', [1,0], [-1100,-860], [
  home([-1061,-1735], [-1058, -1727, 1.08, 6.3], { s: 'col', c: 'rb', rc: 'g', r: 'front', orn: 'oval', rise: 1.8, ch: 'LR', e: 'hood', n: 3 }),
  home([-1038,-1699], [-1048, -1704, -2.16, 3.4], { s: 'ran', c: 'wb', rc: 'k', rise: 2.4 }),
  home([-1033,-1750], [-1030, -1744, 1, 9.8], { s: 'col', c: 'cb', rc: 'k', rise: 2.3, ch: '', sh: 0, t: 0x2b2e33, p: { a: -.45, b: .2, post: 'sq' }, lp: 1 }),
  shed([-1033,-1793], [-1030.6,-1789.9, 0.98], 'wb', 'l', { r: 'side', dc: 0x5b4636 }),
  home([-1016,-1767], [-1011, -1759, 0.95, 13.1], { s: 'col', c: 'wb', rc: 'l', r: 'front', orn: 'vent', rise: 3, ch: 'C.2', e: 'arch', yd: 0 }),
  shed([-1016,-1792], [-1013.6,-1788.9, 0.95], 'y', 'g', { r: 'hip', dc: 0x5b4636 }),
  shed([-1002,-1805], [-1000.1,-1802.4, 0.79], 'w', 'l', { r: 'side', lo: 1 }),
  home([-1000,-1779], [-994, -1773, 0.86, 13.3], { s: 'col', c: 'y', rc: 'g', r: 'front', orn: 'fan', rise: 2.8, ch: 'R', p: { a: -.3, b: .25, post: 'sq' }, n: 4, lp: 1 }),
  home([-995,-1717], [-1012, -1719, -2.43, 6.1, -1007.1, 0.87], { s: 'geo', c: 'sl', rc: 'k', rise: 2.8, ch: 'C.2', p: { a: -.45, b: .3, post: 'sq' }, n: 3, y: 'b' }),
  home([-983,-1791], [-977, -1784, 0.76, 9.2, -963.6, 0.7], { s: 'col', c: 'w', rc: 'l', r: 'front', orn: 'vent', rise: 2, ch: 'L', sh: 0x3b4a5c, e: 'pil', n: 4, y: 'r' }),
  home([-977,-1807], [-968, -1801, 0.7, 13.9, -951.1, 0.63], { s: 'col', c: 'gg', rc: 'b', rise: 2.6, ch: 'L', sh: 0x35503f, e: 'ped', n: 3, y: 'i' }),
  home([-943,-1766], [-944, -1769, -2.47, 8.9], { s: 'ran', c: 'db', rc: 'l', rise: 2.2 }),
  shed([-921,-1786], [-923.5,-1787.9, -2.43], 'rb', 'g', { r: 'side', lo: 1, d: 1, dc: 0x3d4a45 }),
  shed([-919,-1765], [-921.5,-1767, -2.47], 'db', 'l', { r: 'side', lo: 1 }),
  home([-909,-1808], [-912, -1810, -2.5, 10.5], { s: 'col', c: 'rb', rc: 'g', rise: 3.2, ch: 'LR', n: 8, e: 'ped' }),
  shed([-901,-1789], [-904.5,-1792.1, -2.46], 'rb', 'g', { d: 1 }),
  shed([-899,-1764], [-902.5,-1766.8, -2.46], 'db', 'b', { r: 'hip', lo: 1, dc: 0x2f3a46 }),
]);
export const STONE = street('Stone Street', [1,0], [-1280,-1030], [
  shed([-1246,-1785], [-1247.2,-1788.2, -1.88], 'w', 'b', { lo: 1 }),
  home([-1244,-1856], [-1244, -1851, 1.58, 15.3], { s: 'col', c: 'wb', rc: 'k', rise: 2.4, ch: 'R', e: 'semi' }),
  home([-1237,-1801], [-1237, -1805, -1.42, 13.3], { s: 'geo', c: 'w', rc: 'b', rise: 1.8, ch: 'R', sh: 0x35503f, e: 'arch' }),
  shed([-1220,-1768], [-1216.9,-1772.5, -1.04], 'w', 'b', { d: 1, dc: 0x2f3a46 }),
  home([-1181,-1844], [-1180, -1839, 1.3, 8, -1176.1, 1.1], { s: 'col', c: 'ob', rc: 'g', rise: 2.7, ch: 'LR', p: { a: -.45, b: .2, post: 'sq' }, y: 'r', lp: 1 }),
  home([-1180,-1797], [-1180, -1806, -1.88, 9.3, -1186.7, 1.04], { s: 'geo', c: 'ls', rc: 'g', rise: 2.8, ch: 'L', sh: 0x3b4a5c, p: { a: -.25, b: .2, post: 'sq' }, n: 3, y: 'r' }),
  home([-1125,-1872], [-1119, -1867, 0.78, 8.7], { s: 'tud', c: 'rb', rc: 'b', fl: 1, g: [[-.12, .46, 'one', 1.1]] }),
  shed([-1119,-1885], [-1116.3,-1882.7, 0.77], 'rb', 'b', { lo: 1, dc: 0x3d4a45 }),
  shed([-1118,-1918], [-1115.7,-1916.2, 0.67], 'g', 'k', { r: 'hip', d: 'p' }),
  home([-1101,-1897], [-1096, -1892, 0.7, 9.3, -1081.5, 0.61], { s: 'col', c: 'gg', rc: 'k', rise: 3.4, ch: 'L', e: 'two', y: 's' }),
  home([-1100,-1819], [-1105, -1827, -2.01, 15.2], { s: 'col', c: 'gb', rc: 'l', r: 'front', orn: 'vent', rise: 1.9, ch: 'R', sh: 0, e: 'flat', n: 3 }),
  shed([-1073,-1820], [-1074.4,-1823.1, -1.99], 'gb', 'l', { r: 'side', d: 1, dc: 0x5b4636 }),
  home([-1067,-1849], [-1071, -1853, -2.36, 18.7, -1090.6, 0.64], { s: 'col', c: 'db', rc: 'g', rise: 2.1, ch: 'L', e: 'pil', y: 'b', lp: 1 }),
  shed([-1064,-1826], [-1066.7,-1828.2, -2.36], 'db', 'g', { d: 1, dc: 0x3d4a45 }),
]);
