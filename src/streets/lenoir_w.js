// West Lenoir Street in Boylan Heights.
// Homes with a street photo are matched to it; the rest are picked from the kit by age, size and height. No names, no house numbers.
import { home, street, up2, more, both, deckRail, eyebrow, metalAwn } from './boylan_parts.js';
import { LEN_BIG } from './boylan_works.js';
export const LENOIRA = street('West Lenoir Street', [0,1], [1575,1795], [
  home([-1215.3, 1666.7], [-1211.3, 1666.8, 0.03, 4.8, 1665.9, 1], { s: 'bun', c: 'g', rc: 'k', d: '', p: { eng: 1, post: 'brick' }, y: 'i' }),
  home([-1213.5, 1691.9], [-1209.5, 1692.1, 0.05, 5.6, 1690.8, 0.99], { s: 'cft', c: 'pg', rc: 'k', orn: 'tri', p: { post: 'sq' } }),
  home([-1208.2, 1742.4], [-1204.3, 1741.4, -0.26, 7.8, 1738.5, 0.97], { s: 'cape', c: 'lb', rc: 'g', d: 's.8', sh: 0, n: 4, p: { eng: 1, post: 'sq' }, ch: 'C-.2C.2', cc: 'wk' }),
  home([-1203.9, 1756.8], [-1200.2, 1755.4, -0.36, 7.4, 1751.1, 0.94], { s: 'cft', fl: 2, c: 'cr', rc: 'k', orn: 'fan', pr: 0, n: 3, p: { post: 'rd' }, y: 's' }),
  home([-1198.2, 1769.8], [-1194.7, 1767.9, -0.49, 6.8, 1762.3, 0.92], { s: 'sq', c: 'tn', rc: 'br', pitch: .8, d: 'h1', p: { post: 'brick' }, ch: 'C.2' }),
  home([-1190.9, 1783.4], [-1187.6, 1781.1, -0.61, 7.2, 1772.7, 0.74], { s: 'col', c: 'w', rc: 'g', sh: 0, n: 4, p: { post: 'rd', d: 2.6, n: 5 }, ch: 'L', y: 'p' }),
  home([-1183.1, 1691.8], [-1187.1, 1691.6, -3.11, 3.2, 1692.8, 0.99], { s: 'bun', c: 'w', rc: 'pr', d: '', p: { eng: 1, post: 'brick' } }),
  home([-1184.8, 1614.7], [-1188.7, 1614.7, -3.13, 3.4, 1614, 1], { s: 'cft', c: 'w', rc: 'k', orn: 'vent', p: { post: 'sq' }, y: 'r' }),
  home([-1185, 1622.9], [-1189, 1622.8, -3.12, 3.5, 1622, 1], { s: 'cape', c: 'ws', rc: 'g', d: '', sh: 0, n: 3, p: { a: -.2, b: .2, post: 'sq' } }),
  home([-1184.8, 1637], [-1188.8, 1637, -3.12, 4.2, 1636.9, 1], { s: 'bun', c: 'ch', rc: 'k', d: 'g1', p: { eng: 1, post: 'brick', pb: 'rb' }, ch: 'R', cc: 'rb', y: 'r' }),
  home([-1184.6, 1650.2], [-1188.6, 1650.1, -3.11, 4.8, 1649.9, 1], { s: 'cft', fl: 2, c: 'w', rc: 'k', t: 0x24272c, orn: 0, pr: 0, n: 3, e: 'flat', bl: 0, ch: '' }),
  home([-1184.5, 1664.8], [-1188.4, 1664.6, -3.09, 4.6, 1664.9, 1], { s: 'cft', fl: 2, c: 'ws', rc: 'k', orn: 'truss', n: 3, p: { post: 'sq' }, ch: '', y: 's' }),
  home([-1169.5, 1745.4], [-1173.5, 1745.3, -3.12, 7.6, 1749.2, 0.96], { s: 'col', c: 'pk', rc: 'g', sh: 0, n: 3, p: { post: 'sq' }, ch: 'L' }),
  home([-1153.2, 1761.4], [-1153.4, 1765.4, 1.62, 14.7, 1781.8, 0.66], { s: 'sq', c: 'w', rc: 'k', p: { post: 'sq' }, ch: 'C.2', y: 'p' }),
  home([-1139.7, 1784.9], [-1141.6, 1788.4, 2.05, 2.3, 1796.3, 0.46], { s: 'cft', c: 'cr', gc: 'os', rc: 'br', orn: 'one', d: '', p: { post: 'brick' } }),
  ...LEN_BIG,
], { q: [1130, 1240], sides: ['E', 'W'] });
export const LENOIRB = street('West Lenoir Street', [1,0], [-1165,-735], [
  home([-1181.3, 1794.6], [-1178.7, 1791.5, -0.88, 8.1, -1168.7, 0.75], { s: 'bun', c: 'tb', rc: 'g', d: 'g1', dw: 2.8, p: { eng: 1, post: 'brick' }, ch: 'R' }),
  home([-1155.7, 1812.5], [-1153.9, 1808.9, -1.08, 8.1, -1146.8, 0.89], { s: 'sq', c: 'sa', rc: 'k', p: { post: 'sq' } }),
  home([-1141, 1820.1], [-1139.4, 1816.4, -1.15, 8.1, -1132.6, 0.89], { s: 'ran', r: 'hip', pitch: 1, c: 'g', rc: 'g', sh: 0, n: 3, d: 's.42', dsh: 0, p: { post: 'sq' }, y: 's' }),
  home([-1122.7, 1828.2], [-1121.1, 1824.5, -1.16, 7.5, -1115.5, 0.91], { s: 'bun', c: 'os', rc: 'gt', d: 'g1', p: { eng: 1, post: 'brick' }, ch: 'L' }),
  home([-1110.9, 1799.2], [-1112.6, 1802.8, 2, 2.3, -1116.4, 0.91], { s: 'cft', c: 'gg', rc: 'g', orn: 'vent', p: { post: 'sq' }, y: 'p' }),
  home([-1105, 1835.3], [-1103.5, 1831.6, -1.18, 6.8, -1098.1, 0.92], { s: 'col', c: 'ch', rc: 'k', sh: 0, n: 3, p: { post: 'sq' }, ch: 'R', cc: 'rb' }),
  home([-1049.5, 1818.5], [-1049.9, 1822.5, 1.68, 6.4, -1052.6, 0.98], { s: 'cft', c: 'rb', gc: 'w', rc: 'g', orn: 'fan', p: { a: -.3, b: .3, post: 'sq', g: [0, 1, 1.2, 'vent'] }, ch: 'R' }),
  home([-1048.3, 1854.5], [-1047.6, 1850.6, -1.38, 7.5, -1045.7, 0.99], { s: 'cft', fl: 1.5, c: 'w', rc: 'k', orn: 'one', p: { post: 'sq' } }),
  home([-1013.1, 1859.5], [-1012.6, 1855.5, -1.45, 7.3, -1011.1, 0.99], { s: 'cft', fl: 1.5, c: 'y', rc: 'b', orn: 'pair', p: { post: 'sq' }, y: 'p' }),
  home([-872.4, 1871.7], [-872, 1867.7, -1.47, 6.7, -871, 1], { s: 'ran', r: 'hip', c: 'tb', rc: 'g', n: 7, sh: 0, e: 'flat', bl: 0, ch: '' }),
  home([-840.1, 1837.7], [-840.3, 1841.7, 1.61, 5.4, -840.8, 1], { s: 'col', c: 'mt', rc: 'k', sh: 0, n: 2, r: 'front', orn: 'vent', p: { post: 'sq' }, ch: '', y: 'p' }),
  home([-828.8, 1836.7], [-829, 1840.7, 1.61, 7, -829.8, 1], { s: 'cft', fl: 1.5, c: 'w', rc: 'm', orn: 0, pr: 0, n: 2, e: 'hood', ch: '' }),
  home([-817.6, 1838.8], [-817.8, 1842.8, 1.63, 5.4, -818.8, 1], { s: 'cft', c: 'lb', rc: 'g', orn: 'one', p: { post: 'sq' } }),
  home([-783.7, 1879.1], [-783.5, 1875.1, -1.53, 7, -782.8, 1], { s: 'cft', c: 'cr', gc: 'pk', rc: 'g', orn: 'dia', fy: 1.2, p: { post: 'sq' } }),
  home([-761.2, 1845], [-761.4, 1849, 1.61, 1.9, -761.9, 1], { s: 'bun', c: 'bn', rc: 'k', d: 'g1', p: { eng: 1, post: 'sq' }, y: 's' }),
  home([-757.4, 1874.2], [-757.3, 1870.2, -1.54, 0.8, -756.9, 1], { s: 'cft', c: 'w', rc: 'l', orn: 'vent', p: { post: 'tn' }, ch: 'C.2', cc: 'rb' }),
]);
