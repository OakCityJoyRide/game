// The wooded end of Gorman Street and Avent Ferry Road by Athens Drive: gray and brown lap apartments standing back in the pines, and the high school's two gyms.
import { M, bld, pan } from './capital_parts.js'; import { apt } from './hbw_parts.js';
export const CFG = { name: 'Gorman Street', ax: [0, 1], sides: ['W', 'E'], x0: 2880, x1: 3320, cov: 13, q: [-5240, -4860] };
const C = [0xa9a294, 0x9a8f7e, 0xb2a48c], lap = (p, i) => apt(p, 5.8, C[i % 3], { m: M.lap, p: 'wdbw', r: { hip: 1, c: 0x857b6c, rise: 2.4, over: .6, m: M.shingle }, f: { fl: 2, dc: 0x4a3a32, sc: 0xd8d0c0, rc: 0x5a4a3e, post: 0x5a4a3e, wh: 1.4 } });
const gym = (at, c) => bld(at, 8.4, c, { a: -.5, rc: 0xf0f0ec, wide: 40, all: [pan(0, 1, 5.6, 7, 0xd8dde0, { d: .06 }), (k, q) => { for (let i = 0, n = Math.round(q.L / 5); i <= n; i++) k.box(q.X(i / n) - .3, q.X(i / n) + .3, q.base - 1, q.top, 0, .16, c, M.brick); if (q.L > 30) { const g = q.g(0); k.box(-1.9, 1.9, g, g + 2.5, .06, .12, 0x2f3f4a); k.box(-.04, .04, g, g + 2.4, .12, .16, 0xc8ccd0); } }] });
export const SPOTS = [
  ...[[-5090, 3279], [-4947, 3282], [-4986, 3273], [-5017, 3253], [-5102, 3245], [-5064, 3235], [-4976, 3200], [-5001, 3133], [-5027, 3171], [-4906, 3043], [-4933, 3132], [-4934, 3195], [-4945, 3018], [-4901, 2980]].map(lap),
  ...[[-6290, 2701], [-6264, 2741], [-6310, 2741], [-6395, 2719], [-6379, 2685], [-6327, 2677], [-6294, 2647], [-6474, 2727], [-6363, 2741]].map(lap),
  gym([-6402, 2589], 0x9a5a46), gym([-6362, 2554], 0x9a5a46),
];
export const CLEAR = [];
export const NOPARK = [];
export const ROWS = [];
export const EXTRAS = [];
