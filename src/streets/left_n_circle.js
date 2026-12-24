// The Circle, Alexander Road and White Oak Road, east of Glenwood.
// Homes seen in a street photo are matched to it; the rest follow the measured roof shape, the year and the size on record. No names, no house numbers.
import { home, street } from './house_parts.js'; import { shed } from './left_n_parts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('The Circle', [1,0], [-770,-430], [
  shed([-734,-2095], [-733.7,-2098.8, -1.38], 'ob', 't', { d: 1, dc: 0x2f3a46 }),
  shed([-657,-2047], [-658,-2043.4, 1.8], 'gg', 'k', { r: 'side', lo: 1, dc: 0x3d4a45 }),
  shed([-651,-1949], [-650.3,-1952.3, -1.42], 'tn', 'k', { dc: 0x3d4a45 }),
  shed([-646,-2055], [-644.8,-2059, -1.33], 'w', 'k', { lo: 1, dc: 0x3d4a45 }),
  shed([-496,-1963], [-496.9,-1965.4, -1.97], 'w', 'g'),
  home([-491,-1979], [-495, -1986, -1.89, 5.1], { s: 'bun', c: 'w', rc: 'g', r: 'hip', rise: 1.8, p: { post: 'sq' }, d: '', lp: 1 }),
  home([-488,-2064], [-494, -2060, 2.44, 4.8], { s: 'col', c: 'cr', rc: 'l', rise: 2.6, ch: 'R', p: { a: -.3, b: .25, post: 'sq' }, n: 3, lp: 1, yd: 0 }),
  home([-478,-2046], [-482, -2044, 2.65, 8, -2035.4, 0.61], { s: 'cft', c: 'bb', rc: 'b', orn: 'pair', p: { post: 'brick' }, y: 'i' }),
  home([-476,-1989], [-478, -1993, -1.92, 14.8, -2013.5, 1.48], { s: 'dut', c: 'sl', rc: 'k', ch: 'C.2', e: 'fan', y: 'i' }),
  home([-469,-2031], [-476, -2029, 2.73, 9.6], { s: 'col', c: 'cb', rc: 'g', rise: 3.9, ch: 'L', sh: 0, e: 'arch', d: 'g3', n: 4 }),
  home([-461,-2016], [-467, -2013, 2.81, 16.6], { s: 'col', c: 'y', rc: 'b', rise: 3.2, ch: 'LR', sh: 0x35503f, e: 'flat', d: 'g3', n: 3, yd: 0 }),
]);
export const ALEXANDER = street('Alexander Road', [1,0], [-670,-370], [
  shed([-634,-1878], [-632.5,-1875.6, 1.06], 'w', 'k', { dc: 0x5b4636 }),
  shed([-553,-1855], [-555.7,-1857.1, -2.37], 'rb', 'l', { d: 1, dc: 0x2f3a46 }),
  shed([-538,-1938], [-536.7,-1935, 1.26], 'y', 'k', { d: 1, dc: 0x5b4636 }),
  shed([-535,-1826], [-537.8,-1829.4, -2.3], 'w', 'g', { r: 'side', d: 1, dc: 0x3d4a45 }),
  shed([-533,-1859], [-535.4,-1861.6, -2.37], 'y', 'l', { r: 'hip', d: 'p', dc: 0x3d4a45 }),
  shed([-519,-1945], [-518,-1942.1, 1.23], 'w', 'g', { r: 'hip' }),
  shed([-471,-1964], [-469.8,-1960.8, 1.21], 'g', 'b', { d: 1 }),
  shed([-441,-1989], [-439.8,-1986.5, 1.2], 'st', 'g'),
  shed([-427,-1994], [-426,-1991.3, 1.16], 'w', 'g', { d: 1, dc: 0x5b4636 }),
  home([-407,-1931], [-413, -1938, -2.27, 4.5], { s: 'col', c: 'ob', rc: 'g', r: 'front', orn: 'vent', rise: 1.8, ch: 'L', sh: 0x3b4a5c, e: 'ped', n: 3, yd: 0 }),
]);
export const WHITEOAK = street('White Oak Road', [1,0], [-530,-400], [
  shed([-500,-1768], [-497.5,-1765, 0.85], 'sl', 'g', { r: 'hip', d: 'p' }),
  shed([-487,-1796], [-485.5,-1793.7, 0.86], 'w', 'k', { d: 1 }),
  home([-432,-1847], [-422, -1838, 0.81, 3.7], { s: 'cft', c: 'w', rc: 'g', fl: 1.5, orn: 'vent', cc: 'wb', p: { post: 'sq' }, rise: 1.7 }),
]);
