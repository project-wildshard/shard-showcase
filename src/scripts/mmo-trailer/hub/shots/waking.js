// 13.8-19.8 s: from the ground in the tall grass, the village beyond.
import { heightAt } from '../core/ground.js';
import { VILLAGE } from '../core/sets.js';

export default {
  modules: [...VILLAGE], sun: { base: 'day', az: 74, el: 30 }, sky: 'day', near: 0.03,
  camera: { hand: 0.006, keys: [
    { f: 0, p: [-99.6, heightAt(-99.6, 115.8) + 0.34, 115.8], look: [-60, heightAt(-99.6, 115.8) + 1.2, 74], fov: 46, rest: true },
    { f: 180, p: [-98.9, heightAt(-98.9, 115.1) + 0.5, 115.1], look: [-60, heightAt(-99.6, 115.8) + 1.2, 74], fov: 46 }] },
  lens: { aperture: 0.005, focus: 2.4 },
  shadow: { near: 24, far: 400 },
};
