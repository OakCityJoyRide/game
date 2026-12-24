// Pieces shared by the three Moore Square streets (Wilmington, East Martin, East Hargett).
import { M, W, K } from '../street_parts.js';
export const TILE = 0xb4503a, CREAMB = 0xefe6cc, WOOD = 0x9a6236;
// frame angles for free-standing pieces: which way the viewer looks (the blocks sit about 2.5 degrees off true north)
export const LOOKE = 1.6158, LOOKW = -1.526, LOOKN = .04, LOOKS = 3.18;
// scroll brackets under a cornice
export const brackets = (k, u0, u1, y, n, c, h = .55, o = .5) => { for (let i = 0; i < n; i++) { const u = u0 + (u1 - u0) * (i + .5) / n; k.box(u - .1, u + .1, y - h, y, 0, o * .6, c); k.box(u - .1, u + .1, y - h * .4, y, 0, o, c); } };
// toothed stone blocks up both sides of a window
export const quoins = (k, u, y, w, h, c) => { const n = 5; for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const q = i & 1 ? .2 : .34, a = u + s * (w / 2 + .08); k.box(Math.min(a, a + s * q), Math.max(a, a + s * q), y + h * i / n, y + h * (i + .92) / n, 0, .07, c); } k.box(u - w / 2 - .4, u + w / 2 + .4, y + h + .06, y + h + .34, 0, .09, c); };
export const qrow = (k, u0, u1, y, n, w, h, c, o = {}) => { for (let i = 0; i < n; i++) { const u = u0 + (u1 - u0) * (i + .5) / n; k.win(u, y, w, h, o); quoins(k, u, y, w, h, c); } };
// brick infill above a flat arch: turns the top of a dark opening into a shallow curve
export const arcTop = (k, u0, u1, y, rise, c, z = .07, m = 0) => { const n = 6, um = (u0 + u1) / 2, r = (u1 - u0) / 2, f = (u) => y - rise + rise * Math.sqrt(Math.max(0, 1 - ((u - um) / r) ** 2)); for (let i = 0; i < n; i++) { const a = u0 + (u1 - u0) * i / n, b = u0 + (u1 - u0) * (i + 1) / n; k.poly([[a, f(a), z], [b, f(b), z], [b, y + .02, z], [a, y + .02, z]], c, m); } };
// one bay of a parking deck: dark openings, concrete guard walls, optional arched heads
export const deckBay = (k, u0, u1, y, n, fh, o = {}) => { const c = o.c ?? 0xc9c2b2, p = o.p ?? .5; for (let i = 0; i < n; i++) { const a = y + i * fh; k.box(u0 + p, u1 - p, a, a + fh - .55, 0, .03, 0x1f2226); k.box(u0 + p, u1 - p, a, a + 1.05, 0, .14, c, M.concrete); if (o.arc) arcTop(k, u0 + p, u1 - p, a + fh - .55, .7, o.arc, .06, o.m || 0); if (o.rail) k.bar([u0 + p, a + 1.3, .1], [u1 - p, a + 1.3, .1], .03, 0x24272c); } };
// row of wheelie bins against a wall
export const bins = (k, u, y, n, z = .7) => { for (let i = 0; i < n; i++) { const c = i % 3 ? 0x2550a0 : 0x2f3f36, a = u + i * .75; k.box(a - .29, a + .29, y, y + .95, z - .32, z + .32, c); k.box(a - .33, a + .33, y + .95, y + 1.05, z - .36, z + .38, c); } };
// bulbs sagging between two points across a lane (frame x runs along the wire)
export const swag = (k, u0, u1, y, z = 0, n = 10, s = .7) => { let p; for (let i = 0; i <= n; i++) { const t = i / n, q = [u0 + (u1 - u0) * t, y - s * 4 * t * (1 - t), z]; if (p) k.bar(p, q, .012, 0x2b2d31); if (i && i < n) k.glow(q[0], q[1] - .16, z, .15, .17, .15, 0xffdf9a); p = q; } };
// cobbles or brick laid on the ground, following it: g(u, z) is the ground height
export const paving = (k, g, u0, u1, z0, z1, c, st = 3, h = .05) => { const N = Math.max(1, Math.round((u1 - u0) / st)), Q = Math.max(1, Math.round((z1 - z0) / st)); for (let i = 0; i < N; i++) for (let j = 0; j < Q; j++) { const a = u0 + (u1 - u0) * i / N, b = u0 + (u1 - u0) * (i + 1) / N, e = z0 + (z1 - z0) * j / Q, d = z0 + (z1 - z0) * (j + 1) / Q; k.poly([[a, g(a, d) + h, d], [b, g(b, d) + h, d], [b, g(b, e) + h, e], [a, g(a, e) + h, e]], Array.isArray(c) ? c[(i * 7 + j * 5 + (i * j) % 3) % c.length] : c, M.paver); } };
// painted square or round post
export const post = (k, u, y, z, h, c, r = .09) => { k.box(u - r, u + r, y - .6, y + h, z - r, z + r, c); };
// pointed church window; hoop of thin bars
export const gothic = (k, u, y, w, h, c = 0xfaf7ee, z = .05, gl = 0x3c5268) => { const P = (r, t, q) => [[u - r, y - (q ? 0 : .12), z + q], [u + r, y - (q ? 0 : .12), z + q], [u + r, y + h - w * .9, z + q], [u + r * .62, y + h - w * .35, z + q], [u, y + h + t, z + q], [u - r * .62, y + h - w * .35, z + q], [u - r, y + h - w * .9, z + q]]; k.poly(P(w / 2 + .22, .3, 0), c); k.poly(P(w / 2, 0, .02), gl); k.box(u - .04, u + .04, y, y + h - .15, z, z + .05, c); k.box(u - w / 2, u + w / 2, y + h * .5, y + h * .5 + .08, z, z + .05, c); };
export const hoop = (k, u, y, z, r, c, n = 12, t = .07) => { for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832; k.bar([u + Math.cos(a) * r, y + Math.sin(a) * r, z], [u + Math.cos(b) * r, y + Math.sin(b) * r, z], t, c); } };
export { W, K };
