// Shaw University west of South Wilmington Street: Leonard Hall, 1881, dark red brick with two round turrets under slate cones and round-headed windows; and Tyler Hall beside it,
// about 1910, bright brick with pale quoins, a pediment and a white porch. By eye from street photographs; plans from the map.
import { L9, M, W, OFF, sp, pane, strip, co, pediment, lathe, turn, face, say } from './l9_parts.js';
export const CFG = OFF('Leonard and Tyler halls (l9)');
const MR = 0x78343c, MD = 0x5f2830, WF = 0xe9e4e2, SL = 0x7f858e, SL2 = 0x9aa1ab, A = .048, H1 = 11.2, DK = 0x2b2f36;
// round-headed window: white surround, dark panes, one rail
const round = (t, u, y, w, h, z) => { const { k } = t, half = (r, o, c) => { const P = [[u - r, t.y + y + (o > .06 ? 0 : -.12), z + o], [u + r, t.y + y + (o > .06 ? 0 : -.12), z + o]]; for (let i = 0; i <= 6; i++) { const a = Math.PI * i / 6; P.push([u + Math.cos(a) * r, t.y + y + h - w / 2 + Math.sin(a) * r, z + o]); } k.poly(P, c); }; half(w / 2 + .16, .05, WF); half(w / 2, .09, DK); k.glass(u - w / 2, u + w / 2, t.y + y, t.y + y + h - w / 2, z + .11, 'win', t.y + y - .8); strip(t, u - w / 2, u + w / 2, y + h * .5 - .04, y + h * .5 + .04, z + .14, WF); strip(t, u - .035, u + .035, y, y + h - w / 2, z + .14, WF); };
// one wall: three rows at each u
const rows = (t, U, z = .02, w = 1.05) => { for (const u of U) { pane(t, u, .9, w * .95, 1.5, z, WF, 1, 2, .1); pane(t, u, 4, w, 2.1, z, WF, 2, 2, .12); t.b(u - w / 2 - .2, u + w / 2 + .2, 6.22, 6.42, z, z + .1, WF); round(t, u, 7.6, w, 2.6, z); } };
const belts = (t, h) => { for (const [y, o, c] of [[3.2, .1, MD], [7.1, .08, MD], [H1 - .7, .1, MD], [H1 - .3, .22, MD]]) t.b(-h, h, y, y + .28, 0, o, c, M.brick); };
const leonard = L9([78, 2191], A, H1, MR, { m: M.brick, blank: 1, rc: 0xd9d9d5, fr: [91.5, 2192] }, (d) => {
  for (const [a, b, c, e, n] of [[91.1, 2186.3, 69.6, 2184.7, 7], [81.2, 2198.4, 89, 2198.3, 3], [58.5, 2197.7, 58.9, 2184.1, 4], [66.7, 2197.9, 65.9, 2205.7, 2], [65.9, 2205.7, 81, 2206.2, 4], [81, 2206.2, 81.2, 2198.4, 2]]) face(d, a, b, c, e, (t, h) => { belts(t, h); rows(t, n === 7 ? sp(-h + 2.6, h, 7) : sp(-h, h, n)); });
  turn(d, 79.7, 2191.5, A, (t) => { const { k, y } = t, f = 9.98;
    k.hip(0, y + H1 + .02, -.2, 13.7, 20.2, 5.3, .5, SL, M.shingle); t.b(-.45, .45, H1 + 2.5, H1 + 6.4, -6.4, -5.5, MD, M.brick);
    // entrance between the turrets: a deep round arch, arched windows above it
    t.b(-2.2, 2.2, -2.5, H1 - .02, f - 1.5, f, MR, M.brick); for (const [v, o] of [[3.2, .1], [7.1, .08], [H1 - .3, .2]]) t.b(-2.2, 2.2, v, v + .28, f, f + o, MD, M.brick);
    const P = (r, o, c) => { const q = [[-r, y - .1, f + o], [r, y - .1, f + o]]; for (let i = 0; i <= 8; i++) q.push([Math.cos(Math.PI * i / 8) * r, y + 1.5 + Math.sin(Math.PI * i / 8) * r, f + o]); k.poly(q, c); }; P(1.45, .04, MD); P(1.1, .08, 0x1c1d21); k.quad(-.5, .5, y, y + 2, f + .1, 0x4a3a34); for (const u of [-.95, .95]) { pane(t, u, 4, .8, 2, f, WF, 1, 2, .1); round(t, u, 7.6, .85, 2.5, f); }
    const g = t.gr(0, f + 5) - y, n = Math.max(1, Math.ceil(-g / .18)); t.b(-1.7, 1.7, -3, -.02, f, f + 2.1, 0xb9b3a8); for (let i = 1; i < n; i++) t.b(-1.7, 1.7, -4, g * i / n, f + 2.1 + (i - 1) * .34, f + 2.1 + i * .34, i & 1 ? 0xa39d92 : 0xc4beb3);
    for (const s of [-1, 1]) { const u = s * 4.15, z = 9.7, r = 2.35; k.B.mat = M.brick; k.cyl(u, y - 4, z, r, r, H1 + 4.6, MR, 16); k.B.mat = 0; for (const [v, o] of [[3.2, .1], [7.1, .08], [H1 - .15, .12], [H1 + .3, .26]]) k.cyl(u, y + v, z, r + o, r + o, .28, MD, 16); lathe(t, u, H1 + .58, z, [[r + .42, 0], [r * .52, 2.6], [.04, 5.6]], SL2, 16);
      for (const b of [-.95, 0, .95]) { const a = A - b, c = r * .981; turn(t, t.x0 + t.nz * u + t.nx * z + Math.cos(a) * c, t.z0 - t.nx * u + t.nz * z + Math.sin(a) * c, a, (q) => { if (s * b < .5) { pane(q, 0, .9, .75, 1.5, .03, WF, 1, 2, .09); pane(q, 0, 4, .85, 2, .03, WF, 1, 2, .1); } round(q, 0, 7.7, .95, 2.6, .03); }); } }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.ball(s * (3.4 + i * 1.5), t.gr(s * (3.4 + i * 1.5), f + 4) + .4, f + 4, .85, i & 1 ? 0x4f7d3a : 0x5b8a43, .85);
  });
}, (d) => { d.b(-7, 7, -2, H1, -22, -2, MR, M.brick); d.k.hip(0, d.y + H1, -12, 14, 20, 5.3, .4, SL, 0); for (const s of [-1, 1]) { d.k.cyl(s * 4.15, d.y - 2, -2, 2.3, 2.3, H1 + 2.6, MR, 8); d.k.cyl(s * 4.15, d.y + H1 + .6, -2, 2.7, .05, 5.6, SL2, 8); } });

const BR = 0xa8392f, QN = 0xd9b592, T1 = 8.7, SR = 0x7d7f80;
const tyler = L9([84, 2160], A, .1, BR, { m: M.brick, own: 0, rc: 0x9b9890, fr: [94.8, 2160] }, (d) => turn(d, 91.4, 2159.4, A, (t) => {
  const { k, y } = t, w = 15.9, D = 13.4, p = 5.8, F = .9, foot = (a, b, c, e) => { t.b(a, b, -3.2, F - .15, c, e, 0x7c3029, M.brick); };
  // two wings and a pavilion in the middle, one flat addition behind
  t.b(-w, w, -3.2, T1, -D, 0, BR, M.brick); t.b(-p, p, -3.2, T1, -1, F, BR, M.brick); t.b(-13.2, 5.4, -3.2, 6.6, -D - 6.2, -D + .1, BR, M.brick, 0xdedcd6);
  const cor = (a, b, c, e) => { t.b(a - .15, b + .15, T1 - .55, T1 - .15, c, e + .15, W); t.b(a - .55, b + .55, T1, T1 + .28, c - .5, e + .55, W); for (let u = a + .2; u < b; u += .75) t.b(u - .12, u + .12, T1 - .18, T1, e + .15, e + .48, W); };
  t.b(-w - .15, w + .15, T1 - .55, T1, -D - .15, .15, W); cor(-w, -p, -D, 0); cor(p, w, -D, 0); cor(-p, p, -D + 1, F);
  for (const [a, b, z] of [[-w, w, 0], [-p, p, F]]) { t.b(a - .06, b + .06, F - .15, F + .1, z - .5, z + .08, QN); if (z) t.b(a, b, F + 3.72, F + 3.9, z - .2, z + .06, QN); }
  // quoins at the four front corners
  for (const [u, z, s] of [[-w, 0, 1], [w, 0, -1], [-p, F, 1], [p, F, -1]]) for (let i = 0; i < 11; i++) { const l = i & 1 ? .5 : .82, v = F + .15 + i * .67; t.b(Math.min(u - s * .05, u + s * l), Math.max(u - s * .05, u + s * l), v, v + .52, z - (z ? .85 : l), z + .05, QN); }
  // windows with pale lintels
  const win = (q, u, v, wd, h, z, n = 2) => { pane(q, u, v, wd, h, z, W, n, 2, .09); q.b(u - wd / 2 - .22, u + wd / 2 + .22, v + h + .12, v + h + .42, z, z + .08, QN); q.b(u - wd / 2 - .16, u + wd / 2 + .16, v - .24, v - .1, z, z + .13, QN); };
  for (const s of [-1, 1]) for (const u of [7.6, 10.6, 13.6]) { win(t, s * u, F + .9, 1.1, 2.1, .02); win(t, s * u, F + 4.9, 1.1, 1.95, .02); }
  for (const u of [-3.9, 3.9]) { win(t, u, F + .9, 1.1, 2.1, F + .02); win(t, u, F + 4.9, 1.1, 1.95, F + .02); } for (const u of [-.75, .75]) win(t, u, F + 4.9, 1, 1.95, F + .02);
  for (const s of [-1, 1]) turn(t, t.x0 + t.nz * s * w - t.nx * D / 2, t.z0 - t.nx * s * w - t.nz * D / 2, A - s * Math.PI / 2, (q) => { for (const u of [-4.4, 0, 4.4]) { win(q, u, F + .9, 1.1, 2.1, .02); win(q, u, F + 4.9, 1.1, 1.95, .02); } });
  // roof: hips at both ends, a pediment on the street
  k.hip(0, y + T1 + .28, -D / 2, w * 2, D, 4.6, .5, SR, M.shingle); pediment(t, -p, p, T1 + .28, 3.4, F, -D / 2, BR, W, SR, { m: M.shingle, o: .6, th: .35 }); round(t, 0, T1 + .9, .9, 1.5, F + .02);
  // porch: brick piers, white columns in pairs, balustrades, the name on a plate
  const z1 = 3.45, c = 4.2, Y = F, top = Y + 3.05; t.b(-c, c, -3.2, Y, F, z1, 0x9a4238, M.brick, 0xb9b4aa); t.b(-c - .15, c + .15, top, top + .45, F, z1 + .12, W); t.b(-c - .4, c + .4, top + .45, top + .62, F, z1 + .4, W, 0, 0x8a8d8f); for (const u of [-3.95, -3.35, -1.35, 1.35, 3.35, 3.95]) { t.c(u, z1 - .25, Y, top, .19, W, 10); t.b(u - .25, u + .25, top - .15, top, z1 - .5, z1, W); } for (const s of [-1, 1]) { t.r(s < 0 ? -3.2 : 1.5, s < 0 ? -1.5 : 3.2, Y, z1 - .25, W, .9, .22); t.c(s * 3.95, F + .25, Y, top, .19, W, 8); }
  pane(t, 0, Y + .05, 1.3, 2.3, F, W, 2, 2, .14, 'lobby'); for (const u of [-2.3, 2.3]) win(t, u, Y + .8, 1, 1.75, F + .02); say(t, 2.35, Y + .5, 1.2, .5, 'TYLER HALL', z1 - .12, { bg: '#f4f2ec', fg: '#3a3a3a', box: 0 });
  const g = t.gr(0, z1 + 3) - y, h = Y - g, n = Math.max(2, Math.ceil(h / .18)); for (let i = 1; i < n; i++) t.b(-1.35, 1.35, g - 1, Y - h * i / n, z1 + (i - 1) * .32, z1 + i * .32, i & 1 ? 0xbdb7ab : 0xc7c2b7); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const u = s * (6 + i * 2.7); k.ball(u, t.gr(u, 1.6) + .45, 1.6, .8, i & 1 ? 0x4f7d3a : 0x5b8a43, .85); }
}), (d) => { d.b(-16, 16, -2, T1, -17, -3.6, BR, M.brick); d.k.hip(0, d.y + T1, -10.3, 32, 13.4, 4.6, .4, SR, 0); d.b(-5.8, 5.8, 0, T1 + 1.5, -5, -2.7, BR, M.brick); d.b(-4.3, 4.3, 3.9, 4.6, -3, 0, W); });
export const CLEAR = [[104, 2156, 9], [105, 2172, 10], [105, 2189, 10], [97, 2148, 5], [96, 2193, 7], [94, 2201, 5]]; // the lawn in front is open in the photographs
export const SPOTS = [leonard, tyler];
