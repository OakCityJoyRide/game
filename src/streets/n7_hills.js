// North Hills, second pass on the open ground: garden walls and hedges of the garage ramp at the circle, planted islands and lights in the lots, chargers under the pines, flower boxes on the plaza.
import { put, isle, isles, light, pole, cars, hedge, gwall, corral, chargers, pen, flowers, verge, walkTrees, hedges, bench, table, sapling, M, W, K, BLK } from './n7_parts.js';
import { G, at, many, SE, SW, NW, NE, lant, bollard } from './nhw_parts.js';
export const CFG = { name: 'North Hills second pass', ax: [1, 0], x0: 0, x1: 1 };
const D = Math.PI / 180, g = G;
/* walks of the Park District, curb to shop front */
const PW1 = [[[193.4, -5170.5], [85.5, -5216.1]], [[73.2, -5221.8], [5.6, -5254.2]], [[200.8, -5155.3], [325.2, -5102.7]], [[340.4, -5136.6], [215.7, -5188.4]], [[218.5, -5196.9], [241.5, -5249]]];
const PW2 = [[[86.9, -5229.6], [11.1, -5265.8], [-7.5, -5301.6]], [[1, -5257], [-19.1, -5296]], [[-24, -5305.8], [-57.9, -5372.7]], [[-12.5, -5311.6], [-46.4, -5378.5]], [[205.5, -5199.4], [229.7, -5254.3]], [[208.3, -5173.8], [215.5, -5190.2]], [[193.2, -5170.8], [187.9, -5156.8]], [[197.3, -5145.1], [177.6, -5098.1]], [[187.4, -5155.5], [166.9, -5105.8]], [[161.4, -5092.9], [137, -5038.1]], [[173.1, -5087.6], [148.7, -5032.8]], [[-13.4, -5311.6], [85.7, -5362.3]], [[-7, -5300.5], [94.2, -5352.2]], [[344, -5145.3], [219.4, -5197.2]], [[197.1, -5146.5], [321.5, -5094]], [[56.6, -5165.5], [73, -5152.2]], [[83.3, -5143.9], [110.7, -5121.8]], [[112, -5120.9], [161.8, -5092.9]], [[177.8, -5099.3], [301.8, -5046]], [[172.7, -5087.5], [299.4, -5032.9]], [[326.9, -5070.9], [354.8, -5138.6]], [[312.9, -5070.5], [302.8, -5045.6]]];
export const SPOTS = [], ROWS = [], PAINT = [...verge([...PW1, ...PW2])];
const gooseneck = (k, y) => { k.cyl(0, y - .2, 0, .1, .07, 7, BLK, 7); k.bar([0, y + 6.7, 0], [1.9, y + 6.7, 0], .05, BLK); k.bar([0, y + 5.9, 0], [1, y + 6.7, 0], .03, BLK); k.cyl(1.9, y + 6.2, 0, .32, .08, .45, BLK, 8); k.glow(1.9, y + 6.18, 0, .3, .05, .3, 0xffecc4); };
const IN = -52 * D, ISL = [[-287, -5391], [-262, -5421], [-251, -5402], [-228, -5392], [-203, -5419], [-218, -5363], [-196, -5369], [-243, -5372], [-268, -5393]], ISS = [[-262, -5122], [-243, -5134], [-216, -5108], [-232, -5089], [-199, -5088]], ISB = [[-262, -5437, 10], [-191, -5402, 8]];
export const NOPARK = [g(-1, 20), g(-1, 27), g(-1, 34), g(-1, 41), g(-1, 48), g(-1, 55)].map((p) => [...p, 4.2]).concat([...ISL, ...ISS, ...ISB].flatMap(([x, z]) => [-3, 0, 3].map((t) => [x + Math.cos(IN) * t, z + Math.sin(IN) * t, 2.2]))), CLEAR = [[-225, -5128, 10]];
export const EXTRAS = [
  /* garage ramp between the two ways out of the circle: brick walls, box hedges, trees down the middle */
  gwall(g(-4.4, 17.2), g(-1.9, 17.2)), gwall(g(-.5, 17.2), g(2, 17.2)), hedge(g(-4.9, 18.4), g(-5.4, 58), { h: .8 }), hedge(g(2.5, 18.4), g(3.2, 58), { h: .8 }), hedge(g(-5, 59.4), g(2.8, 59.4), { h: .8 }), ...many([[-1.2, 22], [-1.2, 31], [-1.4, 40], [-1.4, 49], [-1.4, 57]], SE, (k, y) => sapling(k, 0, y, 0, 8.4), .3), at(-3.6, 20, SW, gooseneck, .2), at(1.6, 45, SW, gooseneck, .2),
  /* trees along the REI side and in front of the brasserie */
  ...many([[13.6, 24], [13.6, 38.5], [13.2, 52]], SE, (k, y) => sapling(k, 0, y, 0, 9), .3), ...many([[-14.6, 56], [-14.6, 64]], SE, (k, y) => sapling(k, 0, y, 0, 8.6), .3),
  /* boxes of flowers in front of Chick-fil-A, brick beds at the Paper Source corner */
  ...many([[64, -17], [64, -21]], NW, flowers(2.8), [[-1.4, 1.4, 0]]), gwall(g(8.6, -60.6), g(8.6, -56.6), { h: .5 }),
  /* brick beds, clipped hedges and slim trees either side of the 4350 archway */
  ...[[-98, 11.9], [-85.4, 11.9]].flatMap(([a, b]) => [gwall(g(a - 2.2, b - .9), g(a + 2.2, b - .9), { h: .45 }), hedge(g(a - 2.2, b), g(a + 2.2, b), { h: .9, d: 1.2 }), at(a, b + .2, SW, (k, y) => sapling(k, 0, y, 0, 6.6), .25)]),
  /* clipped hedges behind the walks of Lassiter Mill Road and Six Forks Road */
  ...hedges([[[-228.8, -5470.7], [-264.3, -5458.6]], [[-273.3, -5455.1], [-283.6, -5450.6]], [[-310.8, -5435.1], [-333.7, -5419.8], [-351.2, -5403.4]], [[-235.7, -5499.6], [-269.8, -5488.1]], [[-274.1, -5486.6], [-314.9, -5467.4], [-335.5, -5454.5]], [[-358.3, -5437.4], [-372.6, -5423.9], [-379.4, -5415.1]], [[-170.1, -5358.9], [-183.6, -5386.4]], [[-191.8, -5406], [-205, -5436.6]], [[-207.9, -5443.8], [-215.6, -5463.7]], [[-153.8, -5422.5], [-181, -5489.6]], [[-233.4, -5513.2], [-241, -5537.5]], [[-242.3, -5541.6], [-257.4, -5589.2]], [[-128.9, -5371.3], [-139, -5391.1]], [[-143.4, -5400.1], [-152.9, -5421.3]]], { d: 1.2, h: 1.05 }),
  /* street trees of the Park District */
  ...walkTrees(PW1, 15, 0, 9), ...walkTrees([PW2[6], PW2[7], PW2[8], PW2[11], PW2[12], PW2[18]], 17, 0, 8), ...walkTrees([[[73.3, -5222.4], [53.9, -5194.9], [40.3, -5179.4], [24.6, -5167.2]], [[65.8, -5174.3], [81.9, -5200.3]], [[18.3, -5135.5], [54.6, -5162.4]]], 11, 0, 8),
  /* chargers with their backs to the pines, board pens */
  chargers(-263, -5053.6, Math.PI - .02, 6), chargers(-236, -5054.4, Math.PI + .03, 4), pen(-213.5, -5062.6, -.32, 7),
  /* islands in the south lot, turned with the rows */
  ...isles(ISS, IN, 9, 2.6),
  /* and in the big lot along Six Forks: ends of the curved rows */
  ...isles(ISL, IN, 8, 2.8), ...isles(ISB, -30 * D, 9, 2.6),
];
