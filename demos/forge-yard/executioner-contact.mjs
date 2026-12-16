import * as T from 'three';

const pads = [
 // Joint, local width/depth, span of heights receiving contact, maximum opacity.
 ['footL', .17, .25, .04, .40, .56],
 ['footR', .17, .25, .04, .40, .56],
 ['pelvis', .39, .44, .20, .71, .48],
 ['chest', .42, .42, .17, .77, .54],
 ['head', .28, .28, .14, .49, .44],
 ['handL', .16, .18, .07, .30, .35],
 ['handR', .16, .18, .07, .30, .35],
];

export function executionerContact(parent, skeleton) {
 const joints = pads.map(([name]) => skeleton.getObjectByName(name));
 if (joints.some(joint => !joint)) return null;

 const centers = pads.map(() => new T.Vector3());
 const specs = pads.map(([, width, depth, low, high]) => new T.Vector4(width, depth, low, high));
 const weights = pads.map(pad => pad[5]);
 const position = new T.Vector3();
 const inverse = new T.Matrix4();
 const geometry = new T.PlaneGeometry(4, 4);
 geometry.rotateX(-Math.PI / 2);
 const material = new T.ShaderMaterial({
  transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
  uniforms: {centers: {value: centers}, specs: {value: specs}, weights: {value: weights}},
  vertexShader: `
   varying vec2 ground;
   void main() {
    ground = position.xz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
   }
  `,
  fragmentShader: `
   uniform vec3 centers[7];
   uniform vec4 specs[7];
   uniform float weights[7];
   varying vec2 ground;
   void main() {
    float coverage = 0.0;
    for (int i = 0; i < 7; i++) {
     vec3 p = centers[i];
     vec4 pad = specs[i];
     float lifted = smoothstep(pad.z, pad.w, p.y);
     vec2 d = (ground - p.xz) / (pad.xy * (1.0 + 0.38 * lifted));
     float shape = 1.0 - smoothstep(0.08, 1.0, dot(d, d));
     // A boot can overlap the body on landing; don't multiply black patches.
     coverage = max(coverage, shape * weights[i] * (1.0 - lifted));
    }
    gl_FragColor = vec4(0.012, 0.019, 0.026, coverage);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `,
 });
 const plane = new T.Mesh(geometry, material);
 plane.position.y = .012;
 plane.renderOrder = 1;
 parent.add(plane);
 return {
  update() {
   parent.updateMatrixWorld(true);
   inverse.copy(parent.matrixWorld).invert();
   joints.forEach((joint, i) => {
    centers[i].copy(position.setFromMatrixPosition(joint.matrixWorld).applyMatrix4(inverse));
   });
  },
  dispose() {
   plane.removeFromParent();
   geometry.dispose();
   material.dispose();
  },
 };
}
