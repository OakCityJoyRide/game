// Pilot Mill on Haynes Street, off Capital Boulevard: the 1894 cotton mill with its corner tower, the 1910 office building and the walled grounds.
import { M, W, bld, pan, says, dr, wins, at, wires } from './capital_parts.js'; import { piers } from './peace_n.js';
const BR = 0x8c6a58, TW = 0x85493a, OB = 0x9a6450, LIME = 0xd9d2c2, TRIM = 0xece6d6, EAVE = 0xc3c8ca, TIN = 0x9aa8a6, IRON = 0x24272b, STN = 0xd2c6ae;
// tall mill window under a flat brick arch: pale frame, filled arch, small panes. y0, y1 absolute
const sash = (k, u, y0, y1, w, o = {}) => { const r = w / 2 + .13, z = o.z ?? .05, q = (a, b, c, d, e, C) => k.poly([[a, c, e], [b, c, e], [b, d, e], [a, d, e]], C); k.poly([[u - r, y0 - .12, z], [u + r, y0 - .12, z], [u + r, y1 + .12, z], [u + r * .5, y1 + .4, z], [u, y1 + .48, z], [u - r * .5, y1 + .4, z], [u - r, y1 + .12, z]], o.f ?? TRIM); k.glass(u - w / 2, u + w / 2, y0, y1, z + .02, 'win', y0 - 1); for (let i = 1; i < 4; i++) q(u - w / 2 + w * i / 4 - .022, u - w / 2 + w * i / 4 + .022, y0, y1, z + .05, o.f ?? TRIM); const n = Math.round((y1 - y0) / .55); for (let i = 1; i < n; i++) { const t = i === n >> 1 ? .05 : .022, y = y0 + (y1 - y0) * i / n; q(u - w / 2, u + w / 2, y - t, y + t, z + .05, o.f ?? TRIM); } };
// a row of them at about `st` apart; the sill climbs with the ground and the window is left out where the bank covers it
const row = (st, y0, y1, w, o = {}) => (k, q) => { const n = Math.max(1, Math.round(q.L * ((o.b ?? 1) - (o.a ?? 0)) / st)); for (let i = 0; i < n; i++) { const f = (o.a ?? 0) + ((o.b ?? 1) - (o.a ?? 0)) * (i + .5) / n, u = q.X(f), s = Math.max(q.base + y0, q.g(u) + .4); if (q.base + y1 - s > .7) sash(k, u, s, q.base + y1, w, o); } };
const eave = (k, q) => { k.box(q.u0 - .3, -q.u0 + .3, q.top - .02, q.top + .26, -.3, .85, EAVE); const n = Math.round(q.L / 2.5); for (let i = 0; i <= n; i++) k.box(q.X(i / n) - .07, q.X(i / n) + .07, q.top - .24, q.top - .02, 0, .7, 0xb5b0a4); };
const spouts = (n) => (k, q) => { for (let i = 1; i < n; i++) k.box(q.X(i / n) - .06, q.X(i / n) + .06, q.g(q.X(i / n)), q.top, 0, .12, EAVE); };
const lime = (y) => (k, q) => { k.box(q.u0, -q.u0, q.base - 8, q.base + y, 0, .04, LIME, M.brick); const n = Math.round(q.L / 5); for (let i = 0; i < n; i++) { const u = q.X((i + .3 + (i * 7 % 5) * .1) / n), v = q.base + y - .5 - (i * 3 % 4) * .5; k.box(u - .7, u + .5, v, v + .45, .03, .045, BR, M.brick); } };
// dress each wall of a footprint by where it stands: [x, z, ...dressings]
const walls = (T, rest) => (k, q) => { const B = k.B; let b = null, d = 3; for (const t of T) { const e = Math.hypot(t[0] - B.ox, t[1] - B.oz); if (e < d) { d = e; b = t; } } for (const f of b ? b.slice(2) : rest) f(k, q); };
const UP = [1.7, 4.8], LO = [-3.4, -.1], LN = [-2.4, .5];
const tower = (k, q) => { const t = q.top + 2.6, w = q.L / 2; k.box(-w, w, q.top - .5, t, -6.4, .02, TW, M.brick); k.box(-w - .75, w + .75, t, t + .2, -7.1, .75, EAVE); k.hip(0, t + .2, -3.2, 2 * w, 6.4, 2.2, .8, TIN, M.seam); k.box(-w - 1.2, -w - .1, q.top, t + 1.3, -9.6, -8.3, 0xb5563a, M.brick); // the square stack behind it
  for (const f of [.3, .7]) sash(k, q.X(f), q.base + UP[0], q.base + UP[1], .95); const u = q.X(.42), y = q.g(u) + .55; k.box(u - .95, u + .95, y - 1.2, y, 0, 1.3, 0x9a5a48, M.brick); k.box(u - .95, u + .95, y - 1.2, y - .28, 1.3, 1.7, 0x9a5a48, M.brick); sash(k, u, y + 2.35, y + 2.75, 1.05); k.box(u - .66, u + .66, y, y + 2.4, 0, .1, TRIM); k.box(u - .55, u + .55, y, y + 2.3, .1, .14, 0x7f9a72); k.glass(u - .42, u + .42, y + 1.3, y + 2.15, .16, 'lobby', y); for (const s of [-1, 1]) k.bar([u + s * .9, y + .95, .1], [u + s * .9, y + .95, 1.3], .03, IRON); };
// stepped brick fire wall across the roof beside the tower
const fire = (f, D) => (k, q) => { const u = q.X(f); [.5, .85, 1.2, 1.55, 1.2, .85, .5].forEach((h, i) => k.box(u - .2, u + .2, q.top, q.top + h, -.6 - D * (i + 1) / 7, -.6 - D * i / 7, 0xb9b3a6)); };
const units = (P) => (k, q) => { for (const [f, z, w] of P) { const u = q.X(f); k.box(u - w, u + w, q.top + .1, q.top + 1.9, z - 1.3, z + 1.3, 0xaab2b0); k.box(u - w * .8, u + w * .8, q.top + .5, q.top + 1.5, z - 1.36, z + 1.36, 0x858e8e); } };
// 1910 building: raised porch with white columns under a stepped parapet
const porch = (k, q) => { const g = q.g(0, 5), y = Math.max(g, q.base) + 1.5, w = 4.6, e = q.base + 6.1; k.box(-w, w, g - 1, y, 0, 3, OB, M.brick); k.box(-w - .1, w + .1, y - .16, y, 0, 3.15, STN); const n = Math.max(3, Math.round((y - g) / .2)); for (let i = 0; i < n; i++) k.box(-2.6, 2.6, g - .8, y - (y - g) * (i + 1) / (n + 1), 3, 3.3 + i * .34, STN); for (const u of [-w + .5, -1.6, 1.6, w - .5]) { k.cyl(u, y, 2.6, .3, .25, e - y, W, 10); k.box(u - .4, u + .4, y, y + .16, 2.2, 3, W); k.box(u - .38, u + .38, e - .2, e, 2.22, 2.98, W); } k.box(-w - .1, w + .1, e, e + .9, 0, 3.15, TRIM); k.box(-w - .4, w + .4, e + .9, e + 1.12, 0, 3.5, W);
  for (let i = 0; i < 12; i++) { const u = -w + .3 + i * (2 * w - .6) / 11; k.box(u - .12, u + .12, e + .68, e + .9, 3.15, 3.35, W); } k.box(-1.2, 1.2, y, y + 3, 0, .1, TRIM); k.glass(-.95, .95, y + .1, y + 2.85, .12, 'lobby', y); k.box(-.05, .05, y, y + 2.85, .12, .18, 0x5a2f28); for (const u of [-3.2, 3.2]) sash(k, u, y + .9, y + 3, 1.2); for (const s of [-1, 1]) { k.bar([s * 2.7, y + .95, 3.1], [s * 2.7, g + .95, 3.3 + n * .34], .035, IRON); k.rail(s > 0 ? 2.7 : -w + .1, s > 0 ? w - .1 : -2.7, y, 3, 3.04, { c: IRON }); }
  for (const [a, h, d] of [[-q.u0, .9, .12], [3.6, 2, .2]]) { k.box(-a, a, q.top, q.top + h, -.3, d, OB, M.brick); k.box(-a - .1, a + .1, q.top + h, q.top + h + .18, -.4, d + .12, STN); } };
export const CFG = { name: 'Haynes Street', ax: [0, 1], sides: ['E', 'W'], x0: -715, x1: -462, cov: 34 };
export const SPOTS = [
  bld([188, -558], 6.4, BR, { hvac: 0, par: .05, rc: 0xb9bfc0, wide: 80, all: [walls([
    [188, -534, lime(.9), row(2.5, ...UP, 1.25), row(2.5, ...LO, 1.25), eave, spouts(5), fire(.075, 27), units([[.25, -9, 2], [.62, -12, 2.4], [.86, -8, 1.8]])],
    [163, -566, row(2, ...UP, .95), row(2, ...LO, .95, { a: 0, b: .5 }), (k, q) => { k.box(q.u0, -q.u0, q.top - .5, q.top + 2.6, -.1, .02, TW, M.brick); }],
    [160, -568, pan(0, 1, null, null, TW, { d: .02, up: 0, m: M.brick }), tower],
    [160, -571, row(2, ...UP, .95), row(2, ...LO, .95)],
    [152, -586, lime(.9), row(2.5, ...UP, 1.25), row(2.5, ...LO, 1.25), eave, spouts(3)],
    [216, -537, row(2.9, ...UP, 1.45), row(2.9, ...LN, 1.45), eave, spouts(4), units([[.7, -7, 2.2]])],
    [207, -585, row(3.4, 2.3, 3.9, .9), row(3.4, -1.6, 0, .9), eave], [190, -595, row(3.4, 2.3, 3.9, .9), row(3.4, -1.6, 0, .9), eave], [179, -609, row(3.4, 2.3, 3.9, .9), row(3.4, -1.6, 0, .9), eave],
    [222, -507, pan(0, 1, 6.3, 6.45, STN, { d: .06 }), pan(-.01, 1.01, null, null, 0x8f5a48, { d: .06, up: .7, m: M.brick })], [232, -517, pan(-.01, 1.01, null, null, 0x8f5a48, { d: .06, up: .7, m: M.brick })], [230, -518, pan(-.01, 1.01, null, null, 0x8f5a48, { d: .06, up: .7, m: M.brick })],
  ], [row(3, ...UP, 1.1), row(3, ...LO, 1.1), eave])] }, {}),
  bld([232, -602], 8.8, OB, { hvac: 1, par: .6, rc: 0xa4a29b, wide: 60, band: [[-.7, .35, .22, STN], [3.9, .22, .1, STN]], all: [walls([[230, -558, (k, q) => { for (const s of [-1, 1]) for (const [y0, y1] of [[1.7, 3.6], [5.1, 7]]) sash(k, s * (-q.u0 - 1.9), q.base + y0, q.base + y1, 1.2); }, porch]], [row(3.9, 1.1, 3.2, 1.5), row(3.9, 4.9, 6.9, 1.5)])] }, {}),
  bld([238, -689], 7, 0x9a5e4a, { hvac: 0, par: .4, wide: 16, band: [[-.3, .4, .14, STN]], all: [row(3, 1, 2.9, 1.3), row(3, 4.2, 5.9, 1.3)] }, { F: dr(.5, 0x2f4a3a, { aw: 0x2f4a3a }) }),
];
const c = (P, r = 7) => P.map(([x, z]) => [x, z, r]);
export const CLEAR = [...c([[228, -530], [234, -538], [226, -546], [222, -536], [240, -548], [234, -552], [229, -552], [246, -600], [246, -580], [246, -620], [250, -536], [262, -533], [274, -533], [212, -556], [206, -548], [218, -548], [214, -540], [224, -524], [240, -524], [252, -540]]), ...c([[158, -480], [159, -492], [160, -504], [160, -516], [160, -528], [160, -540], [160, -552], [156, -560], [172, -545], [180, -536], [188, -526], [196, -514], [205, -502], [170, -530], [178, -518], [186, -506], [170, -512], [150, -566], [144, -578], [138, -590], [148, -550], [136, -578], [150, -536], [156, -553], [168, -553], [190, -512], [198, -518], [152, -548], [164, -470], [172, -472], [182, -472], [168, -478]], 8)];
export const ROWS = [];
export const EXTRAS = [
  // brick paved forecourt tree ring and clipped hedge under the mill windows
  ...[-532, -541, -550].map((z, i) => ({ xz: [219.5 - i * 5.4, z + 3.4, .97], solid: 0, draw(k, y, T) { for (let j = 0; j < 5; j++) { const u = -4 + j * 2; k.ball(u, T(u, 0) + .35, 0, 1.05, j & 1 ? 0x3f6a3a : 0x4a7842, .75); } } })),
  ...piers('W', -512, -476, 3.2),
];
export const CEDAR = {
  CFG: { name: 'Cedar Street', ax: [1, 0], sides: ['N', 'S'], x0: 160, x1: 262, cov: 8 }, SPOTS: [], CLEAR: [], ROWS: [],
  EXTRAS: [
    ...piers('N', 178, 230, 3.2),
    // entrance wall with the slate sign panel
    at('N', 172, 3.6, (k, y) => { for (const [u, h] of [[-3, 2.5], [3, 3.1]]) { k.box(u - .55, u + .55, y - .8, y + h, -.55, .55, 0x9c5642, M.brick); k.box(u - .66, u + .66, y + h, y + h + .2, -.66, .66, 0x8c4a38, M.brick); } k.box(-2.5, 2.5, y - .8, y + 1.9, -.25, .25, 0x9c5642, M.brick); k.poly([[-2.5, y + 1.9, .25], [2.5, y + 1.9, .25], [2.5, y + 2.6, .25]], 0x9c5642, M.brick); k.poly([[2.5, y + 1.9, -.25], [-2.5, y + 1.9, -.25], [2.5, y + 2.6, -.25]], 0x9c5642, M.brick); k.poly([[-2.5, y + 1.9, .25], [2.5, y + 2.6, .25], [2.5, y + 2.6, -.25], [-2.5, y + 1.9, -.25]], STN); k.box(-1.7, 1.7, y + .45, y + 1.8, .25, .32, 0x26343e); k.sign(0, y + 1.57, 3, .3, { t: '1101 HAYNES STREET', fg: '#f4f1e8', font: 'serif' }, .34); k.sign(0, y + 1.12, 3, .56, { t: 'Pilot Mill', fg: '#f4f1e8', font: 'serif' }, .34); k.sign(0, y + .65, 3, .24, { t: 'ESTABLISHED 1894', fg: '#f4f1e8', font: 'serif' }, .34); for (let i = 0; i < 5; i++) k.ball(-1.8 + i * .9, y + .1, .9, .5, 0x8a3a4a, .8); }, [[-3.6, 3.6, 0]]),
  ],
};
