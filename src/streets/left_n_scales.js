// Scales Street, Harvey Street and Glenn Avenue near Five Points.
// Homes seen in a street photo are matched to it; the rest follow the measured roof shape, the year and the size on record. No names, no house numbers.
import { home, street } from './house_parts.js'; import { shed } from './left_n_parts.js'; import { SP_WING, SP_CHURCH } from './left_n_special.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Scales Street', [0,1], [-1360,-1080], [
  SP_WING,
  home([-438,-1291], [-431, -1290, 0.08, 9.3, -1288.9, 1], { s: 'col', c: 'cr', rc: 'g', rise: 1.8, ch: 'L', sh: 0x35503f, e: 'hood', n: 4, y: 's' }),
  home([-465,-1286], [-459, -1286, 0.01, 36.6], { s: 'geo', c: 'rb', rc: 'k', rise: 1.8, ch: 'R', e: 'arch', n: 3, lp: 1 }),
  home([-441,-1267], [-432, -1267, 0.06, 9.3], { s: 'sq', c: 'w', rc: 'k', p: { post: 'sq' }, d: '', rise: 2.4 }),
  shed([-470,-1262], [-466.2,-1262, 0.05], 'rb', 'k', { lo: 1 }),
  home([-392,-1256], [-400, -1257, -3.11, 11.3], { s: 'cft', c: 'cb', rc: 'g', rise: 2.1, orn: 'pair', p: { post: 'brick' } }),
  home([-441,-1235], [-434, -1235, 0.05, 9.9], { s: 'bun', c: 'rb', rc: 'l', d: '', r: 'hip', cc: 'wb', p: { a: -.35, b: .2, post: 'sq', g: [0, .95, 1.3, 'half'] } }),
  home([-387,-1157], [-399, -1154, 2.93, 9.5], { s: 'col', c: 'w', rc: 'k', sh: 0, ch: '', g: [[-.25, .38, 0, .8]], t: 0x2b2e33, p: { a: -.05, b: .5, post: 'sq' } }),
  home([-435,-1153], [-430, -1155, -0.24, 4.8], { s: 'ran', c: 'rb', rc: 'g' }),
  home([-386,-1143], [-396, -1141, 2.92, 8.8], { s: 'geo', c: 'wb', rc: 'k', sh: 0, ch: '', t: 0x2b2e33, e: 'flat' }),
  home([-426,-1134], [-417, -1133, -0.2, 0], { s: 'geo', c: 'w', rc: 'k', sh: 0, ch: '', p: { a: -.45, b: .2, post: 'sq' } }),
  home([-423,-1114], [-419, -1115, -0.22, 4.5], { s: 'dut', c: 'w', rc: 'k', sh: 0, d: 'g2', ch: '', t: 0x2b2e33 }),
]);
export const HARVEY = street('Harvey Street', [1,0], [-1220,-360], [
  shed([-1189,-1496], [-1185.8,-1499.4, -0.88], 'w', 'g', { lo: 1, d: 1 }),
  shed([-1134,-1443], [-1131.8,-1445.9, -0.91], 'wb', 'k', { r: 'side', lo: 1, dc: 0x5b4636 }),
  shed([-1131,-1431], [-1128.7,-1433.7, -0.92], 'wb', 'k', { d: 1 }),
  shed([-1060,-1499], [-1061.8,-1496.4, 2.21], 'rb', 'k', { dc: 0x3d4a45 }),
  shed([-1053,-1495], [-1054.8,-1492.1, 2.21], 'w', 'k', { r: 'hip', d: 1 }),
  shed([-925,-1276], [-922.9,-1278.7, -0.87], 'wb', 'g', { r: 'hip', lo: 1 }),
  shed([-912,-1411], [-914,-1408.3, 2.17], 'wb', 'g', { d: 'p' }),
  shed([-884,-1388], [-885.4,-1385, 2.19], 'tb', 'l', { lo: 1, d: 1 }),
  home([-841,-1363], [-834, -1337, 2.27, 40.8], { s: 'geo', c: 'wb', rc: 'k', rise: 2.8, ch: 'R', e: 'flat', n: 3 }),
  shed([-770,-1321], [-772.7,-1318.4, 2.28], 'ls', 'g', { r: 'side', d: 1, dc: 0x3d4a45 }),
  shed([-749,-1288], [-750.7,-1285.1, 2.02], 'w', 'g', { r: 'hip', lo: 1 }),
  shed([-745,-1301], [-747.4,-1298.6, 2.28], 'w', 'g', { r: 'side', d: 1, dc: 0x5b4636 }),
  shed([-642,-1148], [-642.1,-1153.1, -1.51], 'ob', 'g', { lo: 1, dc: 0x2f3a46 }),
  shed([-632,-1143], [-631.2,-1147, -1.32], 'ob', 'g', { d: 1 }),
  shed([-475,-1173], [-476.2,-1176.2, -1.84], 'w', 'k', { d: 1, dc: 0x3d4a45 }),
  home([-464,-1227], [-466, -1220, 1.63, 13.1], { s: 'col', c: 'rb', rc: 'g', rise: 2.2, ch: 'LR', e: 'hood', lp: 1, n: 6, sh: 0, g: [[-.27, .36, 0, .5], [.27, .36, 0, .5]] }),
  home([-449,-1180], [-451, -1185, -1.83, 9.8], { s: 'bun', c: 'db', rc: 'g', d: 's.5', p: { eng: 1, post: 'brick' }, yd: 0 }),
  home([-395,-1233], [-398, -1227, 1.58, 3.1], { s: 'tud', c: 'ob', rc: 'b', g: [[.22, .42, 'half', 1.1]], gc: 'cr', ch: 'F-.15', aw: 0x3f5a48, fl: 2, yd: 0 }),
]);
export const HARVEY2 = street('Harvey Street', [1,0], [-990,-600], [
  home([-957,-1417], [-960, -1401, 2.37, 15.2], { s: 'geo', c: 'w', rc: 'k', ch: '', sh: 0, t: 0x2b2e33, e: 'ped', n: 3 }),
  shed([-951,-1441], [-954.4,-1443.1, -2.46], 'w', 'l', { r: 'hip' }),
  shed([-935,-1426], [-936.2,-1424.1, 2.24], 'rb', 'l', { r: 'side', dc: 0x5b4636 }),
  home([-637,-955], [-652, -963, -2.23, 0], { s: 'col', c: 'tp', rc: 'b', r: 'front', orn: 'vent', ch: '', sh: 0, t: 0x2b2e33, p: { a: -.25, b: .25, post: 'sq' }, n: 3 }),
]);
export const GLENN = street('Glenn Avenue', [0,1], [-1560,-1420], [
  home([-621,-1529], [-612, -1526, 0.31, 15.4], { s: 'col', c: 'wb', rc: 'g', r: 'front', orn: 'oval', rise: 2.5, ch: 'L', sh: 0, e: 'pil', n: 3 }),
  home([-649,-1511], [-637, -1499, 0.9, 8.2], { s: 'sq', c: 'bb', rc: 'k', r: 'front', orn: 'vent', rise: 2.3, p: { post: 'brick', rail: 0 }, d: '' }),
  home([-583,-1483], [-583, -1494, -1.55, 13.6], { s: 'cft', c: 'tn', rc: 'k', rise: 1.8, orn: 'vent', p: { post: 'brick' }, lp: 1 }),
  home([-603,-1471], [-608, -1476, -2.23, 12.4, -1492.1, 0.57], { s: 'geo', c: 'db', rc: 'g', rise: 2.8, ch: 'L', sh: 0x35503f, p: { post: 'rd' }, y: 'r' }),
  home([-630,-1452], [-633, -1460, -1.82, 11.1, -1477, 0.65], { s: 'col', c: 'w', rc: 'b', r: 'front', orn: 'oval', rise: 2.9, ch: '', sh: 0, t: 0x2b2e33, e: 'fan', y: 'h' }),
]);
export const ROANOKE = street('West Roanoke Park Drive', [1,0], [-520,-320], [
  SP_CHURCH,
  shed([-459,-1130], [-458.3,-1125.9, 1.4], 'w', 'k', { dc: 0x2f3a46 }),
  shed([-362,-1161], [-361.4,-1156.6, 1.38], 'w', 'k', { lo: 1, d: 0, dc: 0x5b4636 }),
  shed([-360,-1150], [-359.1,-1144.7, 1.37], 'sl', 'k', { r: 'hip', lo: 1, d: 0 }),
  shed([-359,-1137], [-358.2,-1132.9, 1.37], 'sl', 'k', { lo: 1, dc: 0x3d4a45 }),
]);
