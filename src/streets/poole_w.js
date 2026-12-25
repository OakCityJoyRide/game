// Poole Road by Kennedy Street: the old shopping center with its green-banded discount store, Price's yard and body shop, the blue tire garage, the red-canopied fuel stop and the little white houses past it.
import { M, W, K, wl, bld, fence, holly, pan, fascia, glassy, wins, rw, roll, awn, cano, says, mans, dr, bands, put, pylon, parked, wires, feather, S, N, GAL } from './dtx_parts.js';
import { cot } from './saunders_parts.js'; import { fuel } from './corridor_parts.js'; import { bung } from './newbern_parts.js'; import { car } from './poole_parts.js';
export const CFG = { name: 'Poole Road', ax: [1, 0], sides: ['N', 'S'], x0: 2585, x1: 2960, cov: 12 };
const B = M.brick, F = 1.98, BK = -1.16, BL = 0x2f74d8, GRN = 0x4fae74, G2 = 0x7cc64a, MAR = 0x5a3a34, WH = 0xecebe4;
const gable = (f, wd, y, h, c, r = 0x6c7074) => (k, q) => { const u = q.X(f), Y = q.base + y; k.gable(u, Y, wd, 7, h, .6, r, c, { axis: 1, over: .3 }); };
export const SPOTS = [
  // shopping center: long low white fascia, the discount store with a green band and a peach gable at the east end
  bld([2643, 1415], 4.7, 0xe3ddce, { a: F, st: 0, m: M.stucco, par: .4, pc: 0xf1efe8 }, [
    [wl(2639.6, 1439.3, 78.6, 1.98), cano(0, 1, 3, 2.6, 0xf1efe8, { t: .55, n: 20 }), glassy(.02, .26, 9, { h: 2.7, door: [2, 6] }), glassy(.3, .56, 9, { h: 2.7, door: [2, 6] }), glassy(.61, .98, 13, { h: 2.7, door: [5, 6] }),
      pan(.6, 1, 3.5, 6.6, 0xe8cdb0, { d: .35, m: M.stucco }), pan(.6, 1, 4.2, 5.1, GRN, { d: .4 }), says('DOLLAR TREE', .8, 5.3, 9, 1.1, { fg: '#2f9a55', z: .75 }), gable(.8, 13, 6.4, 3, 0xe8cdb0), says('BOOST MOBILE', .1, 4.05, 5, .6, { fg: '#e8732a' }), says('JAMAICA JERK MASTERS', .26, 4.05, 7.5, .55, { fg: '#2f7a4a' }), says('STAFF ZONE', .45, 4.05, 4.4, .6, { fg: '#24427c' })],
    [wl(2679.1, 1446.7, 17.9, .41), pan(0, .5, 3.5, 6.6, 0xe8cdb0, { d: .3, m: M.stucco })], [wl(2661.8, 1429.5, 45.6, BK), roll(4, .1, .9, { c: 0xb8b4a8, w: 1.3, h: 2.6 })]]),
  // corner shops: a flat shingled brow over a dim glass front, the end wall painted blue
  bld([2616.3, 1529.3], 3.6, 0x4a4c50, { a: BK, m: B, st: 0, par: .2 }, [
    [wl(2617.4, 1522.8, 32.2, -1.15), mans(1.1, 0x5c5852, { d: 2, dn: 1, m: M.shingle }), glassy(.02, .3, 5, { h: 2.4, y: .3, door: 2 }), glassy(.35, .64, 5, { h: 2.4, y: .3, door: 2 }), glassy(.7, .98, 5, { h: 2.4, y: .3, door: 2 })],
    [wl(2634, 1535.7, 14.2, .42), pan(0, 1, null, null, 0x4a62d8, { d: .06, m: B })], [wl(2599.3, 1524.1, 17.1, -2.73), pan(0, 1, null, null, 0x4a62d8, { d: .06, m: B })]]),
  // bright blue two-story house turned shop
  bld([2653.2, 1552.8], 5.6, BL, { a: BK, m: M.lap, st: 0, r: { c: 0x4a4e52, rise: 2.2, axis: 1, over: .5, m: M.shingle } }, [
    [wl(2656.6, 1543, 12.9, -1.12), wins(2, .2, .8, { y: 3.7, w: 1.3, h: 1.1, f: 0xe8d890 }), glassy(.32, .62, 3, { h: 2.4, y: .2, door: 1 }), cano(.04, .7, 2.6, 1.6, 0x4a4e52, { t: .16, n: 3 }), says('OPEN', .85, 1.7, 1.6, .8, { fg: '#b0303a', bg: '#f1ede2' })],
    [wl(2647.9, 1551.8, 14, -2.7), rw(4, { y: 1, w: 1, h: 1.2 })], [wl(2658.4, 1554.3, 18.7, .45), rw(4, { y: 1, w: 1, h: 1.2 })]]),
  // used-car office: glass front under a wide flat roof with a lime green edge
  bld([2692.4, 1553.5], 3.5, WH, { a: BK, m: M.stucco, st: 0, par: 0, hvac: 0, extra(k, e) { const y = e.base + 3.4; k.at(2692.6, 1551.6, .41); k.box(-9.8, 9.8, y, y + .28, -9, 9, 0xe9e9e2); for (const [a, b, c, d] of [[-9.9, 9.9, -9.1, -8.95], [-9.9, 9.9, 8.95, 9.1], [-9.9, -9.75, -9.1, 9.1], [9.75, 9.9, -9.1, 9.1]]) k.box(a, b, y - .15, y + .6, c, d, G2); } }, [
    [wl(2685.6, 1548.3, 16, -2.74), glassy(.2, .95, 6, { h: 2.7, y: .3, door: 2, k: 'win' })], [wl(2691.4, 1542.1, 6, BK), glassy(.05, .95, 2, { h: 2.7, y: .3, k: 'win' })], [wl(2697.3, 1552.1, 12.6, BK), glassy(.05, .95, 4, { h: 2.7, y: .3, door: 1, k: 'win' })]]),
  // Price's: white car-lot office, brick body shop with a white painted bay, peach shop, gray cottage
  bld([2701.8, 1490.1], 4, WH, { a: F, m: B, st: 0, par: .4 }, { F: [pan(0, 1, 3, 4.3, 0xf4f3ee, { d: .3 }), says("PRICE'S PRE-OWNED AUTOMOBILES", .5, 3.65, 12, .75, { fg: '#b0303a', z: .4 }), glassy(.06, .94, 6, { h: 2.6, door: 3, k: 'win' })] }),
  bld([2714.8, 1495.6], 3.7, 0xf0eee6, { a: F, m: B, st: 0, par: .3 }, { F: [mans(1.2, 0x2a62b0, { d: 1.4, dn: .9 }), roll(2, .04, .5, { c: 0x2f5f9a, h: 2.6 }), glassy(.56, .95, 2, { h: 2.4, door: 1, k: 'win' })] }),
  bld([2734.7, 1495.5], 3.4, 0xe6cdb0, { a: F, m: M.stucco, st: 0, r: { c: 0x5a4a44, rise: 2.4, axis: 1, over: .7, m: M.shingle } }, { F: [glassy(.12, .42, 2, { h: 2.4, y: .4 }), glassy(.58, .88, 2, { h: 2.4, y: .1, door: 1 })], R: [rw(5, { y: 1, w: 1.2, h: 1.2 })], L: [rw(5, { y: 1, w: 1.2, h: 1.2 })] }),
  cot([2743.2, 1508.8], [2741.9, 1512.5], 0xb9c2c6, { axis: 1, r: 0x7a3a34, n: 2, p: { d: 1.8, n: 3, r: 0x7a3a34 }, dc: W }),
  bld([2758.8, 1512.7], 3.9, WH, { a: F, m: B, st: 0, par: .2, all: [mans(1.5, MAR, { d: .9, dn: 1, m: M.shingle })] }, { F: [says('TRIM MASTERS', .42, 3.75, 5.6, .7, { fg: '#24272c', bg: '#f1ede2', z: .72 }), says('AUTO UPHOLSTERY', .84, 3.75, 3.2, .5, { fg: '#24272c', bg: '#f1ede2', z: .72 }), glassy(.06, .5, 3, { h: 2.4, door: 1 }), roll(1, .6, .9, { c: 0xe8e6de, h: 2.6 })] }),
  bld([2725, 1455.9], 4.3, 0xa85a46, { a: F, m: B, st: 0, par: .5, pc: 0x7a4a3c }, [[wl(2722.7, 1472.1, 21.1, 1.97), pan(0, .4, null, null, 0xf0eee6, { d: .06, m: B }), rw(5, { y: 2.4, w: 1.2, h: .8, f: 0xf0eee6 }), dr(.3, 0x3a5a8a)], [wl(2712.2, 1452.9, 13.3, 1.97), roll(3, .04, .96, { c: 0xe8e6de, h: 3.2 })], [wl(2709.2, 1443, 15.9, -2.74), roll(3, .04, .96, { c: 0xe8e6de, h: 3.2 })], [wl(2715.7, 1461.8, 13.6, -2.74), pan(0, 1, null, null, 0xf0eee6, { d: .06, m: B }), roll(2, .1, .9, { c: 0xc8c4b8, h: 3.2 })]]),
  bld([2763.8, 1450.8], 4.1, 0xb9b0a0, { a: F, m: B, st: 0, par: .4 }, [[wl(2764.4, 1457.6, 22.7, 1.99), pan(0, 1, 3, 4.1, 0x2b3f6a, { d: .2 }), says('CAPITAL COLLISION', .5, 3.55, 9, .75, { fg: '#fff', z: .28 }), roll(4, .04, .96, { c: 0xe8e6de, h: 2.8 })], [wl(2781.3, 1458.3, 17.7, .43), rw(4, { y: 1.6, w: 1.6, h: 1 })], [wl(2747.4, 1445.6, 22.6, -2.71), roll(4, .1, .9, { c: 0xe8e6de, h: 2.9 })]]),
  // blue tire garage: raised end wall on Poole Road, five doors under a blue band toward Kennedy Street
  bld([2802, 1529.5], 4.3, 0xdcdad2, { a: F, m: B, st: 0, par: .3 }, [
    [wl(2798.3, 1526, 29.7, -2.73), pan(0, 1, 3.2, 4.65, BL, { d: .16 }), roll(5, .03, .97, { c: 0xf0efe9, h: 2.9, w: 2 }), says('TIRE & AUTO SERVICE', .62, 3.95, 9, .75, { fg: '#fff', z: .22 })],
    [wl(2794.5, 1545.3, 15.8, 1.99), pan(0, 1, 0, 6.2, BL, { d: .14, m: B }), says('BULLDOG TIRE', .5, 4.9, 9, 1, { fg: '#fff', z: .2 }), wins(3, .1, .9, { y: 1.6, w: 1.2, h: 1, f: 0xdcdad2 })],
    [wl(2809.2, 1531.5, 37.3, .41), pan(0, 1, null, null, 0x9a988c, { d: .05, m: B }), rw(9, { y: 1.4, w: 1.3, h: 1.2, f: 0x5c5a52 })]]),
  bld([2813.5, 1496.2], 5, 0xd4d6d6, { a: F, m: M.corrugated, st: 0, par: .3 }, { F: [pan(0, 1, 4, 5.3, BL, { d: .14 }), says('SMG AUTO REPAIR', .5, 4.65, 9, .8, { fg: '#fff', z: .2 }), roll(3, .04, .96, { c: 0xf0efe9, h: 3.3, w: 2 })], R: [roll(3, .1, .9, { c: 0xf0efe9, h: 3.2 })] }),
  // pizza counter in the old fuel stop: brown brick, wide orange-tile hip roof
  bld([2847.2, 1546.5], 3, 0x8a6048, { a: F, m: B, st: 0, r: { c: 0xb86a3c, hip: 1, rise: 2.2, over: 1.6, m: M.shingle } }, { F: [glassy(.08, .62, 6, { h: 2.4, y: .3, door: 3, k: 'food' }), says('PIZZA EXPRESS', .35, 2.75, 6, .5, { fg: '#fff', bg: '#a8302c', z: .4 }), wins(1, .72, .92, { y: 1.1, w: 1.4, h: 1 })], L: [rw(5, { y: 1.1, w: 1.2, h: 1.1 })], R: [rw(5, { y: 1.1, w: 1.2, h: 1.1 })] }),
  fuel([2844.1, 1568.8], { h: 4, t: .9, c: 0xf1ede2, stripes: [[.3, 1, 0xd8504a]], pump: 0xb0303a, pc: 0xb0303a }),
  // plain church and its brick hall
  bld([2851.8, 1512.6], 3.9, 0xa86048, { a: F, m: B, st: 0, r: { c: 0x6a6e72, rise: 2.6, axis: 0, over: .6, m: M.shingle } }, { F: [wins(6, .04, .96, { y: 1, w: 1.1, h: 1.5 }), dr(.5, 0x6a2a24)], L: [rw(4, { y: 1, w: 1.1, h: 1.4 })] }),
  bld([2867.2, 1477.5], 4.2, 0x9a5642, { a: F, m: B, st: 0, r: { c: 0x55585c, rise: 3.2, axis: 0, over: .6, m: M.shingle } }, { F: [wins(5, .06, .94, { y: 1.1, w: 1, h: 1.7 }), dr(.5, W)], L: [dr(.5, W), says('FAITH TEMPLE', .5, 3.3, 5, .5, { fg: '#f1ede2' })], R: [rw(4, { y: 1.1, w: 1, h: 1.6 })] }),
  // cream bungalow with a deep porch, then its white neighbors
  cot([2878.4, 1579.5], [2875.7, 1586.2], 0xe6dcb4, { axis: 1, r: 0x44484c, n: 2, rise: 3.6, ch: .8, dc: W, p: 0, bay: bung({ d: 2.6, n: 3, br: 0x8a8f92, bm: M.stone, g: 2.2, gc: 0xe6dcb4, r: 0x44484c }).bay }),
  cot([2907, 1589.4], [2905.4, 1593.5], 0xf1efe6, { axis: 1, r: 0x5a5e62, n: 2, p: { d: 1.8, n: 3, r: 0x5a5e62 }, dc: 0x7a3a30 }), cot([2919.8, 1596.2], [2918.2, 1600.4], 0xe6d6c0, { axis: 1, r: 0x6a5a50, n: 2, p: { d: 1.8, n: 3, r: 0x6a5a50 }, dc: 0x3a5a4a }),
  cot([2935.4, 1598.4], [2931.8, 1607.3], 0xf1efe6, { axis: 1, r: 0x4c5054, n: 2, p: { d: 2, n: 3, r: 0x4c5054 }, dc: 0x24272c }), cot([2952.4, 1604.7], [2949.4, 1614.9], 0xd9dfe0, { axis: 1, r: 0x5a5e62, n: 2, p: { d: 2, n: 3, r: 0x5a5e62 }, dc: 0x8a3a2c }),
  bld([2914.1, 1549.8], 3.4, 0xa8604a, { a: F, m: B, st: 0, r: { c: 0x5a5e62, rise: 2, axis: 0, over: .5, m: M.shingle } }, {}), cot([2760.7, 1578.7], [2763.9, 1571], 0xa85a46, { m: B, axis: 0, r: 0x5a5e62, n: 2, p: 0, dc: W }), cot([2715, 1563.5], [2716.8, 1559.1], 0x9a5642, { m: B, axis: 1, r: 0x44484c, n: 1, p: 0, dc: W }),
];
const mono = (k, y) => { const g = 0x9aa2a6; k.cyl(0, y - 1, 0, .55, .26, 39, g, 8); for (const [h, r, n] of [[37, 1.9, 9], [33.4, 1.7, 9], [30, 1.5, 6]]) { k.cyl(0, y + h - .1, 0, r, r, .12, g, 9); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, c = Math.cos(a) * r, s = Math.sin(a) * r; k.box(c - .16, c + .16, y + h - 1.1, y + h + 1.2, s - .16, s + .16, 0xe6e8e6); } } };
const lot = (x, z, n, dx, dz, a, C) => Array.from({ length: n }, (_, i) => ({ xz: [x + dx * i, z + dz * i, a], solid: [[-2.2, 2.2, 0]], draw: car(C[i % C.length], i % 4 === 3) }));
const CC = [0x9aa0a4, 0x24272c, 0xe9eae6, 0x7a2a2a, 0x3f5a7a, 0xc9c4b4];
export const EXTRAS = [
  { xz: [2752, 1477, 0], solid: 1, draw: mono, far: 1 },
  put(2706, 1441, S, pylon(5, 3, [["PRICE'S", '#f1ede2', '#24272c', .8, {}], [['PAINT & BODY', 'SHOP'], '#f1ede2', '#2f7a4a', 1.2, {}]], {}), .7),
  put(2598, 1495, N, pylon(5.6, 2.6, [['OPEN', '#f1ede2', '#b0303a', .8, {}], ['SHOPS', '#e8e4d6', '#24427c', 1, {}]], { c: 0xe6e6e0 }), .7),
  put(2604, 1459, S, pylon(6.4, 3, [[['DOLLAR', 'TREE'], '#3f9a5c', '#fff', 1.6, {}], ['BOOST MOBILE', '#f1ede2', '#e8732a', .7, {}], ['STAFF ZONE', '#24427c', '#fff', .7, {}]], {}), .7),
  put(2673, 1523.4, N, (k, y) => { k.cyl(0, y - .5, 0, .09, .07, 6.4, 0xe6e6e0, 6); k.box(-1.5, 1.5, y + 5.8, y + 5.9, -.05, .05, 0xe6e6e0); for (const s of [-1.3, 1.3]) k.box(s - .55, s + .55, y + 5.82, y + 6, -.25, .25, 0xe6e6e0); }, .3),
  put(2676, 1526.6, N, feather(0xe8d23a, 'CARS')), put(2708, 1540.6, N, feather(0xc8302c, 'CREDIT')),
  ...lot(2670, 1535, 7, 2.8, 1.25, -1.16, CC), ...lot(2663, 1541.5, 3, 2.8, 1.25, -1.16, [CC[3], CC[1], CC[4]]),
  ...lot(2690, 1501, 5, 2.8, 1.22, 1.98, CC), ...lot(2771, 1538.5, 7, 2.75, 1.2, 1.98, CC.slice().reverse()), ...lot(2778, 1520, 4, 1.1, -2.6, .41, CC),
  ...fence([[2765, 1523], [2762, 1534.5], [2790.5, 1547]], { h: 1.9, c: GAL, s: .5 }), ...fence([[2820, 1556.5], [2834, 1562.6]], { h: 1.6, c: GAL, s: .5 }), ...fence([[2684, 1495.6], [2703, 1504.4]], { h: 1.9, c: GAL, s: .5 }),
  ...wires([[2566, 1452], [2597, 1465.6], [2632, 1481], [2668, 1497], [2704, 1513], [2740, 1529], [2776, 1545], [2812, 1561], [2850, 1578], [2888, 1595], [2926, 1612]].map(([x, z]) => [x + 3, z - 2.5]), { h: 11 }),
];
export const ROWS = [];
export const CLEAR = [[2640, 1456, 26], [2675, 1470, 14], [2608, 1510, 14], [2636, 1520, 10], [2656, 1534, 9], [2682, 1534, 12], [2700, 1506, 12], [2718, 1510, 10], [2738, 1520, 10], [2758, 1524, 9], [2776, 1535, 12], [2790, 1520, 10], [2797, 1550, 6], [2828, 1558, 9], [2846, 1572, 10], [2876, 1590, 5]];
