// Holy Trinity Lutheran at the fork of Clark and Brooks avenues: a windowless box of tan patterned brick leaning out over a dark foot, split in the middle by a slot of stained glass under a dark peaked hood,
// with a thin green copper needle on a white lantern behind, and an open pavilion beside it. By eye from 2025 street photographs.
import { L9, M, OFF, turn, face, lathe } from './l9_parts.js';
export const CFG = OFF('Holy Trinity Lutheran (l9)');
const T = 0xbf9160, T2 = 0xa67a4a, T3 = 0xd2ad7c, DK = 0x4b4d50, HD = 0x3f3a35, CP = 0x5f9382, SHG = 0x55585a, GLASS = [0x7a5a9a, 0xc08a3a, 0x3f7a92, 0xa8443a, 0x4f8a5a, 0xd9c98a];
const w = 11.3, D = 32, A = Math.atan2(-.87, -.49);
// leaning brick wall with a pattern of small dark bricks: from u0 to u1, foot at z0, head at z1
const lean = (t, u0, u1, y0, y1, z0, z1, n) => { const { k, y } = t, Z = (v) => z0 + (z1 - z0) * (v - y0) / (y1 - y0); k.poly([[u0, y + y0, z0], [u1, y + y0, z0], [u1, y + y1, z1], [u0, y + y1, z1]], T, M.brick); const s = (u1 - u0) / n, R = 16, h = (y1 - y0 - .5) / R; for (let i = 0; i < n; i++) for (let j = 0; j < R; j++) { const u = u0 + s * (i + .5 + (j & 1 ? .22 : -.22)), v = y0 + .3 + h * j, e = v + h * .52; k.poly([[u - s * .2, y + v, Z(v) + .03], [u + s * .2, y + v, Z(v) + .03], [u + s * .2, y + e, Z(e) + .03], [u - s * .2, y + e, Z(e) + .03]], T2); } };
const slot = (t, g, y1, z, r) => { const { k, y } = t; t.b(-r, r, g - 1.5, y1, -2, z, HD); for (let i = 0; i < 30; i++) for (const s of [-1, 0, 1]) { const v = g + .7 + i * (y1 - g - 1.1) / 30; k.quad(s * r * .56 - r * .24, s * r * .56 + r * .24, y + v, y + v + .24, z + .02, GLASS[(i * 5 + s * 7 + 11) % 6], 0, 31); } for (const s of [-1, 1]) t.b(s * r - .12, s * r + .12, g - 1.5, y1, z, z + .25, HD); };
const hood = (t, y0, r, z0, z1) => { const { k, y } = t, Y = y + y0, P = (z, o) => [[-r, Y + o, z], [0, Y + r * .62 + o, z], [r, Y + o, z]]; for (const o of [0, .32]) for (const i of [0, 1]) { const a = P(z0, o), b = P(z1, o), q = [b[i], b[i + 1], a[i + 1], a[i]]; k.poly(o ? q.reverse() : q, o ? 0x57524b : 0x2f2b27); k.poly(o ? [...q].reverse() : [...q].reverse(), o ? 0x57524b : 0x2f2b27); } for (const i of [0, 1]) { const a = P(z1, 0), b = P(z1, .32); k.poly([a[i], a[i + 1], b[i + 1], b[i]].reverse(), HD); k.poly([a[i], a[i + 1], b[i + 1], b[i]], HD); } };
const church = L9([-2955, -95], A, 4.6, T, { m: M.brick, blank: 1, rc: 0x8d8a82, own: 0, fr: [-2973.7, -110.8] }, (d) => {
  // low wing behind: glass between thin dark posts
  for (const [a, b, c, e] of [[-2916.1, -89, -2931, -80.3], [-2911, -80.2, -2916.1, -89], [-2916.1, -32.3, -2906.4, -70], [-2940, -67.9, -2921.9, -63.2], [-2921.9, -63.2, -2929, -35.6]]) face(d, a, b, c, e, (t, h) => { const n = Math.round(h * 2 / 2.4), s = (h * 2 - .8) / n; t.b(-h, h, 3.7, 4.75, 0, .12, 0x3f4245); for (let i = 0; i < n; i++) { const u = -h + .4 + s * i; t.k.glass(u, u + s, t.y + .3, t.y + 3.7, .04, 'lobby', t.y); t.b(u - .06, u + .06, .2, 3.7, .03, .14, 0x3f4245); } });
  turn(d, -2973.7, -110.8, A, (t) => {
  const { k, y } = t, g = Math.min(0, t.gr(0, 1) - y), a = g + 2.6, b = a + 8, z = (s) => s; t.b(-w + 1.3, w - 1.3, g - 2, a, -D + 1.2, -1.5, DK); t.b(-w - .1, w + .1, a - .3, a, -D - .1, .15, 0x33363a);
  // walls: the street side leans out, the long sides stand
  t.b(-w, w, a, b, -D, -.2, T, M.brick, SHG); for (const [u0, u1] of [[-w, -.95], [.95, w]]) lean(t, u0, u1, a, b, .05, .75, 14); for (const s of [-1, 1]) k.poly([[s * w, y + a, -.2], [s * w, y + a, .05], [s * w, y + b, .75], [s * w, y + b, -.2]][s > 0 ? 'slice' : 'reverse'](), T, M.brick);
  t.b(-w - .06, w + .06, b, b + .5, -D - .06, .82, T3); t.b(-w - .14, w + .14, b + .5, b + .68, -D - .14, .9, 0x3a3d40, 0, SHG); k.poly([[-w, y + b, .75], [w, y + b, .75], [w, y + b, -.2], [-w, y + b, -.2]].reverse(), T3);
  slot(t, g, b + .4, .5, .95); t.b(-.95, .95, b - .2, b + 1, -3, .5, HD); hood(t, b + .6, 2.1, -4.5, 2.5);
  for (const s of [-1, 1]) turn(d, t.x0 + t.nz * s * w - t.nx * D / 2, t.z0 - t.nx * s * w - t.nz * D / 2, A - s * Math.PI / 2, (q) => { for (const [u0, u1] of [[-D / 2, -.9], [.9, D / 2]]) lean(q, u0, u1, a, b, .03, .03, 14); slot(q, a - .2, b + .4, .2, .9); q.b(-.9, .9, b - .2, b + 1, -2, .2, HD); hood(q, b + .6, 2, -3.5, 2.2); });
  k.at(t.x0, t.z0, Math.atan2(-t.nx, t.nz));
  // steeple: shingled skirt, white lantern, needle, thin cross
  const Y = b + .6, c = -6.5; lathe(t, 0, Y, c, [[2.7, 0], [2.6, .25], [1.5, 1.6], [1, 1.75]], SHG, 8); k.cyl(0, y + Y + 1.6, c, .4, .4, 2.1, 0x5a6468, 8); for (let i = 0; i < 6; i++) { const q = i * 1.0472; k.cyl(Math.cos(q) * .8, y + Y + 1.7, c + Math.sin(q) * .8, .1, .1, 1.9, 0xf1f0ea, 6); } k.cyl(0, y + Y + 3.55, c, 1.05, 1.05, .2, 0xf1f0ea, 8); lathe(t, 0, Y + 3.75, c, [[.95, 0], [.72, .7], [.03, 12.6]], CP, 8); k.cyl(0, y + Y + 16.2, c, .035, .035, 1.6, 0xd9b45a, 5); t.b(-.4, .4, Y + 17.15, Y + 17.23, c - .04, c + .04, 0xd9b45a);
  // clipped hedges along the foot
  for (const s of [-1, 1]) t.hd(s < 0 ? -w + .5 : 1.8, s < 0 ? -1.8 : w - .5, .9, 2.1, 1.15, 0x4a7338);
  }); }, (d) => { d.b(-w, w, 0, 8, -D, 0, T, 0, SHG); d.k.cyl(0, d.y + 8, -6.5, 1, .05, 16, CP, 6); });
export const SPOTS = [church];
// the open pavilion on the lawn
const pavilion = (k, y) => { k.box(-3.6, 3.6, y - 1, y + .35, -3.6, 3.6, 0x9c9a92, M.stone); for (const u of [-3, 0, 3]) for (const z of [-3, 3]) k.box(u - .15, u + .15, y + .35, y + 3, z - .15, z + .15, 0x4b4d50); for (const z of [-3, 3]) k.box(-3.3, 3.3, y + 2.9, y + 3.15, z - .15, z + .15, 0x4b4d50); k.hip(0, y + 3.15, 0, 6.6, 6.6, 1.9, .9, 0x565b60, M.shingle); k.box(-.7, .7, y + 5, y + 5.5, -.7, .7, 0x4b4d50); k.hip(0, y + 5.5, 0, 1.4, 1.4, .6, .3, 0x565b60, M.shingle); };
export const EXTRAS = [{ xz: [-2947, -103, .5], solid: 4, draw: pavilion }];
