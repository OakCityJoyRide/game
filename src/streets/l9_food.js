// Morgan Street Food Hall, the side along West Morgan Street: long old-brick wall with a high strip of steel windows, a tall glass way in under a steel beam, ivy, cafe tables, and the big painted panel on the West Street corner.
// Its West Street wall stays as west_st.js draws it. By eye from 2025 street photographs.
import { SPOTS as OLD } from './west_st.js'; import { goose } from './warehouse_kit.js'; import { sg } from '../street_parts.js'; import { L9, M, OFF, pane, face, say, lathe, strip } from './l9_parts.js';
export const CFG = OFF('Morgan Street Food Hall (l9)');
const BR = 0x8f4437, FR = 0xc9cdca, ST = 0x2b2f31, TOP = 8.7;
const ivy = (t, u, y0, y1, w) => { for (let i = 0; i < 9; i++) t.k.ball(u + Math.sin(i * 2.4) * w * .35, t.y + y0 + (y1 - y0) * (i + .5) / 9, .12, w * (.42 + (i % 3) * .06), i & 1 ? 0x4c7a3b : 0x3f6a34, .95); };
const cafe = (k, y, c, f) => { k.cyl(0, y, 0, .04, .04, .72, c, 6); k.cyl(0, y + .72, 0, .4, .4, .05, c, 10); for (const s of [-1, 1]) { k.box(s * .8 - .2, s * .8 + .2, y + .42, y + .47, -.2, .2, f); k.box(s * .99 - .02, s * .99 + .02, y + .42, y + .92, -.2, .2, f); for (const z of [-.17, .17]) k.box(s * .8 - .17, s * .8 + .17, y, y + .42, z - .02, z + .02, f); } };
const wall = L9([-506, 1183], -Math.PI / 2 + .05, 6.6, BR, {}, (d) => {
  face(d, -466.3, 1141, -529.9, 1137.8, (t, h) => { const g = (u) => t.gr(u, 1.5) - t.y, E = 13; t.b(-h - .05, h + .05, -1, TOP, -9.9, .06, BR, M.oldBrick, 0xa9a69e); t.b(-h - .1, h + .1, TOP, TOP + .16, -10, .16, 0xb9b1a2); for (const u of [-20.4, -9.6, 1.1, 10.3, 23]) t.b(u - .07, u + .07, g(u), TOP - .3, .06, .2, 0x4a3a34);
    // strip of steel windows high in the wall
    for (const [a, b] of [[-30.4, -21.2], [-19.6, -10.4], [-8.8, .4], [1.9, 9.4], [16.4, 21.8], [24.6, 30.2]]) { const n = Math.round((b - a) / 1.85), s = (b - a) / n; t.b(a - .12, b + .12, 4.42, 4.6, .06, .2, 0xb8b2a6); for (let i = 0; i < n; i++) pane(t, a + s * (i + .5), 4.62, s - .16, 1.75, .06, FR, 2, 3, .08); }
    // plain gray service door, the tall entrance and its beam
    const p = g(23); t.b(22.35, 23.65, p - .3, p + 2.3, .06, .13, 0x868d90); t.b(22.45, 23.55, p, p + 2.2, .13, .17, 0x969da0); const q = g(E), y = t.y;
    t.b(E - 2, E + 2, q - .6, 7.2, .06, .1, ST); for (const [a, b, c, e, kd] of [[E - 1.8, E + 1.8, q + 2.55, 7, 'lobby'], [E - 1.8, E - .02, q + .06, q + 2.45, 'food'], [E + .02, E + 1.8, q + .06, q + 2.45, 'food']]) t.k.glass(a, b, y + c, y + e, .13, kd, y + q); for (const u of [-1.8, -.9, 0, .9, 1.8]) t.b(E + u - .05, E + u + .05, q, 7.05, .1, .22, 0xb9bebc); for (const v of [q + 2.5, q + 3.6]) t.b(E - 1.8, E + 1.8, v - .06, v + .06, .1, .22, 0xb9bebc);
    for (const s of [-1, 1]) t.b(E + s * 2.35 - .4, E + s * 2.35 + .4, q - .6, 7.2, .06, .85, BR, M.oldBrick); t.b(E - 2.95, E + 2.95, 7.2, 7.55, .06, 1.05, ST); t.b(E - 1.95, E + 1.95, 7.12, 7.2, .06, .9, 0x9a6a42, M.wood); say(t, E, q + 3.05, 2.6, .6, 'FOOD', .26, { fg: '#ffb65c', font: 'fat', lit: 1 }); for (const s of [-1, 1]) { t.b(E + s * .9 - .42, E + s * .9 + .42, q + 1.2, q + 1.9, .15, .16, 0x24272c); say(t, E + s * .9, q + 1.55, .78, .5, ['MORGAN', 'STREET'], .175, { fg: '#f1efe6', font: 'slab' }); }
    t.k.blade(E + 3.4, y + 6.35, 2.3, 1.35, sg(['MORGAN', 'FOOD HALL', 'STREET'], '#24272c', '#f1efe6', { font: ['slab', 'deco', 'slab'], rows: [.6, 1.3, .6] }), .35); ivy(t, E - 3.4, q, 7.6, 1.5); ivy(t, E + 3.5, q, 5.2, 1.1); ivy(t, -20.4, g(-20), 6.8, 1.3);
    for (const u of [16.2, 21.6, 24.4, 30.6, 8.4]) { const e = g(u); lathe(t, u, e - .1, .75, [[.5, 0], [.62, .35], [.4, 1.2], [.02, 2.3]], u & 1 ? 0x2f5a37 : 0x376640, 8); }
  });
  // West Street corner: painted panel under two lamps
  face(d, -529.9, 1137.8, -530.2, 1148, (t) => { const y = 5.75; t.b(-3.7, 3.5, y - 2.15, y + 2.15, .1, .14, 0xf3efe6); for (const s of [-1, 1]) for (const v of [-1, 1]) t.b(-.1 + s * 3.65 - .1, -.1 + s * 3.65 + .1, y + v * 2 - .16, y + v * 2 + .16, .1, .16, BR); t.k.sign(-.1, t.y + y, 6.7, 3.9, { t: ['FOOD HALL', 'MORGAN', 'STREET'], fg: ['#24272c', '#7c2a30', '#24272c'], font: ['deco', 'slab', 'deco'], rows: [.65, 1.7, .55] }, .165); for (const v of [.86, -1.3]) strip(t, -3.2, 3, y + v - .03, y + v + .03, .17, 0xb88a3a); for (const u of [-2, 1.8]) goose(t.k, u, t.y + 8.1, .06); });
});
const old = OLD.find((q) => q.name === 'Morgan Street Food Hall');
export const SPOTS = [{ ...old, c: BR, par: 0, fronts: [old.fronts[0]], add: wall.add }];
// tables on the sidewalk, two chairs each
const SET = [[-516.2, 0x3f8fb0, 0x3f8fb0], [-519.6, 0xe0b53a, 0xe0b53a], [-524, 0x5fa88a, 0x5fa88a], [-527.4, 0xc9553f, 0xe0b53a], [-505.6, 0x3f8fb0, 0xc9553f]];
export const EXTRAS = SET.map(([x, c, f]) => ({ xz: [x, 1140.3 + (x + 466.3) * .05 - 1.9, .05], draw: (k, y) => cafe(k, y, c, f) }));
