// Shared pieces for the signature streets: colours, sign and cornice shorthands, and whole storefront recipes.
import { MAT as M } from './materials_ids.js';
export { M };
export const W = 0xf4f1e8, K = 0x24272c, BR = 0xa04a36, OB = 0x8f4433, DB = 0x5e342a, CR = 0xe9dfc6, TAN = 0xd6bd8c, CON = 0xc9c4b8, GR = 0x7b8186, RED = 0xb8262c;
export const w = (t, o = {}) => ({ t, fg: '#fbf8ef', ...o }), sg = (t, bg, fg = '#fff', o = {}) => ({ t, bg, fg, ...o });
export const cap = (c, o = .14, h = .32) => [[-h, h, o, c]], coping = (c = 0xcfc8b8) => [[0, .14, .08, c]];
export const apt = (K_, L, y0, y1, list) => { let u = -L / 2; const T = list.reduce((s, q) => s + q[0], 0); for (const [wd, z, c, m, st, cw = 3.4, fh = 3.1] of list) { const e = u + wd / T * L; K_.box(u, e, y0, y1, -9, z, c, m); K_.grid(u + .05, e - .05, y0, y1, z + .012, c, m, st, cw, fh); K_.box(u, e, y1, y1 + .5, z - .3, z + .1, 0x4a4e52); u = e; } };
export const vents = (K_, u0, u1, y, n = 3) => { for (let i = 0; i < n; i++) K_.box(u0 + (u1 - u0) * (i + .5) / n - .7, u0 + (u1 - u0) * (i + .5) / n + .7, y, y + 1, -6, -4.6, 0xaeb4b8); };
export const table = (K_, u, y, z, c = K, um) => { if (K_.road?.(u, z) || K_.road?.(u - 1, z) || K_.road?.(u + 1, z)) return; /* no table in the street */ if (um && (K_.road?.(u, z + 1.35, .4) || K_.road?.(u, z - 1.35, .4))) um = 0; K_.cyl(u, y, z, .04, .04, .72, K); K_.cyl(u, y + .72, z, .45, .45, .05, c, 10); for (const s of [-1, 1]) { K_.box(u + s * .75 - .2, u + s * .75 + .2, y + .42, y + .47, z - .2, z + .2, c); K_.box(u + s * .95 - .02, u + s * .95 + .02, y, y + .9, z - .2, z + .2, c); K_.box(u + s * .56 - .02, u + s * .56 + .02, y, y + .42, z - .18, z + .18, c); } if (um) { K_.cyl(u, y, z, .03, .03, 2.5, 0xd8d3c4, 5); K_.cyl(u, y + 2.05, z, 1.35, .05, .55, um, 8); } };
export const flag = (K_, u, y, z, art, wd = 1.7, dir = 1) => K_.flat([[u, y, z], [u + wd * dir, y - .18, z + .12], [u + wd * dir, y + .87, z + .12], [u, y + 1.05, z]], { art, res: .7, lit: .1 }, wd, 1.05);
export const pole = (K_, u, y, z, h, art) => { if (K_.road?.(u, z, 0)) return; K_.cyl(u, y, z, .09, .05, h, 0xdfe3e6, 8); K_.ball(u, y + h + .08, z, .12, 0xe0b040); if (art) for (const s of [1]) { flag(K_, u + .08, y + h - 1.4, z, art, 2.1, s); K_.flat([[u + 2.18, y + h - 1.58, z + .1], [u + .08, y + h - 1.4, z - .02], [u + .08, y + h - .35, z - .02], [u + 2.18, y + h - .53, z + .1]], { art, res: .7, lit: .1 }, 2.1, 1.05); } };
export const STEEL = 0xaab1b6, IVORY = 0xf0ead8, LIME = 0xd8cfba, BLUE = 0x2f4f7d, GREEN = 0x2f5a44, TEAL = 0x2c7a78, MUST = 0xd49a2a, ROSE = 0xb5544a, SLATE = 0x4a5058, TERRA = 0xa8603f, WHITEB = 0xeae5da;
// rows of upper windows: floors(first sill height, floor height, count, window options) -> list for bay.up
export const floors = (y, fh, n, o = {}) => Array.from({ length: n }, (_, i) => ({ y: y + i * fh, w: 1.15, h: 1.9, s: 2.3, sill: 0xd8cdb4, ...o }));
// cornices: a boxy Victorian one, a corbelled brick one, a plain stone coping
export const vict = (c = W, k = 1) => [[-.75 * k, .16, .12, c], [-.5 * k, .28 * k, .3, c], [-.2 * k, .3 * k, .5, c]];
export const corbel = (c = 0x7f3a2a, t = 0xcfc8b8) => [[-.9, .14, .06, c], [-.62, .14, .1, c], [-.35, .14, .14, c], [0, .14, .16, t]];
export const stone = (c = 0xcfc8b8, h = .3) => [[-h, h, .16, c]];
// two- or three-storey main-street building: shopfront below, windows above. o: k shop kind, f frame colour, n panes, door, fl floors, up window options, aw awning, sign, cap, add ...
export const store = (wd, h, c, o = {}) => { const { k = 'retail', f = K, n, door, fl = Math.max(0, Math.round((h - 4.6) / 3.8)), up, sh = 3, sc, y0 = 4.7, fh = 3.7, ...r } = o; return { w: wd, h, c, m: M.oldBrick, shop: { h: sh, k, f, n, door, pc: sc }, ...(fl ? { up: floors(y0, fh, fl, up) } : {}), cap: vict(), ...r }; };
// a sign over the shop window: [id, across 0..1, height above the walk, width, height, look]
export const over = (t, wd = 4, o = {}) => ['.', o.x ?? .5, o.y ?? 3.7, wd, o.h ?? .6, o.bg ? sg(t, o.bg, o.fg || '#fff', o) : w(t, o)];
// curtain-wall or office slab face: c wall colour, st window style (see materials.js), cw x fh cell
export const slab = (wd, h, c, st, cw, fh, o = {}) => ({ w: wd, h, c, m: o.m ?? M.concrete, dep: o.dep ?? 1, ...(o.shop === 0 ? {} : { shop: { h: 3.4, k: 'lobby', f: K, ...(o.shop || {}) } }), grid: [o.g0 ?? 4.2, o.g1 ?? -.6, st, cw, fh, c, o.m ?? M.concrete], cap: stone(o.cc ?? 0xbdb7aa), ...(o.x || {}) });
export const umbrellas = (K_, u0, u1, y, z, c = 0x2f5a44, st = 2.6) => { for (let u = u0 + st / 2; u < u1; u += st) table(K_, u, y, z, 0x2b2d31, c); };
export const lights = (K_, u0, u1, y, z, n = 9) => { for (let i = 0; i <= n; i++) { const t = i / n, s = .5 * 4 * t * (1 - t); K_.glow(u0 + (u1 - u0) * t, y - s, z, .1, .1, .1, 0xffe0a0); } };
