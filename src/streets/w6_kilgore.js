// Houses on Gardner Street and Bedford Avenue, by the Rose Garden: brick colonials, the bright blue cottage, the white gambrel, the tall white gable with its bay. Matched to street photos.
import { OFF } from './nx5_parts.js'; import { hm } from './w6_parts.js';
export const CFG = OFF('Kilgore, Oakview and Fairmont (w6)');
export const SPOTS = [
  hm([-2703, -358], [-2703.3, -352.5, 1.60, 10.8], { s: 'col', c: 'w6r', rc: 'k', fl: 3, n: 4, sh: 0, r: 'hip', pitch: .16, e: 'none', ch: '' }),
  hm([-2616, -444], [-2616.6, -436.6, 1.59, 11.0], { s: 'cape', c: 'cr', rc: 'g', d: '', dr: .02, g: [[.06, .24, 'vent', .8]], sh: 0, pr: 1, n: 3, e: 'none', ch: '' }),
  hm([-2565, -446], [-2567.1, -445.5, 1.57, 20.0], { s: 'cape', c: 'w6b', rc: 'l', d: '', n: 3, pitch: .7, dr: 0, g: [[.3, .4, 'vent', .5]], e: 'none', ch: 'C-.1' }),
  hm([-2547, -447], [-2547.3, -436.3, 1.57, 10.9], { s: 'cft', c: 'w', rc: 'k', fl: 2, sh: 0, orn: 'vent', p: { post: 'sq' }, ch: '' }),
  hm([-2696, -454], [-2700.1, -458.3, -2.32, 10.7], { s: 'col', c: 'cr', rc: 'g', r: 'front', n: 3, dr: -.32, sh: 0x4b5a62, orn: 'vent', e: 'ped', dc: 0x2f5348, ch: '' }),
  hm([-2669, -479], [-2672.4, -482.3, -2.33, 9.1], { s: 'geo', c: 'db', rc: 'b', n: 2, sh: 0, dr: 0, pitch: .4, e: 'pil', dc: 0x5a2f28, ch: 'C0', bw: [] }),
  hm([-2681, -468], [-2684.4, -471.6, -2.30, 9.4], { s: 'col', c: 'rb', rc: 'k', n: 2, sh: 0x5d7488, dr: .12, pitch: .5, e: 'ped', ch: '' }),
  hm([-2418, -397], [-2417.4, -404.0, -1.54, 7.2], { s: 'cape', c: 'w', rc: 'k', d: '', n: 3, g: [[-.28, .4, 'vent', .8]], sh: 0x4b5a62, e: 'hood', ch: 'R', cc: 'db' }),
  hm([-2710, -443], [-2716.6, -443.3, -3.14, 9.7], { s: 'cft', c: 'bb', c2: 'ts', fl: 2, rc: 'b', pr: 1, orn: 'vent', p: 0, e: 'arch', ch: '' }),
  hm([-2527, -398], [-2526.8, -402.8, -1.55, 9.2], { s: 'cft', c: 'w', rc: 'g', sh: 0, orn: 'vent', p: { post: 'sq' }, ch: '' }),
  hm([-2712, -407], [-2717.1, -407.0, -3.13, 10.6], { s: 'dut', c: 'w', rc: 'g', n: 3, sh: 1, e: 'arch', ch: '', dc: 0x5a2f28, fl: 1 }),
  hm([-2662, -567], [-2658.2, -565.1, 0.53, 11.0], { s: 'ran', c: 'w', rc: 'g', r: 'side', sh: 0, g: [[-.3, .3, 'oval', .8], [.32, .3, 'oval', .8]], gg: 'sl', p: { a: -.08, b: .14, post: 'sq' }, ch: '' }),
  hm([-2600, -441], [-2600.5, -436.4, 1.61, 10.7], { s: 'cape', c: 'ob', rc: 'g', d: '', n: 3, pitch: .55, sh: 1, dr: -.05, e: 'none', dc: 0xe8e6de, g: [[.28, .4, 'vent', .5]], ch: 'C-.1' }),
  hm([-2501, -115], [-2502.9, -101.8, 1.84, 8.9], { s: 'bun', c: 'db', rc: 'g', r: 'hip', d: 'g1', dg: 'cr', dr: 0, p: { post: 'brick' }, sh: 0, ch: '', stc: 0xb9b09c }),
  hm([-2485, -230], [-2492.2, -230.0, -3.11, 10.7], { s: 'col', c: 'rb', rc: 'g', r: 'front', n: 3, sh: 0, orn: 'vent', e: 'hood', ch: '', fen: 'w' }),
  hm([-2579, -386], [-2583.6, -388.4, -1.57, 24.0], { s: 'ran', c: 'wb', rc: 'k', r: 'side', sh: 0, ch: '' }),
  hm([-2582, -442], [-2582.7, -435.0, 1.60, 9.4], { s: 'ran', c: 'wb', rc: 'k', r: 'hip', n: 2, pitch: .3, dr: 0, e: 'hood', dc: 0x23272a, ch: '' }),
  hm([-2714, -494], [-2710.3, -491.3, 0.82, 10.5], { s: 'cape', c: 'w', rc: 'l', d: '', n: 3, dr: .05, g: [[-.27, .44, 'vent', .9]], gg: 'rb', p: { a: 0, b: .3, post: 'sq' }, ch: '' }),
  hm([-2542, -400], [-2541.7, -407.2, -1.57, 4.8], { s: 'cft', c: 'w', rc: 'g', sh: 0x3f7a62, orn: 'vent', p: { a: -.1, b: .5, post: 'sq' }, ch: '' }),
  hm([-2711, -389], [-2716.6, -389.6, -3.08, 11.6], { s: 'col', c: 'gs', rc: 'k', n: 2, sh: 0, dr: -.3, g: [[-.3, .36, 'one', .8, 3.2]], e: 'hood', dc: 0x3a3e42, ch: '', fen: 'p', fa: 0 }),
  hm([-2433, -394], [-2432.8, -401.9, -1.56, 9.5], { s: 'col', c: 'tp', c2: 'w', rc: 'g', n: 2, sh: 1, dr: -.2, e: 'none', ch: '', fen: 'h' }),
  hm([-2959, -411], [-2967.4, -410.8, -3.13, 5.7], { s: 'cape', c: 'tn', rc: 'g', d: '', n: 4, sh: 0, pitch: .9, p: { post: 'sq', eng: 1 }, ch: '', fen: 'h' }),
  hm([-2758, -408], [-2750.2, -408.3, 0.02, 10.5], { s: 'tud', c: 'w', rc: 'g', fl: 2, r: 'front', g: 0, dr: .32, sh: 0, bw: [-.08], pitch: 1.2, e: 'arch', ch: 'L', fen: 's' }),
  hm([-2769, -23], [-2766.4, -20.9, 0.37, 11.4], { s: 'sq', c: 'rb', rc: 'k', d: '', p: { post: 'brick' }, ch: 'R' }),
];
export const NOPARK = [];
export const CLEAR = [];
export const ROWS = [];
export const EXTRAS = [];
