// Glenwood Avenue climbing from Crabtree Valley to Lead Mine Road: the tall L of balcony apartments behind its pines, the slanted brick office with the glass point, the salmon three-story office on its pine-straw bank, small offices along the frontage and the pale flats wrapped around a deck.
import { M, W, K, bld, pan, fascia, glassy, rw, dr } from './capital_parts.js';
import { side, hedge, cars, strip } from './wfs_parts.js'; import { apt } from './hbw_parts.js';
export const CFG = { name: 'Glenwood Avenue', ax: [.16, .99], sides: ['W', 'E'], x0: -5150, x1: -4590, cov: 12, q: [-1e5, 1e5] };
const OB = 0x8e5645, SLAB = 0xe6e0d2, SAL = 0xc08468, CRB = 0xe0d0b4, WB = 0xe9e4d6, PB = 0xa2654c;
// seven floors of balconies: brick piers, long pale slabs, dark doors behind thin rails
const slabs = (k, q) => { const fl = 7, fh = (q.top - q.base) / fl, n = Math.round(q.L / 11), S = q.L / n; for (let f = 0; f < fl; f++) { const y = q.base + f * fh; for (let i = 0; i < n; i++) { const a = q.X(0) + S * i, b = a + S * .62, e = a + S * .82; k.box(a + .5, b, y + .1, y + 2.35, 0, .05, 0x3a3532); k.glass(a + .8, b - .3, y + .15, y + 2.2, .08, 'win', y); k.box(e - 1, e + 1, y + .85, y + 2.4, 0, .06, SLAB); k.glass(e - .88, e + .88, y + .97, y + 2.28, .08, 'win', y); if (f) { k.box(a + .3, b + .2, y - .24, y + .04, 0, 1.6, SLAB, M.concrete); k.rail(a + .35, b + .15, y + .04, .1, 1.5, { s: 1.7, h: 1, c: 0x4a4642 }); } } } for (let i = 0; i < n; i++) k.box(q.X(0) + S * (i + .31) - .1, q.X(0) + S * (i + .31) + .1, q.base - 1.5, q.top, .1, 1.45, OB, M.brick); k.box(q.X(0) - .1, q.X(1) + .1, q.top - .1, q.top + .5, 0, 1.7, SLAB, M.concrete); };
const ends = (k, q) => { k.box(-1.3, 1.3, q.base + .8, q.top - .5, 0, .06, 0x7c4a3b, M.brick); for (let f = 0; f < 7; f++) { const y = q.base + f * (q.top - q.base) / 7; k.box(-.75, .75, y + .9, y + 2.3, .06, .1, SLAB); k.glass(-.64, .64, y + 1, y + 2.2, .12, 'win', y); } k.box(q.X(0) - .1, q.X(1) + .1, q.top - .1, q.top + .5, 0, .2, SLAB, M.concrete); };
// ribbon-window office: fl floors of dark glass with pale bands c2 above and below
const bands = (fl, c2, o = {}) => (k, q) => { if (q.L < 3) return; const fh = (q.top - q.base) / fl; for (let f = 0; f < fl; f++) { const y = q.base + f * fh; k.box(q.X(0) - .05, q.X(1) + .05, y + fh * .26, y + fh * .8, 0, .06, 0x23292e); k.glass(q.X(0) + .25, q.X(1) - .25, y + fh * .3, y + fh * .76, .08, 'office', y); const n = Math.round(q.L / 1.7); for (let i = 1; i < n; i++) k.box(q.X(i / n) - .04, q.X(i / n) + .04, y + fh * .3, y + fh * .76, .08, .13, 0x3a4046); for (const [a, b] of o.b ?? [[.17, .28], [.78, .89]]) k.box(q.X(0) - .06, q.X(1) + .06, y + fh * a, y + fh * b, 0, .14, c2, M.concrete); } };
export const SPOTS = [
  bld([-2558, -4664], 21.6, OB, { a: .03, hvac: 1, par: .5, rc: 0xe9e8e3, wide: 60 }, [[side(-2558.6, -4655.4, 86.9, 1.6), slabs], [side(-2545.3, -4674.1, 61.5, -1.54), slabs], [side(-2587.8, -4719.8, 75, -3.11), slabs], [side(-2568.7, -4719.2, 75, .03), slabs], [side(-2514.9, -4663.6, 19, .03), ends], [side(-2601.8, -4666.3, 19.2, -3.11), ends], [side(-2577.1, -4757, 19.2, -1.54), ends], [side(-2593.4, -4675.6, 16.2, -1.54), ends]]),
  // pool house
  bld([-2529, -4710], 3, 0xd9cdb8, { a: .06, hvac: 0, r: { hip: 1, c: 0x55595c, rise: 1.8, over: .6, m: M.shingle }, all: [rw(3.4, { w: 1.7, h: 1.7, y: .8 })] }),
  // slanted office: brick, white bands, a blue-green glass prow rising past the roof on the side toward Glenwood
  bld([-2521, -4313], 20.2, PB, { a: -.18, hvac: 1, par: .6, rc: 0xa99b8a, wide: 50, all: [(k, q) => { if (q.L > 9) return bands(5, WB)(k, q); k.box(q.X(0) - .1, q.X(1) + .1, q.base - 1, q.top + 1.6, 0, .1, 0x3c6b70); for (let y = q.base + .2, i = 0; y < q.top; y += 1.68, i++) { k.glass(q.X(0), q.X(1), y, y + 1.55, .14, i < 2 ? 'lobby' : 'office', y); } for (const f of [0, .33, .66, 1]) k.box(q.X(f) - .06, q.X(f) + .06, q.base, q.top + 1.6, .14, .24, 0x8fc4c0); }] }),
  // salmon office in steps: three floors of cream bands
  bld([-2293, -4330], 12.6, SAL, { a: -3.08, hvac: 1, par: .5, rc: 0xdcd9d2, wide: 50, all: [bands(3, CRB, { b: [[.12, .28], [.78, .93]] })] }, [[side(-2307.3, -4327.6, 25.4, -3.08), glassy(.4, .6, 5, { h: 3, door: 2, f: 0x33383c, k: 'lobby' }), pan(.36, .64, 3.3, 3.9, CRB, { d: 2.6 })]]),
  // small offices on the frontage: columns under a deep white brow, then two stories of white panel and dark strips
  bld([-2431, -4751], 5.2, 0x6f4f40, { a: 3.08, hvac: 1, par: .2, rc: 0x3f4145, all: [glassy(.04, .96, 10, { h: 2.9, f: 0x2a2623, k: 'office' }), fascia(1.7, 0xefece4, { d: 1.8, w: 1.8 }), (k, q) => { const n = Math.round(q.L / 4); for (let i = 0; i <= n; i++) { const u = q.X(i / n); k.box(u - .3, u + .3, q.g(u, 1.4) - 1, q.top - 1.6, 1.1, 1.65, 0x7a5644, M.brick); } }] }),
  bld([-2431, -4846], 8.4, 0xeceae3, { a: 3.09, hvac: 1, par: .3, rc: 0xe8e7e2, m: M.concrete, all: [bands(2, 0xf4f2ec, { b: [[.84, .9]] })] }, { F: [dr(.5, 0x2a3036)] }),
  // flats wrapped round a deck, five floors, pale walls with tan bays
  apt([-2380, -4815], 17.4, 0xdedad0, { m: M.stucco, p: 'wbwwb', bay: 5.6, hvac: 1, rc: 0xf0efeb, par: .6, f: { fl: 5, ww: 2.5, wh: 1.7, f: 0x3a3f43, sc: 0xb9b4a8, rc: K, rs: 1 }, pre: [(k, q) => { const n = Math.round(q.L / 21); for (let i = 0; i < n; i++) pan((i + .3) / n, (i + .7) / n, null, null, i & 1 ? 0xa87f5e : 0x9aa09f, { d: .05, m: i & 1 ? M.brick : M.lap, up: 1 })(k, q); }] }),
  bld([-2358, -4796], 12, 0xcfcabd, { m: M.concrete, rc: 0xb5b3ac, hvac: 0, par: .9, all: [(k, q) => { for (let f = 0; f < 4; f++) k.box(q.X(0) + .3, q.X(1) - .3, q.base + f * 3 + 1.1, q.base + f * 3 + 2.4, 0, .05, 0x2a2c2f); }] }),
  // women's club: long, low and white-roofed, brick with tall windows
  bld([-2273, -4478], 6.2, 0xa0634e, { a: -3.07, hvac: 1, par: .4, rc: 0xf0efea, all: [rw(4.4, { w: 1.5, h: 2.6, y: .9 }), fascia(.6, 0xeeeae0, { d: .2 })] }, [[side(-2293.1, -4466.9, 9.2, -3.07), dr(.5, 0x2c3a34), pan(.1, .9, 3, 3.5, 0xeeeae0, { d: 1.8 })]]),
];
export const CLEAR = [...strip([[-2480, -4662], [-2508, -4663]], 6), [-2492, -4690, 7], [-2498, -4712, 7], [-2436, -4316, 7], [-2456, -4316, 8], [-2478, -4314, 8], [-2495, -4312, 8], ...strip([[-2398, -4332], [-2318, -4328]], 8), [-2330, -4305, 8], [-2335, -4350, 7], [-2459, -4751, 5], [-2452, -4752, 5], [-2470, -4846, 5], [-2456, -4846, 6], [-2408, -4770, 7], [-2410, -4800, 7]];
export const ROWS = [];
export const EXTRAS = [
  ...cars([[-2494, -4290], [-2480, -4350]], 1.4, { gap: .25 }), ...cars([[-2512, -4642], [-2592, -4644]], 0, { gap: .3 }),
  ...hedge([[-2493, -4650], [-2490, -4678]], .5),
];
