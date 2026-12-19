// Where the village is torn off in `walk-in`, and what stands behind the tear.
// The real grid has the break 250 m out; from a footpath that is a line no one
// sees. So for this one shot the land ends just behind the last houses, and two
// real lands stand there, nearer and higher than on the grid.

/** the middle the tear runs round, and how far out it is: [degrees clockwise from north, metres] */
export const MIDDLE = [-10, 10];
export const TEAR = [[-180, 420], [-90, 420], [-72, 230], [-52, 128], [-34, 100], [-12, 90], [12, 92], [38, 82], [62, 74], [88, 72], [108, 66], [124, 72], [140, 110], [158, 420], [180, 420]];

/** the two lands: where their middle stands, how much higher than in their room */
export const LANDS = [
  { zone: 'pine-hollow', at: [-178, -378], lift: 26 },
  { zone: 'brasscap', at: [352, 24], lift: 14 },
];
export const FRAMES = 72;

/** the tear's distance from the middle at an angle in degrees */
export function reach(a) {
  a = ((a + 180) % 360 + 360) % 360 - 180; let i = 0; while (a > TEAR[i + 1][0]) i++;
  const t = (a - TEAR[i][0]) / (TEAR[i + 1][0] - TEAR[i][0]), s = t * t * (3 - 2 * t); return TEAR[i][1] + (TEAR[i + 1][1] - TEAR[i][1]) * s;
}

/** a crack that runs in from the tear between the houses and over the footpath: [x, z, width] */
export const CRACK = [[58, 27, 3.4], [44, 25, 2.9], [33, 28, 2.5], [22, 27.5, 2.3], [12, 30, 2.1], [3, 27.5, 1.9], [-6, 30, 1.8], [-16, 30, 1.6], [-23, 36, 1.5], [-29, 39.5, 1.3], [-34, 46, 1.2], [-41, 47.5, 1.0], [-45, 54, 0.8], [-50, 57, 0.6], [-52.5, 62, 0.3], [-56, 64, 0.05]];
