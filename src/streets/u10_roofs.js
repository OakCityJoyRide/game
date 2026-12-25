// Flat roofs of the campus buildings in the color the 2025 aerial shows: white membrane, black, or weathered gray, on the buildings of the older files.
import { SPOTS as s0 } from './campus_south.js'; import { SPOTS as s1 } from './capability.js'; import { SPOTS as s2 } from './cates.js'; import { SPOTS as s3 } from './danallen.js'; import { SPOTS as s4 } from './dunn.js'; import { SPOTS as s5 } from './h8_campus.js'; import { SPOTS as s6 } from './initiative.js'; import { SPOTS as s7 } from './l9_plain.js'; import { SPOTS as s8 } from './lampe.js'; import { SPOTS as s9 } from './left_w_apts.js'; import { SPOTS as s10 } from './main_campus.js'; import { SPOTS as s11 } from './nx3_blueridge.js'; import { SPOTS as s12 } from './oval.js'; import { SPOTS as s13 } from './partners_way.js'; import { SPOTS as s14 } from './pullen_rd.js'; import { SPOTS as s15 } from './stad_vet.js'; import { SPOTS as s16 } from './stinson.js'; import { SPOTS as s17 } from './sw5_cates.js'; import { SPOTS as s18 } from './sw5_king.js'; import { SPOTS as s19 } from './varsity_s.js'; import { SPOTS as s20 } from './western_e.js'; import { SPOTS as s21 } from './yarbrough.js';
import { OFF } from './c6_parts.js';
export const CFG = OFF('Campus roofs (u10)'), ROWS = [], EXTRAS = [];
// file, then for each roof color the buildings: x, z, x, z, ...
const R = [
  [s0, { 0xf1f1ec: [-3451, 2867] }], // campus_south
  [s1, { 0xf1f1ec: [-3712, 2472, -3706, 2437, -3578, 2360, -3788, 2316, -3727, 2319, -3687, 2206, -3718, 2147], 0x727e7e: [-3759, 2348], 0xcfcbbf: [-3527, 2079], 0xccd2cc: [-3676, 2105], 0x50565a: [-3664, 1979] }], // capability
  [s2, { 0x667272: [-2999, 683], 0xf1f1ec: [-3082, 628, -3078, 543, -2977, 588, -2856, 812], 0xb4aea2: [-2866, 654] }], // cates
  [s3, { 0xf1f1ec: [-3237, 931, -3367, 779, -3383, 338, -3260, 455, -3419, 429, -3112, 484], 0xccc6c0: [-3297, 907], 0x9c9c90: [-3447, 822], 0x8a8a84: [-3416, 848], 0x50565a: [-3368, 870, -3543, 786, -3810, 493, -3198, 427, -3746, 660, -3437, 678], 0xccccc0: [-3827, 326], 0x908478: [-3147, 473], 0x8a8a7e: [-3401, 504], 0xa8a89c: [-3768, 383], 0xcfcbbf: [-3698, 544], 0xc6c6b4: [-3683, 684], 0x787878: [-3549, 717] }], // danallen
  [s4, { 0xaeae9c: [-2424, 874], 0xf1f1ec: [-2435, 806], 0xcfcbbf: [-2530, 791], 0x788484: [-2674, 795] }], // dunn
  [s5, { 0xf1f1ec: [-2907, 761] }], // h8_campus
  [s6, { 0xf1f1ec: [-2991, 2741, -3065, 2706, -2985, 2600, -3008, 2449, -3026, 2376, -2969, 2371, -3076, 2289, -3015, 2272, -3093, 2218] }], // initiative
  [s7, { 0xb4bab4: [-2383, 335] }], // l9_plain
  [s8, { 0xf1f1ec: [-2516, 410, -2384, 483], 0x50565a: [-2575, 324, -2437, 454], 0x969084: [-2496, 330] }], // lampe
  [s9, { 0xcfcbbf: [-3259.1, 172], 0xf1f1ec: [-3168, 180] }], // left_w_apts
  [s10, { 0xf1f1ec: [-3500, 2171, -3369, 1750, -3407, 1842, -3329, 1899, -3417, 1911, -3448, 1958, -3451, 2101], 0xd2d2cc: [-3405, 2289], 0xcfcbbf: [-3364, 2304], 0xc6baa8: [-3436, 2014] }], // main_campus
  [s11, { 0xcfcbbf: [-6014, -831] }], // nx3_blueridge
  [s12, { 0xf1f1ec: [-3039, 2119, -3064, 2007, -3071, 1885, -3000, 1789, -3117, 1573], 0xcfcbbf: [-3133, 1825], 0xccccc0: [-3037, 1602] }], // oval
  [s13, { 0xf1f1ec: [-3235, 1641, -3231, 1776, -3167, 2036, -3239, 2146], 0xcfcbbf: [-3243, 1941, -3284, 2059] }], // partners_way
  [s14, { 0x78847e: [-2180, 561], 0xa8a89c: [-2355, 801] }], // pullen_rd
  [s15, { 0x666c72: [-5919, -810], 0xf1f1ec: [-5789, -763] }], // stad_vet
  [s16, { 0x50565a: [-2560, 551, -2700, 520, -2613, 441], 0xa8a896: [-2720, 482], 0xc0baae: [-2638, 526], 0xf1f1ec: [-2540, 506, -2798, 438, -2416, 570], 0xaeaea2: [-2712, 449], 0xbac6c6: [-2776, 378], 0xb4b4a8: [-2832, 437], 0x6c7272: [-2303, 590] }], // stinson
  [s17, { 0x606666: [-2750, 813] }], // sw5_cates
  [s18, { 0xf1f1ec: [-3646, 278] }], // sw5_king
  [s19, { 0xf1f1ec: [-3466, 1709], 0xd8d2c6: [-3493, 1791], 0xcfcbbf: [-3448, 1657, -3326, 1630, -3380, 1672, -3503, 1910], 0x50565a: [-3303, 1681], 0x5a6666: [-3166, 1623] }], // varsity_s
  [s20, { 0xf1f1ec: [-3510, 934] }], // western_e
  [s21, { 0xcfcbbf: [-3236, 259], 0x50565a: [-2870, 378, -2953, 389, -3024, 312, -2979, 332], 0xf1f1ec: [-2955, 519, -3037, 484, -2995, 501, -2937, 345, -2931, 281], 0xa2a296: [-3086, 282] }], // yarbrough
];
export const SPOTS = R.flatMap(([S, C]) => Object.entries(C).flatMap(([c, L]) => L.flatMap((x, i) => i & 1 ? [] : S.filter((s) => s.at[0] === x && s.at[1] === L[i + 1]).slice(-1).map((s) => ({ ...s, rc: Number(c) })))));
