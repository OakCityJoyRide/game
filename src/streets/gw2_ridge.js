// Ridge Road by Ridgecrest Court: brick town houses with slate roofs behind a tall hedge and lantern piers, white-painted brick and clapboard houses, a stone garden wall and a white picket fence.
import { M, W, K, bld, dr } from './capital_parts.js';
import { xz, hedge, wall, boards, cars, strip } from './wfs_parts.js'; import { gables, chims, towns, pier } from './gw2_parts.js';
export const CFG = { name: 'Ridge Road', ax: [.3, -.95], sides: ['E', 'W'], x0: 850, x1: 1330, cov: 11, q: [-1e5, 1e5] };
const RB = 0x8f4c3c, RB2 = 0x7f4638, SLT = 0x474f57, WP = 0xf0eee7, ST = 0xc0ad8c;
const row = (at, h, c) => towns(at, h, c, { rc: SLT, rise: 4, st: 8.5, gw: 4.4, gr: 2.6, gc: 0xe5dfd0, sh: 0x2f3a3a, all: [chims(17, c, { m: M.brick, cap: 0xcfc3ae, up: 4.4, f: .5 }), (k, q) => { if (q.L < 6) return; const n = Math.max(1, Math.round(q.L / 9)); for (let i = 0; i < n; i++) dr((i + .74) / n, [0x23372f, 0x5a2420, 0x26303c][i % 3])(k, q); }] });
// big house: hip and cross gables, shuttered windows, a white porch on its front
const manor = (at, h, c, m, o = {}) => bld(at, h, c, { m, a: o.a, hvac: 0, r: { hip: 1, c: o.rc ?? 0x565e66, rise: 3.6, over: .7, m: M.shingle }, all: [(k, q) => { if (q.L < 3.4) return; const n = Math.max(1, Math.round(q.L / 4)); for (let f = 0; f * 3.1 + 2.4 < h; f++) for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), y = q.base + f * 3.1; k.box(u - .72, u + .72, y + .75, y + 2.45, 0, .07, W); k.glass(u - .6, u + .6, y + .87, y + 2.33, .09, 'win', y); k.box(u - .03, u + .03, y + .87, y + 2.33, .09, .13, W); k.box(u - .6, u + .6, y + 1.58, y + 1.64, .09, .13, W); for (const s of [-1, 1]) k.box(u + s * .98 - .2, u + s * .98 + .2, y + .75, y + 2.45, 0, .06, o.sh ?? 0x2a2d30); } }, gables(11, 5.6, 4.2, o.rc ?? 0x565e66, c, { min: 10 })] }, { F: [(k, q) => { const a = q.X(.2), b = q.X(.8); k.box(a, b, q.top > q.base + 4 ? q.base + 2.85 : q.top - .4, (q.top > q.base + 4 ? q.base + 2.85 : q.top - .4) + .3, 0, 2.6, o.pr ?? 0x565e66, M.seam); for (let i = 0; i < 5; i++) { const u = a + .25 + (b - a - .5) * i / 4; k.box(u - .13, u + .13, q.g(u, 2.4) - .6, q.base + 2.85, 2.2, 2.46, W); } k.box(a, b, q.base - 1.2, q.base + .12, 0, 2.6, 0xc9c0ae, M.stone); }, dr(.5, 0x33302c)] });
export const SPOTS = [
  row([-3921, -2450], 6.4, RB), row([-3858, -2491], 6.4, RB2), row([-3859, -2415], 6.4, RB), 
  manor([-3983, -2326], 6.3, WP, M.oldBrick, { a: -2.86, rc: 0x33383d, pr: 0x33383d, sh: 0x33383d }), manor([-4017, -2188], 5.6, WP, M.lap, { a: -3.04, rc: 0x7b838a }), manor([-4063, -2303], 6, 0x93897f, M.oldBrick, { a: .22, rc: 0x4b4f54, sh: 0x3a3836 }),
  manor([-3925, -2321], 6.8, 0xb89a80, M.brick, { a: -2.84, rc: 0x4b545c }), manor([-3955, -2234], 6.3, 0xddd5c4, M.stone, { a: -2.81, rc: 0x4b545c }),
];
export const CLEAR = [...strip([[-4009, -2340], [-4014, -2318]], 6), [-3997, -2330, 7], ...strip([[-4035, -2178], [-4032, -2200]], 7), [-3948, -2478, 6], [-4042, -2300, 6]];
export const ROWS = [];
export const EXTRAS = [
  // tall loose hedge between road and town houses, then the court's entrance
  ...hedge([[-3965, -2446], [-3957, -2463]], 1.5, [0x3f7434, 0x477f39, 0x386b30]),
  pier(-3949, -2474.5, .38, RB, 2.3, { lamp: 1 }), pier(-3943, -2489, .38, RB, 2.3, { lamp: 1 }), ...hedge([[-3947, -2473.5], [-3940, -2470.5]], .55), ...hedge([[-3941, -2488.5], [-3934, -2486]], .55), ...cars([[-3890, -2468], [-3884, -2490]], .35, { gap: .3 }),
  // stone pier with a ball south of the court
  xz(-3937, -2505, .4, (k, y) => { k.box(-.42, .42, y - .5, y + 1.6, -.42, .42, ST, M.stone); k.box(-.52, .52, y + 1.6, y + 1.75, -.52, .52, 0xd9ccb0, M.concrete); k.ball(0, y + 2.05, 0, .3, 0xd9ccb0); }, .5),
  // low stone wall in front of the white brick house
  ...wall([[-4006, -2358], [-4011, -2341], [-4013.5, -2325]], .75, ST, { m: M.stone, cap: 0xd2c2a2 }),
  // white pickets and brick piers at the corner house
  ...boards([[-4039, -2170], [-4036, -2186], [-4033.5, -2203]], 1.15, 0xf6f5f0), ...boards([[-4033.5, -2203], [-4018, -2206]], 1.15, 0xf6f5f0), ...[[-4039, -2170], [-4036, -2186], [-4033.5, -2203]].map(([x, z]) => pier(x, z, .12, 0xa5644e, 1.35)),
];
