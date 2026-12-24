// Martin Luther King Jr Boulevard from the Rock Quarry Road curve to Poole Road: brick and frame ranch homes facing a hedged median, tan three-story apartments, the brick church with a pale green metal roof, guard rails and pine banks; plus the street furniture at the Wilmington Street end. Modelled by eye from street photographs, 2019-2025; homes hidden by trees are guesses.
import { M, W, w, dr, ward, home, cot, finish, seq, wins, gridW, canopyD, hedge, gwall, iron, guard, guide, shelterB, put, sapling, monument, park, raked, spire, cross, pt, round, FE, FS, FW, FN, LIME, CREAM, BLK, RED, GRY } from './southeast_parts.js';
export const CFG = { name: 'Martin Luther King Jr Boulevard', ax: [1, 0], sides: ['N', 'S'], x0: 2440, x1: 3734, cov: 0 };
const T = [[2440, 2187.1], [2500, 2160.6], [2560, 2136.2], [2620, 2118.4], [2680, 2110.2], [2740, 2108.1], [2800, 2107.7], [2860, 2107.2], [2980, 2106.9], [3040, 2107.1], [3100, 2107.3], [3160, 2106.7], [3220, 2104.3], [3280, 2096.3], [3340, 2080.5], [3400, 2056.1], [3460, 2023.4], [3520, 1988.5], [3580, 1955.4], [3640, 1937.3], [3700, 1934.6], [3740, 1940.0]];
// point d meters to the right of the median's middle when driving east (south side positive)
const P = (x, d) => { let i = 1; while (i < T.length - 1 && T[i][0] < x) i++; const [a, b] = T[i - 1], [c, e] = T[i], L = Math.hypot(c - a, e - b), t = (x - a) / (c - a); return [x - (e - b) / L * d, b + (e - b) * t + (c - a) / L * d]; }, RUN = (a, b, d, s = 14) => { const n = Math.max(1, Math.round((b - a) / s)); return Array.from({ length: n + 1 }, (_, i) => P(a + (b - a) * i / n, d)); };
const HD = (x) => { const p = P(x - 5, 0), q = P(x + 5, 0); return -Math.atan2(q[1] - p[1], q[0] - p[0]); }, at = (x, d, f, draw, solid) => { const p = P(x, d); return put(p[0], p[1], HD(x) + f, draw, solid); };
// three-story apartments: tan siding over a brick first floor, brown balconies between white posts
const flat3 = (ph = 0) => (k, q) => { const L = q.L, n = Math.max(1, Math.round(L / 5.2)), s = L / n, B = q.base, fh = (q.top - B) / 3; k.box(-L / 2, L / 2, B - 1.5, B + fh, 0, .08, 0xa06a4e, M.brick); for (let i = 0; i < n; i++) { const u = -L / 2 + s * (i + .5), v = (i + ph) % 3; if (v === 1 && s > 4) { for (let f = 0; f < 3; f++) { k.glass(u - 1.6, u + 1.6, B + f * fh + .15, B + f * fh + 2.2, .12, 'win', B + f * fh); k.balcony(u - 2.1, u + 2.1, B + f * fh + .1, 1.5, { c: 0x5a4438, s: .36, sc: 0x5a4438 }); } for (const r of [-2, 2]) k.box(u + r - .13, u + r + .13, B - 1, q.top, 1.3, 1.55, W); if (ph !== 2) k.gable(u, q.top, 4.6, 2, 1.5, 1.7, 0x5b4a40, W, { axis: 1, over: .15 }); } else for (let f = 0; f < 3; f++) k.win(u, B + f * fh + .9, 1.8, 1.5, { nx: 2, ny: 2, f: W, z: .1 }); } };
export const SPOTS = [
  // brick church, pale green metal roof, white steeple over the door
  ward([3318.8, 2128.5], 0xa04a38, 5.2, { st: 0, m: M.brick, r: { hip: 0, axis: 0, c: 0xa9cdb0, m: M.seam, wc: W, rise: 4 }, name: 'Brick Church on the Boulevard' }, [[[3319.1, 2115.1, FN], (k, q) => { k.box(-3, 3, q.y + 2.9, q.y + 3.2, 0, 2.4, W); for (const u of [-2.7, 2.7]) k.box(u - .16, u + .16, q.y - .6, q.y + 2.9, 2, 2.3, W); k.gable(0, q.y + 3.2, 6.4, 2.6, 1.5, 2.5, 0xa9cdb0, W, { axis: 1, over: .1 }); for (const u of [-.8, .8]) dr(k, u, q.y, 1.4, 2.5, 0x7a2a28); k.box(-1.3, 1.3, q.top + 1.4, q.top + 5.4, -4.6, -2, W, M.lap); spire(k, 0, q.top + 5.4, -3.3, 1.2, 6.4, W); cross(k, 0, q.top + 11.7, -3.3, .8); }], ...[[3326.4, 2132.6, FE], [3311.3, 2124.3, FW]].map((a) => [a, (k, q) => { for (let i = -2; i < 3; i++) pt(k, i * 4.4, q.base + 1.1, 1.2, 2.8); }]), [[3325.6, 2116.4, FN], (k, q) => pt(k, 0, q.base + 1.1, 1.1, 2.5)]]),
  ward([3004.7, 2181.4], 0xd9c49a, 9, { st: 0, m: M.lap, par: 0, r: { hip: 0, c: 0x5b4a40, wc: 0xd9c49a, rise: 2.4, over: .5 } }, [[2995.9, 2181.8, 3.1], [3003.5, 2153.5, -1.62], [3013.5, 2180.9, -0.04], [3005.9, 2209.2, 1.53]].map((a) => [a, flat3(0)])),
  ward([3074.4, 2049.5], 0xe0cfa8, 9, { st: 0, m: M.lap, par: 0, r: { hip: 0, c: 0x5b4a40, wc: 0xd9c49a, rise: 2.4, over: .5 } }, [[3068.5, 2052.1, 2.73], [3063.9, 2025.6, -1.99], [3080.3, 2046.9, -0.41], [3084.9, 2073.4, 1.16]].map((a) => [a, flat3(1)])),
  ward([3130.9, 2041.5], 0xcdb58a, 9, { st: 0, m: M.lap, par: 0, r: { hip: 0, c: 0x5b4a40, wc: 0xd9c49a, rise: 2.4, over: .5 } }, [[3127.2, 2046.5, 2.2], [3110.2, 2026.4, -2.51], [3134.5, 2036.5, -0.94], [3151.4, 2056.5, 0.63]].map((a) => [a, flat3(2)])),
  ward([3171, 2066], 0xd9c49a, 9, { st: 0, m: M.lap, par: 0, r: { hip: 0, c: 0x5b4a40, wc: 0xd9c49a, rise: 2.4, over: .5 } }, [[3172.7, 2057.2, -1.32], [3183.7, 2066.8, 0.25], [3169.3, 2069.9, 1.82], [3158.3, 2060.4, -2.89], [3173.9, 2057.6, -1.32], [3186.9, 2065.4, 0.24], [3171.9, 2066.1, 1.82], [3158.9, 2058.3, -2.9]].map((a) => [a, flat3(0)])),
  ward([3203.8, 2003.7], 0xe0cfa8, 9, { st: 0, m: M.lap, par: 0, r: { hip: 0, c: 0x5b4a40, wc: 0xd9c49a, rise: 2.4, over: .5 } }, [[3198.6, 2001.7, -2.78], [3208.4, 1991.6, -1.2], [3209.0, 2005.7, 0.36], [3199.2, 2015.8, 1.94]].map((a) => [a, flat3(1)])),
  ward([3236.9, 2001.7], 0xcdb58a, 9, { st: 0, m: M.lap, par: 0, r: { hip: 0, c: 0x5b4a40, wc: 0xd9c49a, rise: 2.4, over: .5 } }, [[3238.8, 1996.6, -1.21], [3255.1, 2008.5, 0.36], [3235.0, 2006.8, 1.93], [3218.7, 1994.9, -2.78]].map((a) => [a, flat3(2)])),
  ward([3237.8, 2061.8], 0xd9c49a, 9, { st: 0, m: M.lap, par: 0, r: { hip: 0, c: 0x5b4a40, wc: 0xd9c49a, rise: 2.4, over: .5 } }, [[3232.7, 2059.9, -2.79], [3242.2, 2049.8, -1.22], [3242.9, 2063.6, 0.35], [3233.4, 2073.8, 1.92]].map((a) => [a, flat3(0)])),
  ward([3259.5, 2028.6], 0xe0cfa8, 9, { st: 0, m: M.lap, par: 0, r: { hip: 0, c: 0x5b4a40, wc: 0xd9c49a, rise: 2.4, over: .5 } }, [[3254.1, 2026.5, -2.78], [3266.2, 2010.5, -1.22], [3264.6, 2030.5, 0.37], [3252.4, 2046.6, 1.94]].map((a) => [a, flat3(1)])),
  ward([3172.1, 1999.2], 0xcdb58a, 9, { st: 0, m: M.lap, par: 0, r: { hip: 0, c: 0x5b4a40, wc: 0xd9c49a, rise: 2.4, over: .5 } }, [[3155.9, 1988.4, -2.55], [3174.9, 1995.0, -0.98], [3188.3, 2010.0, 0.59], [3169.3, 2003.4, 2.16]].map((a) => [a, flat3(2)])),
  ward([3151.6, 1970.7], 0xd9c49a, 9, { st: 0, m: M.lap, par: 0, r: { hip: 0, c: 0x5b4a40, wc: 0xd9c49a, rise: 2.4, over: .5 } }, [[3146.6, 1982.2, 1.97], [3147.0, 1968.8, -2.73], [3156.6, 1959.2, -1.17], [3156.2, 1972.7, 0.41]].map((a) => [a, flat3(0)])),
  ward([3100.4, 1947.5], 0xe0cfa8, 9, { st: 0, m: M.lap, par: 0, r: { hip: 0, c: 0x5b4a40, wc: 0xd9c49a, rise: 2.4, over: .5 } }, [[3119.2, 1952.0, 0.23], [3099.2, 1952.4, 1.81], [3081.7, 1943.0, -2.91], [3101.6, 1942.6, -1.34]].map((a) => [a, flat3(1)])),
  // low brick halls behind the parking lots north of the bend
  ward([3329.2, 1988.1], 0xa8604a, 5.4, { st: 0, m: M.brick, par: .6, pc: LIME, rc: 0xb9b6ac, hvac: 4 }, [[3319.2, 2000.7, 0.39], [3309.0, 2003.1, 1.95], [3306.9, 1984.8, -2.77], [3335.1, 1978.6, -1.19], [3353.6, 1996.8, 0.38], [3335.7, 2000.7, 1.95]].map((a) => [a, a[0] === 3335.7 ? seq(canopyD(8, '', { d: 3, posts: 1, c: W }), (k, q) => { for (const u of [-11, -7.5, 7.5, 11]) k.win(u, q.base + 1, 2.2, 2, { nx: 2, ny: 2 }); }) : wins({ s: 5, h: 1.8 })])),
  ward([3365.5, 1911.9], 0xcdb892, 6, { st: 0, m: M.stucco, par: .7, pc: 0x7a4a3a, rc: 0xc9c8c0, hvac: 5 }, [[3356.8, 1933.7, 1.95], [3350.2, 1905.7, -2.76], [3374.3, 1890.0, -1.19], [3380.9, 1918.1, 0.38]].map((a) => [a, a[2] === 0 || Math.abs(a[2]) < .8 ? seq(canopyD(7, '', { d: 2.6, posts: 1 }), wins({ n: 4, s: 6.4 })) : wins({ s: 6 })])),
  ward([3726.1, 2064.9], 0x9a5242, 5.4, { st: 0, m: M.brick, r: { hip: 0, c: 0x4b4e52, wc: 0x9a5242, rise: 3 } }, [[3727.4, 2060.9, -1.39], [3740.3, 2070.1, 0.18], [3725.0, 2073.8, 1.76], [3712.5, 2062.2, -2.96], [3719.1, 2054.2, -1.38], [3722.3, 2064.1, 0.18], [3715.8, 2072.1, 1.76], [3712.1, 2064.8, -2.95]].map((a) => [a, gridW({ fl: 1, y: 1.2, h: 2.2, s: 4.2 })])), ward([3532, 1912.4], 0x8a5a48, 3.8, { st: 0, m: M.brick, r: { c: 0x5b4a40, rise: 1.6, over: .7 } }, [[3532.4, 1910.9, -1.24], [3539.9, 1919.8, 0.34], [3528.4, 1922.1, 1.9], [3520.2, 1914.8, -2.82], [3533.4, 1914.8, -1.24], [3543.8, 1923.0, 0.33], [3530.6, 1923.0, 1.9], [3520.8, 1913.2, -2.8]].map((a) => [a, wins({ s: 4 })])),
  home([3565.4, 1926.6], [3563.6, 1931.8, FS], 0x9aa1a4, 'c', 6), home([3561.7, 1941.5], [3564.3, 1944.2, FS], 0xd3b48c, 'f', 1), home([3641.7, 1965.5], [3640.8, 1960.6, FN], 0xa04a38, 'f', 0, { h: 3.4, wc: W }), home([3707.6, 1969.5], [3708.1, 1961, FN], 0xc9b896, 'b', 2, { h: 3.3, axis: 0, r: 0x6a5a50, p: { d: 1.9, n: 3 } }),
  home([3727.4, 1971.1], [3728.4, 1965.7, FN], 0xf0e0a4, 'b', 0, { h: 3.6, p: { d: 2.8, n: 6 } }), home([3752.9, 1982.4], [3762.8, 1980.7, FE], 0xf4f3ee, 'e', 3), home([3619, 1983.2], [3618.9, 1983.7, FN], 0xf4f3ee, 'b', 3, { sh: BLK }), home([3682.6, 1988.7], [3684.2, 1983.8, FN], 0xefe4c8, 'e', 3),
  home([3713.4, 2002], [3712.3, 2005.2, FS], 0xd9c49a, 'b', 1), home([3696.1, 2008], [3694.5, 2013.4, FS], 0xd3b48c, 'c', 6), home([3730.6, 2010.6], [3735.3, 2012.5, FE], 0x9fb0b8, 'a', 2, { p: { d: 1.6, n: 2, w: 3.4 } }), home([3611, 2012.1], [3606.7, 2010.8, FW], 0xa8604a, 'f', 4),
  home([3606, 2034.8], [3601.7, 2033.7, FW], 0xd9c49a, 'b', 6), home([3552.1, 2052.9], [3556.3, 2049.8, FE], 0x9fb0b8, 'b', 2), home([2848.7, 2070.5], [2852.1, 2087.7, FS], 0xb98f6c, 'a', 5, { m: M.brick, h: 3.4, wc: CREAM, p: { d: 2.2, n: 4 } }), home([2895.9, 2078.7], [2893.1, 2085.5, FS], 0x8a4a3a, 'f', 6, { hip: 1, r: 0x4b4e52 }),
  home([2872.4, 2078.5], [2872.6, 2082.9, FS], 0xe4d8bc, 'b', 1, { h: 3.3, axis: 0, r: 0x6a4f42, p: { d: 1.9, n: 3 } }), home([2693.6, 2078.7], [2694.1, 2086.5, FS], 0xf0f0ea, 'b', 3, { h: 3.6, sh: 0x2f5f9a, dc: 0x2f5f9a, p: { d: 1.8, n: 3 } }), home([2793.4, 2078.9], [2793.4, 2083.4, FS], 0xc08a6a, 'f', 4, { hip: 1 }), home([2813.4, 2079.1], [2813.4, 2084.4, FS], 0x9fb4c4, 'a', 0, { h: 3.2, p: { d: 1.8, n: 3 } }),
  home([2733.4, 2079.4], [2733.6, 2084.1, FS], 0xc9b896, 'b', 5, { h: 3.2, rise: 1.5, m: M.lap, p: { d: 1.4, n: 2, w: 3 } }), home([2917.7, 2080.5], [2917.7, 2084.9, FS], 0xc9d3c4, 'b', 4, { h: 3.1, rise: 1.5, sh: 0x2f4a3a, p: { d: 1.4, n: 2, w: 3 } }), home([2940.3, 2081.2], [2940.3, 2086.2, FS], 0xa8604a, 'f', 0, { m: M.brick, h: 3.3, axis: 0, r: 0xa9c4a8, wc: W, p: { d: 1.9, n: 5 } }), home([2833.2, 2081.3], [2833.4, 2086.2, FS], 0xa04a38, 'f', 3),
  home([2668.9, 2082.7], [2672.9, 2087.6, FS], 0xa8604a, 'f', 6, { m: M.brick, h: 3.3, axis: 0, r: 0x3f4247, wc: W, p: { d: 1.9, n: 4 } }), home([2753.1, 2081.6], [2753.3, 2085.8, FS], 0x96483a, 'f', 2, { m: M.brick, h: 3.3, axis: 0, r: 0x7a6a5c, wc: W, p: { d: 1.9, n: 3 } }), home([2773.8, 2081.8], [2774, 2086.1, FS], 0xf1f1ec, 'b', 6, { h: 3.1, rise: 1.5, r: 0x33363a, p: { d: 1.4, n: 2, w: 3 } }), home([2713.7, 2082.1], [2713.6, 2086.8, FS], 0xb0705a, 'f', 0),
  home([2652.3, 2086], [2653, 2090.3, FS], 0xe9e2d0, 'c', 4, { h: 3.2 }), home([2630.6, 2088.1], [2631.3, 2092.6, FS], 0x8a4a3a, 'f', 1, { hip: 1, r: 0x6a7076 }), home([2613.5, 2093.3], [2614.4, 2097.4, FS], 0xd3b890, 'b', 3, { h: 3.3, axis: 0, r: 0x5b4a40, p: { d: 1.9, n: 4 } }), home([2592.2, 2098.3], [2593.4, 2102.9, FS], 0x9a4a38, 'f', 5),
  home([2571.1, 2104.5], [2572.4, 2108.7, FS], 0xf4f3ee, 'b', 0, { h: 3.3, rise: 1.6, p: { d: 1.6, n: 2, w: 3 } }), home([2552.3, 2111.2], [2553.8, 2115.1, FS], 0xc4a684, 'f', 2, { m: M.brick, h: 3.3, axis: 0, r: 0x5b5f64, wc: W, p: { d: 1.9, n: 3 } }), home([2893, 2135.2], [2893, 2130.6, FN], 0xe4d6b4, 'c', 6, { h: 3.2, p: { d: 1.8, n: 3 } }), home([2835.9, 2135.6], [2835.8, 2130.8, FN], 0xefe4c4, 'b', 5, { h: 3.3, axis: 0, r: 0x7a6a5c, p: { d: 1.9, n: 4 } }),
  home([2913.5, 2136.1], [2913.3, 2131.2, FN], 0x35b0ae, 'b', 0, { h: 3.3, axis: 0, r: 0x8a8f92, p: { d: 1.9, n: 4 }, dc: W }), home([2875.7, 2137], [2875.6, 2132.4, FN], 0xf1f0ea, 'b', 1, { h: 3.4, base: 0x9a5242, rise: 1.6, p: { d: 1.5, n: 2, w: 3 } }), home([2795.7, 2137.1], [2795.7, 2132.4, FN], 0xc0603c, 'f', 2, { r: 0xd9d8d2, wc: 0xc0603c, h: 3.3 }), home([2775.5, 2137.3], [2775.4, 2133, FN], 0xf4f3ee, 'b', 6, { h: 3, rise: 1.5, sh: BLK, p: { d: 1.4, n: 2, w: 3 } }),
  home([2946, 2136.2], [2949.1, 2129.2, FN], 0x7a4c3a, 'd', 4, { m: M.brick, h: 5.2, p: 0 }), home([2740.1, 2136.3], [2736.7, 2131.3, FN], 0x9a4636, 'a', 1, { m: M.brick, h: 3.3, wc: 0xd0a860, p: { d: 2.6, n: 3 } }), home([2856.2, 2138.2], [2856, 2133.8, FN], 0xb8583a, 'f', 0, { wc: W, h: 3.3 }), home([2693.9, 2138.7], [2691.9, 2134.5, FN], 0x8a4a3a, 'f', 6, { m: M.brick, h: 3.3, axis: 0, r: 0x3a3d42, wc: W, p: { d: 1.9, n: 3 } }),
  home([2714.6, 2139.1], [2714.5, 2134.8, FN], 0xa8503c, 'f', 4, { wc: 0xa8503c }), home([2815.7, 2139.1], [2815.7, 2134.7, FN], 0x6f4436, 'f', 3, { h: 3.3, hip: 1 }), home([2755.4, 2139.3], [2755.4, 2133.3, FN], 0xc9c3b6, 'a', 0, { m: M.brick, h: 3.4, wc: W, r: 0x6a7076, p: { d: 2.4, n: 4 } }), home([2643.8, 2146.2], [2646.1, 2141.8, FN], 0xeadfc0, 'c', 2, { h: 3.5, p: { d: 1.6, n: 2, w: 3.4 } }),
  home([2620.7, 2152], [2620.6, 2143.9, FN], 0xb4c4d0, 'b', 5, { h: 3.4, rise: 1.6, p: { d: 2.2, n: 2, w: 4.4 } }), home([2603.8, 2151.2], [2602.5, 2147.1, FN], 0xa04a38, 'f', 0, { m: M.brick, h: 3.3, axis: 0, r: 0x4b4e52, wc: W, p: { d: 1.9, n: 4 } }), home([2582.1, 2157.6], [2580.8, 2153.6, FN], 0xc9977c, 'f', 1, { sh: 0x33383d, h: 3.3 }), home([2753, 2160.9], [2753, 2156.9, FN], 0xe9e2d0, 'b', 3),
  home([2951.6, 2162.8], [2956.8, 2162.5, FE], 0xc4a684, 'c', 5), home([2564.6, 2163.2], [2562.8, 2158.9, FN], 0xb9ccae, 'd', 3, { h: 5.6, axis: 0, sh: 0x2f3a34, p: { d: 1.4, n: 2, w: 3 } }), home([2690.3, 2163.2], [2685.9, 2165.9, FW], 0xc4a684, 'a', 5, { dorm: 1 }), home([2646.1, 2170], [2651.1, 2170.4, FE], 0xd9c49a, 'b', 3),
];
finish(SPOTS);
export const ROWS = [];
// red city bus shelter with a bent roof
const stop = (k, y) => { for (const u of [-1.9, 1.9]) k.box(u - .09, u + .09, y - .3, y + 2.5, -.8, -.62, 0xb8302c); k.poly([[-2.4, y + 2.4, -1], [-2.4, y + 3.2, 1], [2.4, y + 2.8, 1], [2.4, y + 2.4, -1]].reverse(), 0xc8382f); k.poly([[-2.4, y + 2.34, -1], [-2.4, y + 3.14, 1], [2.4, y + 2.74, 1], [2.4, y + 2.34, -1]], 0xa02a26); k.glass(-1.75, 1.75, y + .5, y + 2.3, -.72, 'win', y); k.box(-1.4, 1.4, y + .45, y + .52, -.55, -.1, 0xb8302c); };
// plain white tour coach with a dark window band
const coach = (k, y) => { k.box(-6, 6, y + .45, y + 3.3, -1.25, 1.25, 0xf2f3f1); k.box(-5.7, 5.9, y + 1.75, y + 2.75, -1.28, 1.28, 0x24303a); k.box(5.98, 6.04, y + 1.2, y + 2.9, -1.1, 1.1, 0x24303a); k.box(-5.9, 5.9, y + .95, y + 1.12, -1.28, 1.28, 0x7a2a3a); for (const u of [-3.9, 3.9]) for (const s of [-1, 1]) for (let i = 0; i < 1; i++) k.box(u - .5, u + .5, y, y + 1, s * 1.12 - .16, s * 1.12 + .16, BLK); };
const tree = (s) => (k, y) => { k.cyl(0, y - .3, 0, .11, .07, 2, 0x6a4f3a, 6); k.ball(0, y + 2.7 + s * .2, 0, 1.1 + s * .15, [0x4a7a40, 0x5a8a48, 0x3f6a38][s % 3]); };
export const EXTRAS = [
  // clipped hedges down the median, gaps at the crossings, young trees farther east
  ...hedge(RUN(2530, 2543, 0, 14), 0.9, 1.2), ...hedge(RUN(2553, 2572, 0, 14), 0.9, 1.2),
  ...hedge(RUN(2586, 2640, 0, 14), 0.9, 1.2),
  ...hedge(RUN(2764, 2802, 0, 14), 0.9, 1.2),
  ...hedge(RUN(2816, 2864, 0, 14), 0.9, 1.2),
  ...hedge(RUN(2882, 2952, 0, 14), 0.9, 1.2),
  ...hedge(RUN(3007, 3026, 0, 14), 0.8, 1.1),
  ...[3078, 3096, 3114, 3132, 3150, 3168, 3186, 3204, 3222, 3258, 3276, 3300, 3318, 3352, 3392, 3412, 3432].map((x, i) => at(x, 0, 0, tree(i % 4), .25)),
  ...guard(RUN(2466, 2514, 13.4, 12)),
  ...guard(RUN(2466, 2512, -13.4, 12)),
  ...guard(RUN(3052, 3178, 12.6, 16)),
  ...guard(RUN(3216, 3244, 12.6, 14)),
  ...guard(RUN(3398, 3410, 13, 12)),
  ...guard(RUN(3436, 3484, 13.6, 12)),
  ...guard(RUN(3092, 3196, -12.6, 16)),
  ...hedge(RUN(3030, 3048, 13, 14), 1.1, 0.9),
  ...hedge(RUN(3186, 3206, 13.2, 14), 1.2, 0.9),
  ...hedge(RUN(3496, 3536, 14.4, 10), 1.1, 1),
  ...hedge(RUN(3497, 3540, -14.4, 10), 1.1, 1),
  ...hedge(RUN(2988, 3000, 13.4, 14), 0.9, 0.9),
  ...hedge(RUN(2684, 2702, 13.6, 14), 0.9, 0.9),
  ...hedge(RUN(2850, 2862, 13.8, 14), 0.7, 0.9),
  ...hedge(RUN(2726, 2740, -13.6, 14), 0.8, 0.9),
  ...hedge(RUN(3590, 3604, 13, 14), 1.2, 0.9),
  ...hedge(RUN(3634, 3650, 13, 14), 0.6, 0.9),
  ...gwall(RUN(2634, 2652, 13.4, 9), .5, 0x9a5242),
  ...gwall(RUN(2806, 2824, -13.4, 9), .5, 0xb4aa98, M.stone),
  guide(...P(3567, 15), HD(3567) + FE, ['Poole Road', 'Raleigh Blvd'], { w: 3.6, h: 1.6 }),
  guide(...P(2700, -14.4), HD(2700) + FW, ['Downtown', 'Rock Quarry Rd'], { w: 3.6, h: 1.6 }),
  at(2962, 13.6, FN, shelterB, 1.6),
  at(2700, -13.6, FS, shelterB, 1.6),
  at(3300, 14, FN, monument(['Sunday Worship', '11 AM'], '#f4f1e6', '#2f4a3a', { w: 2.6, h: 1.1 }), [[-1.3, 1.3, 0]]),
  ...park(3344, 2106, 0, 4, FE, [0xb8bec2, 0x7a2a28, 0x2f4a6a, 0xe9e6dc]),
  ...[[2608, 23], [2742, 22], [2801, 20], [2862, 21]].flatMap(([x, d], i) => park(...P(x, d), HD(x), 1, HD(x) + FN, [[0x9aa4ac, 0x7a2a28, 0x2f4a6a, 0xe9e6dc][i]])),
  // Wilmington Street end: red shelter, brick piers with iron fence, a parked tour coach
  put(213, 2270.4, FS, stop, 1.8),
  ...iron([[224, 2270.6], [258, 2270.4]], { every: 8.5, h: 1.5 }),
  put(170, 2252, FS, coach, [[-6, 6, -1.3], [-6, 6, 1.3]]),
];
export const CLEAR = [[3318, 2106, 13], [3705, 1957, 8], [3727, 1960, 8], [2914, 2127, 7], [2755, 2129, 7], [2736, 2127, 7], [3237, 2078, 8]];
