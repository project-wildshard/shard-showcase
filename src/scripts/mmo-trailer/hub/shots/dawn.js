// The dawn light for the film's last shots, looked at from four places: the
// walk in, the crossroads, the green and the square from above.
import { VILLAGE } from '../core/sets.js';

const at = [[[-58, 3.2, 78], [-20, 3.4, 25], 48], [[-16, 2.2, 3.5], [30, 3, -2], 46], [[-28, 1.7, 16], [-8, 2.2, 10], 46], [[-330, 190, 300], [0, 0, 0], 40]];
export default {
  modules: [...VILLAGE], sun: 'dawn', sky: 'dawn', shutter: 0, shadow: { near: 60, far: 420 },
  camera: { keys: at.map(([p, look, fov], f) => ({ f, p, look, fov, rest: true })) },
};
