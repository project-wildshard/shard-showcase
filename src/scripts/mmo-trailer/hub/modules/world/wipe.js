// One body gives way to the next from the ground up: at any height only one
// of them is there, so there are never two. The joiner's own layers do it in
// their shader (layers.js), and figure() does it for a drawn figure, whatever
// its materials are.
import * as THREE from 'three';

const on = (a, b, k) => Math.max(0, Math.min(1, (k - a) / (b - a)));
/** heights over the ground, k frames after the change: the first body stands above `one`, the next below `two`, the spirit between */
export const lines = (k) => ({ one: (k + 4.5) * 0.55, two: k < 5 ? -1 : (k - 3.5) * 0.6, lit: on(-9, -5, k), own: on(8, 15, k) });

const CUT = `uniform vec2 uWipe,uWipeRes; uniform vec4 uWipeRow;
void main(){ { float w=1./gl_FragCoord.w, y=dot(uWipeRow,vec4((gl_FragCoord.xy/uWipeRes*2.-1.)*w,(gl_FragCoord.z*2.-1.)*w,w)); if(y<uWipe.x||y>uWipe.y) discard; }`;

/** a figure's materials learn to leave out what is not between two heights (world metres) */
export function figure(group) {
  const u = { uWipe: { value: new THREE.Vector2(-1e4, 1e4) }, uWipeRow: { value: new THREE.Vector4() }, uWipeRes: { value: new THREE.Vector2(1, 1) } }, inv = new THREE.Matrix4(), seen = new Set(), view = new THREE.Vector4();
  group.traverse((o) => {
    if (!o.material) return;
    const was = o.onBeforeRender;
    o.onBeforeRender = function (r, s, cam, ...rest) {
      was?.call(this, r, s, cam, ...rest);
      inv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert();
      const e = inv.elements; u.uWipeRow.value.set(e[1], e[5], e[9], e[13]);
      r.getCurrentViewport(view); u.uWipeRes.value.set(view.z, view.w);
      for (const m of [o.material].flat()) m.uniformsNeedUpdate = true;
    };
    for (const m of [o.material].flat()) {
      if (seen.has(m) || !m.isShaderMaterial) continue;
      seen.add(m);
      if (!m.fragmentShader.includes('void main(){')) throw new Error('wipe: a shader without "void main(){"');
      Object.assign(m.uniforms, u); m.fragmentShader = m.fragmentShader.replace('void main(){', CUT); m.needsUpdate = true;
    }
  });
  return (from, to) => u.uWipe.value.set(from, to);
}
