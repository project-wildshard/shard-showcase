// Who runs toward the first border, as a layer: the spirit of `waking`, in the
// hunter's stride and under the same lens (lap/border.mjs border-1 --before).
import sheet from '../../lap/borders/border-1.json';

export default {
  modules: [{ name: 'runner', ...sheet.before }],
  sun: 'day', sky: 'day', near: 0.1, shutter: sheet.shutter, shadow: { near: 32, far: 400 },
  camera: { keys: [{ f: 0, p: [6, 0.9, -215], look: [0, 0.9, -222], fov: 32 }] },
};
