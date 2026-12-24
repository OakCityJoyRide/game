// Smedes Place and the streets around it by the Village District.
// Homes seen in a street photo are matched to it; the rest follow the measured roof shape, the year and the size on record. No names, no house numbers.
import { home, street } from './house_parts.js'; import { shed } from './left_n_parts.js'; import { SP_ROW1, SP_ROW3, SP_ROW2, SP_SUNBELT, SP_BANK } from './left_n_special.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Smedes Place', [0,1], [-430,-230], [
  home([-1695,-394], [-1693, -388, 1.12, 10.4, -371.9, 0.45], { s: 'ran', c: 'w', rc: 'l', r: 'side', pitch: .5, rise: 1.8, sh: 0, y: 'b' }),
  home([-1723,-379], [-1720, -375, 1.11, 10.3], { s: 'cape', c: 'wb', rc: 'k', rise: 1.8, ch: 'L', e: 'ped', d: 's.6' }),
  home([-1751,-366], [-1744, -361, 1.12, 8.1], { s: 'ran', c: 'rb', rc: 'g', rise: 1.9, sh: 0, r: 'side', pitch: .5 }),
  home([-1778,-355], [-1773, -346, 0.95, 10.4, -331.1, 0.43], { s: 'geo', c: 'ch', rc: 'k', ch: '', sh: 0, t: 0xf4f1e8, e: 'arch', y: 's' }),
  home([-1684,-345], [-1687, -351, -2.03, 10.1], { s: 'ran', c: 'bb', rc: 'b', rise: 1.5, g: [[-.28, .32, 'vent', 1]], sh: 0 }),
  home([-1800,-323], [-1795, -321, 0.68, 8.6], { s: 'cape', c: 'gg', rc: 'l', rise: 1.8, ch: 'L', e: 'fan', d: 'g2' }),
  home([-1733,-322], [-1736, -325, -2.08, 11.5], { s: 'ran', c: 'rb', rc: 'l', r: 'side', pitch: .5, rise: 1.7, g: [[.28, .32, 'oval', 1]] }),
  home([-1757,-303], [-1761, -311, -2.39, 8.1, -321.8, 0.87], { s: 'ran', c: 'db', rc: 'l', rise: 1.5, y: 'r', lp: 1 }),
  shed([-1750,-277], [-1756.4,-277.2, -3.08], 'db', 'l', { dc: 0x2f3a46 }),
  home([-1780.8,-268.8], [-1783, -269, -3.07, 9], { s: 'geo', c: 'wb', rc: 'k', rise: 2.5, ch: 'L', p: { post: 'rd' } }),
]);
export const DANIELS = street('Daniels Street', [0,1], [-730,-360], [
  home([-1644,-697], [-1644, -693, 1.58, 38.4], { s: 'col', c: 'tb', rc: 'g', rise: 1.8, ch: 'R', e: 'two' }),
  home([-1713,-684], [-1711, -680, 1, 55], { s: 'geo', c: 'wb', rc: 'b', rise: 2, ch: 'L', e: 'arch' }),
  home([-1731.7,-645.5], [-1724, -643, 0.33, 31.8], { s: 'col', c: 'rb', rc: 'g', g: [[.26, .36, 'vent', .7]], rise: 1.8, ch: 'R', e: 'pil', n: 3 }),
  shed([-1794,-394], [-1798.1,-395.7, -2.72], 'ob', 'k'),
]);
export const SUTTON = street('Sutton Drive', [1,0], [-1740,-1630], [
  home([-1702,-535], [-1698, -539, -0.98, 11.6], { s: 'ran', c: 'rb', rc: 'b', rise: 1.6 }),
  home([-1661,-566], [-1668, -562, 2.19, 9.2], { s: 'ran', c: 'ob', rc: 'g', r: 'side', pitch: .55, g: [[.26, .32, 'vent', 1]], gc: 'w', p: { a: -.3, b: .1, post: 'sq' }, yd: 0 }),
]);
export const GRAHAM = street('Graham Street', [1,0], [-1810,-1700], [
  home([-1771,-409], [-1775, -417, -1.53, 9.8], { s: 'ran', c: 'ob', rc: 'k', r: 'side', pitch: .5, g: [[.28, .32, 'oval', 1]], lp: 1 }),
  home([-1738,-411], [-1745, -418, -2.01, 11.2, -1750.8, 0.68], { s: 'ran', c: 'tb', rc: 'l', r: 'side', pitch: .5, rise: 1.3, g: [[-.28, .32, 'oval', 1]], sh: 0, y: 'p' }),
]);
export const OBERLINV = street('Oberlin Village Drive', [1,0], [-1880,-1770], [
  home([-1846,-608], [-1845, -600, 1.57, 5.2], { s: 'cft', c: 'g', rc: 'g', p: { post: 'sq' }, d: 's.5', lp: 1, orn: 'truss' }),
  SP_ROW1,
  SP_ROW3,
  SP_ROW2,
]);
export const OBERLIN = street('Oberlin Road', [0,1], [-510,-440], [
  SP_SUNBELT,
]);
export const SMALLWOOD = street('Smallwood Drive', [1,0], [-2050,-1980], [
  SP_BANK,
]);
