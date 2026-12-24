// House kit for Historic Oakwood and Mordecai, built on house_parts.js. Not a street module, so it is NOT in index.js's ALL list.
// oak([x, z], [fx, fz, face, n, gate, k], o) is home() with Victorian plans and pieces added. o.s picks a plan below or one of house_parts' own (sq, bun, cft, col, dut, cape, ran ...); anything else in o overrides it.
//  ell / ell2 one or two storeys, front gable wing on one side and the porch in the corner beside it; flip: 1 puts the wing on the right
//  tri / tri2 side gable with a small gable over the middle; pyr / pyr2 tall hipped roof with a porch on round columns; qa Queen Anne; emp Second Empire mansard; ita bracketed Italianate; gf / gf2 gable end to the street
// extras: tw { a side -1 | 1, r radius, h height in storeys, cap 'pt' | 'mans' | 'flat', n sides, rise, c } corner turret or square tower; bk 1 brackets under the eaves; p2 [a, b] upper porch; bay [[place, storeys, width], ...] slant-sided bay windows; md n windows in the mansard; sun 1 sunburst in the front gable; fs 1 fish-scale upper storey; ac accent color of the porch frieze
import { M, W } from '../street_parts.js'; import { hex } from '../builder.js'; import { home, street, PAL, ROOF } from './house_parts.js'; import { prism, ngon, pane, porch } from './person.js';
const LP = M.lap, SK = M.shake;
Object.assign(PAL, { pk: [0xe0a3a6, LP], pl: [0x6d5164, LP], mr: [0x7c3b42, LP], mt: [0xa9d3bd, LP], te: [0x568a8c, LP], gy: [0xe3ca80, LP], pe: [0xe3ab82, LP], or: [0xe0a868, LP], lb: [0x9dbfd4, LP], nv: [0x3d5068, LP], ol: [0x8b8c62, LP], bf2: [0xdccba0, LP], bw: [0x6e5848, LP], fg: [0x4f6a55, LP], lv: [0xb3a4c9, LP], sk: [0x5f97c4, LP], tc: [0xb5654a, LP], bkk: [0x2f3236, LP], sg: [0xa8b492, LP] });
Object.assign(ROOF, { r: [0x8e3d33, M.seam], s: [0x565d66], w: [0xc9cccc, M.seam], h: [0x7f6a58] });
export const PLAN = {
  ell: { s: 'vic', fl: 1, r: 'side', n: 3, fh: 3.3, pitch: .84, g: [[-.28, .4, 'dia', 1.3]], p: { a: -.07, b: .5, post: 'tn', br: 'corner' }, dr: .1, ch: 'C.12' },
  ell2: { s: 'vic', fl: 2, r: 'side', n: 3, fh: 3.25, pitch: .8, g: [[-.28, .4, 'one', 1.3]], p: { a: -.07, b: .5, post: 'tn', br: 'corner' }, dr: .1, ch: 'C.12' },
  tri: { s: 'vic', fl: 1, r: 'side', n: 4, fh: 3.3, pitch: .8, g: [[0, .3, 'dia', 0]], p: { post: 'sq', br: 'corner' }, dr: 0, ch: 'C.2' },
  tri2: { s: 'vic', fl: 2, r: 'side', n: 3, fh: 3.2, pitch: .7, g: [[0, .34, 'one', 0]], p: { post: 'tn', br: 'corner' }, dr: 0, ch: 'LR' },
  pyr: { s: 'vic', fl: 1, r: 'hip', n: 3, fh: 3.4, pitch: .95, g: [[.26, .36, 'oval', 0]], d: 'g1', dx: -.2, p: { post: 'rd' }, dr: -.05, ch: 'C-.2' },
  pyr2: { s: 'vic', fl: 2, r: 'hip', n: 3, fh: 3.2, pitch: .85, g: [[-.25, .4, 'oval', .8]], p: { post: 'rd' }, dr: .15, ch: 'C.2' },
  qa: { s: 'vic', fl: 2, r: 'hip', n: 3, fh: 3.25, pitch: 1.02, g: [[-.24, .42, 'pair', 1]], p: { a: -.5, b: .62, post: 'tn', br: 'lace' }, tw: { a: 1 }, fs: 1, dr: .06, ch: 'C-.1' },
  emp: { s: 'vic', fl: 2, r: 'mans', n: 3, fh: 3.3, rise: 2.7, g: [], p: { post: 'sq', br: 'arch' }, md: 3, bk: 1, dr: 0, ch: 'C.3' },
  emp1: { s: 'vic', fl: 1, r: 'mans', n: 4, fh: 3.4, rise: 2.9, g: [], p: { post: 'tn', br: 'corner' }, md: 3, bk: 1, dr: 0, ch: 'C.3' },
  ita: { s: 'vic', fl: 2, r: 'hip', n: 3, fh: 3.4, pitch: .5, g: [], p: { post: 'sq', br: 'arch' }, bk: 1, ar: 1, dr: 0, ch: 'LR' },
  gf: { s: 'vic', fl: 1, r: 'front', n: 2, fh: 3.3, pitch: .82, orn: 'one', g: [], p: { post: 'tn', br: 'corner' }, dr: -.2, ch: 'C.2' },
  gf2: { s: 'vic', fl: 2, r: 'front', n: 3, fh: 3.2, pitch: .75, orn: 'one', g: [], p: { post: 'tn', br: 'corner' }, dr: -.25, ch: 'C.2' },
};
const flip = (q) => { const r = { ...q }; if (r.g) r.g = r.g.map((g) => [-g[0], ...g.slice(1)]); if (r.p) { r.p = { ...r.p }; const { a, b } = r.p; delete r.p.a; delete r.p.b; if (a !== undefined) r.p.b = -a; if (b !== undefined) r.p.a = -b; } if (r.dr) r.dr = -r.dr; if (r.tw) r.tw = { ...r.tw, a: -(r.tw.a ?? 1) }; if (r.ch) r.ch = r.ch.replace(/C(-?)\./, (_, m) => m ? 'C.' : 'C-.'); return r; };
const box = (k, ...a) => k.box(...a);
const extra = (k, e, o) => { const { y, B, R, U, zf, rc, rm } = e, T = o.t ?? W, fh = o.fh ?? 2.95, [c, m] = PAL[o.c || 'w'], [c2, m2] = o.c2 ? PAL[o.c2] : [c, m], wd = B[1] - B[0], zt = zf;
  if (o.fs && o.fl > 1) { const [f, fm] = o.c2 ? [c2, SK] : [c, SK]; k.quad(B[0] + .17, B[1] - .17, y + fh * 1.02, y + fh + .62, zt + .02, f, fm); k.quad(B[0], B[1], y + fh + .6, y + fh + .7, zt + .06, T); }
  if (o.bk) { const n = Math.round(wd / 1.05); for (let i = 0; i <= n; i++) { const u = B[0] + .12 + (wd - .24) * i / n; box(k, u - .08, u + .08, R.y1 - .62, R.y1 - .03, zf, zf + .42, T); } for (const s of [0, 1]) for (let z = zf - 1.2; z > zf - 6; z -= 1.5) box(k, s ? B[1] : B[0] - .42, s ? B[1] + .42 : B[0], R.y1 - .62, R.y1 - .03, z - .08, z + .08, T); }
  if (o.md) for (let i = 0; i < o.md; i++) { const u = B[0] + wd * (i + .5) / o.md, z = zf - .1, y0 = R.y1 + .5; box(k, u - .68, u + .68, y0 - .3, y0 + 1.7, z - 1.4, z + .02, T); pane(k, [0, z + .02], [1, 0], u, y0 + .05, .78, 1.35, { t: T, a: 1 }); k.gable(u, y0 + 1.7, 1.5, 1.8, .42, z + .14, rc, T, { over: .12, m: rm }); }
  if (o.sun) { const g = o.g?.[0]; if (g) { const u = U(g[0]), w = g[1] * wd, r = Math.min(R.r + .3, w * .36), z = zf + (g[3] || 0) + .06; for (let i = 1; i < 6; i++) { const a = i / 6 * Math.PI; k.bar([u, R.y1 + .1, z], [u + Math.cos(a) * w * .27, R.y1 + .1 + Math.sin(a) * r * .5, z], .045, o.ac ?? T); } } }
  if (o.p2 && o.fl > 1) { const [a, b] = o.p2 === 1 ? [-.5, .5] : o.p2; porch(k, e, y, B, { u0: U(a), u1: U(b), d: o.p?.d ?? 2, post: o.p?.post ?? 'tn', br: o.p?.br, fy: 1, h: 2.35, rail: 1, rise: .5 }, { c, tr: T, rc, rm, fh }); }
  for (const [q, f = 1, w = 2.6] of o.bay || []) { const u = U(q), d = .85; prism(k, [[u - w / 2, zf], [u - w / 2 + d * .75, zf + d], [u + w / 2 - d * .75, zf + d], [u + w / 2, zf]], y - .6, y + f * fh - .1, c, m, { t: T, rise: .5, in: -.6, ov: .22, rc, rm, win: Array.from({ length: f }, (_, i) => [1.25 + i * fh, 1.8]) }); }
  if (o.tw) { const { a = 1, r = 1.75, n = 8, cap = 'pt', h = o.fl + .28, rise, c: tc, x, z: dz = 0, m: tm } = o.tw, sq = n === 4, u = x !== undefined ? U(x) : a < 0 ? B[0] + r * .45 : B[1] - r * .45, z = zf - r * .3 + dz, H = h * fh + (cap === 'mans' ? .6 : .2), fs = Math.floor(h), [q, qm] = tc ? PAL[tc] : [c2, m2];
    prism(k, sq ? [[u - r, z + r], [u + r, z + r], [u + r, z - r], [u - r, z - r]] : ngon(u, z, r, n), y - 1.2, y + H, q, tm ? SK : qm, { all: sq ? 0 : 1, t: T, ov: .38, cap: cap === 'pt' ? 'pt' : 0, rise: rise ?? (cap === 'pt' ? r * 1.75 : cap === 'mans' ? 2.6 : .5), in: cap === 'flat' ? -.4 : -.7, crest: cap === 'mans', rc, rm, win: Array.from({ length: fs }, (_, i) => [1.2 + i * fh + .75, 1.75, cap === 'mans' && i === fs - 1]) });
    if (cap === 'mans') pane(k, [0, z + r - .22], [1, 0], u, y + H + .55, .7, 1.2, { t: T, a: 1 }); }
  if (o.ac && o.p) k.quad(U(o.p.a ?? -.5), U(o.p.b ?? .5), y + 2.56, y + 2.72, zf + (o.p.d ?? 2.3) + .02, o.ac);
};
export const oak = (at, f, o0) => { let q = { ...(PLAN[o0.s] || {}) }; if (o0.flip) q = flip(q); const { s, flip: _, ...r } = o0, o = { ...q, ...r, s: q.s || s }; if (o0.p && q.p && o0.p !== 1) o.p = { ...q.p, ...o0.p }; const u = o0.x; return home(at, f, { ...o, x(k, e) { extra(k, e, o); u?.(k, e); } }); };
export const oaks = street;
// pieces shared by the cemetery, the park and the streets
export const lampPost = (k, y, c = 0x1d1f22, h = 2.7) => { k.cyl(0, y - .3, 0, .09, .055, h + .3, c, 6); k.cyl(0, y + h, 0, .12, .2, .1, c, 6); k.glow(0, y + h + .1, 0, .24, .36, .24, 0xffe2a4); k.cyl(0, y + h + .46, 0, .24, .03, .2, c, 6); };
export const ironFence = (L, o = {}) => (k, y, g) => { const h = o.h ?? 1.35, c = hex(0x17191c), n = Math.max(1, Math.round(L / 2.4)); for (let i = 0; i <= n; i++) { const u = -L / 2 + L * i / n, Y = g(u, 0); k.box(u - .06, u + .06, Y - .4, Y + h + .12, -.06, .06, 0x17191c); k.ball(u, Y + h + .18, 0, .09, 0x17191c); if (i === n) break; const v = u + L / n, Z = g(v, 0); for (const q of [.16, h - .16]) k.bar([u, Y + q, 0], [v, Z + q, 0], .022, 0x17191c); const m = Math.round(L / n / .3); for (let j = 1; j < m; j++) k.quadBar(u + (v - u) * j / m, Y + (Z - Y) * j / m + .04, 0, h, c); } };
