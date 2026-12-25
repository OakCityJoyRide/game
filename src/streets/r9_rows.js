// Townhouse rows: Fallon Grove on Wake Forest Road's west side.
import { M, W, K, OFF, N, S, EA, WE, row } from './r9_parts.js';
export const CFG = OFF('Townhouse rows (r9)'); export const ROWS = [], EXTRAS = [];
// ---- Fallon Grove, 2014: three floors to the street in green, blue and gray boards with white battens, brick or stone at the foot, garages on the lane
const BK = 0x86584a, STN = 0xa08c78, SG = 0x84938a, DG = 0x727d74, BL = 0x76818f, GB = 0xa5adb0, GG = 0xb4ad9b, TP = 0xb7a99a, YL = 0xe0cda0, RF = 0x6f665f;
const two = [[.5, 1, 2.1, 1.7, 2], [.5, 3.9, 2.1, 1.7, 2]], up3 = [[.5, 3.8, 2.3, 1.75, 3], [.5, 6.8, 2.3, 1.6, 3]], bg = [BK, M.brick, 2.9];
const FG = { h: 9, c: GG, rc: RF, rise: 3.6, foot: [BK, M.brick, .5], end: [[.3, 1, 1.1, 1.6], [.7, 1, 1.1, 1.6], [.3, 4, 1.1, 1.6], [.68, 4, 1.1, 1.6], [.5, 6.9, 1.1, 1.5]], U: {
  a: { z: .7, c: DG, m: M.batten, top: 'g', rise: 2.6, vent: 1, base: bg, w: [[.32, .8, 2, 1.7, 2], ...up3], door: { x: .76, w: 2, c: 0x2f3a44 } },
  b: { z: .15, c: BL, base: [BL, M.lap, 2.9], w: [[.27, .8, 1.9, 1.7, 2], ...up3], grid: [2.95, 8.8, [.02, .24, .76, .98], [5.75, 6.5]], door: { x: .73, w: 2.4, c: 0x7a2f28 } },
  c: { z: .8, c: GG, m: M.stucco, top: 'g', rise: 2.4, base: bg, w: [[.62, .8, 2.3, 1.7, 3], [.5, 3.8, 3, 1.75, 3], [.5, 6.8, 3, 1.6, 3]], grid: [2.95, 8.9, [.02, .2, .5, .8, .98], [3.55, 5.8, 6.55]], door: { x: .22, w: 1.8, p: 0, st: 1, c: 0x3a3d42 } },
  s: { z: .05, c: 0x9fae9b, base: [STN, M.stone, 3.1], w: [[.5, 3.9, 1.1, 1.7, 1]], h: 6.4, rise: 0, top: 'e', door: { x: .5, w: 2.6, p: 0, c: 0x2b2e33 } },
  g: { z: .6, c: GB, m: M.batten, top: 'g', rise: 2.8, vent: 1, base: bg, w: [[.3, .8, 2.1, 1.7, 2], ...up3], door: { x: .75, w: 2.2, c: 0x24272c, p: 'g', rise: .8 } },
  v: { z: .6, c: 0x7c8276, m: M.batten, top: 'g', rise: 2.4, h: 6.6, base: [BK, M.brick, 2.7], w: [[.5, 1.7, 2, .7, 3, { r: 1 }], [.5, 3.6, 2, 1.8, 2, { sh: 0x2e4152 }]] },
  G: { c: GG, w: [[.28, 3.8, 1.4, 1.6, 2], [.72, 3.8, 1.4, 1.6, 2], [.28, 6.8, 1.4, 1.5, 2], [.72, 6.8, 1.4, 1.5, 2]], gar: { w: 4.7 }, base: bg },
  H: { c: SG, w: [[.5, 3.8, 2.2, 1.6, 2], [.5, 6.8, 2.2, 1.5, 2]], gar: { w: 4.7 }, base: bg },
} };
// the low side: two floors, a garage and a brick porch to the street
const FL = { h: 6.2, c: 0xa99b85, rc: RF, rise: 4, foot: [BK, M.brick, .5], end: [[.3, .9, 1.6, 1.6, 2], [.7, .9, 1.1, 1.6], [.3, 3.8, 1.1, 1.5], [.68, 3.8, 1.1, 1.5]], U: {
  t: { z: .9, c: 0xb3a38a, m: M.batten, top: 'g', rise: 2.7, base: [BK, M.brick, 2.75], gar: { x: .34, w: 2.7 }, w: [[.36, 3.5, 2, 1.7, 2]], door: { x: .8, w: 2, c: 0x4a2f28 } },
  w: { z: .6, c: 0xe2ddd0, m: M.lap, top: 'g', rise: 2.5, base: [BK, M.brick, 2.75], gar: { x: .66, w: 2.7 }, w: [[.6, 3.5, 2.3, 1.7, 2]], door: { x: .18, w: 2, c: 0x2f3a44 } },
  s: { z: .75, c: SG, m: M.batten, top: 'g', rise: 2.7, vent: 1, base: [BK, M.brick, 2.75], gar: { x: .34, w: 2.7 }, w: [[.36, 3.5, 2, 1.7, 2]], door: { x: .8, w: 2, c: 0x4a2f28 } },
  l: { z: .5, c: 0xa8b6ba, m: M.lap, top: 'e', base: [STN, M.stone, 2.75], gar: { x: .66, w: 2.7 }, w: [[.3, 3.6, 1.2, 1.5, 1], [.7, 3.6, 1.2, 1.5, 1]], door: { x: .2, w: 2, c: 0x7a2f28 } },
  R: { c: 0xb9ae9a, w: [[.25, .5, 1.8, 2, 2, { r: 1 }], [.72, .9, 1.4, 1.5, 2], [.3, 3.6, 1.2, 1.5], [.7, 3.6, 1.2, 1.5]] }, Q: { c: 0xa3aba6, w: [[.25, .9, 1.4, 1.5, 2], [.72, .5, 1.8, 2, 2, { r: 1 }], [.5, 3.6, 2, 1.5, 2]] },
} };
const NW = -2.6, SE = .54;
export const SPOTS = [
  ...[[[776, -2640], SE, 'vgabcsa', TP], [[747, -2601], SE, 'vbcsab', YL], [[721, -2550], SE, 'gabcsav', TP], [[700, -2510], SE, 'vcbsag', YL], [[712, -2612], NW, 'vbagv', TP], [[728, -2643], NW, 'vabv', GB], [[749, -2665], NW, 'vgcv', TP], [[691, -2565], NW, 'gbcsabv', YL], [[670, -2525], NW, 'vabcg', GB]].map(([p, a, s, ec]) => row(p, a, FG, s, [...s].map((_, i) => 'GH'[i & 1]).join(''), { ec })),
  ...[[[779, -2584], NW, 'twslts'], [[760, -2542], NW, 'swtlst'], [[742, -2504], NW, 'tslwst'], [[821, -2598], SE, 'wtslwt'], [[663, -2478], -.6, 'swtls']].map(([p, a, s], i) => row(p, a, FL, s, [...s].map((_, j) => 'RQ'[j & 1]).join(''), { ec: [0xb9ae9a, 0xd9d4c6, 0xa3aba6][i % 3] })),
];
