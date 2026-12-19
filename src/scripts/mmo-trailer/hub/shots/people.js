// The eight villagers in a row in the south meadow, a crowd behind them and
// people on the road; for checking, not for the film.
import { heightAt } from '../core/ground.js';

const y = heightAt(7, 78);
export default {
  modules: ['land', { name: 'people', cast: 'row', crowd: [{ count: 50, at: [8, 56], radius: 6, face: [7, 82] }, { count: 14, from: [-12, 66], to: [30, 64], width: 2 }] }], sun: 'day', sky: 'day',
  camera: { keys: [{ f: 0, p: [7.2, y + 1.5, 82.5], look: [7.2, y + 0.95, 74], fov: 46, rest: true }] },
  shadow: { near: 9, far: 400, at: [7, y, 74] },
};
