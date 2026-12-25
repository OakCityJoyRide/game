// Mordecai Drive south of the bend, and the two houses facing the park across Cedar Street.
// Homes with a usable street photo are matched to it; the rest are picked from the kit by age, size and wall. No names, no house numbers.
import { oak, oaks } from './oakwood_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = oaks('Mordecai Drive', [0,1], [-560,-60], [
  oak([715,-661], [726, -656, 0.44, 11.2], { s: 'bun', c: 'w', rc: 'k', d: 's.5', p: { eng: 1, post: 'sq' } }),
  oak([600,-487], [607, -482, 0.47, 7.8, -477.2, 0.89], { s: 'sq', c: 'olb', c2: 'olb', rc: 'g', d: '', p: { a: -.2, b: .2, post: 'sq' }, y: 's' }),
  oak([553,-396], [559, -394, 0.39, 15.7, -387, 0.9], { s: 'col', c: 'cr', rc: 'g', sh: 0x23272a, e: 'flat', y: 's' }),
  oak([694,-519], [687, -523, -2.66, 4.5, -531.8, 0.57], { s: 'tud', c: 'rb', rc: 'b', y: 's' }),
  oak([654,-476], [651, -478, -2.67, 16.9, -490, 0.85], { s: 'col', c: 'w', rc: 'g', sh: 0x23272a, e: 'ped', y: 's' }),
  oak([641,-448], [635, -452, -2.7, 15, -461.7, 0.96], { s: 'bun', c: 'g', rc: 'k', d: 's.5', p: { eng: 1, post: 'sq' }, y: 's' }),
  oak([501,-171], [505, -171, 0.04, 10.5, -170.3, 1], { s: 'cape', c: 'gy', rc: 'g', d: '', e: 'hood', y: 's' }),
  oak([491,-95], [501, -96, 0.08, 15.7], { s: 'col', c: 'db', rc: 'g', sh: 0, p: { a: -.4, b: .4, post: 'rd', rail: 0 } }),
  oak([486,-75], [495, -75, 0.04, 17.8], { s: 'sq', c: 'st', c2: 'st', rc: 'g', d: 'h1', p: { a: -.2, b: .2, post: 'rd' }, yd: 0 }),
  oak([745,-597], [740, -598, -2.69, 11.1], { s: 'dut', c: 'sl', rc: 'b', e: 'pil' }),
  oak([740,-583], [732, -587, -2.69, 9.5], { s: 'bun', c: 'bf2', rc: 'n', d: 'h1', p: { eng: 1, post: 'brick' } }),
  oak([728,-555], [722, -558, -2.67, 13.6], { s: 'gf2', c: 'bb', rc: 'b', p: { post: 'rd' }, orn: 'one', p2: 1, lp: 1 }),
  oak([637,-435], [630, -438, -2.71, 16.4, -447.7, 0.92], { s: 'dut', c: 'omt', rc: 'g', p: { a: -.5, b: .13, post: 'sq' }, y: 'r' }),
  oak([629,-421], [623, -424, -2.72, 14.7, -433, 0.91], { s: 'cape', c: 'db', rc: 'b', sh: 0, d: 's.5', p: { a: -.5, b: .5, post: 'sq' }, y: 's' }),
  oak([685,-594], [691, -591, 0.44, 14], { s: 'col', c: 'ol', rc: 'g', e: 'pil' }),
  oak([676,-581], [680, -580, 0.45, 18.3], { s: 'sq', c: 'rb', rc: 's', p: { post: 'sq' }, d: 'h1', c2: 'rb' }),
  oak([675,-561], [680, -556, 0.44, 6.4, -551.3, 0.87], { s: 'bun', c: 'bb', rc: 'g', d: '', p: { eng: 1, post: 'brick' }, y: 's' }),
  oak([608,-499], [614, -496, 0.46, 8.6], { s: 'cft', c: 'w', rc: 'k', orn: 'tri', p: { post: 'sq', g: [-.2, .55, 1.2, 'truss'] }, gg: 'rs' }),
  oak([591,-472], [600, -468, 0.46, 7.4, -461.3, 0.87], { s: 'col', c: 'sl', rc: 'h', e: 'hood', sh: 0, y: 'k' }),
  oak([584,-454], [590, -452, 0.45, 11], { s: 'tud', c: 'db', rc: 'k', sh: 0, p: { a: -.5, b: .5, post: 'sq' } }),
  oak([577,-437], [583, -434, 0.47, 10.1], { s: 'sq', c: 'gy', rc: 'g', p: { post: 'rd' }, d: '', c2: 'gy' }),
  oak([565,-417], [572, -414, 0.43, 12.2], { s: 'sq', c: 'w', rc: 'b', p: { post: 'sq' }, d: 'h1', c2: 'w' }),
  oak([548,-375], [553, -371, 0.45, 11.3, -364.4, 0.9], { s: 'dut', c: 'rb', rc: 'k', p: { a: -.5, b: .5, post: 'sq' }, y: 's' }),
  oak([539,-354], [543, -352, 0.46, 11.5, -343.5, 0.9], { s: 'col', c: 'bb', rc: 'g', e: 'flat', y: 's' }),
  oak([502,-245], [508, -245, 0.06, 9.1], { s: 'sq', c: 'ob', rc: 'b', p: { post: 'brick' }, d: 'h1', c2: 'ob', lp: 1, yd: 0 }),
  oak([502,-225], [506, -225, 0.03, 10.6, -221.1, 1], { s: 'gf2', c: 'wb', rc: 'k', p: { post: 'tn', br: 'corner' }, orn: 'pair', y: 's' }),
  oak([499,-208], [506, -209, -0.05, 11.1, -209.6, 1], { s: 'tud', c: 'rb', rc: 'n', p: { a: -.5, b: .5, post: 'sq' }, y: 'h' }),
  oak([502,-190], [507, -190, 0.04, 9.2], { s: 'dut', c: 'w', rc: 'g', p: { a: -.5, b: .5, post: 'sq' } }),
], { ROWS: [[1, 'A', -540, -80, 44, .9, {}]] });
export const CEDAR = oaks('Cedar Street', [1,0], [410,480], [
  oak([651,-388], [646, -379, 2, 10.1], { s: 'cft', c: 'mr', gc: 'mr', rc: 'g', orn: 'vent', t: 0x6a2c2c, yd: 0 }),
  oak([678,-374], [677, -364, 2.02, 9.7], { s: 'col', c: 'ob', rc: 'g', fl: 2, sh: 0, d: '', p: { a: -.35, b: .35, post: 'rd', rail: 0 } }),
  oak([417,-415], [416, -409, 1.61, 2.6], { s: 'pyr', c: 'sl', rc: 'm', p: { post: 'rd' } }),
]);
