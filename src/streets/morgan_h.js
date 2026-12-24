// Homes north of the railroad: West Morgan, Saint Marys, West Hargett and Tryon Hill streets, and the top of South Boylan Avenue.
// Homes with a street photo are matched to it; the rest are picked from the kit by age, size and height. No names, no house numbers.
import { home, street, up2, more, both, deckRail, eyebrow, metalAwn } from './boylan_parts.js';
export const MORGAN_H = street('West Morgan Street', [1,0], [-1409,-700], [
  home([-1438, 964], [-1434.1, 965.1, 0.29, 7.3, -1421, 0.32], { s: 'col', c: 'g', rc: 'g', sh: 0, n: 4, p: { a: -.15, b: .15, post: 'sq', rail: 0, g: [0, 1, .8, 0] }, ch: 'R' }),
  home([-1433.8, 948.9], [-1429.9, 950, 0.27, 7.9, -1416.1, 0.28], { s: 'bun', c: 'tn', rc: 'g', d: 's.5', p: { eng: 1, post: 'sq', pb: 'nv' }, y: 's' }),
  home([-1429.4, 935.3], [-1425.5, 936.5, 0.29, 7.5, -1412.2, 0.3], { s: 'col', c: 'ch', rc: 'k', sh: 0, n: 3, p: { post: 'sq' } }),
  home([-1389.6, 956.9], [-1393.4, 955.7, -2.85, 15.6, -1414.7, 0.28], { s: 'col', c: 'cr', rc: 'g', sh: 0, n: 5, p: { post: 'sq', d: 2.4, n: 6 }, ch: 'LR', cc: 'rb', y: 'r' }),
  home([-1386.3, 1130], [-1386, 1126, -1.5, 8.5, -1378.8, 0.9], { yd: 0, s: 'cft', c: 'bk', t: 0x33363a, rc: 'd', orn: 'vent', p: { post: 'sq', rail: 0 }, ch: '' }),
  home([-1372, 1132.8], [-1371.8, 1128.8, -1.51, 5.7, -1366.7, 0.94], { yd: 0, s: 'cft', fl: 1.5, c: 'bk', t: 0x33363a, rc: 'd', orn: 'one', p: { post: 'sq', rail: 0, full: 1 }, ch: '' }),
  home([-1359.9, 1132.7], [-1359.7, 1128.7, -1.51, 2.2, -1357.1, 0.98], { yd: 0, s: 'cft', c: 'bk', t: 0x33363a, rc: 'd', orn: 'truss', p: { post: 'sq', rail: 0 }, ch: '' }),
  home([-1067.9, 1133.2], [-1067.6, 1129.2, -1.51, 5.3, -1068.2, 1], { s: 'sq', c: 'db', rc: 'k', ch: 'L', p: { post: 'brick', pb: 'db' }, x: up2({ post: 'sq' }) }),
  home([-1053.3, 1132.3], [-1053.2, 1128.3, -1.53, 4.9, -1053.2, 1], { s: 'cft', c: 'w', rc: 'n', sh: 1, orn: 'two', p: { eng: 1, post: 'rd' }, ch: 'C.2', y: 'p' }),
  home([-1025.4, 1133.4], [-1025.2, 1129.4, -1.51, 7.6, -1026.3, 1], { s: 'bun', c: 'br', rc: 'k', d: 's.5', p: { eng: 1, post: 'sq' }, ch: 'L', cc: 'rb' }),
  home([-1008.7, 1134.4], [-1008.6, 1130.4, -1.55, 9.6, -1009.3, 1], { s: 'col', c: 'w', rc: 'g', sh: 0, n: 3, p: { a: -.22, b: .22, post: 'rd', rail: 0, g: [0, 1, .9, 'fan'] }, ch: 'R' }),
  home([-989, 1135.2], [-988.9, 1131.2, -1.53, 11.9, -990.4, 1], { s: 'geo', c: 'g', rc: 'k', sh: 1, n: 4, p: { a: -.2, b: .2, post: 'sq', rail: 0 }, ch: 'R', y: 'b' }),
  home([-871.2, 1096.4], [-871.4, 1100.4, 1.62, 3.8, -872.1, 1], { s: 'vic', r: 'side', c: 'cr', rc: 'g', sh: 0, n: 4, g: [], p: { post: 'tn', br: 'corner' }, ch: 'LR', cc: 'rb', y: 'r' }),
]);
export const STMARYS_H = street('Saint Marys Street', [0,1], [1115,1200], [
  home([-973, 1148.8], [-969, 1148.9, 0.04, 4, 1147.1, 0.99], { s: 'col', c: 'gb', rc: 'g', sh: 0, n: 3, p: { post: 'sq' } }),
  home([-940, 1139.1], [-944, 1139, -3.11, 5.2, 1140.2, 0.99], { s: 'sq', c: 'g', rc: 'k', sh: 0, p: { post: 'sq' }, ch: 'L' }),
]);
export const HARGETT_H = street('West Hargett Street', [1,0], [-935,-795], [
  home([-924.7, 1244.2], [-924.9, 1248.2, 1.62, 2.3, -925.1, 1], { s: 'cft', fl: 2, c: 'sc', rc: 'g', orn: 'one', p: { post: 'sq' }, ch: 'C.2', y: 'r' }),
  home([-908.1, 1243.3], [-908.2, 1247.3, 1.61, 4, -909.1, 1], { s: 'vic', c: 'pu', rc: 'k', t: 0xa9b765, sh: 0, bw: [.2], p: { a: -.5, b: .1, post: 'tn', br: 'corner' }, ch: 'C.1C-.2', cc: 'rb' }),
  home([-808.4, 1244.6], [-808.8, 1248.6, 1.66, 6.3, -809, 1], { s: 'cft', fl: 2, c: 'y', rc: 'k', orn: 'vent', p: { post: 'sq' }, ch: 'C.2', y: 'i' }),
]);
export const BOYLAN_H = street('South Boylan Avenue', [0,1], [1115,1235], [
  home([-857.7, 1187.8], [-853.7, 1187.9, 0.03, 15.9, 1190, 1], { s: 'sq', c: 'cr', rc: 'g', n: 3, pr: 0, sh: 0, p: { post: 'rd' }, ch: 'L', y: 'r' }),
  home([-858.2, 1205], [-854.2, 1205.2, 0.04, 15.1, 1206.9, 1], { s: 'cft', fl: 2, c: 'cr', rc: 'g', orn: 'vent', p: { post: 'sq' }, y: 'r' }),
  home([-808.7, 1211.3], [-812.6, 1211.1, -3.09, 8.6, 1209.9, 1], { s: 'col', c: 'g', rc: 'k', sh: 1, n: 3, p: { a: -.2, b: .2, post: 'rd', g: [0, 1, .8, 0], rail: 0 } }),
]);
export const TRYON_H = street('Tryon Hill Drive', [1,0], [-1440,-1270], [
  home([-1398.3, 994.2], [-1399.3, 998, 1.84, 3.2, -1402, 0.96], { s: 'sq', c: 'tp', rc: 'g', p: { post: 'sq' }, y: 's' }),
  home([-1351.5, 1004.6], [-1352.5, 1008.5, 1.81, 6.5, -1355.7, 0.96], { s: 'col', c: 'rb', rc: 'g', n: 3, ch: 'R' }),
  home([-1367, 999.2], [-1368, 1003.1, 1.82, 7.5, -1372.3, 0.96], { s: 'cft', c: 'cr', rc: 'b', orn: 'vent', p: { post: 'brick' } }),
  home([-1404.7, 1023], [-1403.5, 1019.2, -1.27, 4.7, -1400.1, 0.96], { s: 'col', c: 'rb', rc: 'k', n: 5, sh: 1, ch: 'R' }),
]);
export const ELLING_H = street('Ellington Oaks Court', [0,1], [1015,1070], [
  home([-1392.7, 1070.4], [-1389.4, 1068.3, -0.56, 7.2, 1059, 0.94], { s: 'col', c: 'tn', rc: 'g', n: 6, sh: 0, e: 'two', ch: '' }),
  home([-1368.8, 1086.6], [-1367.6, 1082.8, -1.27, 10.1, 1066, 0.26], { s: 'col', c: 'g', rc: 'g', n: 5, sh: 0, e: 'two', ch: '' }),
  home([-1357.2, 1070.6], [-1361, 1069.4, -2.85, 0.6, 1066, 0.26], { s: 'col', c: 'gg', rc: 'g', n: 4, sh: 0, e: 'two', ch: '' }),
]);
