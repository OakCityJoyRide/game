// Archives and History / State Library Building, 109 East Jones Street, 1968: the map has no footprint for it, so the whole building is set down by hand from the aerial and street photographs.
// White marble panels between tall piers, dark slits beside every pier, a low band of windows, a heavy flat roof standing well out, all on a terrace whose tan ground floor shows as Wilmington Street drops away.
import { M, OFF } from './l9_parts.js';
export const CFG = OFF('Archives and History (l9)');
const WL = 0xf0eee7, WP = 0xe4e1d8, JT = 0xc6c2b7, TAN = 0xc3a288, BR = 0x93705a, BAND = 0xa9bab3, DK = 0x2a2f33, CON = 0xcfcbc0, HG = 0x5b8443, U = 46, D0 = -16.4, D1 = 15.6, TOP = 10.2, F = 3.1;
const wall = (k, y, l, n, door) => { const s = l * 2 / n; for (let i = 0; i <= n; i++) { const u = -l + s * i; k.box(u - .5, u + .5, y, y + TOP, 0, 1, WL); if (i === n) break; const a = u + .5, b = u + s - .5, open = door && Math.abs(u + s / 2) < s;
  for (const [p, q] of [[a, a + .75], [b - .75, b]]) { k.glass(p, q, y + (open ? 3 : .2), y + TOP, .1, 'win', y); for (let v = 1; v < 5; v++) k.quad(p, q, y + v * 2, y + v * 2 + .18, .14, 0x50565a); }
  k.box(a + .85, b - .85, y + 3, y + TOP, 0, .55, WP); for (let v = 1; v < 4; v++) k.quad(a + .85, b - .85, y + 3 + v * 1.8, y + 3.06 + v * 1.8, .57, JT); for (let v = 1; v < 4; v++) { const x = a + .85 + (b - a - 1.7) * v / 4; k.quad(x - .03, x + .03, y + 3, y + TOP, .57, JT); }
  if (open) { k.glass(a, b, y + .05, y + 2.9, .1, 'lobby', y); for (let v = 0; v < 5; v++) { const x = a + (b - a) * v / 4; k.box(x - .05, x + .05, y, y + 2.9, .1, .22, 0x6d7478); } } else for (const o of [-1, 1]) { const m = (a + b) / 2 + o * 1.7; k.glass(m - 1.1, m + 1.1, y + .9, y + 2.5, .1, 'win', y); k.quad(m - .04, m + .04, y + .9, y + 2.5, .14, 0x8b9092); } } };
const draw = (k, y0, T) => { const y = y0 + F, { B } = k, ox = B.ox, oz = B.oz, a = Math.atan2(B.s, B.c), at = (u, z, r) => k.at(ox + u * Math.cos(a) - z * Math.sin(a), oz + u * Math.sin(a) + z * Math.cos(a), a + r), home = () => k.at(ox, oz, a);
  // terrace: tan ground floor below, pale band around its edge
  k.box(-U - 2.3, U + 2.3, y - 8, y - 1.1, D0 - .3, D1 + 2.4, TAN, M.stucco); k.box(-U - 3.6, U + 3.6, y - 1.1, y, D0 - .4, D1 + 3.8, BAND, 0, CON); k.box(-U - 3.7, U + 3.7, y - 1.25, y - 1, D0 - .5, D1 + 3.9, WL);
  for (let i = 0; i < 22; i++) { const u = -U + 2 + i * 4.2, g = T(u, D1 + 3) - y; if (g > -2.2) break; k.box(u - .06, u + .06, y - 7, y - 1.25, D1 + 2.4, D1 + 2.5, 0x6f5a4c); k.quad(u + .5, u + 3.7, y - 1.9, y - 1.4, D1 + 2.43, DK); }
  at(-U - 2.3, (D0 + D1) / 2, Math.PI / 2); k.quad(-15.6, 15.6, y - 7, y - 1.25, .04, BR); for (let i = 0; i < 34; i++) for (let j = 0; j < 6; j++) k.quad(-15 + i * .9, -14.6 + i * .9, y - 1.95 - j * .62, y - 1.6 - j * .62, .07, 0x4d382d); home(); // pierced brick along Wilmington Street
  // the box itself, its four walls and the roof
  k.box(-U, U, y - .5, y + TOP, D0, D1, WP); at(0, D1, 0); wall(k, y, U - .5, 10, 1); at(0, D0, Math.PI); wall(k, y, U - .5, 10); for (const s of [-1, 1]) { at(s * U, (D0 + D1) / 2, -s * Math.PI / 2); wall(k, y, 15.5, 3); } home();
  k.box(-U - 2.6, U + 2.6, y + TOP, y + TOP + 1.45, D0 - 2.6, D1 + 2.6, WL, 0, 0xb9b3a4); k.box(-U - 1.4, U + 1.4, y + TOP - .3, y + TOP, D0 - 1.4, D1 + 1.4, 0xd5d2c8);
  k.box(-20.5, 21, y + TOP + 1.4, y + TOP + 4.8, D0 + .6, D0 + 25, WP, M.stucco, 0xb3ad9e); k.box(-20.7, 21.2, y + TOP + 4.6, y + TOP + 5, D0 + .4, D0 + 25.2, WL, 0, 0xb3ad9e);
  // broad steps down to Jones Street with the name beside them
  const z0 = D1 + 3.7, gr = (z) => Math.max(T(-7, z), T(0, z), T(7, z)); let n = 0, ze = z0 + 2.4, ye = y - .02; k.box(-7, 7, y - 4, ye, z0, ze, CON); while (n < 16 && ye - .17 > gr(ze + .4) + .04) { n++; ye -= .17; k.box(-7, 7, y - 5, ye, ze, ze + .4, n & 1 ? 0xc4c0b4 : CON); ze += .4; }
  for (const s of [-1, 1]) { k.box(s * 7.3 - .3, s * 7.3 + .3, y - 5, y + .35, z0, ze + .1, WL); const p = s * 2.3; k.bar([p, y + .95, z0 + 2.2], [p, ye + .95, ze - .1], .035, 0x6d7478); k.bar([p, y, z0 + 2.2], [p, y + .95, z0 + 2.2], .035, 0x6d7478); k.bar([p, ye, ze - .1], [p, ye + .95, ze - .1], .035, 0x6d7478); }
  // the walk from the street, a slab that follows the slope
  const zs = [0, 1, 2, 3, 4].map((i) => ze + (31.9 - ze) * i / 4), us = [-7, -3.5, 0, 3.5, 7], h = (u, z) => T(u, z) + .17, pt = (u, z, o = 0) => [u, h(u, z) - o, z]; for (let i = 0; i < 4; i++) { for (let j = 0; j < 4; j++) k.poly([pt(us[j], zs[i + 1]), pt(us[j + 1], zs[i + 1]), pt(us[j + 1], zs[i]), pt(us[j], zs[i])], (i + j) & 1 ? 0xc6c2b6 : CON); k.poly([pt(7, zs[i + 1], .5), pt(7, zs[i], .5), pt(7, zs[i]), pt(7, zs[i + 1])], CON); k.poly([pt(-7, zs[i], .5), pt(-7, zs[i + 1], .5), pt(-7, zs[i + 1]), pt(-7, zs[i])], CON); k.poly([pt(us[i], zs[4], .5), pt(us[i + 1], zs[4], .5), pt(us[i + 1], zs[4]), pt(us[i], zs[4])], CON); }
  k.sign(-19, y - .55, 18, .7, { t: 'ARCHIVES AND HISTORY   STATE LIBRARY BUILDING', fg: '#3f4a47', font: 'sans' }, D1 + 3.93);
  // shrubs and tall grasses in the beds
  for (let i = 0; i < 26; i++) { const u = -47 + i * 3.7, z = D1 + 6.2 + (i * 7 % 4) * .7; if (Math.abs(u) < 9.5) continue; const r = .8 + (i * 5 % 3) * .22; k.ball(u, T(u, z) + r * .55, z, r, i % 4 === 1 ? 0x8d9c5c : i % 3 ? HG : 0x6d9450, .85); } };
const sides = []; for (let z = D0; z < D1 + 3.8; z += 1.1) for (const s of [-1, 1]) sides.push([s * (U + 3) - .3, s * (U + 3) + .3, z]);
export const SPOTS = [];
export const EXTRAS = [{ xz: [256.1, 790.7, .042], keep: 1, pave: [U + 3.4, D1 + 10, D0], solid: [[-U - 3, -7.6, D1 + 3.2], [7.6, U + 3, D1 + 3.2], [-7.6, 7.6, D1 - .2], [-U - 3, U + 3, D0 + .4], ...sides], draw }, { xz: [256.1, 790.7, .042], keep: 1, pave: [6.9, 31.7, D1 + 3], draw() {} }]; // the second keeps the grass out from under the front walk
export const CLEAR = [214, 230, 246, 262, 278, 296].map((x) => [x, 789 + (x - 214) * .042, 21.5]).concat([[196, 816, 9]]); // the building itself, and the corner that stands open in the photographs
