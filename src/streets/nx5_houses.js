// Large houses in the trees on Marlowe Road, Alamance Drive, Canterbury Road and Fairview Road: painted brick, long dormered roofs, slate hips, brick capes and three flat-roofed modern houses.
import { M, W, K, SL, BR, bld, wins, dr, side, band, only, skirt, flat, OFF, manor, porch, dormf, low, roll } from './nx5_parts.js';
export const CFG = OFF('Marlowe, Alamance and Canterbury (nx5)');
const WB = 0xf0ede4, GN = 0x7f8a80, SG = 0x6b7075, B = { m: M.brick };
// story-and-a-half house: low walls, tall roof with dormers over every long wall
const cape = (at, c, rc, o = {}) => bld(at, o.h ?? 3.5, c, { m: o.m ?? M.brick, r: { c: rc, rise: o.rise ?? 4, hip: o.hip ?? 1, m: M.shingle, over: .5, wc: W }, all: [skirt(o.f ?? 0x7d4a3a), only(4, flat(3, 1, { st: 3.2, w: 1.15, h: 1.7, y: .75, sh: o.sh })), only(11, (k, q) => dormf(Math.max(2, Math.round(q.L / 6)), o.dc ?? W, rc, { y: .55, z: -.9 })(k, q))], extra: (k, e) => { k.at(at[0] + 2, at[1] + 2, .4); k.box(-.55, .55, e.top, e.top + (o.rise ?? 4) + 1.2, -.4, .4, o.ch ?? 0x8d5442, M.brick); } }, { F: [porch(.5, 1.8, o.pf)] });
// modern house: stacked flat roofs with deep pale edges, tall panes, one wood panel
const modern = (at, h, c, edge = 0xf4f3ee) => bld(at, h, c, { m: M.stucco, rc: 0xf1f1ed, par: .1, hvac: 1, all: [skirt(0xa39a88, M.stone, .3), (k, q) => k.box(q.X(0) - .5, q.X(1) + .5, q.top - .1, q.top + .3, 0, .8, edge), only(4.5, (k, q) => { const n = Math.max(1, Math.round(q.L / 5)); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), w = Math.min(1.7, q.L / n * .36); k.box(u - w - .08, u + w + .08, q.base + .3, q.top - .5, 0, .08, 0x2b2e33); k.glass(u - w, u + w, q.base + .4, q.top - .6, .1, 'win', q.base); k.box(u - .04, u + .04, q.base + .4, q.top - .6, .1, .14, 0x2b2e33); if (h > 5) k.box(u - w, u + w, q.base + 2.9, q.base + 3.2, .1, .14, 0x2b2e33); } })] }, { F: [(k, q) => { const u = q.X(.5); k.box(u - 1.6, u + 1.6, q.base - .4, q.top - .15, .05, .2, 0x9b7247, M.wood); k.box(u - .55, u + .55, q.base, q.base + 2.4, .2, .25, 0x2b2e33); }] });
export const SPOTS = [
  // Marlowe Road
  manor([-359, -4246], 2, WB, GN, { m: M.brick, sh: 0x3f4a44, rise: 3.2 }), manor([-451, -4099], 2, BR, SG, { m: M.brick, sh: 0x25282b, rise: 3.6 }), cape([-316, -4187], WB, SG, { sh: 0x3f4a44 }), manor([-473, -4065], 2, 0xdcd3c0, 0x857668, { m: M.stucco }), manor([-365, -4044], 2, WB, SL, { sh: 0x25282b }), manor([-282, -3987], 2, BR, 0x74797d, { m: M.brick, rise: 4, sh: 0xeceae4 }), cape([-440, -3964], BR, 0x5f5a55, { sh: 0x2f3b34 }), manor([-397, -3957], 2, WB, GN, { m: M.brick }), manor([-431, -3881], 2, 0xc9c1ae, SL, { m: M.stucco, rise: 3.6 }),
  // Alamance Drive
  manor([-1924, -4409], 2, WB, SL, { m: M.stucco, rise: 4 }), manor([-1972, -4445], 2, BR, SG, { m: M.brick, rise: 4 }), manor([-2168, -4495], 2, 0xd9ccb2, 0x857668, { m: M.stucco, rise: 3.6 }), manor([-2138, -4472], 2, BR, SG, { m: M.brick, rise: 3.4, sh: 0xeceae4 }), manor([-2107, -4468], 2, WB, 0x9aa0a2, { m: M.brick, rise: 4.4, ch: WB }), modern([-2027, -4271], 7, 0xd8d3c6, 0x4a4e53),
  manor([-2109, -4224], 2, 0xb39a7c, 0x83786c, { m: M.brick, rise: 3.6 }), manor([-2215, -4282], 1, 0xdcd3c0, SG, { m: M.stucco, rise: 3 }), manor([-2189, -4200], 2, 0xb8a285, 0x7d756c, { m: M.brick, rise: 3.6 }), manor([-2157, -4205], 2, WB, SG, { m: M.brick, sh: 0x3f4a44 }),
  // Fairview Road
  manor([-2190, -2380], 2, BR, SL, { m: M.brick }), cape([-2079, -2259], WB, SG, { m: M.lap, sh: 0x25282b }), cape([-1859, -2257], 0x984c3a, 0x5a5754, { hip: 0, rise: 4.6, h: 3.6 }),
  // white house with two-story porch columns
  bld([-1822, -2176], 6.15, WB, { m: M.lap, r: { c: SL, rise: 3.2, hip: 1, m: M.shingle, over: .5 }, all: [skirt(0x9a5a48), only(4.4, flat(3, 2, { st: 3.3, w: 1.05, h: 1.55, y: .75, sh: 0x2f3b34 }))] }, [[side(-1822.1, -2185.1, 24, -1.65), (k, q) => { k.box(-4, 4, q.g(0, 2) - .5, q.base + .1, 0, 2.6, 0xb9a99a); k.box(-4.2, 4.2, q.top - .35, q.top + .1, 0, 2.8, W); for (let i = 0; i < 4; i++) k.cyl(-3.6 + i * 2.4, q.base + .1, 2.25, .24, .2, q.top - .4 - q.base, W, 8); k.gable(0, q.top + .1, 8.4, 4, 1.7, 2.8, SL, W, { over: .25 }); }, dr(.5, 0x2f3b34)]]),
  // Canterbury Road
  manor([-2212, -2583], 2, WB, SL, { m: M.brick, sh: 0x3f4a44 }), modern([-2363, -2602], 6.6, 0xb8b2a4), cape([-2231, -2547], BR, SG, { sh: 0x25282b }), manor([-2548, -2236], 2, 0x984c3a, SG, { m: M.brick, rise: 3.8, sh: 0xeceae4 }), modern([-2657, -1958], 4.4, 0x9b9d9c), manor([-2729, -1940], 2, 0xc4b195, 0x7d756c, { m: M.brick, rise: 3.6 }),
  manor([-2710, -1657], 1, 0xe8dfca, 0x74665a, { m: M.stucco, rise: 4.6, hip: 0, ch: 0xe8dfca }),
];
export const NOPARK = [];
export const CLEAR = [[-370, -4222, 8], [-342, -4175, 7], [-338, -4040, 8], [-308, -3987, 7], [-372, -3955, 7], [-2090, -4452, 8], [-2085, -4460, 8], [-2116, -4240, 7], [-2190, -4226, 7], [-2157, -4227, 7], [-2090, -2235, 7], [-1822, -2194, 8], [-1812, -2196, 7], [-1853, -2238, 7], [-2226, -2598, 7], [-2246, -2551, 7], [-2565, -2243, 7], [-2676, -1957, 7], [-2714, -1932, 6], [-2684, -1654, 7]];
export const ROWS = [];
export const EXTRAS = [];
