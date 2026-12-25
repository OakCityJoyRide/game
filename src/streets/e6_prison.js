// North Carolina Correctional Institution for Women, between State Street and Vardaman Street: low brick dormitories under brown roofs, white-roofed shops, and a tall fence with wire along the top.
import { M, W, K, bld, OFF, skirt, band, only, side, dr, cano, docks, razor, brickSign, board, flagpole, xz, says, H, CRM } from './e6_parts.js';
export const CFG = OFF('Women\'s institution (e6)');
const BK = 0x9a6148, TN = 0xb08a6a, GY = 0x8a8478, BN = 0x7b6a58, LT = 0xd9d8d2;
// narrow upright windows in white frames, one to a room
const rooms = (st = 3, h = 1.5, y = 1.2, w = .55) => only(7, (k, q) => { const n = Math.max(2, Math.round(q.L / st)); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), v = q.base + y; k.box(u - w / 2 - .1, u + w / 2 + .1, v - .1, v + h + .1, 0, .06, 0xe4e0d4); k.glass(u - w / 2, u + w / 2, v, v + h, .08, 'win', v - .8); } });
const low = (at, h, c, rc, o = {}, D) => bld(at, h, c, { m: M.brick, r: { c: rc, rise: o.rise ?? 1.7, hip: o.hip ?? 1, m: M.shingle, over: .7 }, all: [skirt(o.f ?? 0x84503c), band(-.25, .3, 0xe4e0d4, .15), rooms(o.st, o.wh)] }, D);
const box = (at, h, c, rc, o = {}, D) => bld(at, h, c, { m: o.m ?? M.brick, rc, par: .3, hvac: o.hv ?? 3, all: [skirt(o.f ?? 0x84503c), band(-.3, .5, o.e ?? 0xe4e0d4, .1), ...(o.blank ? [] : [rooms(o.st ?? 3.6, o.wh, o.y)])] }, D);
export const SPOTS = [
  // the three big H-shaped dormitories at the south end
  low([1669, 3033], 3.6, BK, BN), low([1730, 3038], 3.6, BK, BN), low([1607, 3028], 3.6, BK, 0x9aa0a4),
  // older stepped dormitories round the lawn
  low([1669, 2927], 4, TN, BN, { f: 0x94705a }), low([1748, 2934], 4, TN, BN, { f: 0x94705a }), low([1654, 2867], 3.8, BK, BN), low([1784, 2857], 4, BK, BN, { hip: 0 }), low([1787, 2824], 3.6, BK, BN, { hip: 0 }), low([1625, 2687], 3.8, BK, 0x4c5358, {}, { R: [cano(.3, .7, 2.6, 2, 0xe4e0d4, { n: 3 })] }),
  low([1443, 2939], 3.6, TN, GY, { hip: 0 }), low([1439, 2969], 3.6, TN, GY, { hip: 0 }), low([1457, 2856], 4, BK, GY),
  box([1720, 2814], 4.6, BK, 0xbab4a8), box([1681, 2722], 4.6, BK, 0xb0a998), box([1757, 2714], 4.2, BK, 0xb8b2a4), box([1760, 2659], 5.6, 0xa8745a, 0xc2bcae, { st: 5, y: 2.4, wh: 1.2 }), box([1623, 2783], 5, BK, 0x5a5f63), box([1675, 2806], 6.4, BK, LT, { st: 5, y: 2.6, wh: 2 }), box([1712, 2665], 5, 0xa8745a, 0xbab4a8), box([1701, 2624], 4.6, 0xc4b8a4, 0xa9adad, { f: 0xa89c88 }), box([1759, 2614], 4.6, 0xc9bda6, 0xb4b9ba, { f: 0xa89c88 }),
  // housing block of gray panels, slots for windows
  bld([1699, 2556], 13.4, 0xc6bfb0, { m: M.stucco, rc: 0xb9bdbd, par: .8, hvac: 8, all: [band(0, .8, 0x8a6a58, .06, M.brick), band(4.4, .35, 0xa39a88, .08), band(8.8, .35, 0xa39a88, .08), rooms(2.6, 1.3, 1.6, .4), rooms(2.6, 1.3, 6, .4), rooms(2.6, 1.3, 10.3, .4)] }),
  box([1778, 2551], 5.4, 0xb98d72, 0xb5aca0, { st: 4, y: 2.4, wh: 1.1 }),
  // white-roofed work shops and the long store, metal walls, dock doors toward the yard
  bld([1874, 2546], 6.6, 0xd3cdbd, { m: M.corrugated, rc: 0xf2f2ee, par: .1, hvac: 8, all: [skirt(0x9a6148, M.brick), band(-.4, .45, 0xf0eee6, .1)] }, [[side(1838.5, 2641.9, 37, -3.08), docks(5, .1, .9, 0xe9e6dc)], [side(1865.2, 2569.8, 44, -3.09), docks(4, .14, .94, 0xe9e6dc), dr(.06, 0x4a5a66)]]),
  bld([1866, 2690], 5.4, 0xcfc8b6, { m: M.corrugated, r: { c: 0xc3c8ca, rise: 1.6, hip: 0, m: M.seam, over: .4, wc: 0xcfc8b6 }, all: [skirt(0x8a8478)] }, [[side(1865.5, 2698.8, 56, 1.62), docks(8, .06, .94, 0xe9e6dc)]]),
  bld([1796, 2654], 4.2, 0xc9c4b6, { m: M.corrugated, r: { c: 0xaeb4b6, rise: 1.5, hip: 0, m: M.seam, over: .4, wc: 0xc9c4b6 }, all: [skirt(0x8a8478), only(40, docks(8, .04, .96, 0x8d949a))] }),
  bld([1800, 2767], 5.8, 0xa8866c, { m: M.corrugated, r: { c: 0x94594a, rise: 2, hip: 0, m: M.seam, over: .5, wc: 0xa8866c }, all: [skirt(0x8a8478), only(30, docks(5, .06, .94, 0xd2c6b0))] }),
  bld([1762, 2768], 5, BK, { m: M.brick, rc: 0xc8c2b6, par: .4, hvac: 5, all: [skirt(0x84503c), band(-.4, .5, 0xe4e0d4, .1), rooms(3.4, 1.4)] }),
  // small brick unit off the boulevard
  ...[[2026, 2696], [2036, 2721], [1977, 2716], [1986, 2739], [1996, 2765], [2005, 2789]].map((p) => low(p, 3.4, BK, GY, { hip: 0 })), box([2087, 2735], 4.2, BK, 0xb4aea0), low([2040, 2774], 3.4, BK, GY, { hip: 0 }), low([2063, 2774], 3.4, BK, 0x4c5860),
];
export const NOPARK = [];
export const CLEAR = [[1822, 2690, 6], [1806, 2690, 6], [1803, 2720, 6], [1802, 2750, 6], [1802, 2830, 6], [1799, 2870, 6], [1795, 2920, 6]];
export const ROWS = [];
export const EXTRAS = [
  ...razor([[1807.2, 2600], [1807.2, 2648], [1806.6, 2700], [1806.6, 2750]]), ...razor([[1804, 2806], [1792, 2966], [1760, 3092]]), ...razor([[1833, 2563], [1829, 2620], [1830, 2698]]), ...razor([[1946, 2704], [2079, 2669]]),
];
