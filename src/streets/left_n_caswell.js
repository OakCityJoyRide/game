// Caswell Street and Caswell Heights Lane, below Glenwood.
// Homes seen in a street photo are matched to it; the rest follow the measured roof shape, the year and the size on record. No names, no house numbers.
import { home, street } from './house_parts.js'; import { shed } from './left_n_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Caswell Street', [0,1], [-1240,-910], [
  home([-733,-1202], [-729, -1203, -0.16, 8.9], { s: 'col', c: 'w', rc: 'g', e: 'flat', ch: 'R', cc: 'rb' }),
  home([-740,-1184], [-736, -1184, -0.01, 16.5], { s: 'cape', c: 'w', rc: 'k', rise: 1.6 }),
  shed([-755,-1180], [-751.1,-1180.6, -0.03], 'w', 'k', { d: 1, dc: 0x2f3a46 }),
  home([-678,-1173], [-693, -1177, -2.87, 11], { s: 'col', c: 'cr', rc: 'b', r: 'front', orn: 'fan', rise: 2.1, ch: 'L', p: { a: -.45, b: .2, post: 'sq' }, n: 3 }),
  home([-732,-1168], [-724, -1168, -0.03, 5.5, -1169.8, 1], { s: 'geo', c: 'tb', rc: 'g', n: 4, e: 'flat', y: 'b', rise: 1.9 }),
  home([-734,-1151], [-726, -1151, -0.03, 8.9, -1154.7, 1], { s: 'tud', c: 'rb', rc: 'l', ch: 'R', y: 'r', fl: 2 }),
  home([-729,-1126], [-723, -1126, -0.03, 10.4, -1127.6, 1], { s: 'geo', c: 'wb', rc: 'g', n: 4, e: 'pil', ch: 'R', y: 'r', rise: 2.3 }),
  home([-682,-1124], [-696, -1128, -3.04, 1.2, -1122.9, 1.02], { s: 'geo', c: 'rb', rc: 'k', rise: 2.6, ch: 'R', sh: 0, e: 'pil', n: 3, y: 'b' }),
  home([-728,-1099], [-721, -1100, -0.02, 13, -1101.6, 0.97], { s: 'col', c: 'tb', rc: 'g', n: 4, sh: 0, e: 'pil', ch: 'R', y: 'h', rise: 2.1 }),
  home([-724,-1058], [-714, -1051, -0.02, 12.7], { s: 'bun', c: 'rb', rc: 'g', d: 's.4', p: { post: 'sq' }, ch: 'L' }),
  shed([-736,-1033], [-732.1,-1033.4, 0], 'rb', 'g', { d: 1 }),
  home([-719,-1029], [-712, -1030, -0.01, 13.1], { s: 'cape', c: 'rb', rc: 'g', d: 'g3', dg: 'g', sh: 0, ch: 'R', rise: 3.1, yd: 0 }),
  home([-714,-1006], [-708, -1006, -0.03, 12.1, -1007.4, 1], { s: 'col', c: 'wb', rc: 'k', n: 5, sh: 0, e: 'ped', y: 'r', rise: 2.5 }),
  shed([-732,-984], [-728.5,-983.8, 0.02], 'rb', 'g', { r: 'side', dc: 0x5b4636 }),
  home([-709,-979], [-704, -979, 0.02, 12.5, -981.9, 1.01], { s: 'geo', c: 'w', rc: 'g', n: 4, e: 'arch', y: 's', rise: 2.7 }),
  home([-685,-946], [-676, -945, -0.14, 3.1], { s: 'cft', c: 'ls', rc: 'k', rise: 2.7, orn: 'truss', p: { post: 'sq' }, yd: 0 }),
]);
export const HEIGHTS = street('Caswell Heights Lane', [0,1], [-1160,-1020], [
  home([-614,-1121], [-613, -1110, 1.59, 31.1], { s: 'sq', c: 'ls', rc: 'b', rise: 2.9, p: { post: 'sq', rail: 0 }, d: '', yd: 0 }),
  shed([-630,-1101], [-630.1,-1096.5, 1.61], 'w', 'g', { lo: 1, d: 1 }),
  shed([-607,-1100], [-607.8,-1095.1, 1.6], 'ls', 'b', { lo: 1, d: 1 }),
  home([-644,-1098], [-644, -1094, 1.61, 15.7], { s: 'ran', c: 'db', rc: 'g', r: 'side', pitch: .5, g: [[.28, .32, 'vent', 1]], lp: 1 }),
  home([-619,-1057], [-610, -1065, -1.57, 0], { s: 'geo', c: 'ch', rc: 'b', ch: '', sh: 0, t: 0xf4f1e8, e: 'two' }),
  home([-662,-1057], [-657, -1067, -1.61, 0], { s: 'geo', c: 'w', rc: 'k', ch: '', sh: 0, t: 0x2b2e33, p: { a: -.25, b: .2, post: 'sq' }, n: 3 }),
]);
