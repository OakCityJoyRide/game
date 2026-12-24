// Wake Forest Road at Wake Towne Drive: the terraced stone wall with its hedges below the apartments' parking lot.
import { M } from './southeast_parts.js';
import { shrub } from './dix_parts.js';
export const CFG = { name: 'Wake Forest Road', ax: [0, 1], sides: ['E', 'W'], x0: 1e6, x1: 1e6, cov: 0 };
const ST = 0xb7a487, ST2 = 0xa8957a, CAP = 0xc9bba0, GR = 0x4d7f3a, GR2 = 0x3f6f33, AZ = 0xd65a96;
const LINE = [[1544.5, -3684], [1552, -3673], [1557, -3662], [1558.5, -3650], [1557.5, -3640], [1554, -3630], [1549.5, -3619], [1544.5, -3607], [1538.5, -3595], [1534.5, -3580], [1531, -3568]];
const row = (k, s, y, z, r, c) => { for (const f of [.17, .5, .83]) shrub(k, s * f, y, z, r * (f === .5 ? 1.08 : .95), c); };
// blocks 2.5 m long; +z is uphill. Lower wall, planted step, upper wall, hedge at the lot's edge
const bed = LINE.slice(1).flatMap((b, i) => { const a = LINE[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 2.6)), h = Math.atan2(b[1] - a[1], b[0] - a[0]), s = L / n; return Array.from({ length: n }, (_, j) => ({ xz: [a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n, h], solid: [[0, s, 0]], draw(k, y, T) {
  const lot = T(s / 2, 8), g = Math.min(T(0, -.4), T(s, -.4)), H = lot - g; if (H < 1) return; const m = g + Math.max(.8, H * .5), q = (i * 5 + j) % 4;
  k.box(0, s + .04, g - .8, m, -.25, .25, q & 1 ? ST : ST2, M.brick); k.box(0, s + .04, m, m + .14, -.32, .32, CAP); k.box(0, s + .04, g - .4, m - .12, .25, 2.4, 0x6b5a44); row(k, s, m + .05, 1.05, .62, q === 2 ? AZ : GR);
  k.box(0, s + .04, m - .4, lot + .55, 2, 2.45, q & 1 ? ST2 : ST, M.brick); k.box(0, s + .04, lot + .55, lot + .69, 1.94, 2.52, CAP); k.box(0, s + .04, m - .4, lot + .02, 2.45, 7, 0x6f8f45); row(k, s, lot + .1, 3.5, .75, q & 1 ? GR2 : GR);
  row(k, s, g - .1, -1.4, .6, q === 0 ? AZ : GR2); } })); });
export const SPOTS = [], ROWS = [], EXTRAS = bed;
// the truck court behind Wegmans, level with the back drive
const COURT = [[1840, -3367], [1852, -3400], [1863, -3436], [1874, -3470], [1878, -3484], [1892, -3484], [1890, -3446], [1884, -3414], [1873, -3372], [1868, -3354], [1856, -3349], [1842, -3354]];
export const PAINT = [['#8a8c8e', COURT, 0]];
export const CLEAR = [...LINE.map(([x, z]) => [x + 1, z, 5]), [1858, -3370, 17], [1866, -3396, 15], [1873, -3420, 14], [1880, -3445, 13], [1883, -3470, 11]];
export const YOUNG = [[1562, -3657, 6], [1561, -3635, 6], [1553, -3614, 6], [1545, -3592, 6]];
