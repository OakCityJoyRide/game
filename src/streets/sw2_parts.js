// Pieces shared by the southwest files (Jones Franklin Road, Lake Dam Road, Sullivan Drive, the west end of Hillsborough Street): dressings that go only on walls looking one way, name boards, porch gables over balcony stacks, wood post fences.
import { M, W, K } from './capital_parts.js'; import { xz, walk } from './wfs_parts.js';
export const hx = (c) => '#' + c.toString(16).padStart(6, '0');
// run the dressings only on walls whose outside looks towards compass angle a (0 east, PI/2 south); t = how closely
export const only = (a, t, ...F) => (k, q) => { if (-k.B.s * Math.cos(a) + k.B.c * Math.sin(a) > t) for (const f of F) f(k, q); };
// run them only on walls between two lengths
export const long = (a, b, ...F) => (k, q) => { if (q.L >= a && q.L < b) for (const f of F) f(k, q); };
// a band right round, y0 to y1 above the floor line
export const band = (y0, y1, c, d = .05, m = 0) => (k, q) => k.box(q.X(0) - d, q.X(1) + d, q.base + y0, q.base + y1, 0, d, c, m);
// two-faced name board. base: low wall [height, color, material] under it, else two posts
export const board = (t, bg, fg, o = {}) => (k, y) => { const w = (o.w ?? 3) / 2, h = o.h ?? 1.3, up = o.up ?? .5, d = o.d ?? .1, b = o.base; if (b) { k.box(-w - (b[3] ?? .3), w + (b[3] ?? .3), y - .8, y + b[0], -d - .16, d + .16, b[1], b[2] || 0); k.box(-w - (b[3] ?? .3) - .08, w + (b[3] ?? .3) + .08, y + b[0], y + b[0] + .1, -d - .24, d + .24, o.cap ?? 0xcfc8b8); } else for (const s of [-1, 1]) k.box(s * (w + .1) - .08, s * (w + .1) + .08, y - .6, y + up + h + .2, -.08, .08, o.post ?? W); const y0 = y + (b && !o.on ? b[0] + .1 : up); if (!o.on) k.box(-w, w, y0, y0 + h, -d, d, bg); const z = o.on ? d + .19 : d + .03; for (const s of [1, -1]) if (t) k.flat([[-s * w * .95, y0 + .06, s * z], [s * w * .95, y0 + .06, s * z], [s * w * .95, y0 + h - .06, s * z], [-s * w * .95, y0 + h - .06, s * z]], { t, fg, bg: hx(bg), font: o.font ?? 'serif', rows: o.rows, lit: .15 }, w * 1.9, h - .12); };
export const sign = (x, z, a, ...A) => xz(x, z, a, board(...A), (A[3]?.w ?? 3) / 2 + .2);
// little gables riding the eave over chosen bays: S the bay pattern used by apt(), over = letters that get one
export const peaks = (p, bay, rc, wc, o = {}) => (k, q) => { if (q.L < 11) return; const n = Math.max(1, Math.round(q.L / bay)); for (let i = 0; i < n; i++) { if (!(o.over ?? 'b').includes(p[(i < n / 2 ? i : n - 1 - i) % p.length])) continue; const u = q.X((i + .5) / n), wd = Math.min(o.w ?? 4.6, q.L / n * 1.35); if (o.pier) for (const s of [-1, 1]) k.box(u + s * (wd / 2 - .3) - .28, u + s * (wd / 2 - .3) + .28, q.base - 1.5, q.top, 0, o.d ?? 1.5, o.pier, M.lap); k.gable(u, q.top - .1, wd, 3, o.rise ?? 1.6, (o.d ?? 1.5) + .25, rc, wc, { over: .3, m: M.shingle }); } };
// a gable end on every wall of a stepped house row
export const steps = (a, b, rise, rc, wc) => long(a, b, (k, q) => k.gable(0, q.top - .05, q.L - .1, 3.2, rise, .3, rc, wc, { over: .35, m: M.shingle }));
// post and rail fence, r rails, along world points
export const posts = (P, h = 1.15, c = W, r = 3) => P.slice(1).flatMap(([e, f], i) => { const [a, b] = P[i], L = Math.hypot(e - a, f - b), n = Math.max(1, Math.round(L / 7.2)), s = L / n; return Array.from({ length: n }, (_, j) => xz(a + (e - a) * (j + .5) / n, b + (f - b) * (j + .5) / n, Math.atan2(f - b, e - a), (k, y, T) => { const l = T(-s / 2, 0), m = T(0, 0), g = T(s / 2, 0); for (const [u, v] of [[-s / 2, l], [0, m]]) k.box(u - .08, u + .08, v - .4, v + h + .1, -.08, .08, c, M.wood); for (let q = 0; q < r; q++) { const v = h * (q + .6) / r; k.bar([-s / 2, l + v, 0], [0, m + v, 0], .055, c); k.bar([0, m + v, 0], [s / 2, g + v, 0], .055, c); } }, [[-s / 2, s / 2, 0]])); });
export const dots = (P, st, r) => walk(P, st).map(([x, z]) => [x, z, r]);
