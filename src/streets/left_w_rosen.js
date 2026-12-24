// Rosengarten Street, South Saunders and West Cabarrus at the edge of downtown, then West Lenoir, West South, Fowle and South West: narrow new homes on raised porches, old cottages and new townhouse rows.
// Homes with a street photo are matched to it; the rest go by year, size and neighbors. No names, no house numbers.
import { home, street, shed, rows, up2, both, W, M } from './left_w_parts.js';
const rail = (k, a, b, y, z, c = 0x24272c) => k.rail(a, b, y, z - .02, z, { h: 1, s: .3, c });
const pergola = (k, q) => { const y = q.H + .6, z = q.Z - 1.2; for (const u of [q.u0 + .4, q.u1 - .4]) for (const v of [z, z - 2.8]) k.box(u - .07, u + .07, y, y + 2.3, v - .07, v + .07, 0x4a4e53); for (let i = 0; i < 6; i++) k.box(q.u0 + .2, q.u1 - .2, y + 2.3, y + 2.42, z - 2.9 + i * .58, z - 2.78 + i * .58, 0x4a4e53); rail(k, q.u0 + .1, q.u1 - .1, y, q.Z - .1); };
const slot = (k, q) => { const x = q.u + (q.u - q.u0) * .42; for (let g = 1; g < 3; g++) { k.box(x - .95, x + .95, q.y + g * 3 + .35, q.y + g * 3 + 2.55, q.Z, q.Z + .55, 0x2b2f33); k.glass(x - .8, x + .8, q.y + g * 3 + .5, q.y + g * 3 + 2.4, q.Z + .57, 'win', q.y); } };
const S = street('Rosengarten Street', [0,1], [1700,1825], [
  home([-755.6,1785.8], [-759.3,1784.1,-2.72,1,NaN,1], { s: 'col', r: 'front', c: 'cr', rc: 'k', sh: 0, n: 2, fl: 2, fy: 1.5, orn: 'vent', p: { post: 'sq' }, dr: .24, ch: '' }),
  home([-750.9,1776.7], [-754.5,1775,-2.72,1,NaN,1], { s: 'col', r: 'front', c: 'lb', rc: 'g', sh: 0, n: 2, fl: 2, fy: 1.5, orn: 'one', p: { post: 'sq' }, dr: -.24, ch: '', x: up2({ d: 1.7 }) }),
  home([-745.9,1766.1], [-749.5,1764.4,-2.72,1.4,NaN,1], { s: 'col', r: 'front', c: 'y', rc: 'k', sh: 0, n: 2, fl: 2, fy: 1.5, gc: 'w', orn: 'dia', p: { post: 'tn' }, dr: .24, ch: '' }),
  home([-734.6,1753.8], [-738.3,1752.5,-2.8,7.4,NaN,1], { s: 'col', r: 'side', c: 'g', rc: 'k', sh: 0, n: 3, fl: 2, fy: 1.3, g: [[-.2, .45, 'one', 0]], p: { post: 'sq', a: -.5, b: .5 }, dr: .2, ch: '' }),
  home([-731.4,1735], [-735.4,1734.5,-3.02,1.3,NaN,1], { s: 'bun', c: 'w', rc: 'g', d: '', p: { a: -.4, b: .4, post: 'sq' }, r: 'front', orn: 'vent', ch: 'C.2', cc: 'rb' }),
  home([-718.7,1727.3], [-718.4,1723.3,-1.49,3.5,NaN,1], { s: 'bun', r: 'side', c: 'w', rc: 'k', d: '', g: [[0, .5, 'vent', 0]], p: { post: 'tn', d: 1.8 }, ch: 'C.2', cc: 'rb', y: 'p', yw: 9 }),
  home([-765.3,1805.4], [-767,1809.1,2,1,NaN,1], { s: 'col', r: 'front', c: 'sa', rc: 'k', sh: 0, n: 2, fl: 2, fy: 1.4, orn: 'tri', p: { post: 'sq' }, dr: -.2, ch: '' }),
  home([-760.6,1796.7], [-764.3,1795.1,-2.73,1,NaN,1], { s: 'col', r: 'front', c: 'w', c2: 'mb', rc: 'm', sh: 0, n: 2, fl: 2, fy: 1.5, orn: 'vent', p: { post: 'sq' }, dr: .24, ch: '', x: up2({ d: 1.8 }) }),
  home([-735,1809.1], [-735.1,1812.7,1.6,1,NaN,1], { s: 'col', r: 'side', c: 'pg', rc: 'k', sh: 0, n: 6, fl: 2, e: 'hood', rise: 1.2, ch: '' }),
]);
export const { CFG, SPOTS, ROWS, EXTRAS } = S;
export const SAUNDERS = street('South Saunders Street', [0,1], [1700,1760], [
  home([-709.2,1732.6], [-705.2,1732.9,0.08,1,NaN,1], { s: 'col', sb: 1, sun: 0, c: 'tl', rc: 'k', sh: 0, n: 3, fl: 2, g: [[-.2, .42, 'one', 0]], p: { post: 'sq' }, dr: .2, ch: '', y: 's', yw: 10 }),
  home([-688.2,1733.7], [-692.1,1733.5,-3.11,1.5,NaN,1], { s: 'bun', r: 'side', c: 'lv', rc: 'k', d: 'g1', p: { post: 'tn', d: 2 }, dr: 0, ch: 'C.2', cc: 'rb', y: 'k', yw: 11, yo: 3.4 }),
]);
export const LENOIR = street('West Lenoir Street', [1,0], [-700,-535], [
  home([-671.6,1850.4], [-671.8,1854.4,1.62,1.8,NaN,1], { s: 'vic', r: 'side', c: 'y', rc: 'g', fl: 2, n: 3, g: [[-.22, .4, 'one', .4]], p: { post: 'tn', br: 'corner' }, ch: 'C.1', y: 's' }),
  home([-654.2,1888.1], [-654.1,1884.1,-1.54,11,NaN,1], { s: 'col', c: 'y', rc: 'k', sh: 0, n: 4, fl: 2, g: [[-.25, .4, 'vent', .4], [.28, .3, 'vent', 0]], p: { post: 'sq' }, dr: .15, ch: '', y: 'p', yw: 14 }),
  home([-653.9,1850.8], [-654.1,1854.8,1.62,2.5,NaN,1], { s: 'cft', r: 'side', fl: 1.5, c: 'g', rc: 'k', d: 's.5', n: 2, p: { eng: 1, post: 'sq' }, dr: .2, ch: '', y: 's' }),
  home([-637.8,1882.9], [-637.6,1879,-1.54,5,NaN,1], { s: 'col', r: 'front', c: 'mb', rc: 'k', sh: 0, n: 4, fl: 2, orn: 'vent', g: [[-.26, .42, 'one', .3], [.26, .42, 'one', .3]], p: { post: 'sq' }, dr: 0, ch: '', y: 'p', yw: 15 }),
  home([-636.2,1851.1], [-636.4,1855,1.63,3.2,NaN,1], { s: 'bun', r: 'side', c: 'g', rc: 'g', d: '', g: [[0, .45, 'one', 0]], p: { a: -.4, b: .4, post: 'sq' }, dr: .02, ch: 'C.24', cc: 'rb', y: 'r', yw: 14 }),
  shed([-686.2,1894.1], [-688.3,1890.7,-2.12,19.5], { c: 'gg', rc: 'k', d: 'roll', dn: 1 }),
  rows([-618.8,1883.8], [-618.7,1879.8,-1.54,5.1], [{ c: 'ch', c2: 'w', dc: 0xc8743a, x: pergola }, { c: 'gd', c2: 'g', dc: 0x2f5a78, x: pergola }, { c: 'ch', c2: 'w', dc: 0x8f3a30, x: pergola }], { flat: 1, fl: 3, f: 0x2b2f33, rc: 'd' }),
  rows([-551,1885.5], [-550.9,1881.5,-1.53,3.7], [{ c: 'gd', c2: 'w', dc: 0x23272a, x: slot }, { c: 'gd', c2: 'sw', dc: 0x23272a, x: slot }, { c: 'gd', c2: 'w', dc: 0x23272a, x: slot }, { c: 'gd', c2: 'sw', dc: 0x23272a, x: slot }], { flat: 1, fl: 3, f: 0x2b2f33, rc: 'd' }),
]);
export const FOWLE = street('Fowle Street', [0,1], [1975,2090], [
  rows([-645,2031.6], [-644.8,2027.7,-1.54,9.9], [{ c: 'rb', p: 1 }, { c: 'rb', p: 1 }, { c: 'rb', p: 1 }, { c: 'rb', p: 1 }], { fl: 1, rc: 'k', rise: 2.4 }),
  rows([-639.6,1982.1], [-639.5,1978.1,-1.54,12.3], [{ c: 'tr', p: 1 }, { c: 'tr', p: 1, dc: 0x7a3028 }, { c: 'tr', p: 1 }, { c: 'tr', p: 1, dc: 0x7a3028 }], { fl: 1, rc: 'k', rise: 2.4 }),
  rows([-612.2,1996.7], [-616.1,1996.6,-3.11,18.8], [{ c: 'rb', c2: 'g', p: 1, g: 1 }, { c: 'rb', c2: 'cr', p: 1, dc: 0x7a3028 }, { c: 'rb', c2: 'g', p: 1, g: 1 }, { c: 'rb', c2: 'cr', p: 1, dc: 0x7a3028 }, { c: 'rb', c2: 'g', p: 1, g: 1 }], { rc: 'k' }),
  rows([-588.7,2027.8], [-588.8,2031.8,1.6,8.6], [{ c: 'tr', c2: 'g', p: 1, g: 1 }, { c: 'tr', c2: 'tn', p: 1 }, { c: 'tr', c2: 'w', p: 1, g: 1 }, { c: 'tr', c2: 'tn', p: 1 }, { c: 'tr', c2: 'g', p: 1, g: 1 }], { rc: 'g' }),
  rows([-574.8,1999.5], [-570.8,1999.6,0.03,12.8], [{ c: 'rb', c2: 'w', p: 1, g: 1 }, { c: 'rb', c2: 'g', p: 1 }, { c: 'rb', c2: 'w', p: 1, g: 1 }], { rc: 'k' }),
  rows([-656.5,2071.1], [-660.5,2071,-3.12,7.5], [{ c: 'rb', p: 1 }, { c: 'rb', p: 1, dc: 0x2f5a48 }, { c: 'rb', p: 1 }, { c: 'rb', p: 1, dc: 0x2f5a48 }], { fl: 1, rc: 'g', rise: 2.6 }),
  rows([-618.3,2064.8], [-614.3,2064.9,0.03,23.4], [{ c: 'db', p: 1 }, { c: 'db', p: 1, dc: 0x7a3028 }, { c: 'db', p: 1 }], { fl: 1, rc: 'k', rise: 2.6 }),
  rows([-591.6,2073.9], [-591.8,2077.9,1.61,12.2], [{ c: 'tr', c2: 'w', p: 1, g: 1 }, { c: 'tr', c2: 'g', p: 1 }, { c: 'tr', c2: 'cr', p: 1, g: 1 }, { c: 'tr', c2: 'g', p: 1 }, { c: 'tr', c2: 'w', p: 1, g: 1 }], { rc: 'k' }),
]);
export const WEST = street('South West Street', [0,1], [1870,1910], [
  rows([-591.2,1890.3], [-587.2,1890.5,0.05,7.8], [{ c: 'bb', c2: 'bb', dc: 0x2b2f33, x: slot }, { c: 'gd', c2: 'gd', dc: 0x2b2f33, x: slot }, { c: 'bb', c2: 'bb', dc: 0x2b2f33, x: slot }, { c: 'gd', c2: 'gd', dc: 0x2b2f33, x: slot }], { flat: 1, fl: 3, f: 0x2b2f33, rc: 'd' }),
]);
