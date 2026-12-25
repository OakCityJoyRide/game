// Raleigh Iron Works and Gateway Plaza, second pass on the open ground: the lane's grass beds, gold and black lamps and vine-covered trusses, paved lots and walks, the round steel screen, the red pergola, trees along the plaza lot.
import { put, pole, hedge, sapling, bench, table, M, K, BLK, MULCH } from './n7_parts.js';
import { umbrella } from './wfs_parts.js'; import { grass, bush } from './atl_parts.js';
export const CFG = { name: 'Iron Works second pass', ax: [1, 0], x0: 0, x1: 1 };
export const SPOTS = [], ROWS = [];
const AS = '#7b7e84', CO = '#c6c0b3', GOLD = 0xd8932a, RED = 0xb8342e;
const along = (P, st, f) => P.slice(1).flatMap((b, i) => { const a = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.floor(L / st)); return Array.from({ length: n }, (_, j) => f(a[0] + (b[0] - a[0]) * (j + .5) / n, a[1] + (b[1] - a[1]) * (j + .5) / n, j, Math.atan2(b[1] - a[1], b[0] - a[0]))); });
/* strips beside the lane, curb to walk */
const W1 = [[1831.9, -1948.8], [1855.3, -2008.9]], W2 = [[1857.5, -2014.5], [1872, -2050.8]], E1 = [[1842, -1943.2], [1865.5, -2003.3]], E2 = [[1867.1, -2007.4], [1882, -2045]], T1 = [[1898.8, -2076], [1895, -2084], [1893.4, -2090.2], [1892.9, -2095], [1897.8, -2120], [1922, -2192]], S1 = [[1839.5, -1910.1], [1860.1, -1901.2]], S2 = [[1886, -1896.5], [1897.8, -1896], [1910, -1899]];
/* a clump of tall grass with a low shrub, one piece for every few meters of bed */
const clump = (x, z, j, a) => put(x, z, a, (k, y, g) => { for (let i = 0; i < 4; i++) { const u = -1.6 + i * 1.05, v = ((i * 7 + j) % 3 - 1) * .3, b = g(u, v) - .05, h = 1 + ((i * 5 + j * 3) % 4) * .16; if (k.road?.(u, v, -.3)) continue; if ((i + j) % 4 === 3) { k.ball(u, b + .35, v, .55, j % 3 ? 0x54803f : 0x6f8f5a, .85); continue; } for (let q = 0; q < 5; q++) { const e = q * 1.257, c = [0x8fa860, 0xa9b070, 0x7c9a55][(q + j) % 3], X = Math.cos(e) * .5, Z = Math.sin(e) * .5; k.poly([[u - .12, b, v], [u + .12, b, v], [u + X, b + h, v + Z]], c); k.poly([[u + .12, b, v], [u - .12, b, v], [u + X, b + h, v + Z]], c); } } });
const lampost = (s) => (k, y) => { k.cyl(0, y - .3, 0, .13, .11, 4, GOLD, 8); k.cyl(0, y + 3.7, 0, .1, .08, 3.4, BLK, 8); k.bar([0, y + 6.8, 0], [s * 1.1, y + 6.9, 0], .04, BLK); k.cyl(s * 1.1, y + 6.35, 0, .34, .1, .45, BLK, 10); k.glow(s * 1.1, y + 6.32, 0, .32, .05, .32, 0xffe2a8); };
/* rusty steel lattice column wrapped in vines */
const vine = (k, y) => { for (const [u, v] of [[-.45, -.45], [.45, -.45], [.45, .45], [-.45, .45]]) k.box(u - .06, u + .06, y - .3, y + 4.2, v - .06, v + .06, 0x8a4a30); for (let i = 0; i < 4; i++) for (const v of [-.45, .45]) k.bar([i & 1 ? .45 : -.45, y + i, v], [i & 1 ? -.45 : .45, y + i + 1, v], .03, 0x8a4a30); for (const [u, h, v, r] of [[0, 4.6, 0, 1.5], [-1.1, 4, .4, 1], [1.1, 4.1, -.4, 1.05], [.2, 3.2, .7, .8]]) k.ball(u, y + h, v, r, h > 4.3 ? 0x5c8a44 : 0x47733a, .75); };
/* round screen of brown steel slats on posts */
const drum = (r, h) => (k, y, g) => { const n = 20, b = Math.min(y, g(r, 0), g(-r, 0), g(0, r), g(0, -r)) - .3; for (let i = 0; i < n; i++) { const a = i / n * 6.283, e = (i + 1) / n * 6.283, p = [Math.cos(a) * r, Math.sin(a) * r], q = [Math.cos(e) * r, Math.sin(e) * r]; k.box(p[0] - .12, p[0] + .12, b, y + h, p[1] - .12, p[1] + .12, 0x5a3f33); for (const t of [.35, h * .5, h - .1]) k.bar([p[0], y + t, p[1]], [q[0], y + t, q[1]], .1, 0x5a3f33); if (i % 5) for (const s of [1, -1]) { const A = [p[0], y + .5, p[1]], B = [q[0], y + .5, q[1]], C = [q[0], y + h * .5, q[1]], D = [p[0], y + h * .5, p[1]]; k.poly(s > 0 ? [A, B, C, D] : [D, C, B, A], 0x7d5a48, M.corrugated); } } };
export const NOPARK = [[1868, -1904, 8], [1766, -1960, 4], [1840, -1936, 3]];
export const CLEAR = [[1848, -1932, 7], [1858, -1930, 7], [1868, -1908, 8], [1880, -1932, 9], [1872, -1930, 8], [1890, -1925, 7], [1712, -1935, 9], [1725, -1945, 9], [1740, -1938, 9], [1755, -1938, 9], [1738, -1952, 9], [1905, -2110, 7]];
export const PAINT = [
  /* lots north of Whitaker Mill Road, the plaza walks, the packed gravel yard behind the bow hall */
  [AS, [[1759, -1976], [1766, -1960], [1823, -1941], [1818, -1927], [1752, -1934], [1750, -1950]]], [AS, [[1846, -1934], [1872, -1928], [1921, -1912], [1917, -1899], [1899, -1904], [1866, -1916]]],
  [CO, [[1758, -1977], [1822, -1952]], 6], [CO, [[1843, -1934.5], [1878, -1946.5]], 5], [CO, [[1886, -1897], [1902, -1897], [1902, -1912], [1886, -1912]]],
  [CO, [[1798, -2076], [1858, -2055], [1874, -2058], [1880, -2070], [1868, -2078], [1862, -2069], [1806, -2087]]],
  ['#a39c90', [[1908, -2040], [1925, -2052], [1975, -2030], [1960, -1950], [1925, -1935], [1884, -1944]]],
  ...[W1, W2, E1, E2, T1, S1, S2].map((p) => ['#6f5a49', p, 2.2]),
];
export const EXTRAS = [
  ...[W1, W2, E1, E2].flatMap((p) => along(p, 5.4, clump)), ...[T1, S1, S2].flatMap((p) => along(p, 8, clump)),
  ...along(W1, 21, (x, z) => put(x, z, .38, lampost(1), .3)), ...along(W2, 21, (x, z) => put(x, z, .38, lampost(1), .3)), ...along(E1, 21, (x, z) => put(x, z, .38, lampost(-1), .3)), ...along(E2, 21, (x, z) => put(x, z, .38, lampost(-1), .3)),
  ...[[1840, -1969.5], [1848, -1990], [1861.5, -2025], [1868, -2041]].map(([x, z]) => put(x, z, 0, (k, y) => sapling(k, 0, y, 0, 6.5), .25)), ...[[1849.3, -1962], [1857.3, -1982.4], [1870.6, -2016], [1877, -2032.5], [1895.6, -2107], [1903, -2135]].map(([x, z]) => put(x, z, 0, (k, y) => sapling(k, 0, y, 0, 7.8), .25)),
  ...[[1863.6, -2052], [1866.4, -2058], [1830.4, -1955.4], [1828, -1949.6]].map(([x, z]) => put(x, z, .38, vine, .6)),
  put(1868, -1904, 0, drum(4.7, 7.4), 4.9), put(1754.5, -1966, 0, drum(4, 5), 4.2),
  /* red steel pergola between the lot and the lane, green umbrellas */
  put(1815, -1949.6, -.34, (k, y, g) => { for (const u of [-5, 0, 5]) { for (const v of [-1.6, 1.6]) { const b = g(u, v); k.box(u - .1, u + .1, b - .3, y + 3, v - .1, v + .1, RED); } k.box(u - .08, u + .08, y + 3, y + 3.2, -2, 2, RED); } for (const v of [-1.6, 1.6]) k.box(-5.6, 5.6, y + 2.84, y + 3.02, v - .08, v + .08, RED); }, .5),
  umbrella(1811, -1953.6, 0xa8d0b4), umbrella(1819, -1951, 0xa8d0b4), umbrella(1846, -2064.5, 0x2f6fb0), umbrella(1836, -2067.6, 0x2f6fb0), umbrella(1826, -2071, 0x2f6fb0), umbrella(1852, -2070, 0xf0b428), umbrella(1842, -2077.5, 0xf0b428),
  /* red and black boards at the ways in */
  ...[[1838.6, -1938.5, .38], [1887, -2064.5, -.6]].map(([x, z, a]) => put(x, z, a, (k, y) => { k.box(-.75, .75, y + .4, y + 3.1, -.08, .08, 0x26292d); k.box(-.75, .75, y + 3.1, y + 3.7, -.08, .08, RED); k.box(-.07, .07, y - .4, y + .4, -.07, .07, K); k.sign(0, y + 3.4, 1.1, .42, { t: 'RIW', fg: '#fff', font: 'sans' }, .1); }, .8)),
  /* Gateway Plaza: young trees along the boulevard edge of the lot and on the islands */
  ...along([[2346, -1796.5], [2392, -1767.5], [2428, -1744]], 11, (x, z, j) => put(x, z, 0, (k, y) => sapling(k, 0, y, 0, 7 + j % 2), .3)), ...[[2369, -1753.5], [2391, -1748], [2364, -1735], [2387, -1729], [2309, -1762.5], [2308, -1733]].map(([x, z]) => put(x, z, 0, (k, y) => sapling(k, 0, y, 0, 6.4), .3)),
];
