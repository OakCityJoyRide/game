// The rest of Gavin Street and the back of Georgetown Road: 1940s block sheds in worn white paint beside the railroad spur, steel sash windows, a door here and a roll-up there, a row of red tow trucks, and the cell tower by the tracks.
import { M, W, OFF, bld, only, skirt, low, roll, dr, tin } from './n6_parts.js';
export const CFG = OFF('Gavin Street sheds (s8)');
const WP = 0xf0eee6, OLD = 0xb9b4a6, SASH = 0x4d565a, DR = 0x5a5f62;
const h = (a, b) => { const v = Math.sin(a * 12.99 + b * 78.23) * 43758.55; return v - Math.floor(v); };
// block piers, patches where the paint has gone, old steel sash; s keeps two sheds from matching
const worn = (s, o = {}) => (k, q) => { if (q.L < 6) return; const n = Math.max(2, Math.round(q.L / 5.2)), w = q.L / n; for (let i = 0; i <= n; i++) k.box(q.X(i / n) - .16, q.X(i / n) + .16, low(q) - .4, q.top, 0, .13, 0xcfccc0, M.block);
  for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), r = h(i + q.L, s), g = q.g(u); if (h(i, s + q.L) < .4) { const a = .6 + r * .9, y = g + .3 + r; k.quad(u - a, u + a * .7, y, y + .5 + r * .7, .025, OLD, M.block); }
    if (q.L > 20 && i % 3 === (s | 0) % 3) { k.box(u - 1.7, u + 1.7, g - .1, g + 3.2, 0, .06, 0x4a4e52); k.box(u - 1.55, u + 1.55, g, g + 3.05, .06, .1, i % 2 ? 0xb9bcb8 : 0x8d979c, M.corrugated); }
    else if (r < .72) { const y = Math.min(g + 1.5, q.top - 2), v = Math.min(1.5, w / 2 - .5); k.box(u - v - .06, u + v + .06, y - .1, y + 1.5, 0, .05, SASH); k.glass(u - v, u + v, y, y + 1.42, .06, 'win', y - 1); for (const e of [-.5, 0, .5]) k.box(u + e * v - .025, u + e * v + .025, y, y + 1.42, .06, .1, SASH); k.box(u - v, u + v, y + .69, y + .74, .06, .1, SASH); }
    else { k.box(u - .6, u + .6, g, g + 2.3, 0, .07, W); k.box(u - .48, u + .48, g, g + 2.15, .07, .1, DR); } } if (o.tin && q.L > 9) tin(.36, .64, 3.3, { c: 0x7a7f82, d: 1.6 })(k, q); };
const shed = (at, y, s, o = {}) => bld(at, y, o.c ?? WP, { m: M.block, rc: o.rc ?? 0xeeeeea, par: .35, hvac: o.hvac ?? 1, all: [skirt(0xa8a398, M.block, .4), worn(s, o)], ...(o.r ? { r: { c: o.rc ?? 0x4a4d50, rise: 1.5, hip: 0, m: M.seam, over: .3, wc: o.c ?? WP } } : {}) });
export const SPOTS = [
  shed([529.9, -1510.8], 7, 1, { r: 1, rc: 0x7f878b }), shed([535.4, -1495.4], 6.2, 2, { r: 1, rc: 0xa9afb1, tin: 1 }), shed([587.3, -1518.1], 5.1, 4, { r: 1, rc: 0x474c52, c: 0xcfc8b6 }),
  shed([554, -1600], 5.1, 3, { c: 0xe6e4dc /* the wall it shares is this color */ }), shed([639.8, -1573.3], 6.8, 5, { hvac: 2 }), shed([591.7, -1582], 8.1, 7, { c: 0xe6e3d8 }), shed([653.2, -1568.8], 7, 6, { tin: 1 }), shed([661.8, -1555], 6.9, 8, { c: 0xe6e3d8 }),
  bld([682.8, -1528.4], 4.3, 0xb4bab9, { m: M.corrugated, r: { c: 0xaab0b0, rise: 1.2, hip: 0, m: M.seam, over: .2, wc: 0xb4bab9 }, all: [only(10, roll(2, .06, .8, { w: 1.6, h: 2.9, c: 0xe3e3dd })), only(10, dr(.9, DR))] }),
];
const red = { c: 0xc23a2c, w: 1.05 }; // tow truck, nose toward +x: cab, flat deck, light bar
const tow = (x, z, a) => ({ xz: [x, z, a], solid: [[-3, 3, 0]], draw(k, y, T) { const g = Math.max(T(-2.6, 0), T(2.6, 0)) + .02; k.box(-3.3, 1.1, g + .8, g + 1, -1.1, 1.1, 0x2e3134); k.box(-3.3, 1.1, g + 1, g + 1.08, -1.1, 1.1, 0x9aa0a2); k.box(.9, 1.15, g + 1, g + 2.1, -1, 1, 0x3b3f42); k.box(1.2, 3.3, g + .55, g + 1.5, -red.w, red.w, red.c); k.box(1.2, 2.5, g + 1.5, g + 2.3, -.98, .98, red.c); k.box(1.4, 2.54, g + 1.58, g + 2.18, -1.01, 1.01, 0x2a3138); k.box(1.6, 1.9, g + 2.3, g + 2.44, -.7, .7, 0xf0a030); for (const u of [-2.2, 2.4]) for (const s of [-1, 1]) k.box(u - .42, u + .42, g, g + .84, s * .95 - .13, s * .95 + .13, 0x202124); } });
// cell tower: tapering steel pole, two rings of antennas, fenced cabinet at its foot
const mast = { xz: [589, -1428, .4], solid: 1.4, draw(k, y, T) { const g = T(0, 0), H = 44, C = 0x9aa1a5; k.cyl(0, g - .5, 0, .62, .26, H + .5, C, 10); for (const [v, r, n] of [[H - 1.4, 1.9, 9], [H - 5, 1.6, 6]]) { for (let i = 0; i < n; i++) { const a = i / n * 6.283, b = (i + 1) / n * 6.283, p = [Math.cos(a) * r, g + v, Math.sin(a) * r]; k.bar(p, [Math.cos(b) * r, g + v, Math.sin(b) * r], .06, C); k.box(p[0] - .15, p[0] + .15, g + v - 1, g + v + 1.1, p[2] - .12, p[2] + .12, 0xe8e9e6); if (i % 3 === 0) k.bar([0, g + v, 0], p, .06, C); } } k.box(1.4, 3, g - .2, g + 1.9, -1.2, .6, 0xc9ccc6); k.box(1.5, 2.9, g + 1.9, g + 2, -1.1, .5, 0x8f979a); } };
export const EXTRAS = [mast, ...Array.from({ length: 7 }, (_, i) => tow(677.5 + i * 3.55, -1487.8 - i * 1.75, 1.12))];
export const CLEAR = [[688, -1492, 9], [678, -1487, 6], [698, -1497, 6], [589, -1428, 4]];
