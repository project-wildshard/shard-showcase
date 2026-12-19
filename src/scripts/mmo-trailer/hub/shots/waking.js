// 13.8-19.8 s: from the ground in the tall grass, the village beyond.
import { heightAt } from '../core/ground.js';
import { VILLAGE } from '../core/sets.js';

export default {
  modules: [{ name: 'sky', shadow: 0 }, ...VILLAGE], sun: { base: 'day', az: 66, el: 19, power: 5.6, color: [1, 0.82, 0.56] }, sky: { base: 'day', contrast: 1.22, exposure: 0.68, glow: [2.6, 1.95, 1.2], haze: [0.0013, 1 / 34, 8, 0.9] }, near: 0.03, wind: 1.5,
  camera: { hand: 0.006, keys: [
    { f: 0, p: [-102.2, heightAt(-102.2, 112.3) + 0.46, 112.3], look: [-60, heightAt(-102.2, 112.3) + 1.6, 78], fov: 46, rest: true },
    { f: 180, p: [-101.6, heightAt(-101.6, 111.7) + 0.78, 111.7], look: [-60, heightAt(-102.2, 112.3) + 1.6, 78], fov: 46 }] },
  samples: 96, lens: { aperture: 0.0024, focus: 3.2 },
  shadow: { near: 24, far: 400 },
};
