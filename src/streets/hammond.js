// Hammond Road from Hoke Street to the Beltline side: white warehouses behind the trees, truck trailers, guardrails, pines, two billboards and the long view north to downtown.
import { M, W, K, w, ward, rollup, door, FE, FS, FW, FN, CONC, put, coat, sf, tx, wins, slabRoof, chain, lines, guard, board, guide, routes, finish, cone } from './saunders_parts.js';
import { strip } from './saunders_g.js'; import { views } from './dix_parts.js';
export const CFG = { name: 'Hammond Road', ax: [0, 1], sides: ['E', 'W'], x0: 2880, x1: 4600, cov: 0 };
const R = Math.PI / 180, BRK = 0x8f4632, OFF = 0xeceae2;
const all = (fn, L) => L.map(([a, x, z], i) => [[x, z, a * R], (k, q) => fn(k, q, i)]);
// long warehouse wall: a dock door, a dock door, a high window
const dock = (o = {}) => (k, q) => { if (o.base) k.box(-q.L / 2, q.L / 2, q.base - 1.6, q.y + 1.1, 0, .08, o.base, M.brick); strip(Math.max(1, Math.round(q.L / (o.s ?? 7))), (k, q, i) => { if (i % 3 === 2) wins({ n: 1, w: 2.4, h: 1.2, y: q.h * .5 })(k, q); else { k.box(q.u - 1.9, q.u + 1.9, q.y - 1, q.y + .9, 0, .5, 0x55585c, M.concrete); rollup({ w: 3, c: o.c ?? 0xb9bec0 })(k, q); k.box(q.u - 2.1, q.u + 2.1, q.y + 3.5, q.y + 3.7, 0, 1.6, o.c2 ?? 0x55606a); } })(k, q); };
const shed = (at, h, c, L, o = {}) => ward(at, c, h, { st: 0, m: o.m ?? M.corrugated, rc: 0xb9b6ae, ...(o.r ? { r: { hip: 0, c: 0xc9cdcc, m: M.seam, wc: c, rise: 1.6, over: .3 } } : {}) }, all(o.fn ?? dock(o), L));
export const SPOTS = finish([
  shed([437, 2997], 6, OFF, [[1, 451, 3000], [-179, 424, 3000], [91, 437, 3024], [-89, 435, 2967]], { r: 1, base: BRK }),
  shed([482, 2988], 5, 0xe6e2d4, [[-89, 494, 2984], [-179, 458, 2979], [91, 507, 2999], [91, 466, 2998]], { m: M.concrete }),
  shed([482, 3078], 8, 0xd9dcd8, [[91, 482, 3090], [-89, 483, 3066], [2, 506, 3079], [-178, 459, 3078]], { r: 1 }),
  shed([485, 3131], 8.5, OFF, [[-178, 457, 3126]], { r: 1, c2: 0x2f5f9a }),
  shed([364, 2900], 7, 0xcfc7b4, [[-177, 351, 2903], [3, 379, 2895], [-87, 367, 2866], [93, 358, 2941]], { m: M.concrete, base: BRK }),
  // grey block shop with a stair-step gable
  ward([260, 3144], 0xa9a79e, 5.4, { st: 0, m: M.concrete, rc: 0x8b8880 }, all((k, q, i) => { if (i < 2) for (let s = 0; s < 4; s++) k.box(-q.L / 2 + s * q.L * .11, q.L / 2 - s * q.L * .11, q.top - .3, q.top + .7 + s * .62, -.35, .08, 0xb4b1a8, M.concrete); (i < 2 ? strip(5, (k, q, j) => j === 2 ? rollup({ w: 3.2, c: 0x7a8f8a })(k, q) : wins({ n: 1, w: 1.7, h: 1.7, f: 0x5e6a60, bars: 1 })(k, q)) : wins({ n: 5, s: 5, w: 1.6, h: 1.5, f: 0x5e6a60 }))(k, q); }, [[-178, 245, 3143], [2, 275, 3144], [92, 259, 3159], [-88, 260, 3128]])),
  shed([325, 3118], 6, 0xdfe1dc, [[3, 332, 3119]], { r: 1 }),
  shed([277, 3251], 5.5, 0xf0eee6, [[-88, 277, 3236], [92, 276, 3266], [2, 307, 3252], [-178, 246, 3250]], { r: 1, base: BRK }),
  shed([299, 3312], 9, 0xe6e6de, [[2, 353, 3318], [-88, 299, 3290], [92, 299, 3334]], { r: 1, c2: 0x3f6b52 }),
  // brick office on the corner of the long cream warehouse
  shed([309, 3384], 8, 0xe9dfbe, [[3, 377, 3423], [3, 369, 3388], [-177, 240, 3400]], { fn: (k, q, i) => { if (i < 2) return dock({ c: 0xf1efe8 })(k, q); coat(BRK, 0, 1, { m: M.brick, d: .12 })(k, q); for (const y of [1.2, 4.7]) wins({ n: 5, s: 5, w: 1.6, h: 1.7, y })(k, { ...q, u: 0 }); door(k, 0, q.y, 0x2f4f7d, { d: .46 }); } }),
  shed([323, 3478], 9.4, 0xd6dadb, [[-11, 373, 3468], [-101, 318, 3452], [79, 328, 3505]], { r: 1, c2: 0x7a3028 }),
  shed([307, 3544], 6.2, 0xb9c2b8, [[79, 308, 3555], [-101, 304, 3534], [-11, 333, 3539]], { r: 1 }),
]);
// parked box trailer, 13 m
const trailer = (x, z, a, c, o = {}) => put(x, z, a, (k, y) => { k.box(-6.4, 6.4, y + 1.15, y + 3.9, -1.25, 1.25, c, M.corrugated); k.box(-6.45, 6.45, y + 1.05, y + 1.2, -1.28, 1.28, 0x8b9296); for (const s of [1.26, -1.29]) k.box(-6.2, 6.2, y + 1.26, y + 1.38, s, s + .03, 0xc8372c); for (const u of [-4.9, -3.8]) for (const s of [-1, 1]) k.box(u - .45, u + .45, y, y + .9, s > 0 ? .85 : -1.15, s > 0 ? 1.15 : -.85, 0x24272c); for (const s of [-.8, .8]) k.box(3.9, 4.05, y, y + 1.1, s - .08, s + .08, 0x6d747a); if (o.t) for (const s of [0, 1]) { if (s) k.at(x, z, a + Math.PI); k.sign(0, y + 2.6, 7, 1.3, w(o.t, { fg: o.fg ?? '#fff', font: 'fat' }), 1.3); } }, [[-6.4, 6.4, -.6], [-6.4, 6.4, .6]]);
const mast = (x, z) => put(x, z, 0, (k, y) => { k.cyl(0, y - 1, 0, .42, .16, 31, 0xb4babd, 10); k.cyl(0, y + 29.4, 0, 1.1, 1.1, .3, 0x9aa0a4, 12); for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3; k.glow(Math.cos(t) * 1.2, y + 29.2, Math.sin(t) * 1.2, .4, .25, .4, 0xfff0c8); } }, .5);
const steel = (P) => P.map(([x, z], i) => { const n = P[i + 1], S = n ? Math.hypot(n[0] - x, n[1] - z) : 0; return { xz: [x, z, n ? Math.atan2(n[1] - z, n[0] - x) : Math.atan2(z - P[i - 1][1], x - P[i - 1][0])], solid: .7, draw(k, y, g) { k.cyl(0, y - 1, 0, .6, .3, 27, 0xc3c7c4, 10); for (const h of [25, 21.5, 18]) k.bar([0, y + h, -2.4], [0, y + h, 2.4], .1, 0xb4babd); if (n) { const b = g(S, 0); for (const h of [24.6, 21.1, 17.6]) for (const d of [-2.3, 2.3]) for (let j = 0; j < 4; j++) { const p = (t) => [S * t, y + (b - y) * t + h - 6 * t * (1 - t), d]; k.bar(p(j / 4), p((j + 1) / 4), .03, 0x33383c); } } } }; });
const W0 = [[2.2, 3500, 434.5], [2, 3560, 428], [2, 3700, 413.5], [2, 3800, 403.5], [2, 3900, 393], [2, 4000, 382.5]];
export const EXTRAS = [
  ...guard([[461, 3200], [470.5, 3220], [477.5, 3240], [482.5, 3258]]), ...guard([[401.6, 3800], [397.8, 3842]]), ...guard([[390, 3906], [380.5, 4000]]), ...guard([[358, 4200], [340.5, 4300], [317, 4400]]), ...guard([[399, 4200], [383, 4290]]),
  board(492, 3228, FS - .25, 'peach', 'biscuit', { H: 17.5, s: 1.4 }), board(497, 3452, FS + .2, 'moon', 'frog', { H: 15, s: 1.4 }),
  guide(448, 3176, FS - .3, ['Downtown Raleigh', 'South Wilmington St'], { w: 5.4, h: 2.1 }), guide(395.2, 3822, FN + .1, ['Interstate 40', 'Durham   Benson'], { w: 5, h: 2.1, sh: [['40', 0]] }), routes(314, 4412, FN + .3, [['40', 0], ['64', 1]]),
  trailer(341, 3212, 91 * R, 0xf1efe8), trailer(345, 3228, 92 * R, 0x35a0c8, { t: 'Big Blue Box' }), trailer(338, 3272, 0, 0xe6e6e0), trailer(372, 3345, 80 * R, 0xf1efe8, { t: 'Pallet Pals', fg: '#2f5f9a' }), trailer(246, 3178, 88 * R, 0xdfe1dc), trailer(247, 3214, 90 * R, 0xb9bec0),
  ...steel([[243.5, 3060], [236, 3160], [235, 3280], [236, 3400]]), mast(352, 4122), mast(432, 4040),
  ...chain([[386, 3350], [386, 3420]]), ...lines([[415, 2968], [417, 3010], [420, 3056]], {}),
];
export const CLEAR = [...views(SPOTS, 5), [471, 3225, 9], [489, 3222, 8], [492, 3440, 10], [401, 3820, 6]];
