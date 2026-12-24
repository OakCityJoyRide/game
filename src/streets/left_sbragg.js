// East Bragg Street and the homes on Branch Street. Homes with a street photo are matched to it; the rest follow the city's record of year, size and wall. No names, no house numbers.
import { home, street } from './house_parts.js';
import { door2, gdoor, panel, patio, both } from './left_sparts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Bragg Street', [1,0], [160,1470], [
  home([182,2747], [182, 2743, -1.59, 41], { s: 'cape', c: 'w', rc: 'g', d: '', n: 5, sh: 0, e: 'hood', ch: 'L', pitch: .5 }),
  home([208,2714], [207, 2709, -1.59, 6.4], { s: 'cape', c: 'db', rc: 'k', d: '', r: 'front', n: 2, sh: 0, e: 'none', ch: '', yd: 0, fy: .1, x: gdoor(-.18, 2.6, 0x8f9498), dr: .36, pitch: .5 }),
  home([458,2709], [458, 2705, -1.49, 13.9], { s: 'cape', c: 'cr', rc: 'b', d: '', n: 2, sh: 0, e: 'hood', ch: '', pitch: .5 }),
  home([473,2700], [473, 2693, -1.55, 1], { s: 'bun', c: 'rb', rc: 'k', d: 'g1', p: { eng: 1, post: 'brick' }, ch: 'R' }),
  home([496,2701], [496, 2695, -1.52, 1.9], { s: 'cft', c: 'Spb', rc: 'm', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'tn' }, ch: 'C.1', pitch: .85, yd: 0 }),
  home([505,2701], [505, 2695, -1.56, 2.2], { s: 'cft', c: 'y', rc: 'g', orn: 'one', n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq' }, ch: 'C.1', pitch: .85, yd: 0 }),
  home([514,2701], [514, 2695, -1.54, 1.4], { s: 'cft', fl: 2, c: 'Sgb', rc: 'd', t: 0x2b2e33, orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq', rail: 0 }, ch: '', pitch: .95, dc: 0x8a5a34, sb: 1, sun: 0 }),
  home([201,2679], [200, 2686, 1.62, 1], { s: 'bun', c: 'g', rc: 'k', d: '', p: { eng: 1, post: 'sq' }, t: 0x4a4038, fy: 1.2, ch: 'C.2', sb: 1, sun: 0 }),
  home([290,2660], [289, 2665, 1.6, 3.9], { s: 'cft', c: 'w', rc: 'Ssg', orn: 'one', n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: .7 }),
  home([314,2659], [314, 2668, 1.61, 2], { s: 'cft', c: 'w', rc: 'Srd', orn: 'oval', n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq', rail: 0 }, ch: '', pitch: .7, dc: 0x5a3a28 }),
  home([323,2659], [323, 2669, 1.61, 1.5], { s: 'cft', c: 'cr', rc: 'Stn', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq' }, t: 0x5a4030, ch: '', pitch: .75, sb: 1, sun: 0 }),
  home([434,2667], [436, 2673, 1.6, 2.1], { s: 'col', c: 'Swb', rc: 'k', n: 3, sh: 0, t: 0x2b2e33, g: [[-.23, .46, 0, .5]], p: { a: 0, b: .5, post: 'sq', rail: 0 }, ch: '', sb: 1, sun: 0 }),
  home([449,2663], [447, 2670, 1.61, 4.7], { s: 'cape', c: 'Smi', rc: 'b', d: '', n: 3, sh: 0, p: { a: -.28, b: .28, post: 'sq', g: [0, 1, 1.2, 0] }, t: 0x6a4a34, ch: '', pitch: .5 }),
  home([462,2667], [461, 2675, 1.63, 0.3], { s: 'cft', fl: 2, c: 'Sbg', rc: 'k', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: 1 }),
  home([473,2667], [473, 2674, 1.59, 1.7], { s: 'cft', c: 'w', rc: 'Sbr', orn: 'oval', n: 2, p: { a: -.4, b: .4, post: 'brick', pb: 'rb' }, aw: 0xf3f2ea, ch: '', pitch: .5 }),
  home([486,2668], [486, 2673, 1.63, 3.2], { s: 'cft', fl: 2, c: 'Swb', rc: 'd', t: 0x2b2e33, orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq', rail: 0 }, ch: '', pitch: 1, dc: 0x33445c, sb: 1, sun: 0, yd: 0 }),
  home([498,2669], [498, 2674, 1.57, 2.9], { s: 'cft', fl: 2, c: 'Sbb', rc: 'k', t: 0xf3f2ea, orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq' }, ch: '', pitch: 1, dc: 0xd8a83a }),
  home([1445,2691], [1445, 2696, 1.54, 15.1], { s: 'col', c: 'g', rc: 'k', n: 3, sh: 0x5a2c30, p: { a: -.5, b: .5, post: 'sq', rail: 0, rise: .5 }, ch: '', pitch: .75 }),
]);
export const BRANCH = street('Branch Street', [1,0], [430,530], [
  home([477,2837], [477, 2830, -1.54, 2.6], { s: 'cft', c: 'cr', rc: 'k', orn: 0, n: 2, pr: 0, p: { a: -.5, b: 0, post: 'sq' }, dr: -.2, dc: 0xf0eee6, t: 0x4a4038, ch: '', pitch: .75, sb: 1, sun: 0 }),
  home([507,2835], [507, 2829, -1.52, 0.8], { s: 'col', c: 'Sdr', c2: 'Sdr', rc: 'b', n: 4, sh: 0, e: 'hood', dr: -.13, ch: '', pitch: .5, x: both(door2(.13, 0x2b2f33), panel(-.5, .5, 5.5, 6.2, 0xe9dfc2)), yd: 0 }),
  home([456,2797], [458, 2805, 1.6, 6.3], { s: 'cft', c: 'cr', rc: 'm', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'tn' }, ch: 'C.1', pitch: .85 }),
  home([468,2793], [468, 2800, 1.62, 10.8], { s: 'ran', c: 'bb', rc: 'k', d: '', n: 3, sh: 0, ch: 'R', r: 'hip', e: 'none', x: patio(-.2, .2, 2, 0xf4f3ee, 2), dc: 0x5a3a28 }),
  home([481,2792], [480, 2798, 1.61, 14, 479.2, 1], { s: 'cape', c: 'Sbg', rc: 'g', d: '', n: 4, sh: 1, ch: 'C.2', pitch: .5, e: 'flat', bl: 0, dc: 0xd8a83a, y: 's' }),
]);
