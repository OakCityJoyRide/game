// Raleigh Union Station, 2018, in the shell of the old steel warehouse at West and Martin streets: the raking ribbed canopy and the open steel roof frame over the front yard, then the long hall past the railroad bridge
// with its glass upper floor, ribbed balcony, glass box and big letters. By eye from 2025-2026 street photographs and the 2025 aerial.
import { L9, M, W, OFF, CON, pane, strip, say, uv, turn, sp } from './l9_parts.js';
export const CFG = OFF('Union Station (l9)');
const S = 0x868e92, SD = 0x666e73, SL = 0xb4babc, UN = 0x787f83, PANEL = 0xb3b8b9, WHT = 0xe3e4e0, DG = 0x24292d, A = .0397;
const shrubs = (d, u0, u1, z0, z1, y, n) => { for (let i = 0; i < n; i++) { const a = (i * .618) % 1; d.k.ball(u0 + (u1 - u0) * a, d.y + y + .15, z0 + (z1 - z0) * (i + .5) / n, .5 + (i % 3) * .13, i % 5 === 3 ? 0xa56a3a : i % 2 ? 0x5c8746 : 0x4c7a3b, .85); } };
// u runs north, z east; h = [height of the canopy's low side, its high side]
const N = 1415.6, SO = 1427.2, X0 = -561.4, X1 = -608.2, lo = 6.3, hi = 8.3;
const canopy = (d) => { const { k } = d, [uN, zE] = uv(d, X0, N), [uS] = uv(d, X0, SO), zW = zE - 47, Y = (u) => lo + (hi - lo) * (u - uN) / (uS - uN), P = (u, z, o = 0) => [u, d.y + Y(u) + o, z];
  k.poly([P(uS, zE, .5), P(uN, zE, .5), P(uN, zW, .5), P(uS, zW, .5)], 0xc9cdcd, M.seam); k.poly([P(uS, zW), P(uN, zW), P(uN, zE), P(uS, zE)], UN, M.corrugated); for (const [a, b] of [[[uS, zE], [uN, zE]], [[uN, zE], [uN, zW]], [[uN, zW], [uS, zW]], [[uS, zW], [uS, zE]]]) k.poly([P(...a), P(...b), P(...b, .5), P(...a, .5)], SL);
  for (let z = zE - 1.2; z > zW; z -= 1.45) k.poly([P(uS + .1, z, -.01), P(uS + .1, z + .12, -.01), P(uN - .1, z + .12, -.01), P(uN - .1, z, -.01)].reverse(), SD);
  for (let i = 0; i < 4; i++) { const z = zE - 3.4 - i * 12.6; for (const [a, b, h] of [[uS + 1.2, uN, .5], [uS + 1.2, uN, .9]]) k.bar([a, d.y + Y(a) - .38, z], [b, d.y + Y(b) - h, z], .24, S); k.bar([uS + 4, d.y + Y(uS + 4) - .5, z], [uS + 4, d.y + Y(uS + 4) - .5, Math.max(zW + .5, z - 12.6)], .16, SD); }
};
// the bare roof frame of the old warehouse, lifted on tall columns: a steep screen of rails, then the flat field leaning up to the north
const frame = (d, step = 1) => { const { k } = d, at = (Z) => uv(d, X0, Z)[0], zE = uv(d, X0, N)[1], zW = zE - 49, a = at(1416.4), b = at(1413.8), c = at(1391.6), Q = (t) => t < 0 ? [a + (b - a) * (1 + t), d.y + 6.9 + 5.1 * (1 + t)] : [b + (c - b) * t, d.y + 12 + 1.6 * t], xs = [0, 1, 2, 3].map((i) => zE - 3.4 - i * 12.6);
  for (let i = 0; i < 6; i += step) { const [u, y] = Q(i / 5 - 1); k.bar([u, y, zE + .6], [u, y, zW], .1, SL); } for (let i = 1; i < 21; i += step) { const [u, y] = Q(i / 20); k.bar([u, y + .25, zE + (i > 14 ? -1.2 : .6)], [u, y + .25, zW], .09, SL); }
  for (const z of xs) { const [p, q, r] = [Q(-1), Q(0), Q(1)]; k.bar([p[0], p[1], z], [q[0], q[1], z], .17, S); k.bar([q[0], q[1], z], [r[0], r[1], z], .2, S); k.bar([a + .9, d.y + 8.6, z], [Q(.55)[0], Q(.55)[1] - .15, z], .17, S); k.bar([a + .9, d.y + 6.4, z], [q[0] + .2, q[1] - .2, z], .14, S); }
  for (let i = 0; i < 3; i++) { const p = Q(0), r = Q(1); k.bar([p[0], p[1] + .1, xs[i]], [r[0], r[1] + .1, xs[i + 1]], .09, SD); k.bar([Q(-1)[0], Q(-1)[1], xs[i]], [p[0], p[1], xs[i + 1]], .08, SD); }
  for (const z of xs) for (const s of [-.42, .42]) { k.box(a + .35, a + 1.45, d.y - 1.5, d.y + 9.2, z + s - .12, z + s + .12, S); if (s > 0) k.box(a + .75, a + 1.05, d.y - 1.5, d.y + 9.1, z - .3, z + .3, SD); } };
const yard = L9([-586, 1410], A, .95, 0xbdb9b0, { m: M.concrete, rc: 0x7b7f4e, fr: [-561, 1410] }, (d) => {
  frame(d); const [u0] = uv(d, -580, 1415), [u1] = uv(d, -580, 1404), z0 = uv(d, -609, 1410)[1]; shrubs(d, u0 + .6, u1 - .4, z0, -.9, .95, 34); for (let i = 0; i < 4; i++) { const z = uv(d, X0, N)[1] - 3.4 - i * 12.6, u = uv(d, X0, 1416.4)[0] + .9; d.b(u - 1, u + .9, .9, 1.5, z - .9, z + .9, 0xc9c4b8, M.concrete); }
}, (d) => { d.b(-7, 24, 12.4, 12.9, -49, 0, 0x9aa2a6); d.b(-7, -5.6, 0, 9, -46, -44.8, S); d.b(-7, -5.6, 0, 9, -4, -2.8, S); });
const walk = L9([-584, 1423], A, .5, 0xc4bfb3, { m: M.concrete, rc: 0xcfcabf, fr: [-560, 1423.3] }, (d) => {
  canopy(d); const z = uv(d, X0, N)[1] - 3.4, [uS] = uv(d, X0, SO), u = uS + 6.2, y = 5.15; d.b(u - 3.7, u + 3.7, y, y + .85, z + .5, z + .64, 0x767e83); say(d, u, y + .43, 7, .66, 'RALEIGH UNION STATION', z + .67, { fg: '#f1f3f2', font: 'sans', lit: .5 }); for (const s of [-3, 0, 3]) d.k.bar([u + s, d.y + y + .8, z + .57], [u + s, d.y + 7.6 - .3 * (u + s - uS - 1) / 2, z + .57], .035, SD);
  const f = uS + 1.7, z1 = -1; for (let i = 0; i < 23; i++) d.b(f, f + .06, -.6, 1.55, z1 - 2 * i - 1.9, z1 - 2 * i, i & 1 ? 0xa9afb1 : 0xb7bcbe); d.b(f - .04, f + .1, 1.5, 1.6, z1 - 46, z1, SD); shrubs(d, f + 1.2, f + 3, -44, -5, .5, 14);
}, (d) => d.b(-5, 6, 6.8, 7.8, -47, 0, UN));
// ---- the hall. Wall line facing the drive from (-632, 1421.6) to (-715, 1418)
const B = Math.PI / 2 + .0425;
const hall = L9([-670, 1405], B, 5.2, 0x4d5a62, { m: 0, st: 5, cw: 2.6, fh: 5.2, rc: 0xdedfda, fr: [-693, 1490] }, (d) => {
  const { k } = d, [E, z] = uv(d, -632, 1421.5), Wt = E - 83, bk = z - 25, y1 = 5.2, y2 = 11.5, gl = (t, u0, u1, a, b, q) => k.glass(u0, u1, t.y + a, t.y + b, q, 'lobby', t.y + a - .4);
  // concrete band round the low roofs, planted roof on the curved wing
  e_band(d, y1);
  // upper floor
  d.b(Wt, E - .5, y1, y2, bk, z, 0x5f6b72, 0, WHT); d.b(Wt - 1.6, E + 1, y2 + .35, y2 + .95, bk - 1.2, z + 1.9, WHT, 0, 0xe6e6e2); d.b(Wt - .7, E + .3, y2, y2 + .35, bk - .5, z + .9, 0xc4c6c3);
  strip(d, Wt + .1, E - .6, 9.7, y2 - .05, z + .03, 0x7fa9b0); for (let u = Wt + 1.3, i = 0; u < E - 1; u += 2.75, i++) { k.glass(u + .1, Math.min(u + 2.65, E - .7), d.y + y1 + .4, d.y + 9.55, z + .03, 'win', d.y + y1 - .6); d.b(u - .08, u + .08, y1, y2, z, z + .5, WHT); if (i % 2) d.b(u + .5, u + 1.7, 8.2, 8.9, z + .1, z + .55, 0x39434a); } strip(d, Wt, E - .5, 9.55, 9.75, z + .06, WHT);
  // balcony with ribbed sides on slanted braces
  const b0 = Wt + 13, b1 = E + 1; d.b(b0, b1, y1 - .3, y1, z, z + 2.3, 0x9aa1a4); d.b(b0, b1, y1 - .35, y1 + 1.35, z + 2.3, z + 2.42, PANEL, M.corrugated); for (let u = b0; u < b1; u += .62) d.b(u, u + .1, y1 - .35, y1 + 1.42, z + 2.42, z + 2.5, 0xcfd3d3); for (let u = E - 4; u > b0; u -= 6.6) { k.bar([u, d.y + y1 - .45, z + 2.1], [u, d.y + 3, z + .1], .13, 0xa7adaf); k.bar([u, d.y + y1 - .45, z + 2.2], [u, d.y + y1 - .45, z], .13, 0xa7adaf); }
  // slanted concrete at the foot of the ground-floor glass
  k.poly([[E - 11, d.y - 1.5, z + .16], [E - 11, d.y, z + .16], [E - 16.5, d.y + 3.1, z + .16], [E - 47, d.y + .9, z + .16], [E - 60, d.y + .9, z + .16], [E - 60, d.y - 1.5, z + .16]].reverse(), 0xb9b6ad, M.concrete);
  // glass box hanging over the drive
  const g0 = E - 19.6, g1 = E - 7.8, zz = z + 5.4; d.b(g0, g1, 7.3, 7.7, z, zz, 0x2f3a42); d.b(g0 - .06, g1 + .06, 7.62, 7.86, z, zz + .06, WHT); d.b(g0, g1, 7.86, 11, z, zz - .1, 0x86a7ad); d.b(g0 - .1, g1 + .1, 11, 11.4, z, zz + .1, WHT); strip(d, g0, g1, 7.9, 11, zz - .06, 0x7fa9b0); for (let i = 0; i < 6; i++) { const u = g0 + (g1 - g0) * i / 5; d.b(u - .05, u + .05, 7.8, 11.05, zz - .12, zz + .04, WHT); } d.b(g0, g1, 8.75, 8.85, zz - .12, zz + .03, WHT);
  // west end: gray panels, glass above, and the big letters on the glass corner by the terrace
  const [pz, cx] = [B + Math.PI / 2, (bk + z) / 2]; turn(d, d.x0 + d.nz * Wt + d.nx * cx, d.z0 - d.nx * Wt + d.nz * cx, pz, (t) => { const L = z - bk, q = L / 2 - 8.6; t.b(-L / 2, q, y1, 8.7, 0, .1, PANEL, M.batten); t.b(-L / 2 - .3, L / 2, 8.7, 8.95, 0, 1, WHT); strip(t, -L / 2 + .1, L / 2 - .1, 8.95, y2 - .1, .05, 0x55747d); strip(t, q, L / 2 - .1, y1 + .1, 8.7, .05, 0x48646d); for (let i = 0; i <= 14; i++) { const u = -L / 2 + L * i / 14; t.b(u - .04, u + .04, u > q ? y1 : 8.95, y2, .05, .12, 0x59646b); } strip(t, -L / 2, L / 2, 10.5, 10.6, .13, WHT);
    const c = q + 4.4; say(t, c, 9.75, 7.6, 1.5, 'RALEIGH', 1.05, { fg: '#f4f5f3', font: 'sans', lit: .6 }); say(t, c, 7.85, 5.6, 1.05, 'UNION', .3, { fg: '#e4e6e4', font: 'sans', lit: .6 }); say(t, c, 6.75, 7, 1, 'STATION', .3, { fg: '#e4e6e4', font: 'sans', lit: .6 }); });
  // doors under the balcony at the east end, by the railroad bridge
  turn(d, -630.9, 1407.3, -.143, (t) => { t.b(-15, -2.5, 3.9, 5, .02, .16, DG); say(t, -8.8, 4.45, 11, .7, 'RALEIGH UNION STATION', .2, { fg: '#e9ecea', font: 'sans', lit: .6 }); for (const u of [-11.4, -9.9, -7.7, -6.2]) { t.b(u - .7, u + .7, 0, 2.5, .02, .1, SD); gl(t, u - .6, u + .6, .1, 2.4, .13); } t.b(-15.3, -2.2, 5.2, 11.5, -1, .3, 0xc6cacb, M.batten); });
  // flagpoles by the turnaround
  for (const [X, Z, c] of [[-703.5, 1431.5, 0xb8303a], [-699.5, 1435, 0x27407c], [-695.5, 1438.5, 0xf0ece4]]) { const [u, q] = uv(d, X, Z), g = d.gr(u, q) - d.y; k.cyl(u, d.y + g, q, .1, .06, 13, 0xd4d8d9, 6); d.b(u, u + 1.9, g + 11.7, g + 12.8, q - .02, q + .02, c); }
}, (d) => { const E = 61, z = -68.5; d.b(E - 83, E, 0, 11.5, z - 25, z, 0x7d929c); d.b(E - 85, E + 1, 11.5, 12.4, z - 26, z + 2, WHT); });
// the low wings: concrete edge along the roof, grass on top of the curved one
function e_band(d, y) { const { k } = d, P = (l) => l.map(([X, Z]) => uv(d, X, Z)), arm = P([[-719, 1430.1], [-713.2, 1437.2], [-696.8, 1446.8], [-684.9, 1455.2], [-643.2, 1490.6], [-639.3, 1486.1], [-658.9, 1468.1], [-679.6, 1450.7], [-692.8, 1441.1], [-707.9, 1432.5], [-711.9, 1428.5]]), out = P([[-633.7, 1391.7], [-662.9, 1391.2], [-692.5, 1393.3], [-716.1, 1397], [-747.2, 1405.2], [-747.5, 1424.3], [-724.1, 1431.2], [-719, 1430.1]]);
  const edge = (l) => { for (let i = 1; i < l.length; i++) { const [a, b] = l[i - 1], [e, f] = l[i], L = Math.hypot(e - a, f - b), n = [-(f - b) / L * .18, (e - a) / L * .18]; k.poly([[a + n[0], d.y + y - 1, b + n[1]], [e + n[0], d.y + y - 1, f + n[1]], [e + n[0], d.y + y + .35, f + n[1]], [a + n[0], d.y + y + .35, b + n[1]]], 0xbab7ae, M.concrete); k.poly([[a + n[0], d.y + y + .35, b + n[1]], [e + n[0], d.y + y + .35, f + n[1]], [e - n[0], d.y + y + .35, f - n[1]], [a - n[0], d.y + y + .35, b - n[1]]], 0xcac7be); } }; edge(out); edge([...arm, arm[0]]);
  k.poly([...arm].reverse().map(([u, z]) => [u, d.y + y + .06, z]), 0x8f8f5c); }
export const SPOTS = [yard, walk, hall];
