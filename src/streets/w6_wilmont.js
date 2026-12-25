// Houses on Dixie Trail, Clark, Everett and Brooks Avenues above Hillsborough: the white cottage behind its pickets, the mint green one, brick capes, stone and bungalow fronts. Matched to street photos.
import { OFF } from './nx5_parts.js'; import { hm } from './w6_parts.js';
export const CFG = OFF('Wilmont and Bagwell (w6)');
export const SPOTS = [
  hm([-3014, -294], [-3002.8, -291.9, 0.03, 11.9], { s: 'cape', c: 'rb', rc: 'g', d: 'g1', dx: .28, dr: .2, g: [[-.24, .46, 'vent', .8]], p: { a: .02, b: .4, post: 'sq' }, ch: 'C.1' }),
  hm([-3009, -313], [-3001.5, -312.8, 0.06, 11.3], { s: 'ran', c: 'rb', rc: 'g', dr: -.1, sh: 0, p: { a: -.5, b: .2, post: 'sq' }, ch: '' }),
  hm([-3207, -296], [-3213.2, -295.9, -3.11, 10.0], { s: 'cape', c: 'w', rc: 'l', d: '', dr: -.05, pitch: .7, n: 3, dc: 0x9c2f33, p: { a: -.5, b: .1, post: 'sq', g: [.3, .36, 1, 'one'] }, ch: 'L', cc: 'rb', fen: 'p' }),
  hm([-3208, -280], [-3213.3, -280.1, -3.10, 9.9], { s: 'cape', c: 'w', rc: 'g', r: 'hip', d: '', pitch: .9, n: 3, p: { a: 0, b: .5, post: 'sq' }, ch: '' }),
  hm([-3210, -265], [-3214.2, -265.2, -3.13, 9.4], { s: 'cft', c: 'w6m', rc: 'g', n: 2, pr: 0, sh: 0, orn: 'vent', e: 'hood', p: 0, aw: 0xf3f1ea, ch: '' }),
  hm([-3208, -250], [-3208.2, -244.9, 1.59, 2.7], { s: 'cft', c: 'w6t', rc: 'g', n: 2, pr: 0, orn: 'one', dr: .1, p: { post: 'sq', rise: .25 }, ch: 'F-.3', cc: 'wb' }),
  hm([-3206, -309], [-3212.5, -309.6, -3.12, 10.4], { s: 'cft', c: 'w', rc: 'l', n: 2, pr: 0, sh: 1, orn: 'vent', p: { a: -.1, b: .5, post: 'sq' }, ch: 'L', fen: 'p' }),
  hm([-3206, -324], [-3211.5, -324.5, -3.12, 11.0], { s: 'cape', c: 'cr', rc: 'g', d: '', n: 3, g: [[.24, .4, 'vent', .8]], e: 'hood', ch: 'L' }),
  hm([-3007, -331], [-3007.2, -332.7, -1.55, 10.4], { s: 'cape', c: 'w', rc: 'g', d: '', g: [[-.24, .4, 'vent', .8]], p: { a: 0, b: .5, post: 'sq' }, ch: 'R', cc: 'rb' }),
  hm([-3015, -252], [-3014.9, -247.2, 1.61, 9.5], { s: 'cape', c: 'wb', rc: 'k', d: 'g2', dr: .16, p: { a: .02, b: .34, post: 'sq' }, sh: 0, ch: '', fen: 'b' }),
  hm([-3015, -370], [-3015.2, -362.8, 1.60, 10.6], { s: 'cape', c: 'rb', rc: 'k', d: 'g3', e: 'pil', ch: 'L', dc: 0x2f3b34 }),
  hm([-3018, -215], [-3018.0, -220.7, -1.57, 8.4], { s: 'col', c: 'db', rc: 'k', n: 4, sh: 0, e: 'ped', ch: 'L' }),
  hm([-3257, -272], [-3256.8, -277.9, -1.54, 2.8], { s: 'dut', c: 'tp', rc: 'b', p: { post: 'sq' }, e: 0, ch: 'R' }),
  hm([-3368, -263], [-3368.2, -266.3, -1.37, 15.5], { s: 'col', c: 'rb', rc: 'k', n: 4, dr: -.1, e: 'hood', ch: 'R' }),
  hm([-3346, -264], [-3344.7, -268.5, -1.31, 13.4], { s: 'cape', c: 'rb', rc: 'k', d: 'g2', dr: .1, e: 'pil', ch: 'F-.22' }),
  hm([-3260, -101], [-3252.4, -101.0, 0.05, 5.6], { s: 'tud', c: 'st', rc: 'g', ch: 'F.2', sh: 0 }),
  hm([-3260, -87], [-3254.3, -87.1, 0.03, 7.2], { s: 'sq', c: 'st', c2: 'w', rc: 'g', p: { post: 'stone', pb: 'st' }, d: '' }),
  hm([-3207, -489], [-3210.1, -485.1, 1.59, 9.5], { s: 'cape', c: 'rb', rc: 'b', d: 'g2', e: 'hood', ch: 'C.1', fen: 'h' }),
  hm([-3450, -216], [-3453.6, -217.8, -2.78, 14.8], { s: 'geo', c: 'ob', rc: 'k', n: 4, e: 'fan', sh: 0, ch: 'L' }),
  hm([-3219, -30], [-3221.1, -29.8, -3.11, 11.0], { s: 'cft', c: 'cr', rc: 'g', orn: 'vent', dr: 0, p: { post: 'sq' }, ch: 'R', cc: 'rb', fen: 's' }),
  hm([-3422, -282], [-3422.6, -288.2, -1.22, 10.2], { s: 'sq', c: 'db', rc: 'k', d: '', p: { a: -.4, b: .4, post: 'sq' }, ch: 'L' }),
  hm([-3217, -58], [-3222.4, -57.9, -3.10, 8.4], { s: 'col', c: 'rb', rc: 'g', n: 4, p: { a: -.5, b: .1, post: 'sq' }, sh: 0, ch: 'R', fen: 's' }),
  hm([-3259, -147], [-3249.0, -146.4, 0.04, 3.8], { s: 'bun', c: 'g', rc: 'b', d: 'g1', p: { eng: 1, post: 'brick' }, ch: 'L' }),
  hm([-3257, -176], [-3248.9, -176.1, 0.02, 4.8], { s: 'cape', c: 'w6s', rc: 'g', d: '', n: 3, g: [[.2, .44, 'one', .5]], p: { a: -.5, b: -.05, post: 'sq' }, sh: 0, ch: 'F-.08', cc: 'rb', fen: 'h' }),
  hm([-3257, -162], [-3249.1, -161.4, 0.03, 4.4], { s: 'bun', c: 'w', rc: 'g', d: 's.4', ch: 'R', fen: 'p' }),
  hm([-3261, -52], [-3254.2, -53.2, 0.05, 6.5], { s: 'cft', c: 'tp', rc: 'g', orn: 'truss', ch: '' }),
  hm([-3264, -509], [-3261.1, -510.2, -0.01, 10.9], { s: 'col', c: 'w', rc: 'g', n: 4, e: 'ped', ch: 'LR' }),
  hm([-3256, -225], [-3247.0, -225.1, 0.04, 4.6], { s: 'bun', c: 'gg', rc: 'g', d: 'g1', ch: 'L' }),
];
export const NOPARK = [];
export const CLEAR = [];
export const ROWS = [];
export const EXTRAS = [];
