// Where the named jumps are. Data only: the city builders read it too, to keep parked cars off the run-up and the landing.
// id, name, x, z, heading, [length, width, height], goals in metres [bronze, silver, gold], one line about it
export const JUMPS = [
  ['dorton', 'Raise the Roof', 0, 0, 0, [34, 7, 10.4], [30, 50, 75], 'Up the ramp, across the roof of Dorton Arena, off the high edge. They held cattle shows in here. Nobody asked the cattle.'],
  ['wye', 'Boylan Wye', -756.7, 1347.4, 3.253, [18, 7, 5.6], [30, 42, 55], 'Over the railroad tracks at Boylan. The train has the right of way. You have the altitude.'],
  ['bigfield', 'Big Field Energy', -1855.3, 1904.5, 5.838, [26, 8, 9], [35, 50, 70], 'Dix Park, wide open sky, no excuses.'],
  ['pullen', 'Howell, That Escalated', -2251.6, 1064.6, 2.196, [18, 7, 5.6], [28, 40, 52], 'Clear Lake Howell in Pullen Park. The pedal boats are judging your form.'],
  ['inner', 'Inner Loop, Outer Space', -4897.6, -1737.2, .984, [26, 8, 9], [30, 44, 60], 'Right over the Beltline. Inner Loop, Outer Loop, over the loop.'],
  ['outer', 'Beltline Bypass', 5283.5, -472.6, 3.887, [26, 8, 9], [35, 50, 66], 'The only way across I-440 at rush hour.'],
  ['capital', 'Capital Gains', 136.2, -997.6, 2.542, [18, 7, 5.6], [26, 38, 48], 'Over Capital Boulevard, where the potholes are on their third generation.'],
  ['western', 'Go West, Young Wagon', -2575.4, 1249.2, .462, [18, 7, 5.6], [34, 50, 66], 'Over Western Boulevard, which runs east too. Raleigh does not explain itself.'],
  ['crabtree', 'Crabtree Canyon', 1201, -2863.1, .427, [26, 8, 9], [30, 45, 60], 'Over Crabtree Creek. When it floods, this counts as the main road.'],
  ['walnut', 'Walnut Creek Crossing', 1308.5, 3112.2, 5.813, [18, 7, 5.6], [26, 38, 50], 'Over the creek by the greenway. The herons have filed a complaint.'],
  ['market', 'Fresh Produce', -2102, 3026.1, 3.557, [18, 7, 5.6], [25, 36, 45], 'Up and over at the State Farmers Market. Free range.'],
  ['tailgate', 'Tailgate Party', -7474.7, -601.6, 4.6, [26, 8, 9], [35, 52, 70], 'Over the stadium lots. Somebody down there is still grilling from September.'],
  ['gyre', 'Modern Art', 0, 0, 0, [8, 4.6, 1.5], [10, 16, 22], 'Through the red clay ring at the art museum. Call it a performance piece.'],
  ['halifax', 'Separation of Powers', 86.9, 508.3, .016, [11, 6, 3.1], [18, 26, 34], 'Halifax Mall, right behind the Legislature. The motion carries.'],
  ['midtown', 'Outlet Mall', 1565.6, -3409.2, 4.023, [18, 7, 5.6], [28, 42, 58], 'Across the rooftops off Six Forks Road. Which has more than six forks.'],
  ['raleigh', 'Atlantic Overture', 1186.3, -2612.7, 6.147, [18, 7, 5.6], [26, 38, 50], 'Off Wake Forest Road and onto somebody\'s roof. Leave a note.'],
  ['east', 'Eastside Elevator', 3627.5, 576.5, 2.301, [18, 7, 5.6], [26, 38, 50], 'Going up. WakeMed is a mile east, which is either a coincidence or planning.'],
];
export const GYRE = [-5498.5, -1992.2, -.75]; // the middle ring: center and turn
const D0 = [-6363, -445], DA = Math.atan2(-43.2, 85.6), cs = Math.cos(DA), sn = Math.sin(DA);
for (const j of JUMPS) { if (j[0] === 'dorton') { const u = 43 + j[5][0] / 2; j[2] = D0[0] + u * cs; j[3] = D0[1] + u * sn; j[4] = Math.atan2(-cs, sn); } if (j[0] === 'gyre') { const n = GYRE[2], d = 13.5; const S = Math.sin(n), C = Math.cos(n); j[2] = GYRE[0] - S * d; j[3] = GYRE[1] + C * d; j[4] = Math.atan2(S, C); } }
export const RUN = 95, OUT = 95; // metres kept clear before and after a ramp
// inside the ramp itself or on its run-up: nothing of a street file stands here
export const onRamp = (x, z) => JUMPS.some(([, , jx, jz, a, d]) => { const dx = x - jx, dz = z - jz; if (!d || Math.abs(dx) > 60 || Math.abs(dz) > 60) return false; const S = Math.sin(a), C = -Math.cos(a), f = dx * S + dz * C; return f > -42 && f < d[0] / 2 + 1 && Math.abs(dx * -C + dz * S) < d[1] / 2 + .6; });
export const clearOfJumps = (x, z) => !JUMPS.some(([id, , jx, jz, a, d]) => { if (!d) return false; const dx = x - jx, dz = z - jz; if (Math.abs(dx) > 110 || Math.abs(dz) > 110) return false; const S = Math.sin(a), C = -Math.cos(a), f = dx * S + dz * C, l = dx * -C + dz * S; return f > -RUN && f < (id === 'dorton' ? 0 : OUT) && Math.abs(l) < d[1] / 2 + (f > 20 ? 5 : 2.6); });
