// What shows over the barrier at Crabtree Valley: the DoubleTree's pale tower under its flying roof slab, the cream Hampton with blue glass bays, the two green and white BP stations on Glenwood Avenue. The mall itself lies past the edge of the drivable map.
import { M, W, bld, pan, says, glassy, wins, dr, mans } from './capital_parts.js'; import { fuel, OFF } from './atl_parts.js';
export const CFG = OFF('Crabtree edge');
const BE = 0xe6e0d2, GN = 0x2f9a3c, YE = 0xf0d23a;
/* tower wall: upright pairs of dark windows between pale fins, glass strip at the corners */
const tower = (n) => (k, q) => { const fh = (q.h - 4) / n, m = Math.max(1, Math.round(q.L / 4.2)), s = q.L / m; for (let i = 0; i < m; i++) { const u = q.X((i + .5) / m), w = Math.min(1.25, s * .32); k.box(u - w - .15, u + w + .15, q.base + 4, q.top - .8, 0, .06, 0xb9b4a8); for (let j = 0; j < n; j++) { const y = q.base + 4.3 + j * fh; k.glass(u - w, u + w, y, y + fh * .6, .08, 'win', y - 1); } if (q.L > 9) k.box(q.X(i / m) - .3, q.X(i / m) + .3, q.base, q.top + .3, 0, .5, 0xf2eee4, M.concrete); } k.box(q.X(0) - .2, q.X(1) + .2, q.base + 3.4, q.base + 3.9, 0, .5, 0xf2eee4); };
const canopy = (p) => fuel(p, { h: 4.7, t: 1.05, c: W, stripes: [[0, .64, GN], [.64, .74, YE]], sign: ['BP', '#ffffff', 1.8, { font: 'fat' }], pump: GN });
export const SPOTS = [
  bld([-2786, -5236], 33.3, BE, { a: 2.2, m: M.concrete, rc: 0xe9e9e4, par: .4, hvac: 3, all: [tower(9), (k, q) => { if (q.L < 12) return; k.box(q.X(0) - 1.5, q.X(1) + 1.5, q.top + 2.4, q.top + 3, -4, 1.6, 0xf6f3ea); for (const f of [.04, .5, .96]) k.box(q.X(f) - .3, q.X(f) + .3, q.top - .2, q.top + 2.4, -.7, -.1, 0xf6f3ea); }] }, { F: says('DOUBLETREE', .5, -2, 12, 1.9, { fg: '#2f3a5c', z: .7 }), L: says('DOUBLETREE', .5, -2, 11, 1.8, { fg: '#2f3a5c', z: .7 }) }),
  bld([-2972, -5135], 19.6, 0xe9ddc2, { m: M.stucco, rc: 0xecece8, par: .8, hvac: 3, all: [(k, q) => { if (q.L < 4) return; const m = Math.max(1, Math.round(q.L / 4)); for (let j = 0; j < 5; j++) for (let i = 0; i < m; i++) { const u = q.X((i + .5) / m), y = q.base + 4.4 + j * 3; k.glass(u - .85, u + .85, y, y + 1.7, .05, 'win', y - 1); } k.box(q.X(0), q.X(1), q.base - 1, q.base + 3.6, 0, .15, 0xb08a66, M.stone); }] }, { F: says('HAMPTON INN', .5, -1.2, 9, 1.3, { fg: '#c8282c' }), B: says('HAMPTON INN', .5, -1.2, 9, 1.3, { fg: '#c8282c' }) }),
  canopy([-3008, -5253]), bld([-3011, -5236], 5, 0xefece2, { a: -1, m: M.stucco, hvac: 1, all: [mans(1.2, GN, { d: .6, dn: .8 })] }, { F: [glassy(.1, .9, 7, { door: 3, k: 'market' })], B: dr(.5, 0x7a8086) }),
  bld([-2928, -5305], 4.6, 0xefece2, { a: 2.2, m: M.stucco, hvac: 1, all: [mans(1.2, GN, { d: .6, dn: .8 })] }, { F: [glassy(.1, .9, 7, { door: 3, k: 'market' })] }),
];
export const ROWS = [], EXTRAS = [];
