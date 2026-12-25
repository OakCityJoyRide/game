// State offices round the Halifax Mall and the Legislative Office Building, from street photographs: smooth gray slabs, white overhanging floors, mirror bands in pink granite, faceted red granite over an arcade.
import { M, K, bld, tower, block, OFF } from './c6_parts.js'; import { tint } from './l9_parts.js';
export const CFG = OFF('State offices (l9)'), ROWS = [], EXTRAS = [];
const JT = 0x8f9599;
// strip of windows in the wall: heights a to b over y, n panes in a frame f, glass c (0: dark)
const row = (k, y, u0, u1, a, b, n, c, f = 0x2c3034, z = .05) => { k.quad(u0, u1, y + a, y + b, z, f); c ? tint(k, u0 + .1, u1 - .1, y + a + .1, y + b - .1, z + .04, c, y) : k.glass(u0 + .1, u1 - .1, y + a + .1, y + b - .1, z + .04, 'win', y + a - 1); for (let i = 1; i < n; i++) { const u = u0 + (u1 - u0) * i / n; k.quad(u - .05, u + .05, y + a, y + b, z + .07, f); } };
const line = (k, u0, u1, y, z, c, h = .06) => k.quad(u0, u1, y - h / 2, y + h / 2, z, c);
export const post = (k, u, y0, y1, z, c, w = .06) => k.quad(u - w / 2, u + w / 2, y0, y1, z, c);
// the four walls of a turned box: f(k, side, half length)
export const four = (k, X, Z, w, d, t, f) => { const c = Math.cos(t), s = Math.sin(t); for (const [n, u, v, a, L] of [['S', 0, d / 2, 0, w], ['N', 0, -d / 2, Math.PI, w], ['E', w / 2, 0, -Math.PI / 2, d], ['W', -w / 2, 0, Math.PI / 2, d]]) { k.at(X + u * c - v * s, Z + u * s + v * c, a + t); f(k, n, L / 2); } };

// ---- Dobbs: gray stone slab, windows in groups of six on every floor, blank ends with a dark joint
const DG = 0xaeb4b9, DW = 0x7f97a8;
const dobbs = (k, q) => { const a = q.X(0), b = q.X(1), y = q.base, E = k.B.ox > 55, lo = (u) => q.g(u) - y; if (q.L > 60) { const e = E ? 4 : 8, n = 10, s = (b - a - e * 2) / n; for (let i = 0; i < n; i++) { const u0 = a + e + s * i + .35, u1 = u0 + s - .7, g = lo((u0 + u1) / 2); for (const v of [5.9, 9.7, 13.5, 17.3]) if (g < v - .4) row(k, y, u0, u1, v, v + 1.4, 6, E ? 0 : DW); if (g < 1) { row(k, y, u0, u1, 1.1, 3.5, 4, 0x4b5861, 0x24272b); k.box(u0 - .1, u1 + .1, y + .75, y + 1.1, 0, .4, 0xbcc1c4); } post(k, u0 - .35, y + Math.min(0, g) - 1, y + 20.9, .03, JT); }
    for (const u of [a + e - .5, b - e + .5]) post(k, u, y - 2, y + 20.9, .04, 0x3a3f44, .3); for (const v of [4.7, 8.5, 12.3, 16.1, 19.7]) line(k, a, b, y + v, .03, JT);
    if (E) { const c = 0xb6bbbf; k.box(a + s * 2.2, b - e, y + 19, y + 21.7, 0, 1.6, c); k.box(b - e, b - e + 1.2, y + 2, y + 21.7, 0, 1.6, c); k.box(a + s * 2.2 - .8, a + s * 2.2, y + 11.6, y + 21.7, 0, 1.6, c); } }
  else if (q.L > 8) { for (const v of [4.7, 8.5, 12.3, 16.1, 19.7]) line(k, a, b, y + v, .03, JT); for (let i = 1, n = Math.round(q.L / 3); i < n; i++) post(k, a + q.L * i / n, y - 1, y + 20.9, .03, JT); } };
const dh = { c: 0xb6bbbf, par: .3 };
const DOBBS = tower([50, 419], 20.9, DG, { par: .5, pc: 0xb9bec2, rc: 0xe4e5e2, st: 0, m: M.none, blank: 1, all: [dobbs] }, [[[42.9, 368.2, 58.2, 387.4], 20.6, 26.4, dh], [[43, 403.6, 56, 424.6], 20.6, 26.3, dh], [[40.4, 451, 54.4, 470], 20.6, 26.2, dh]]);

// ---- Legislative Office Building: three white floors with thin dark strips, on tall columns over a set-back base
const LW = 0xd6d8d6, LX = 41.05, LZ = 618.9, lo = { c: LW, par: .1, top: 0xe6e6e2 }, LG = 0;
const lob = (k, y, far) => { const T = .04, C = Math.cos(T), S = Math.sin(T);
  four(k, LX, LZ, 33.5, 85.5, T, (k, n, h) => { for (const v of [10.9, 14.8, 18.7]) row(k, y, -h - .04, h + .04, v, v + 1.35, far ? 1 : Math.round(h * 2 / 1.7), LG, 0x33393d); if (!far) for (let i = 1, m = Math.round(h * 2 / 3.4); i < m; i++) post(k, -h + h * 2 * i / m, y + 9, y + 22.4, .03, 0xb9bcbb, .05); }); if (far) return;
  k.at(LX, LZ, T); const g = (u, v) => K0.terrain(LX + u * C - v * S, LZ + u * S + v * C); let K0 = lob.W; k.poly([[-16.75, y + 9, -42.75], [16.75, y + 9, -42.75], [16.75, y + 9, 42.75], [-16.75, y + 9, 42.75]], 0xb4b6b3); // underside
  for (let i = 0; i <= 10; i++) { const v = -42.2 + 84.4 * i / 10; k.box(-16.7, -15.6, Math.min(g(-16.5, v), y) - .8, y + 9, v - .55, v + .55, LW); }
  for (const v of [42.2, 36.2]) for (const u of [-5.4, 5.4, 16.15]) k.box(u - .55, u + .55, y - 1, y + 9, v - .55, v + .55, LW);
  // terrace: brick steps at the corner, white walls with a rail climbing to the east
  for (let i = 0; i < 5; i++) k.box(-15.4, -4, y - 1, y + 1.1 - i * .22, 31 , 42.6 + i * .4, 0x8d4a3c, M.brick);
  for (const [u0, u1, h, v] of [[-4, 4, 3, 31], [4, 9.6, 4.7, 37.6], [9.6, 16.75, 5.7, 37.6]]) { k.box(u0, u1, y - 1, y + h, v, 43, 0xdfe1de); k.box(u0, u1, y + h + .8, y + h + .88, 42.8, 42.88, 0x9aa1a4); for (let u = u0 + .5; u < u1; u += 1.8) k.box(u - .03, u + .03, y + h, y + h + .84, 42.81, 42.87, 0x9aa1a4); }
  k.at(LX - 14.52 * C, LZ - 14.52 * S, Math.PI / 2 + T); for (let i = 0; i < 8; i++) { const u0 = -42.2 + i * 8.44 + 1.3, w = 5.8; for (const [a, b] of [[1.5, 3.3], [5.9, 7.6]]) row(k, y, u0 - .7, u0 + w + .7, a, b, 4, LG, 0x4a3a34); }
  k.at(LX - 30.6 * S, LZ + 30.6 * C, T); row(k, y, -13, -5.4, 1.2, 3.8, 5, LG, 0x33393d); row(k, y, -13, 2.4, 5.4, 7.4, 8, LG, 0x33393d); };
const LOB = tower([41, 619], .1, LW, { par: 0 }, [[[24.3, 576.15, 57.8, 661.65], 9, 22.4, lo], [[26.8, 576.3, 57.7, 649.5], -4, 9.05, { c: 0xcfd1cf, par: 0 }], [[44.6, 649, 57.6, 656.5], -1, 9.05, { c: 0xcfd1cf, par: 0 }], [[29.6, 587, 52.6, 609.6], 22, 24.4, { c: 0xc9cbca, par: .1 }], [[28.6, 609.6, 51.6, 648], 22, 27.4, { c: 0xd9dbd8, par: .1 }]], {}, lob);
{ const add = LOB.add; LOB.add = (k, e) => { lob.W = e.W; add(k, e); }; }

// ---- Revenue: pink granite and bands of pink mirror, dark open corners, deep bays between piers at the sidewalk
const RS = 0xc3b4ad, RJ = 0xa18d83, RP = 0xa99390, DB = 0x38312e, RV = 3.75;
const rev = (k, q) => { const a = q.X(0), b = q.X(1), y = q.base, long = q.L > 60, E = k.B.ox > 175, s0 = long ? a + (E ? 9.6 : 3) : a + .5, s1 = long ? b - 3 : b - 6.4, j0 = long ? 2 : 0;
  for (let j = j0; j < 7; j++) { const v = 1 + j * RV, dk = j < 1 ? 0x4b4442 : j < 2 && !long ? 0x75686a : RP; if (j < 2) for (const p of [0, 1.4]) row(k, y, s0, s1, v + p, v + p + 1, 1, dk, 0x6d5f5b); else { k.quad(s0, s1, y + v, y + v + 1, .05, RP); row(k, y, s0, s1, v + 1.4, v + 2.4, 1, 0xb09a96, RP); } for (const w of [-.75, 2.9]) line(k, a, b, y + v + w, .03, RJ); }
  if (!long || E) { const u0 = long ? a + 5.8 : b - 5.6, u1 = u0 + (long ? 3.2 : 2); for (let j = 0; j < 7; j++) { const v = y + 1 + j * RV; k.quad(u0, u1, v - .2, v + 2.5, .05, DB); k.box(u0, u1, v + .5, v + .56, .05, .1, 0x8d9396); k.box(u0, u1, v + .1, v + .16, .05, .1, 0x8d9396); } }
  if (long) { const n = 12, s = (s1 - s0) / n; for (let i = 0; i <= n; i++) { const u = s0 + s * i, g = Math.min(q.g(u) - y, 0) - 1; k.box(u - 1.2, u + 1.2, y + g, y + 7.2, 0, .5, RS); for (const w of [.8, 1.3, 2.9, 3.4, 5, 5.5]) line(k, u - 1.2, u + 1.2, y + w, .53, RJ); if (i < n) { k.quad(u + 1.2, u + s - 1.2, y + g, y + 6.5, .05, DB); k.glass(u + 1.9, u + s - 1.9, y + .5, y + 3, .1, 'lobby', y); k.glass(u + 1.9, u + s - 1.9, y + 3.5, y + 6, .1, 'win', y + 3.4); k.quad(u + 1.9, u + s - 1.9, y + g, y + .45, .12, RS); } } k.box(s0 - 1.2, s1 + 1.2, y + 6.5, y + 7.3, 0, .5, RS); } };
const REV = bld([168, 441], 28.2, RS, { par: .6, pc: RS, rc: 0xc9c9c4, hvac: 1, st: 0, m: M.none, blank: 1, all: [rev] });

// ---- Education: red-brown granite, faceted bays with gray glass, chamfered openings two floors high, stepped top
const EB = 0x9d8478, EL = 0xbfa89c, EG = 0x59696c;
const hole = (k, u0, u1, y0, y1, c, z = .06) => { const e = Math.min(.9, (u1 - u0) / 4); k.poly([[u0, y0, z], [u1, y0, z], [u1, y1 - c * e, z], [u1 - c * e, y1, z], [u0 + c * e, y1, z], [u0, y1 - c * e, z]], 0x2a2d30); };
const edu = (k, q) => { const a = q.X(0), b = q.X(1), y = q.base, L = q.L; if (L < 1.2) return; const mid = L > 25, W = k.B.ox < 150;
  for (let j = 0; j < 4; j++) { const v = 10.2 + j * 4.3; if (!(mid && W && j < 0)) row(k, y, a + (mid ? 0 : .3), b - (mid ? 0 : .3), v, v + 2.3, mid ? 20 : L > 3 ? 2 : 1, EG, 0x4a4240); if (!mid) for (const u of [a + .02, b - .3]) k.quad(u, u + .28, y + v + .5, y + v + 1.8, .05, EL); k.quad(a, b, y + v - .75, y + v - .5, .04, EL); k.quad(a, b, y + v + 2.6, y + v + 2.85, .04, EL); }
  k.box(a - .05, b + .05, y + 27, y + 27.9, 0, .25, 0xb59484);
  if (mid) { const h = L / 2 - 4; k.quad(-h, h, y - .6, y + 8.8, .05, 0x2a2d30); k.glass(-h + .3, h - .3, y + .1, y + 8.4, .1, 'lobby', y); for (let i = 1; i < 14; i++) post(k, -h + h * 2 * i / 14, y, y + 8.8, .14, 0x3b3f42, .12); if (W) { const P = []; for (let i = 0; i <= 12; i++) { const u = -12 + 24 * i / 12; P.push([u + 2, .35 + 1.5 * Math.cos(u / 12 * 1.45)]); } for (let i = 0; i < 12; i++) { const [p, z0] = P[i], [r, z1] = P[i + 1]; k.poly([[p, y - 1, z0], [r, y - 1, z1], [r, y + 7.6, z1], [p, y + 7.6, z0]], 0xa9887a); k.poly([[p, y + 7.6, z0], [r, y + 7.6, z1], [r, y + 7.6, 0], [p, y + 7.6, 0]], EL); } } else { for (const u of [-9, 0, 9]) k.box(u - 1, u + 1, y - 1, y + 8.8, 0, .6, EB); k.box(-h, h, y + 4, y + 4.8, 0, .4, EB); } }
  else if (L > 3) { hole(k, a + .5, b - .5, y + .9, y + 3.9, 0); hole(k, a + .5, b - .5, y + 4.8, y + 8.3, 1); k.glass(a + .75, b - .75, y + 1.1, y + 3.7, .1, 'lobby', y); k.glass(a + 1.3, b - 1.3, y + 5, y + 8, .1, 'win', y + 4.6); } };
const EDU = tower([162, 604], 27.3, EB, { par: .5, pc: 0xb59484, rc: 0xb9b2aa, st: 0, m: M.none, blank: 1, all: [edu] }, [[[149, 550, 174.2, 659], 27, 32, { c: 0xa38b80, cut: 4, par: .5, rim: 0xb59484, bands: [[2.2, 1.3, .12, 0x59666b]] }], [[158.2, 562, 167.6, 648], 31.8, 37, { c: 0xab8f82 }]]);
export const SPOTS = [DOBBS, LOB, REV, EDU];
