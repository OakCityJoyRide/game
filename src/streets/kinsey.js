// Kinsey Street, Dupont Circle and Mountford Avenue in Boylan Heights.
// Homes with a street photo are matched to it; the rest are picked from the kit by age, size and height. No names, no house numbers.
import { home, street, up2, more, both, deckRail, eyebrow, metalAwn } from './boylan_parts.js';
import { DUPONT_BIG } from './boylan_works.js';
export const KINSEY = street('Kinsey Street', [0,1], [1440,1715], [
  home([-876.9, 1532.4], [-873.2, 1534, 0.41, 8.5, 1532.8, 1], { s: 'cft', c: 'bn', rc: 'k', orn: 'tri', p: { post: 'brick' } }),
  home([-876.1, 1563.2], [-872.1, 1564, 0.19, 5.6, 1566.6, 0.98], { s: 'bun', c: 'tn', rc: 'b', d: 'g1', p: { eng: 1, post: 'brick' }, y: 's' }),
  home([-880.1, 1583.4], [-876.1, 1584.2, 0.2, 5.7, 1587.2, 0.98], { s: 'ran', r: 'hip', pitch: .95, c: 'g', rc: 'k', sh: 0, n: 4, d: 'h1', dw: 2.8, p: { post: 'rd', d: 2.8, n: 5 }, ch: 'C.24', y: 'b' }),
  home([-885.1, 1600.2], [-881.2, 1601, 0.18, 7.4, 1603.9, 0.98], { s: 'sq', c: 'jl', rc: 'k', p: { post: 'brick', pb: 'db' }, stc: 0xa03c34, stm: 0, y: 's' }),
  home([-889.5, 1620], [-885.6, 1621, 0.26, 7.8, 1624.5, 0.98], { s: 'cft', fl: 1.5, c: 'tl', rc: 'g', orn: 'vent', p: { post: 'sq' }, ch: 'R', cc: 'rb' }),
  home([-892.7, 1635.7], [-888.7, 1636.6, 0.21, 7.6, 1640.1, 0.98], { s: 'sq', c: 'cr', rc: 'g', pr: 0, n: 3, p: { post: 'brick', pb: 'db' }, ch: 'C-.2C.2', cc: 'rb', y: 'k' }),
  home([-896, 1657.2], [-892.1, 1657.9, 0.18, 6.5, 1660.7, 0.98], { s: 'sq', c: 'w', rc: 'b', n: 4, pr: 0, p: { post: 'sq', n: 5 }, d: '', ch: 'L', stc: 0xa03c34, stm: 0 }),
  home([-898.7, 1671.7], [-894.8, 1672.6, 0.21, 6.1, 1675.4, 0.98], { s: 'sq', c: 'nv', rc: 'k', t: 0x6c86a8, p: { post: 'sq', d: 2.8, n: 4 }, ch: 'C.2', y: 's' }),
  home([-836.8, 1537], [-840.7, 1536.2, -2.93, 8.1, 1536.8, 1], { s: 'cape', c: 'ws', rc: 'k', d: 's.6', sh: 0, n: 4, p: { eng: 1, post: 'sq' }, y: 'p' }),
  home([-840.5, 1552.4], [-844.4, 1551.5, -2.92, 4.4, 1551.8, 1], { s: 'bun', c: 'cr', rc: 'b', d: '', p: { eng: 1, post: 'rd' }, ch: 'R' }),
  home([-842.5, 1571.3], [-846.4, 1570.5, -2.95, 5.1, 1568.6, 0.98], { s: 'cape', c: 'bs', rc: 'k', pitch: 1, d: 'g1', dw: 3, p: { eng: 1, post: 'brick' }, ch: 'C.1' }),
  home([-843.5, 1589.8], [-847.5, 1588.9, -2.92, 7.5, 1586.3, 0.98], { s: 'bun', c: 'w', rc: 'g', d: 's.4', p: { eng: 1, post: 'sq' }, ch: 'L', y: 'p' }),
  home([-844.9, 1610], [-848.8, 1609.3, -2.96, 10.1, 1605.9, 0.98], { s: 'cft', c: 'w', rc: 'l', orn: 'one', p: { post: 'sq' } }),
  home([-851.2, 1625.2], [-855.1, 1624.4, -2.93, 7, 1621.5, 0.98], { s: 'cft', c: 'mb', rc: 'k', orn: 'dia', p: { post: 'brick' }, y: 's' }),
  home([-855, 1645.3], [-858.9, 1644.4, -2.93, 7.4, 1641.1, 0.98], { s: 'bun', c: 'rb', rc: 'g', d: 'h1', p: { eng: 1, post: 'brick' } }),
  home([-859.5, 1663.8], [-863.4, 1662.9, -2.93, 6.8, 1659.7, 0.98], { s: 'col', c: 'gg', rc: 'k', n: 4, sh: 0, g: [[.22, .4, 'one', .5]], p: { post: 'brick' }, ch: 'R' }),
  home([-863.7, 1682.6], [-867.6, 1681.9, -2.96, 6.6, 1678.3, 0.98], { s: 'cft', c: 'pk', gc: 'br', rc: 'b', orn: 'tri', p: { post: 'brick' }, y: 'p' }),
]);
export const DUPONT = street('Dupont Circle', [1,0], [-920,-690], [
  home([-901.5, 1510.4], [-899.8, 1506.8, -1.15, 8.8, -893.5, 0.93], { s: 'geo', c: 'g', rc: 'b', sh: 0, n: 3, p: { a: -.3, b: .3, post: 'rd' }, ch: 'C.2', cc: 'rb' }),
  home([-889.8, 1520.4], [-888.4, 1516.7, -1.2, 12.2, -877.6, 0.85], { s: 'col', c: 'sl', r: 'front', rc: 'k', sh: 0, n: 2, orn: 'vent', p: { post: 'tn', br: 'corner' }, ch: '' }),
  home([-849.7, 1492.2], [-849.3, 1496.2, 1.46, 4.1, -849.5, 1], { s: 'ran', c: 'w', rc: 'k', sh: 1, n: 4, fy: 1.6, p: { a: -.5, b: -.1, post: 'sq' }, dr: -.3, ch: '' }),
  home([-835.2, 1519], [-834.9, 1515, -1.48, 1.5, -834.5, 1], { s: 'col', c: 'gg', rc: 'k', sh: 0, n: 4, g: [[-.2, .4, 'dia', .4]], p: { post: 'tn', br: 'corner' }, ch: 'C.1' }),
  ...DUPONT_BIG,
]);
export const MOUNTFORD = street('Mountford Avenue', [1,0], [-1040,-920], [
  home([-1016.7, 1444.8], [-1015, 1441.1, -1.14, 4.6, -1010.3, 0.92], { s: 'col', c: 'w', rc: 'k', sh: 0, n: 4, g: [[.24, .36, 'one', .4]], p: { post: 'sq' }, ch: 'L' }),
]);
