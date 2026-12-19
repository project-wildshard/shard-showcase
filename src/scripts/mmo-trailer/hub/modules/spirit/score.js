// Places and moments the spirit's shots and their cameras share. Frames are
// the shot's own; a beat is 18.

// --- waking (144 frames): in the tall grass, a little right of the middle
export const AT = [-100.46, 111.04];
export const YAW = -7; // facing just past the lens, toward the sun
export const BEATS = {
  ignite: 10, // the first light hangs in the air
  burst: 24, // the body starts out from the heart
  formed: 68, // fingertips and toes are there
  eyes: 58, // the lids begin to open
  hands: 74, // one look at the hands, on the way up
  rise: 82, // weight goes onto the front foot
  turn: 104, // still rising, the head comes round; the eyes are on you by 115
  up: 108, // on both feet
};

// --- walk-in (72 frames): down the path, and the lens goes up over it
export const WALK = { from: [-57.8, 77.3], dir: [0.631, -0.776], speed: 1.9 };

// --- scatter (90 frames): three dozen where the roads cross, each group on its way to a world
const SW = [[-13, 19], [-19, 24], [-29, 35], [-38, 48], [-47, 64], [-60, 80], [-74, 88], [-86, 98], [-98, 114], [-158, 172]];
export const CROWD = {
  at: [2, 0], count: 36, lens: [5.2, 11.6], aim: [1.2, 0],
  go: 20, first: 0, // the frame of the first step, and whose road it is: 'you', to the north
  next: [23, 36], // when the others go
  // the world at the end of each road, as the grid has them, and its colour (modules/gods/score.js)
  worlds: ['pine-hollow', 'mossgate', 'nalati', 'driftwood', 'sky-reach', 'brasscap', 'signal-dunes', 'cratefall'],
  // what that world's hero wears; the nearest runners flicker into it
  heroes: { 'pine-hollow': ['hood', 'rifle'], brasscap: ['hat', 'rifle'], mossgate: ['cap', 'scarf'], 'signal-dunes': ['hood', 'scarf'], 'sky-reach': ['scarf', 'staff'], nalati: ['cape', 'rifle'], cratefall: ['pack'], driftwood: ['pack', 'staff'] },
  ways: [ // n, ne, e, se, s, sw, w, nw, each from the crossing
    [[2, 2], [0, -8], [0, -312]], [[2, 0], [40, 1.8], [58, 1], [96, -38], [142, -96], [180, -160], [238, -238]], [[0, 1], [45, 2], [110, -6], [180, 5], [240, 0]],
    [[2, 1], [5, 22], [9, 42], [15, 58], [33, 80], [60, 104], [98, 140], [168, 182]], [[1, 0], [3, 40], [-4, 110], [3, 180], [0, 240]], [[2, 0], [-6, 10], ...SW],
    [[2, 0], [-45, -2], [-105, 6], [-180, -4], [-240, 0]], [[2, -1], [-36, -2], [-47, -12], [-56, -27], [-72, -44], [-84, -84], [-130, -136], [-186, -180]],
  ],
};
