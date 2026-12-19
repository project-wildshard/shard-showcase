// One finished frame = many quick ones added up. Each sub-sample moves the
// clock inside the shutter, the lens inside its aperture, the pixel inside
// itself, the sun inside its disc and the sky light to another part of the sky.
// The sum has clean edges, motion blur, focus, soft shadows and true open-sky
// shading, and it is the same every time.
import * as THREE from 'three';
import { hub } from './chunks.js';
import { halton } from './rng.js';
import { skyRadiance } from './sky.js';
import { BLUR, COPY, DOWN, FINISH, SCREEN, UP } from './post.js';

const LAYER = { all: 0, cast: 1, castFar: 2, kept: 3, occluder: 4 };
const bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);

const target = (w, h, type, opts = {}) => new THREE.WebGLRenderTarget(w, h, {
  type, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, ...opts,
});

export class Pipeline {
  constructor({ width, height }) {
    this.w = width; this.h = height; hub.uHubRes.value.set(width, height);
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
    r.setPixelRatio(1); r.setSize(width, height, false);
    r.autoClear = false; r.shadowMap.enabled = false; r.info.autoReset = false;
    r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping;
    const gl = r.getContext();
    gl.getExtension('EXT_color_buffer_float'); gl.getExtension('EXT_float_blend'); gl.getExtension('OES_texture_float_linear');
    const depth = () => { const d = new THREE.DepthTexture(width, height, THREE.FloatType); return d; };
    this.scene = target(width, height, THREE.HalfFloatType, { depthTexture: depth() });
    this.mask = target(width, height, THREE.HalfFloatType, { depthTexture: depth() });
    this.dist = target(width, height, THREE.FloatType, { depthTexture: depth(), minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    this.sum = target(width, height, THREE.FloatType, { depthBuffer: false });
    this.out = target(width, height, THREE.UnsignedByteType, { depthBuffer: false });
    this.mips = [];
    for (let i = 1; i <= 7; i++) {
      const w = Math.max(2, width >> i), h = Math.max(2, height >> i);
      this.mips.push([target(w, h, THREE.HalfFloatType, { depthBuffer: false }), target(w, h, THREE.HalfFloatType, { depthBuffer: false })]);
    }
    this.maps = {
      sunNear: this.shadowTarget(4096), sunFar: this.shadowTarget(8192),
      skyNear: this.shadowTarget(2048), skyFar: this.shadowTarget(4096),
    };
    this.noMap = this.shadowTarget(1);
    for (const t of [this.noMap, ...Object.values(this.maps)]) { r.setRenderTarget(t); r.clear(true, true, false); }
    this.ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 10);
    this.ortho.matrixAutoUpdate = false;
    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 6000);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.quadScene = new THREE.Scene(); this.quadScene.add(this.quad);
    this.flat = new THREE.Camera();
    const mat = (fragmentShader, uniforms, extra = {}) => new THREE.ShaderMaterial({
      vertexShader: SCREEN, fragmentShader, uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending, ...extra,
    });
    this.copy = mat(COPY, { tA: { value: null }, tM: { value: null }, uGain: { value: 1 }, uUseMask: { value: 0 }, uMaskOnly: { value: 0 } },
      { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, transparent: true });
    this.down = mat(DOWN, { tA: { value: null }, uPx: { value: new THREE.Vector2() }, uFirst: { value: 0 } });
    this.blur = mat(BLUR, { tA: { value: null }, uDir: { value: new THREE.Vector2() } });
    this.up = mat(UP, { tA: { value: null }, tB: { value: null }, uMix: { value: 0.5 } });
    this.finish = mat(FINISH, {
      tA: { value: null }, tBloom: { value: null }, uExposure: { value: 1 }, uBloom: { value: 0.05 }, uAlpha: { value: 0 },
      uSharp: { value: 0.35 }, uMask: { value: 0 }, uPx: { value: new THREE.Vector2(1 / width, 1 / height) }, uContrast: { value: 1.06 }, uSat: { value: 1.06 },
    });
  }

  shadowTarget(size) {
    const t = new THREE.WebGLRenderTarget(size, size, { format: THREE.RedFormat, type: THREE.UnsignedByteType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    const d = t.depthTexture = new THREE.DepthTexture(size, size, THREE.UnsignedIntType);
    d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter;
    return t;
  }

  /** a pass cannot read the map it writes, so only the picture has the maps bound */
  mode(pass) {
    hub.uHubPass.value = pass;
    const m = this.maps, on = pass === 0, none = this.noMap.depthTexture;
    hub.uSunNear.value = on ? m.sunNear.depthTexture : none; hub.uSunFar.value = on ? m.sunFar.depthTexture : none;
    hub.uSkyNear.value = on ? m.skyNear.depthTexture : none; hub.uSkyFar.value = on ? m.skyFar.depthTexture : none;
  }

  blit(material, to, { clear = false } = {}) {
    const r = this.renderer;
    this.quad.material = material;
    r.setRenderTarget(to);
    if (clear) { r.setClearColor(0, 0); r.clear(true, false, false); }
    r.render(this.quadScene, this.flat);
  }

  /** depth of the scene from a direction, over a disc of `radius` about `centre` */
  shadow(scene, map, matrix, dir, centre, radius, layer, i) {
    const cam = this.ortho, r = this.renderer, size = map.width, reach = radius + 260;
    const up = Math.abs(dir.y) > 0.99 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    cam.left = -radius; cam.right = radius; cam.top = radius; cam.bottom = -radius; cam.near = 0; cam.far = reach * 2;
    cam.matrix.lookAt(dir, new THREE.Vector3(), up);
    const x = new THREE.Vector3().setFromMatrixColumn(cam.matrix, 0), y = new THREE.Vector3().setFromMatrixColumn(cam.matrix, 1);
    const px = 2 * radius / size; // slide inside a texel, so the steps of the map average away
    const at = centre.clone().addScaledVector(dir, reach).addScaledVector(x, (halton(i + 1, 5) - 0.5) * px).addScaledVector(y, (halton(i + 1, 7) - 0.5) * px);
    cam.matrix.setPosition(at); cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
    cam.layers.set(layer);
    r.setRenderTarget(map); r.setClearColor(0, 0); r.clear(true, true, false);
    r.render(scene, cam);
    matrix.multiplyMatrices(bias, cam.projectionMatrix).multiply(cam.matrixWorldInverse);
  }

  /** sort what casts and what a mask keeps onto layers, every frame: modules may switch things */
  layers(scene, keep) {
    const walk = (o, kept) => {
      if (keep && (keep.includes(o.name) || keep.includes(o.userData.mask))) kept = true;
      if (o.isMesh || o.isPoints || o.isLine || o.isSprite) {
        const L = o.layers, sky = o.userData.sky;
        L.disable(LAYER.cast); L.disable(LAYER.castFar); L.disable(LAYER.kept); L.disable(LAYER.occluder);
        if (o.castShadow && !sky) { if (!o.userData.farOnly) L.enable(LAYER.cast); if (!o.userData.nearOnly) L.enable(LAYER.castFar); }
        const solid = !sky && !(Array.isArray(o.material) ? o.material[0] : o.material).transparent;
        if (kept && (solid || o.userData.maskSolid)) L.enable(LAYER.kept);
        else if (solid) L.enable(LAYER.occluder);
      }
      for (const c of o.children) walk(c, kept);
    };
    walk(scene, false);
  }

  /**
   * opts: { samples, shutter (0..1 of a frame), pass: 'beauty'|'mask'|'depth', keep: names|null,
   *         alpha, black, bloom, look, sun, lens, near, far, shadow }
   */
  async frame(scene, f, opts, at, update) {
    const r = this.renderer, cam = this.camera, { look, sun } = opts;
    const N = opts.pass === 'depth' ? 1 : opts.samples;
    this.setLook(opts);
    r.setRenderTarget(this.sum); r.setClearColor(0, 0); r.clear(true, false, false);
    r.info.reset();
    for (let i = 0; i < N; i++) {
      const s = N === 1 ? 0.5 : (i + 0.5) / N;
      const ff = f + (N === 1 ? 0 : (s - 0.5) * opts.shutter);
      const shotCam = at(ff);
      // pixel: a soft-edged filter a little wider than one pixel
      const tri = (u) => (u < 0.5 ? Math.sqrt(2 * u) - 1 : 1 - Math.sqrt(2 - 2 * u));
      const jx = N === 1 ? 0 : tri(halton(i + 1, 2)) * 0.8, jy = N === 1 ? 0 : tri(halton(i + 1, 3)) * 0.8;
      cam.near = opts.near; cam.far = opts.far; cam.fov = shotCam.fov; cam.aspect = this.w / this.h;
      cam.position.copy(shotCam.p); cam.quaternion.copy(shotCam.q);
      cam.clearViewOffset(); cam.updateProjectionMatrix();
      const P = cam.projectionMatrix.elements;
      P[8] += 2 * jx / this.w; P[9] += 2 * jy / this.h;
      const lens = opts.lens && opts.lens(ff, shotCam);
      if (lens && N > 1) {
        const a = 2 * Math.PI * halton(i + 1, 11), q = Math.sqrt(halton(i + 1, 13)) * lens.aperture;
        const dx = Math.cos(a) * q, dy = Math.sin(a) * q;
        cam.position.add(new THREE.Vector3(dx, dy, 0).applyQuaternion(cam.quaternion));
        P[8] -= P[0] * dx / lens.focus; P[9] -= P[5] * dy / lens.focus;
      }
      cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      cam.updateMatrixWorld(true);
      update(ff, i, N);
      scene.updateMatrixWorld();
      if (i === 0) this.layers(scene, opts.keep);
      hub.uHubSeed.value = s; hub.uHubTime.value = (opts.start + ff) / 30;
      hub.uHubInvProj.value.copy(cam.projectionMatrixInverse); hub.uHubCamWorld.value.copy(cam.matrixWorld);
      hub.uHubEye.value.copy(cam.position);
      if (opts.pass === 'beauty') {
        this.lights(scene, i, N, opts, shotCam);
        this.mode(0);
        cam.layers.set(LAYER.all);
        r.setRenderTarget(this.scene); r.setClearColor(0, opts.alpha && !opts.black ? 0 : 1); r.clear(true, true, false);
        r.render(scene, cam);
      }
      if (opts.pass === 'mask' || opts.keep) this.maskPass(scene, cam);
      if (opts.pass === 'depth') {
        this.mode(2);
        cam.layers.set(LAYER.occluder); cam.layers.enable(LAYER.kept);
        r.setRenderTarget(this.dist); r.setClearColor(0, 0); r.clear(true, true, false);
        r.render(scene, cam);
        return this.readDepth();
      }
      const u = this.copy.uniforms;
      u.tA.value = this.scene.texture; u.tM.value = this.mask.texture; u.uGain.value = 1 / N;
      u.uUseMask.value = opts.keep ? 1 : 0; u.uMaskOnly.value = opts.pass === 'mask' ? 1 : 0;
      this.blit(this.copy, this.sum);
      if (i % 4 === 3) r.getContext().flush();
    }
    return this.develop(opts);
  }

  setLook({ look, sun, haze }) {
    const set = (u, a) => hub[u].value.fromArray(a);
    set('uZenith', look.zenith); set('uHorizon', look.horizon); set('uHorizonSun', look.horizonSun);
    set('uGlow', look.glow); set('uBelow', look.below); set('uBounce', look.bounce);
    hub.uHaze.value.fromArray(look.haze);
    if (!haze) hub.uHaze.value.x = 0;
    hub.uSunDir.value.copy(sun.dir);
  }

  lights(scene, i, N, { look, sun, shadow }, shotCam) {
    const basis = new THREE.Matrix4().lookAt(sun.dir, new THREE.Vector3(), new THREE.Vector3(0, 1, 0));
    const a = 2 * Math.PI * halton(i + 1, 3), q = Math.sqrt(halton(i + 1, 2)) * sun.size * Math.PI / 180;
    const s = sun.dir.clone().addScaledVector(new THREE.Vector3().setFromMatrixColumn(basis, 0), Math.cos(a) * q)
      .addScaledVector(new THREE.Vector3().setFromMatrixColumn(basis, 1), Math.sin(a) * q).normalize();
    hub.uSunDir.value.copy(s);
    hub.uSunCol.value.fromArray(sun.color).multiplyScalar(sun.power);
    // the sky, one even piece of the dome at a time
    const y = 0.03 + 0.97 * ((i + 0.5) / N), b = 2 * Math.PI * ((i * 0.61803398875) % 1), c = Math.sqrt(1 - y * y);
    const d = hub.uSkyDir.value.set(Math.cos(b) * c, y, Math.sin(b) * c);
    hub.uSkyCol.value.copy(skyRadiance(look, sun.dir, d)).multiplyScalar(2 * Math.PI * look.light);
    const R = shadow.near, fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(shotCam.q); fwd.y = 0;
    if (fwd.lengthSq() > 1e-4) fwd.normalize();
    const near = shadow.at ? new THREE.Vector3(...shadow.at) : shotCam.p.clone().addScaledVector(fwd, R * 0.8);
    if (!shadow.at) near.y = shadow.ground?.(near.x, near.z) ?? 0;
    const far = new THREE.Vector3(...(shadow.centre ?? [0, 0, 0]));
    hub.uTexel.value.set(2 * R / this.maps.skyNear.width, 2 * shadow.far / this.maps.skyFar.width);
    this.mode(3);
    this.shadow(scene, this.maps.sunNear, hub.uSunNearM.value, s, near, R, LAYER.cast, i);
    this.shadow(scene, this.maps.sunFar, hub.uSunFarM.value, s, far, shadow.far, LAYER.castFar, i);
    this.shadow(scene, this.maps.skyNear, hub.uSkyNearM.value, d, near, R, LAYER.cast, i);
    this.shadow(scene, this.maps.skyFar, hub.uSkyFarM.value, d, far, shadow.far, LAYER.castFar, i);
    this.mode(0);
  }

  maskPass(scene, cam) {
    const r = this.renderer;
    r.setRenderTarget(this.mask); r.setClearColor(0, 0); r.clear(true, true, false);
    this.mode(1);
    hub.uHubMask.value = 0; cam.layers.set(LAYER.occluder); r.render(scene, cam);
    hub.uHubMask.value = 1; cam.layers.set(LAYER.kept); r.render(scene, cam);
    this.mode(0);
  }

  develop(opts) {
    this.check();
    const r = this.renderer, plain = opts.pass === 'mask';
    if (opts.bloom && !plain) {
      let from = this.sum;
      this.mips.forEach(([a, b], k) => {
        this.down.uniforms.tA.value = from.texture; this.down.uniforms.uPx.value.set(1 / from.width, 1 / from.height); this.down.uniforms.uFirst.value = k ? 0 : 1;
        this.blit(this.down, a);
        this.blur.uniforms.tA.value = a.texture; this.blur.uniforms.uDir.value.set(1 / a.width, 0); this.blit(this.blur, b);
        this.blur.uniforms.tA.value = b.texture; this.blur.uniforms.uDir.value.set(0, 1 / a.height); this.blit(this.blur, a);
        from = a;
      });
      for (let k = this.mips.length - 2; k >= 0; k--) {
        this.up.uniforms.tA.value = this.mips[k][0].texture; this.up.uniforms.tB.value = this.mips[k + 1][0].texture;
        this.blit(this.up, this.mips[k][1]);
        this.mips[k].reverse();
      }
    }
    const u = this.finish.uniforms;
    u.tA.value = this.sum.texture; u.tBloom.value = this.mips[0][0].texture;
    u.uBloom.value = opts.bloom && !plain ? (opts.look.bloom ?? 0.06) : 0;
    u.uExposure.value = opts.look.exposure; u.uContrast.value = opts.look.contrast ?? 1.06; u.uMask.value = plain ? 1 : 0; u.uAlpha.value = opts.alpha && !plain ? 1 : 0;
    u.uSharp.value = plain ? 0 : opts.sharp;
    this.blit(this.finish, this.out);
    const px = new Uint8Array(this.w * this.h * 4);
    r.readRenderTargetPixels(this.out, 0, 0, this.w, this.h, px);
    return flip(px, this.w * 4, this.h);
  }

  /** a draw the card refused leaves a hole without a word: make it an error */
  check() {
    const e = this.renderer.getContext().getError();
    if (e) throw new Error(`WebGL error ${e}: a draw was refused (a shader reads a map of the wrong kind, or the one being written?)`);
  }

  /** metres x 16, big-endian 16 bit; 65535 is sky */
  readDepth() {
    this.check();
    const n = this.w * this.h, px = new Float32Array(n * 4), out = new Uint8Array(n * 2);
    this.renderer.readRenderTargetPixels(this.dist, 0, 0, this.w, this.h, px);
    for (let i = 0; i < n; i++) {
      const d = px[i * 4], v = d > 0 ? Math.min(65534, Math.round(d * 16)) : 65535;
      out[i * 2] = v >> 8; out[i * 2 + 1] = v & 255;
    }
    return flip(out, this.w * 2, this.h);
  }
}

function flip(a, row, h) {
  const b = new a.constructor(a.length);
  for (let y = 0; y < h; y++) b.set(a.subarray(y * row, (y + 1) * row), (h - 1 - y) * row);
  return b;
}
