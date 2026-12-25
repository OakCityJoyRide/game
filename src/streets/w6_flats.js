// Flats and town houses back in the trees off Gorman Street, Trailwood Drive and Kaplan Drive: the white and pale yellow blocks with brick chimneys on Dorner Circle and Shire Lane, the 1973 gray-roofed blocks and the two chapter houses at Apple Blossom Court, the student blocks on Scholar Circle, Marcom Street's brown-roofed brick rows, the Hunters Creek town houses.
import { M, W, K, SL, bld, flat, skirt, only, band, OFF, town, glassy, cano, dr, stairs, says } from './nx5_parts.js'; import { chim, brd, xz, SH, S, playset } from './w6_parts.js';
export const CFG = OFF('Trailwood and Kaplan flats (w6)');
const YL = 0xefe7b8, WH = 0xf1efe8, TN = 0xd3c7ae, GB = 0x857b6c, GR = 0x6a7176, BB = 0x9a5a46;
const dor = (p, c = WH, n = 2) => chim(p, n, c, GB, { sh: 0x2b3036, p: 'wbbw', st: 3.6 }), orch = (p, c = TN) => chim(p, 2, c, GR, { ch: 0, p: 'wsbw', st: 3.4, wf: W, hip: 0, rise: 2.1, wc: 0xe6ddc8 }), sch = (p, i, n = 3) => chim(p, n, [0xb7ab96, 0xa3a49c][i & 1], 0x7a7068, { hip: 1, rise: 3, ch: 0, p: 'wbsbw', st: 3.7, fh: 2.95, sg: 0, up: 1.2 });
const mar = (p) => chim(p, 2, BB, 0x6a5344, { m: M.brick, hip: 0, rise: 1.7, ch: 0, p: 'wwsww', st: 3.8, wc: 0xe9e0c8, ft: 0x7d4636, sg: 0, all: [band(2.6, .5, 0xe9e0c8, .05, M.lap), band(-.3, .35, 0xe9e0c8, .12)] });
const row = (p, i = 0, o = {}) => town(p, 2, [WH, 0xe0d5bc, 0xcbbfa6][i % 3], [0x5f5a55, 0x6d655c][i & 1], { cs: [[WH, 0xe0d5bc, 0xcfc4ac], [0xe0d5bc, WH, 0xb9b2a2]][i & 1], st: 5.6, gab: 1, rise: 2.4, ...o });
export const SPOTS = [
  // Dorner Circle and Aileen Drive; Shire Lane
  ...[[-4885, 3146], [-4793, 3336], [-4756, 3291], [-4799, 3167], [-4837, 3326]].map((p) => dor(p)), ...[[-4922, 3331], [-4764, 3240], [-4843, 3175], [-4771, 3193], [-4875, 3337]].map((p) => dor(p, YL)), dor([-4790, 2997], 0xe4ddcc), dor([-4795, 3040]), dor([-4788, 3091], 0xe4ddcc, 3),
  // Crab Orchard Drive and Apple Blossom Court
  ...[[-5400, 3033], [-5376, 2892], [-5322, 3055], [-5279, 3019], [-5395, 2832], [-5431, 2986], [-5294, 2957], [-5332, 2917], [-5423, 2748], [-5327, 2834], [-5373, 2774], [-5356, 2749], [-5359, 2808]].map((p, i) => orch(p, i % 3 === 1 ? 0xc7bba4 : TN)),
  bld([-5364, 2995], 3.4, TN, { m: M.lap, r: { c: GR, rise: 2.6, hip: 1, m: SH, over: .7 }, all: [skirt(BB), only(5, flat(3, 1, { st: 3, w: 1.5, h: 1.6, y: .6 }))] }),
  // chapter houses: gray-roofed house with a long white porch, tall brick block with white columns
  bld([-5238, 2770], 5.9, 0xe9e4d8, { m: M.lap, r: { c: GR, rise: 2.8, hip: 1, m: SH, over: .7 }, a: Math.PI, all: [skirt(BB, M.brick, 1), only(4, flat(2.9, 2, { st: 3.4, w: 1.1, h: 1.5, sh: 0x2f3b34 }))] }, { F: [(k, q) => { const n = Math.max(3, Math.round(q.L / 2.8)); k.box(q.X(.02), q.X(.98), q.base - .6, q.base + .1, 0, 2.6, 0xb9a99a); k.box(q.X(.01), q.X(.99), q.base + 2.85, q.base + 3.2, 0, 2.8, W); for (let i = 0; i <= n; i++) k.cyl(q.X(.03 + .94 * i / n), q.base + .1, 2.35, .14, .12, 2.75, W, 8); k.box(-.6, .6, q.base + .1, q.base + 2.4, .06, .12, 0x2f3b34); }] }),
  bld([-5290, 2747], 9, 0x96503f, { m: M.brick, rc: 0xe6e6e0, par: .5, a: Math.PI * .8, all: [skirt(0x7d4333), band(-.3, .6, W, .22), only(4, flat(2.95, 3, { st: 3.6, w: 1.1, h: 1.6, sill: 0xd9d2c4 }))] }, { F: [(k, q) => { const w = Math.min(4.4, q.L * .4), y = q.base; k.box(-w, w, y - .8, y + .1, 0, 2.8, 0xb9a99a); for (const u of [-1, -.36, .36, 1]) k.cyl(u * (w - .4), y + .1, 2.3, .3, .25, 6.1, W, 10); k.box(-w - .2, w + .2, y + 6.2, y + 6.8, 0, 2.9, W); k.gable(0, y + 6.8, w * 2 + .6, 3.2, 1.7, 3, GR, W, { over: .2 }); k.box(-.8, .8, y + .1, y + 2.6, .08, .14, 0x2f3b34); }] }),
  // Scholar Circle
  ...[[-5246, 3929], [-5205, 3960], [-5114, 3967], [-5167, 3986], [-5105, 4044], [-5180, 4059], [-5240, 4043], [-5139, 4132]].map((p, i) => sch(p, i)),
  // Marcom Street
  ...[[-4725, 1173], [-4570, 1127], [-4725, 1245], [-4679, 1102], [-4531, 1086], [-4500, 1125], [-4690, 1279], [-4721, 1101], [-4626, 1209], [-4533, 1217], [-4637, 1133], [-4651, 1259]].map(mar),
  ...[[-4791, 1098], [-4834, 1097]].map((p) => chim(p, 2, 0xc6ccc9, 0x5f666a, { fh: 3.05, hip: 1, rise: 3, ch: 0, p: 'wbsbw', st: 3.4, ft: 0x8a8378 })),
  chim([-4550, 976], 2, BB, 0x5f5a55, { m: M.brick, ch: 0, st: 3.6, p: 'wwbw', wc: 0xe9e0c8 }),
  // Hunters Creek: Kayla, Murad and Sterlingworth courts, and the white rows on Kaplan Drive
  ...[[-4695, 1443], [-4524, 1486], [-4705, 1402], [-4591, 1585], [-4521, 1423], [-4587, 1459], [-4694, 1478], [-4576, 1407], [-4644, 1420], [-4645, 1469]].map((p, i) => row(p, i)), town([-4678, 1609], 2, 0xe6e9ea, 0x7d8387, { cs: [0xe6e9ea], st: 6, gab: 1, rise: 2.4 }),
];
export const NOPARK = [];
export const CLEAR = [];
export const ROWS = [];
export const EXTRAS = [playset(-4869, 1249, .3)];
