// Oakwood's little corner stores among the houses: two on North Bloodworth Street, and the white false-front store at Lane and Linden.
import { oak, oaks } from './oakwood_parts.js';
import { M, W } from '../street_parts.js';
const DK = 0x1f2225;
// shop windows between u0 and u1: a dark frame, n big panes and a row of transoms; lit at night like the other shops
const show = (k, z, u0, u1, y, n, fr = DK) => { const w = (u1 - u0) / n; k.box(u0 - .1, u1 + .1, y - .1, y + 2.75, z, z + .06, fr); for (let i = 0; i < n; i++) { k.glass(u0 + w * i + .05, u0 + w * (i + 1) - .05, y, y + 1.95, z + .09, 'retail', y); k.glass(u0 + w * i + .05, u0 + w * (i + 1) - .05, y + 2.08, y + 2.65, z + .09, 'retail', y); } };
const door = (k, z, u, y, c) => { k.box(u - .65, u + .65, y - .3, y + 2.75, z, z + .07, DK); k.box(u - .5, u + .5, y - .3, y + 2.05, z + .05, z + .12, c); k.glass(u - .32, u + .32, y + .7, y + 1.8, z + .14, 'win', y - 1); };
export const { CFG, SPOTS, ROWS, EXTRAS } = oaks('North Bloodworth Street', [0, 1], [700, 760], [
  // white painted store, big black panes
  oak([615, 718], [623, 718, .04, 0], { s: 'geo', fl: 1, r: 'flat', c: 'wb', n: 0, sh: 0, e: 'none', ch: '', fh: 3.9, fy: .15, dr: 0, yd: 0, x(k, { y, B, R, zf }) { const u = (B[0] + B[1]) / 2; k.box(B[0] + .2, B[1] - .2, y - .2, y + 3, zf - .02, zf + .05, 0xedeae1, M.lap); show(k, zf + .04, B[0] + .8, u - 1, y + .45, 3); show(k, zf + .04, u + 1, B[1] - .8, y + .45, 3); door(k, zf + .04, u, y + .3, 0x2b2f33); k.box(B[0] - .1, B[1] + .1, R.y1 + .3, R.y1 + .5, zf - .3, zf + .16, 0xd6d3c9); } }),
  // gray clapboard corner store with a red-brown door
  oak([647, 720], [642, 719, -3.1, .1], { s: 'ran', r: 'front', rise: 2.3, c: 'g', rc: 'g', n: 0, sh: 0, e: 'none', ch: '', fh: 3.4, fy: .15, dr: 0, yd: 0, orn: 'vent', x(k, { y, B, zf }) { const u = (B[0] + B[1]) / 2; k.box(B[0] + .1, B[1] - .1, y - .2, y + 3, zf - .02, zf + .04, 0xb4bab9, M.lap); show(k, zf + .03, B[0] + 1, u - 1.4, y + .5, 4, W); show(k, zf + .03, u + 1.4, B[1] - 1, y + .5, 4, W); door(k, zf + .03, u, y + .3, 0x7a2f28); k.awn(u - 1, u + 1, y + 3.1, { c: 0x4a4e53, d: 1, h: .5, v: .1 }); } }),
]);
export const LANE = oaks('East Lane Street', [1, 0], [965, 1000], [
  oak([981, 700], [981, 704, 1.6, 0], { s: 'ran', r: 'side', pitch: .5, c: 'w', rc: 'v', n: 0, sh: 0, e: 'none', ch: '', fh: 3.1, fy: .15, dr: 0, yd: 0, x(k, { y, B, zf }) { const u = (B[0] + B[1]) / 2, a = u - 4.2, b = u + 4.2; k.box(a, b, y - .4, y + 5.1, zf - .3, zf + .12, 0xf3f1ea, M.lap); k.box(a - .12, b + .12, y + 5.1, y + 5.3, zf - .4, zf + .24, W); show(k, zf + .1, a + .5, u - .95, y + .45, 2); show(k, zf + .1, u + .95, b - .5, y + .45, 2); door(k, zf + .1, u, y + .3, 0x23272a); k.box(u - 3.6, u - 1.8, y + 3.9, y + 4.75, zf + .1, zf + .16, 0x4a4e53); k.poly([[a, y + 3.35, zf + 1.3], [b, y + 3.35, zf + 1.3], [b, y + 3.75, zf + .1], [a, y + 3.75, zf + .1]], 0xe9ecea, M.seam); for (const s of [a + .1, b - .1]) k.bar([s, y + 2.7, zf + .1], [s, y + 3.35, zf + 1.25], .04, W); } }),
]);
// trunks that stood in front porches
export const CLEAR = [[657.9, 393.9, 1], [703.2, 782, 1], [701.1, 790.4, 1], [717.1, 943.8, 1], [757.9, 463.9, 1], [649.6, 691.3, 1], [839, 719.8, 1], [843.6, 723.5, 1], [1170.3, 712.8, 1], [899.3, 251.8, 1], [869.2, 839.3, 1], [1091.3, -156.4, 1], [1095.4, -158.1, 1], [713, -182.4, 1]];
