// Three buildings the aerial shows differently from the generator: a metal warehouse on Yonkers Road, flats with a row of front gables on Coopershill Drive, and the plant yard behind the hospital on Executive Drive.
import { M, W, bld, flat, skirt, only, band, OFF, roll, side, dr, SH, SM } from './w6_parts.js';
export const CFG = OFF('Odds and ends (v11)');
const TAN = 0xcfc4ab, BR = 0x8f4a3a, RF = 0x8b8474;
export const SPOTS = [
  // long metal warehouse: white ridged roof, truck docks down the west side
  bld([4324, -1060], 7.6, 0xd9dcd8, { m: M.corrugated, hvac: 0, r: { c: 0xf0f1ee, rise: 2.6, hip: 0, m: SM, over: .3, wc: 0xd9dcd8 }, all: [skirt(0x8f8c84, M.concrete, .5), only(130, roll(14, .05, .95, { w: 1.5, h: 3.1, y: 1.1, c: 0xf2f2ee })), only(130, band(-2.6, .18, 0x5f6b72, 1.4)), only(90, roll(4, .3, .9, { w: 1.7, h: 3.6, c: 0xe4e4de }), 120)] }),
  // four floors of flats under a long roof, gables marching down both long sides
  bld([2473, -3165], 11.6, TAN, { m: M.lap, hvac: 0, r: { c: RF, rise: 3.2, hip: 1, m: SH, over: .5, wc: TAN }, all: [skirt(BR, M.brick, 3), only(4, flat(2.9, 4, { st: 3.7, w: 1.1, h: 1.5, f: W })), only(50, (k, q) => { const n = Math.round(q.L / 13); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); k.box(u - 3.4, u + 3.4, q.base + 3, q.top, 0, .5, BR, M.brick); for (let f = 0; f < 4; f++) for (const v of [-1.7, 1.7]) { k.box(u + v - .75, u + v + .75, q.base + .8 + f * 2.9, q.base + 2.5 + f * 2.9, .5, .56, W); k.glass(u + v - .62, u + v + .62, q.base + .92 + f * 2.9, q.base + 2.38 + f * 2.9, .58, 'home', q.base + f * 2.9); } k.gable(u, q.top - .05, 7.6, 10, 2.7, .55, RF, TAN, { over: .4, m: SH, wm: M.lap }); } })] }),
  // plant yard behind the hospital: a low pump house where the map has a home
  bld([1948, -4145], 3.4, 0xcdc6b6, { m: M.concrete, rc: 0xe2e0d8, par: .3, hvac: 3, all: [skirt(0x9b968a, M.concrete, .3), only(6, dr(.5, 0x5f6a70)), only(20, band(-.4, .35, 0xb5ae9e, .08))] }),
];
