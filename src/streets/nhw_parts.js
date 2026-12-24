// Shared kit for North Hills west of Six Forks Road: the Main District's own street grid, shopfront bays, big upper masses, lanterns, planters, bollards, string lights.
import { M, W, K, BR, w, sg, put, face, ward, seq, du, coat, sf, tx, wins, slabRoof, parapet, shrub, sapling, bench, monument, along, CONC, lotcar, archWin, disc, smooth, plate, fuel, panel, circ, stop, FE, FS, FW, FN } from './newbern_parts.js';
import { table } from '../street_parts.js';
export { M, W, K, BR, w, sg, put, face, ward, seq, du, coat, sf, tx, wins, slabRoof, parapet, shrub, sapling, bench, monument, along, CONC, lotcar, archWin, disc, smooth, plate, fuel, panel, circ, stop, table, FE, FS, FW, FN };
const Q = Math.PI / 2, A = .632, CA = Math.cos(A), SA = Math.sin(A);
// the district's grid: a runs southeast, b northeast, from the middle of the fountain circle. Main St is a = 0, Lassiter Ave b = 0, Center St a = -88
export const O0 = [-244.5, -5249], G = (a, b) => [O0[0] + a * CA + b * SA, O0[1] + a * SA - b * CA];
export const SE = A, SW = A + Q, NW = A - 2 * Q, NE = A - Q;
export const wa = (a, b, f) => [...G(a, b), f]; // a point on a wall and the way it faces
export const gr = (k) => k.at(O0[0], O0[1], Math.atan2(-CA, SA)); // stand on the grid: +x is b, +z is a
export const STONE = 0xe2dccd, CREAM = 0xeae2cd, WHT = 0xf3f1ea, TAUPE = 0xb3aca0, CHAR = 0x3a3d41, SLATE = 0x5f666c, BLK = 0x1f2124, GRY = 0xb9bdbd, PALE = 0xe6e3da;
export const crown = (c = W, s = 1) => [[-.28 * s, .3 * s, .45 * s, c], [-.55 * s, .27 * s, .27 * s, c], [-.8 * s, .16 * s, .12, c]];
// one shopfront: name, width, height, wall colour. y = sign height above the walk, aw = awning colour, more = extra signs
export const sh = (t, wd, h, c, o = {}) => { const { k = 'retail', f = K, n, door, H = 3.4, pc, tr, bk, fg = '#24272c', bg, edge, font = 'sans', sw, s = .75, y, x = .5, aw, awo, cc = W, cs = 1, more = [], pier = .45, ...r } = o; const sg0 = t && [t, x, y ?? (aw !== undefined ? H + 1 : H + .75), sw ?? Math.min(wd - .8, t.length * s * .62 + .4), s, { fg, font, ...(bg ? { bg, edge } : {}) }];
  return { w: wd, h, c, m: M.stucco, dep: 5, z: .14, pier, shop: { h: H, k, f, n, door, pc, trans: tr, bulk: bk }, cap: cc === 0 ? [] : crown(cc, cs), sign: [...(sg0 ? [sg0] : []), ...more], ...(aw !== undefined ? { aw: { y: H - .6, h: 1, d: 1.35, c: aw, ...awo } } : {}), ...r }; };
// upper windows: sill height above the bay's own floor line
export const up = (y, n, o = {}) => ({ y, n, w: 1.7, h: 1.9, nx: 2, ny: 2, f: 0x33373b, ...o });
export const plain = (wd, h, c, o = {}) => ({ w: wd, h, c, m: M.stucco, dep: 5, z: .14, cap: o.cc === 0 ? [] : crown(o.cc ?? W, o.cs ?? 1), ...o });
// building mass on the grid from a0..a1, b0..b1, window texture on every side: used above one-storey shop walls, and to give far views the right skyline
export const mass = (k, a0, a1, b0, b1, y0, y1, c, o = {}) => { gr(k); k.box(b0, b1, y0, y1, a0, a1, c, o.m ?? M.stucco, o.top ?? 0x9a9995); if (o.cap) { const e = o.co ?? .35; k.box(b0 - e, b1 + e, y1 - .1, y1 + (o.ch ?? .5), a0 - e, a1 + e, o.cap, 0, o.top ?? 0x9a9995); } if (o.st) { const am = (a0 + a1) / 2, bm = (b0 + b1) / 2, LA = a1 - a0, LB = b1 - b0, g0 = y0 + (o.g0 ?? 0), g1 = y1 - (o.g1 ?? .5); for (const [a, b, f, L] of [[a1, bm, SE, LB], [a0, bm, NW, LB], [am, b1, NE, LA], [am, b0, SW, LA]]) { k.at(...G(a, b), Math.atan2(-Math.cos(f), Math.sin(f))); k.grid(-L / 2 + (o.in ?? .4), L / 2 - (o.in ?? .4), g0, g1, .04, c, o.m ?? M.stucco, o.st, o.cw ?? 3.2, o.fh ?? 3.6); } } };
// step to a wall drawn by hand: +x right, +z out, whatever building is behind it
export const stand = (k, at) => k.at(at[0], at[1], Math.atan2(-Math.cos(at[2]), Math.sin(at[2])));
// ---- street furniture
const ban = (k, y, t, bg, u = 0) => { for (const s of [1, -1]) k.flat([[u + (s > 0 ? .1 : .82), y, s * .03], [u + (s > 0 ? .82 : .1), y, s * .03], [u + (s > 0 ? .82 : .1), y + 1.35, s * .03], [u + (s > 0 ? .1 : .82), y + 1.35, s * .03]], { t, bg, fg: '#fff', font: 'serif', lit: .2, turn: 1 }, .72, 1.35); for (const v of [0, 1.35]) k.box(u, u + .84, y + v - .02, y + v + .02, -.02, .02, BLK); };
export const lant = (o = {}) => (k, y) => { k.cyl(0, y - .2, 0, .24, .15, .85, BLK, 8); k.cyl(0, y + .6, 0, .085, .07, 3.3, BLK, 8); const tops = o.two ? [-.45, .45] : [0]; if (o.two) k.box(-.5, .5, y + 3.75, y + 3.85, -.05, .05, BLK); for (const u of tops) { k.cyl(u, y + 3.86, 0, .1, .2, .1, BLK, 6); k.B.style = 31; k.B.cyl(u, y + 3.96, 0, .15, .23, .42, [1, .82, .52], 6); k.B.style = 0; k.cyl(u, y + 4.38, 0, .29, .04, .26, BLK, 6); } if (o.t) ban(k, y + 2.2, o.t, o.bg ?? '#5fb0d6'); };
export const LAMP = lant(), LAMPB = lant({ t: ['MAIN', 'DISTRICT'] }), LAMP2 = lant({ two: 1 });
export const bloom = (k, u, y, z, r, n = 5, C = [0xe85a8a, 0xf4f1e8, 0xf2a0b8, 0xd94f6a]) => { for (let i = 0; i < n; i++) { const t = i / n * 6.283 + u; k.ball(u + Math.cos(t) * r, y + .05, z + Math.sin(t) * r, .13, C[i % C.length]); } };
export const bowl = (k, y) => { k.cyl(0, y - .1, 0, .34, .62, .62, 0xc9b79c, 12); k.ball(0, y + .6, 0, .52, 0x5b8f3c, .7); bloom(k, 0, y + .72, 0, .42, 6); };
export const urn = (k, y) => { k.cyl(0, y - .1, 0, .3, .46, 1.05, 0xeceae2, 12); k.cyl(0, y + .93, 0, .53, .53, .1, 0xeceae2, 12); k.ball(0, y + 1.4, 0, .5, 0x3f7434); };
export const trough = (wd = 1.9, o = {}) => (k, y) => { k.box(-wd / 2, wd / 2, y - .2, y + .75, -.55, .55, o.c ?? 0x4a4643); k.box(-wd / 2 - .04, wd / 2 + .04, y + .68, y + .78, -.59, .59, o.c2 ?? 0x3a3734); if (o.tree !== 0) { k.cyl(0, y + .75, 0, .5, .04, 1.75, 0x3d6b32, 9); } else k.ball(0, y + .75, 0, .55, 0x5b8f3c, .6); for (const u of [-1, 1]) for (let i = 0; i < 3; i++) k.ball(u * (wd / 2 - .3), y + .84, (i - 1) * .34, .17, [0xe85a8a, 0xf4f1e8, 0xf2a0b8][i]); };
export const post = (c = 0xc6cacc) => (k, y) => { k.cyl(0, y - .2, 0, .09, .09, 1.1, c, 9); };
export const bollard = (k, y) => { k.cyl(0, y - .2, 0, .14, .1, .35, BLK, 8); k.cyl(0, y + .15, 0, .08, .08, .75, BLK, 8); k.ball(0, y + .95, 0, .1, BLK); };
export const bin = (k, y) => { k.cyl(0, y - .05, 0, .28, .33, .95, BLK, 10); k.cyl(0, y + .9, 0, .36, .22, .16, BLK, 10); };
export const tables = (n = 3, um = 0xf1efe6, s = 2.9, d = 0) => (k, y, g) => { for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * s; table(k, u, g(u, d), d, 0x33363a, um); } };
export const street = (t) => (k, y) => { LAMP(k, y); for (const s of [1, -1]) k.sign(s * 0, y + 3.2, 1.5, .34, { t, bg: '#1f7a4a', fg: '#fff', font: 'sans' }, s * .1); };
// string of bulbs from one tall point to another
export const bulbs = (p, q, H = 6, sag = 1, n = 12) => { const T = Math.hypot(q[0] - p[0], q[1] - p[1]); return { xz: [p[0], p[1], Math.atan2(q[1] - p[1], q[0] - p[0])], draw(k, y, g) { const y1 = g(T, 0), P = (t) => [T * t, y + (y1 - y) * t + H - sag * 4 * t * (1 - t), 0]; for (let i = 0; i < 6; i++) k.bar(P(i / 6), P((i + 1) / 6), .015, BLK); for (let i = 0; i <= n; i++) { const e = P(i / n); k.glow(e[0], e[1] - .16, 0, .13, .13, .13, 0xffe2a0); } } }; };
// oak with a real canopy, clear of the walk
export const oak = (h = 9) => (k, y) => k.tree(0, y, 0, h, .34);
// a place on the grid
export const at = (a, b, f, draw, solid) => put(...G(a, b), f, draw, solid);
export const many = (L, f, draw, solid) => L.map(([a, b]) => at(a, b, f, draw, solid));
export const car = (a, b, f, c, suv) => lotcar(...G(a, b), f, c, { suv });

// where two fronts meet at an outside corner, the end bays get a shallow body so neither one's side closes off the other's shop window
export const corners = (L) => { for (const s of L) { const E = []; for (const f of s.fronts || []) { if (!f.bays || f.at.length < 3) continue; const [x, z, a] = f.at, n = [Math.cos(a), Math.sin(a)], r = [Math.sin(a), -Math.cos(a)], h = (f.L || f.bays.reduce((t, b) => t + b.w, 0)) / 2; for (const q of [-1, 1]) E.push({ f, n, x, z, p: [x + r[0] * h * q, z + r[1] * h * q], q }); } for (const A of E) for (const B of E) { if (A.f === B.f || Math.hypot(A.p[0] - B.p[0], A.p[1] - B.p[1]) > 3.2 || (B.x - A.p[0]) * A.n[0] + (B.z - A.p[1]) * A.n[1] > -.5) continue; const L = A.f.bays, i = A.q < 0 ? 0 : L.length - 1; L[i] = { ...L[i], dep: .6 }; } } return L; };
