// Glenwood-Brooklyn: Filmore, Adams, Jefferson, Washington, Pierce and Cleveland streets.
// Homes seen in a street photo are matched to it; the rest follow the measured roof shape, the year and the size on record. No names, no house numbers.
import { home, street } from './house_parts.js'; import { shed } from './left_n_parts.js'; import { SP_MODERN, SP_FLATS } from './left_n_special.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Filmore Street', [0,1], [-690,-330], [
  home([-417,-655], [-425, -656, -3.03, 5.6], { s: 'cft', c: 'w', rc: 'g', orn: 'vent', p: { post: 'sq' }, rise: 2.1 }),
  home([-419,-641], [-427, -643, -2.99, 6], { s: 'vic', c: 'gg', rc: 'k', p: { post: 'sq' }, rise: 4.3 }),
  home([-422,-627], [-430, -628, -3.02, 5.5], { s: 'cft', c: 'gs', rc: 'k', orn: 'vent', p: { post: 'sq' }, rise: 2.1 }),
  home([-464,-614], [-455, -615, 0.15, 2.5], { s: 'cft', c: 'y', rc: 'o', orn: 'vent', sh: 1, pr: 0, cc: 'tb', ch: 'C.2', p: { a: -.2, b: .2, post: 'sq' }, rise: 2.5 }),
  home([-422,-611], [-432, -614, -3, 5.2], { s: 'cft', c: 'br', rc: 'g', orn: 'truss', p: { post: 'sq' }, rise: 1.6 }),
  home([-431,-550], [-440, -551, -3.01, 6.1], { s: 'bun', c: 'gg', rc: 'k', d: 's.5', p: { eng: 1, post: 'sq' } }),
  home([-432,-535], [-442, -536, -3.02, 6.2], { s: 'col', c: 'cr', rc: 'g', n: 3, sh: 0, ch: 'R', p: { post: 'sq' }, rise: 2.7 }),
  home([-437,-520], [-444, -520, -3.02, 6.3], { s: 'cft', c: 'ls', rc: 'g', fl: 1.5, orn: 'vent', p: { post: 'sq' }, rise: 3.4 }),
  home([-496,-512], [-487, -511, 0.1, 18.7], { s: 'ran', c: 'tp', rc: 'g', r: 'side', pitch: .5 }),
  home([-437,-506], [-445, -507, -3.01, 7.4], { s: 'bun', c: 'cr', rc: 'g', d: '', p: { post: 'sq', g: [-.24, .45, 1.6, 'truss'] }, g: [[.26, .4, 'truss', 0]], gg: 'rs', ch: 'R', cc: 'rb' }),
  home([-490,-496], [-483, -495, 0.13, 12.9], { s: 'cft', c: 'w', rc: 'k', orn: 'dia', p: { post: 'rd' }, rise: 1.5 }),
  home([-437,-490], [-447, -491, -3, 8.3], { s: 'cft', c: 'gs', rc: 'g', orn: 'truss', ch: 'C.3', cc: 'ob', p: { post: 'sq' }, rise: 1.6 }),
  shed([-412,-489], [-415.2,-489.4, -3.06], 'gs', 'g'),
  home([-488,-481], [-479, -480, 0.14, 6], { s: 'sq', c: 'cr', rc: 'g', cc: 'ob', d: '', p: { post: 'sq' }, rise: 2.3 }),
  home([-489,-466], [-482, -465, 0.14, 7.5], { s: 'vic', c: 'w', rc: 'g', fl: 1, p: { post: 'tn', br: 'corner' }, rise: 2.4 }),
  home([-492,-412], [-486, -411, 0.13, 3.8], { s: 'sq', c: 'cr', rc: 'k', p: { post: 'rd' }, rise: 3.6 }),
  shed([-513,-394], [-509.1,-394.1, 0.08], 'w', 'g', { r: 'hip', lo: 1 }),
  home([-449,-392], [-455, -393, -3.02, 13.2], { s: 'cft', c: 'w', rc: 'g', orn: 'vent', p: { a: -.2, b: .5, post: 'sq' } }),
  home([-497,-389], [-489, -388, 0.15, 3.9], { s: 'cft', c: 'w', rc: 'g', orn: 'vent', cc: 'rb', ch: 'C-.3', p: { post: 'sq' }, rise: 1.8, yd: 0 }),
  home([-453,-379], [-462, -380, -3.03, 8.7], { s: 'cft', c: 'tn', rc: 'b', orn: 'tri', p: { post: 'brick' }, yd: 0 }),
  home([-455,-365], [-463, -366, -3.02, 8.5], { s: 'cft', c: 'gg', rc: 'g', orn: 'truss', p: { post: 'brick' }, rise: 1.8, yd: 0 }),
]);
export const ADAMS = street('Adams Street', [1,0], [-570,-330], [
  home([-538,-418], [-538, -424, -1.44, 5.5, -536.3, 0.97], { s: 'cft', c: 'w', rc: 'b', rise: 1.8, orn: 'tri', p: { post: 'sq', g: [0, .55, 1.2, 'truss'] }, y: 's', lp: 1, yw: 12 }),
  home([-523,-412], [-522, -419, -1.42, 8.5], { s: 'sq', c: 'g', rc: 'n', rise: 2.3, p: { post: 'rd' }, d: '' }),
  home([-518,-454], [-519, -446, 1.7, 3.6, -519.8, 0.99], { s: 'col', c: 'gg', rc: 'g', r: 'front', orn: 'oval', rise: 1.8, ch: 'C.2', sh: 0, p: { post: 'rd' }, n: 3, y: 's', yw: 12 }),
  home([-508,-411], [-508, -420, -1.46, 6.1], { s: 'col', c: 'y', rc: 'g', rise: 1.8, ch: 'R', p: { a: -.3, b: .3, post: 'sq' }, d: 'g3', n: 3 }),
  home([-491,-451], [-490, -444, 1.69, 4.7], { s: 'col', c: 'g', rc: 'n', ch: 'R', sh: 0x35503f, p: { a: -.25, b: .25, post: 'sq' }, lp: 1 }),
  home([-448,-408], [-448, -412, -1.45, 5.9, -446.3, 0.99], { s: 'bun', c: 'cr', rc: 'k', rise: 4.3, p: { eng: 1, post: 'rd' }, d: '', y: 's' }),
  home([-443,-443], [-444, -437, 1.71, 3.5], { s: 'col', c: 'bs', rc: 'g', sh: 0, ch: 'LR', cc: 'rb', p: { a: -.3, b: .3, post: 'sq' }, rise: 2.9 }),
  home([-428,-390], [-427, -396, -1.45, 20.2, -423.7, 0.99], { s: 'ran', c: 'db', rc: 'l', r: 'side', pitch: .5, rise: 1.9, y: 'p' }),
  shed([-416,-466], [-416.4,-463.1, 1.69], 'wb', 'k', { r: 'side', d: 1, dc: 0x5b4636 }),
  home([-405,-400], [-404, -408, -1.44, 4.8], { s: 'bun', c: 'gb', rc: 'g', r: 'hip', rise: 2.3, p: { post: 'rd' }, d: '', lp: 1 }),
  home([-402,-439], [-401, -431, 1.7, 3.2, -403.4, 0.99], { s: 'vic', c: 'wb', rc: 'k', rise: 1.8, p: { post: 'rd', rail: 0 }, y: 's' }),
  shed([-401,-454], [-403.1,-448.7, 1.75], 'wb', 'k', { r: 'hip', d: 1, dc: 0x2f3a46 }),
  home([-390,-397], [-389, -405, -1.45, 5.5], { s: 'sq', c: 'br', rc: 'k', rise: 2, p: { post: 'brick' }, d: '' }),
  home([-384,-443], [-387, -432, 1.71, 5.2], { s: 'bun', c: 'tp', rc: 'l', r: 'hip', rise: 3.5, p: { post: 'sq' }, d: '' }),
  home([-378,-396], [-377, -403, -1.44, 5.9, -375.1, 0.99], { s: 'vic', c: 'tp', rc: 'b', rise: 1.8, p: { post: 'rd' }, y: 'p' }),
  home([-368,-394], [-367, -402, -1.46, 5.7], { s: 'vic', c: 'rb', rc: 'l', rise: 1.9, p: { post: 'sq' } }),
]);
export const JEFFERSON = street('Jefferson Street', [1,0], [-500,-340], [
  home([-465,-599], [-465, -593, 1.58, 3.2], { s: 'bun', c: 'w', rc: 'l', d: '', p: { eng: 1, post: 'sq' }, ch: 'R', cc: 'rb', yd: 0 }),
  SP_MODERN,
  home([-425,-597], [-427, -592, 1.68, 4], { s: 'bun', r: 'hip', c: 'cr', rc: 'o', d: 'h1', p: { post: 'sq' }, ch: 'C.25', cc: 'tb' }),
  shed([-386,-554], [-386,-558.2, -1.45], 'tn', 'n'),
  home([-379,-597], [-382, -589, 1.92, 3, -389.2, 1.04], { s: 'cape', c: 'tn', rc: 'n', rise: 1.8, ch: 'C.2', sh: 0, p: { a: -.25, b: .2, post: 'sq' }, d: 's.6', n: 3, y: 'p' }),
]);
export const WASHINGTON = street('Washington Street', [1,0], [-550,-310], [
  SP_FLATS,
  home([-429,-376], [-430, -371, 1.7, 30.9, -433.8, 1.01], { s: 'bun', c: 'w', rc: 'n', p: { eng: 1, post: 'sq' }, d: 'g1', y: 's' }),
  home([-409,-356], [-413, -345, 1.75, 4.7], { s: 'bun', c: 'ls', rc: 'g', rise: 2, p: { eng: 1, post: 'rd' }, d: 's.5' }),
  home([-408,-304], [-408, -317, -1.59, 8.4, -408.5, 0.97], { s: 'ran', c: 'rb', rc: 'b', r: 'side', orn: 'fan', ch: 'R', sh: 0, p: { post: 'rd' }, y: 's', n: 6 }),
  home([-388,-358], [-392, -346, 1.8, 5.3], { s: 'col', c: 'tp', rc: 'k', r: 'front', orn: 'oval', ch: '', sh: 0, t: 0xf4f1e8, e: 'hood', n: 4 }),
  home([-364,-279], [-368, -280, -2.81, 51.3], { s: 'ran', c: 'rb', rc: 'g', r: 'side', pitch: .5, n: 14, sh: 0, ch: '', yd: 0 }),
  home([-342,-323], [-349, -325, -2.83, 37.9], { s: 'bun', c: 'sl', rc: 'k', rise: 1.8, p: { eng: 1, post: 'sq' }, d: 's.5' }),
]);
export const PIERCE = street('Pierce Street', [1,0], [-430,-340], [
  shed([-393,-494], [-389,-493.8, 0.13], 'tn', 'k'),
  home([-373,-473], [-362, -472, 0.18, 5.6], { s: 'sq', c: 'tn', rc: 'k', p: { post: 'rd', rail: 0 }, d: '' }),
]);
export const CLEVELAND = street('Cleveland Street', [0,1], [-270,-130], [
  shed([-428,-230], [-428.7,-225.7, 1.73], 'g', 'k', { lo: 1, dc: 0x5b4636 }),
  home([-433,-214], [-434, -202, 1.64, 5.1], { s: 'geo', c: 'g', rc: 'k', rise: 2.5, ch: 'R', sh: 0x3b4a5c, p: { a: -.45, b: .25, post: 'sq' }, n: 3 }),
  home([-446,-213], [-447, -203, 1.63, 4.1], { s: 'vic', c: 'cr', rc: 'b', rise: 1.8, p: { post: 'tn' }, lp: 1 }),
  home([-463,-213], [-463, -205, 1.63, 4.6], { s: 'cft', c: 'w', rc: 'n', rise: 1.8, orn: 'vent', p: { post: 'sq' }, lp: 1 }),
  home([-461,-165], [-460, -175, -1.47, 8.7], { s: 'bun', c: 'db', rc: 'k', rise: 2.9, p: { eng: 1, post: 'brick' }, d: 'h1' }),
]);
