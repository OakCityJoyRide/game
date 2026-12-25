// Wake Forest Road and the streets around Mordecai and Mimosa.
// Homes seen in a street photo are matched to it; the rest are picked from the kit by age, size and wall. No names, no house numbers.
import { oak, oaks } from './oakwood_parts.js';
import { gar } from './left_e_parts.js';
import { house, office, door } from './village_parts.js';
import { M, W, w, over, coping, floors } from '../street_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = oaks('Wake Forest Road', [0,1], [-440,-65], [
  oak([738,-327], [729, -327, -3.09, 14.6], { s: 'cft', c: 'pe', rc: 'k', orn: 'vent', p: { post: 'sq', n: 2 }, ch: '', dc: 0xe8e4da }),
  oak([732,-311], [724, -311, -3.1, 16.5, -315.7, 0.98], { s: 'sq', c: 'g', rc: 'g', d: 'h1', p: { post: 'brick' }, ch: 'LR', y: 'h' }),
  house([739,-258], [708, -281, -2.68], 0x7a4637, { h: 7, m: M.brick, st: 0, r: { c: 0x5d5650, rise: 2.6, wc: 0x7a4637 }, base: 0, up: [{ y: .8, w: .8, h: 4.8, n: 4, k: 'lobby', f: 0x2b2724 }], bay(k, b) { k.box(b.u0 - 5, b.u1 + 2, b.y + 2.9, b.y + 3.35, 0, 3.4, 0xe9e4d6); for (const u of [b.u0 - 4.6, b.um, b.u1 + 1.6]) k.box(u - .35, u + .35, b.y - 1, b.y + 2.9, 2.6, 3.3, 0x7a4637, M.brick); k.sign(b.um, b.y + 6.1, Math.min(b.w - .6, 9), 1.1, w(['The Salvation Army', 'Worship & Community Center'], { font: 'sans' }), .12); } }),
  oak([636,-156], [630, -161, -2.44, 5, -170.2, 0.77], { s: 'tri', c: 'bkk', rc: 'g', n: 5, g: [[0, .3, 'one', 0]], p: { a: -.14, b: .14, post: 'sq', g: [0, 1, 1.2, 0] }, ch: 'LR', y: 'b' }),
  oak([615,-137], [609, -142, -2.45, 4.4], { s: 'bun', c: 'sl', rc: 'g', d: 'g1', dw: 3.2, p: { eng: 1, post: 'sq' } }),
  oak([607,-127], [601, -132, -2.43, 5.8], { s: 'tri', c: 'g', rc: 'b', n: 4, g: [[0, .5, 'half', 0]], p: { a: -.5, b: .5, post: 'sq' }, dc: 0x9c2f2a }),
  oak([633,-122], [630, -126, -2.45, 29.5], { s: 'cape', c: 'cr', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  oak([596,-120], [591, -125, -2.44, 1.4, -130.9, 0.8], { s: 'tri', c: 'cr', rc: 'g', g: [[0, .42, 'half', 0]], p: { a: -.5, b: .5, post: 'sq' }, y: 'k' }),
  oak([587,-108], [582, -111, -2.3, 4.4], { s: 'tri2', c: 'cr', rc: 'g', p: { a: -.5, b: .5, post: 'sq' }, ch: 'L' }),
  oak([578,-90], [571, -97, -2.41, 7.4, -108.7, 0.69], { s: 'cape', c: 'w', rc: 'k', d: 'g2', sh: 1, n: 4, p: { a: -.2, b: .2, post: 'sq', g: [0, 1, 1.3, 'vent'] }, y: 'r', stc: 0x4d6b58 }),
  oak([560,-81], [553, -87, -2.39, 2.9, -94.5, 0.73], { s: 'tri', c: 'w', rc: 'g', g: [[0, .36, 'vent', 0]], p: { a: -.12, b: .12, post: 'sq', g: [0, 1, 1.1, 0] }, y: 'h' }),
  oak([706,-423], [714, -422, 0.45, 24.9], { s: 'col', c: 'cr', rc: 'g', n: 5, sh: 1, e: 'hood', g: [[0, .36, 'vent', .9]], ch: 'LR', dr: -.3, x: (k, e) => { const u = e.U(.3); k.box(u - .5, u + .5, e.y, e.y + 2.1, e.zf, e.zf + .1, 0x2b2f33); k.box(u - .62, u + .62, e.y - 1.2, e.y, e.zf, e.zf + 1, 0x9b4a38, M.brick); k.gable(u, e.y + 2.6, 2, 1.1, .75, e.zf + .95, e.rc, W, { over: .14 }); } }),
  oak([697,-402], [704, -400, 0.48, 24.1, -386.5, 0.9], { s: 'col', c: 'ob', rc: 'k', sh: 1, y: 'h' }),
  oak([580,-171], [583, -165, 0.81, 12.3], { s: 'col', c: 'rb', rc: 'g', n: 5, sh: 1, d: 'g3', e: 'ped', ch: 'LR' }),
]);
export const CEDAR = oaks('Cedar Street', [1,0], [605,690], [
  oak([624,-397], [622, -393, 2.04, 11.5], { s: 'ran', c: 'ob', rc: 'g', r: 'side', pitch: .5, n: 7, sh: 0, p: { a: -.12, b: .12, post: 'sq', g: [0, 1, 1.1, 'vent'] }, ch: 'C.3' }),
  oak([664,-405], [663, -398, 2.03, 34.7], { s: 'cape', c: 'w', rc: 'l', d: 's.5', p: { eng: 1, post: 'sq' }, cc: 'rb', lp: 1 }),
  oak([673,-403], [671, -398, 2, 37.8], { s: 'cape', c: 'cr', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.6, { nd: 1 }), yd: 0 }),
]);
export const MORD = oaks('Mordecai Drive', [0,1], [-550,-180], [
  oak([708,-537], [705, -539, -2.72, 7.7], { s: 'cape', c: 'cr', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.0, { nd: 1 }), yd: 0 }),
  oak([650,-417], [645, -420, -2.68, 36.4], { s: 'cape', c: 'w', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 2.4, { nd: 1 }), yd: 0 }),
  oak([571,-192], [569, -194, -2.36, 37.8], { s: 'cape', c: 'g', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.2, { nd: 1 }), yd: 0 }),
]);
export const GLAS = oaks('Glascock Street', [1,0], [730,860], [
  oak([746,-344], [741, -352, -1.54, 1.6, 747.5, 1], { s: 'bun', c: 'sg', rc: 'g', d: '', g: [[0, .5, 'tri', 0]], p: { eng: 1, post: 'sq' }, y: 'p' }),
  oak([845,-341], [845, -345, -1.52, 3.9, 845.5, 1], { s: 'bun', c: 'bkk', rc: 'g', d: 'g1', p: { eng: 1, post: 'sq' }, y: 'r' }),
]);
export const BENJ = oaks('Benjamin Street', [0,1], [-355,-310], [
  oak([838,-323], [833, -324, -3.12, 10.9], { s: 'bun', c: 'g', rc: 'k', d: '', p: { eng: 1, post: 'brick' } }),
  oak([803,-341], [811, -341, 0.01, 0.6], { s: 'tri', c: 'g', rc: 'g', g: [], p: { a: -.5, b: .5, post: 'sq' }, yd: 0 }),
  oak([794,-324], [798, -324, 0.06, 6.4], { s: 'cft', c: 'cr', rc: 'k', ch: '', p: { post: 'sq', br: 0 }, orn: 'vent', fl: 2 }),
]);
export const HOLDEN = oaks('Holden Street', [1,0], [695,1005], [
  oak([709,-67], [709, -71, -1.57, 0.8], { s: 'cape', c: 'w', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.5, { nd: 1 }), yd: 0 }),
  oak([726,-68], [726, -70, -1.53, 0], { s: 'ran', c: 'ob', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 4, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0, r: 'side', pitch: .4, fy: .1 }),
  oak([966,-119], [966, -115, 1.59, 27.4], { s: 'cape', c: 'w', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.5, { nd: 1 }), yd: 0 }),
  oak([992,-116], [991, -111, 1.57, 24.9], { s: 'cape', c: 'tn', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.2, { nd: 1 }), yd: 0 }),
]);
export const SASSER = oaks('Sasser Street', [1,0], [740,1205], [
  house([777,-150], [748, -158, 3.18], 0x9a4b39, { h: 6, m: M.brick, st: 0, r: { axis: 1, c: 0x7d8083, rise: 5.4, wc: 0x9a4b39 }, base: [.5, 0xc9bfa8, M.stone], up: [], bay(k, b) { for (const s of [-1, 0, 1]) k.arch(b.um + s * 1.35, b.y + 4.7, 1.05, s ? 2.5 : 3.1, { z: .1, f: 0xe9e2d0, k: 'win' }); k.box(b.um - 2.3, b.um + 2.3, b.y + 4.3, b.y + 4.6, 0, .25, 0xd8cdb4, M.stone); k.box(b.um - 2, b.um + 2, b.y - .5, b.y + 3.7, 0, .7, 0x9a4b39, M.brick); k.poly([[b.um - 2, b.y + 3.7, .7], [b.um + 2, b.y + 3.7, .7], [b.um, b.y + 4.6, .7]], 0x9a4b39, M.brick); k.arch(b.um, b.y + .1, 2, 3.1, { z: .72, f: 0xe9e2d0, k: 'win' }); k.box(b.um - 2.2, b.um + 2.2, b.y - .9, b.y + .1, 0, 1.9, 0xc3bcae, M.concrete); for (const u of [b.u0 + .4, b.u1 - .4]) k.box(u - .4, u + .4, b.y - .8, b.y + 5.2, 0, .5, 0x9a4b39, M.brick); const t = b.y + 6 + Math.min(5.4, b.w * .38); k.box(b.um - .07, b.um + .07, t, t + 1.3, -.1, .05, 0xd8cdb4); k.box(b.um - .4, b.um + .4, t + .75, t + .9, -.1, .05, 0xd8cdb4); } }),
  oak([787,-129], [787, -132, -1.54, 42.7], { s: 'cape', c: 'cr', rc: 'g', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  oak([931,-157], [932, -160, -1.53, 8.7], { s: 'cape', c: 'w', rc: 'k', d: '', n: 3, sh: 0x3f6d9e, dc: 0x3f6d9e, e: 'none', ch: '' }),
  oak([1174,-145], [1174, -149, -1.52, 11.4, 1174.9, 1], { s: 'cape', c: 'sl', rc: 'g', d: '', n: 3, sh: 0, p: { a: -.5, b: .5, post: 'sq' }, y: 'r' }),
  oak([1189,-144], [1189, -148, -1.5, 11.8, 1190.1, 0.98], { s: 'cape', c: 'w', rc: 'g', d: '', n: 3, sh: 1, e: 'none', stc: 0x9a9a96, y: 'r' }),
  oak([804,-232], [804, -229, 1.61, 39.7], { s: 'cape', c: 'tn', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
]);
export const MIMOSA = oaks('Mimosa Street', [1,0], [580,625], [
  house([598,-219], [611, -240, -1.09], 0x96503f, { own: 1, h: 6.4, m: M.brick, st: 18, cw: 3, r: { c: 0x565b60, wc: W, rise: 3 }, up: floors(1, 3, 2, { w: 1.1, h: 1.7, n: 6, ny: 4 }), bay(k, b) { const y = b.y + .2; k.box(b.um - 3, b.um + 3, b.y - .9, y, 0, 2.5, 0xc3bcae, M.concrete); door(k, b.um, y, 0x2b2f33, { d: .8 }); for (const u of [-2.7, -1, 1, 2.7]) k.cyl(b.um + u, y, 2.2, .2, .17, 5.7, W, 8); k.box(b.um - 3, b.um + 3, y + 5.7, y + 6.2, 0, 2.5, W); k.gable(b.um, y + 6.2, 6, 5, 1.5, 2.5, 0x565b60, W, { over: .2 }); k.sign(b.um, y + 5.95, 4.6, .42, w('Bryan-Lee Funeral Home', { fg: '#2a2f36', font: 'serif' }), 2.54); } }),
]);
export const POPLAR = oaks('Poplar Street', [1,0], [465,625], [
  oak([595,-521], [597, -524, -1.12, 4.8], { s: 'cape', c: 'sk', rc: 'g', d: '', r: 'front', gc: 'cr', n: 2, dr: 0, dc: 0x6d4a33, sh: 0, e: 'none', ch: '' }),
  oak([478,-624], [478, -612, 1.65, 6.3], { s: 'tud', c: 'st', rc: 'n', fl: 2, n: 3, g: [[-.3, .36, 'one', .6], [.3, .36, 'one', .6], [0, .3, 'one', .2]], t: 0xe2d8c0, dr: 0, ch: 'R' }),
  oak([613,-511], [615, -516, -1.1, 4.3], { s: 'col', c: 'olb', rc: 'g', r: 'flat', rise: .2, n: 3, sh: 0, e: 'hood', ch: 'R', fc: 0x9b4a38, x: (k, e) => { const { B, R, zf } = e; for (const [a, b] of [[B[0], B[1]]]) for (let i = 0, n = Math.round((b - a) / .3); i <= n; i++) k.box(a + (b - a) * i / n - .02, a + (b - a) * i / n + .02, R.y1 + .2, R.y1 + 1.15, zf - .15, zf - .11, 0x24272b); k.box(B[0], B[1], R.y1 + 1.1, R.y1 + 1.17, zf - .17, zf - .09, 0x24272b); } }),
]);
export const WILLIAM = oaks('Old Williamson Road', [1,0], [95,135], [
  oak([110,-663], [109, -664, -2.52, 25.8], { s: 'cape', c: 'tn', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
  oak([120,-677], [119, -677, -2.54, 24.6], { s: 'cape', c: 'cr', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
]);
export const NBL = oaks('North Blount Street', [0,1], [-600,200], [
  office([433,-578], [412, -580, -3.09], 31, 0xcdb394, { m: M.stucco, h: 5.6, x: { own: 1 }, bays: [{ w: 11, h: 5.6, c: 0xcdb394, m: M.stucco, dep: 3, up: { y: 1.1, w: 1.8, h: 1.9, n: 3, nx: 3, ny: 2 }, aw: [{ y: 3.2, c: 0x24272b, d: .9, h: .8 }], cap: coping() }, { w: 9, h: 6.6, c: 0xd6bea0, m: M.stucco, dep: 3, shop: { h: 2.8, k: 'lobby', f: W, n: 4, door: [1, 2] }, sign: [over('Hope Elementary', 6, { y: 5, h: .8, fg: '#2a2522' })], aw: [{ y: 3.4, c: 0x24272b, d: 1.6, h: .9 }], cap: coping() }, { w: 11, h: 5.6, c: 0xcdb394, m: M.stucco, dep: 3, up: { y: 1.1, w: 1.8, h: 1.9, n: 3, nx: 3, ny: 2 }, aw: [{ y: 3.2, c: 0x24272b, d: .9, h: .8 }], cap: coping() }] }),
  oak([417,-171], [416, -159, 1.6, 15.1], { s: 'cape', c: 'cb', rc: 'k', d: 'g2', sh: 0, n: 5, e: 'ped', ch: 'R', cc: 'rb' }),
  oak([416,185], [413, 184, -3.05, 42.1], { s: 'cape', c: 'cr', rc: 'k', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 4.6, { nd: 1 }), yd: 0 }),
]);
export const DELWAY = oaks('Delway Street', [1,0], [465,515], [
  oak([477,-175], [477, -170, 1.58, 26], { s: 'cape', c: 'w', rc: 'b', d: '', sh: 0, ch: '', e: 'none', n: 2, dr: .36, x: gar(-.14, 3.5, { nd: 1 }), yd: 0 }),
  oak([499,-153], [499, -148, 1.64, 4.5], { s: 'cape', c: 'w', n: 5, r: 'side', pitch: .55, g: [[-.27, .34, 'vent', .8]], dr: .12, p: { a: -.22, b: .22, post: 'sq' }, sh: 0x5c3a34, rc: 's', ch: 'R' }),
]);
