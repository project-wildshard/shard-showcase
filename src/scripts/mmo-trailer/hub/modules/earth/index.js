// Earth: a crossing on a wet night, and the puddle in it. It keeps its own
// little scene. For every quick picture the hub takes, it draws that scene
// twice, once as you see it and once upside down for the road to mirror, then
// puts road, rain and air together in one pass (road.js).
import * as THREE from 'three';
import { CAPS, FOLK, LIGHTS, RAIN_FRAG, RAIN_VERT } from './glsl.js';
import { Body, loadPeople, vec, walk } from './people.js';
import { photographs } from '../fall/land.js';
import { ROAD_FRAG, ROAD_VERT } from './road.js';
import { buildStreet, solid, umbrella } from './street.js';
import { noiseBlock, skyUniforms } from '../fall/sky.js';
import { CROWD, eye as head, PUDDLE, puddleState, rainClock, reflected, you } from './score.js';
import { look as fallLook } from '../fall/score.js';

export const val = (value) => ({ value });
const DROPS = 26000, fallFirst = { uDeck: val(new THREE.Vector4()), uDrift: val(new THREE.Vector3()), uHeap: val(new THREE.Vector3()) };

export default {
  async build(root, ctx) {
    const { rng } = ctx, S = new THREE.Scene(); S.matrixWorldAutoUpdate = true;
    const U = {
      uLP: val([...Array(LIGHTS)].map(() => new THREE.Vector4())), uLC: val([...Array(LIGHTS)].map(() => new THREE.Vector3())), uLD: val([...Array(LIGHTS)].map(() => new THREE.Vector4())), uLN: val(0),
      uEye: val(new THREE.Vector3()), uPud: val(new THREE.Vector4(...PUDDLE)), uPudC: val(new THREE.Vector3()), uRainT: val(0),
    };
    const lamps = buildStreet(S, U, { rng }).slice(0, LIGHTS);
    lamps.forEach((l, i) => { U.uLP.value[i].set(...l.p, l.size); U.uLC.value[i].set(...l.c); const d = new THREE.Vector3(...l.d); if (d.lengthSq()) d.normalize(); U.uLD.value[i].set(d.x, d.y, d.z, l.cos); });
    U.uLN.value = lamps.length;

    const set = await loadPeople();
    const crowd = CROWD.map((w) => {
      const body = new Body(set, w.who, solid(U, { cloth: true, tint: w.tint ?? [1, 1, 1] })); S.add(body.mesh);
      const brolly = w.umbrella ? umbrella(U, w.umbrella) : null; if (brolly) S.add(brolly);
      return { w, body, brolly };
    });
    const self = new Body(set, 'you', solid(U, { cloth: true, tint: [0.17, 0.15, 0.14] })); S.add(self.mesh);
    self.mesh.material.onBeforeCompile = (shader) => { shader.uniforms.uCut = self.cut; shader.fragmentShader = shader.fragmentShader.replace('void main(){', 'uniform float uCut; void main(){ if(vP.y>uCut) discard;'); };
    self.mesh.material.customProgramCacheKey = () => 'you'; self.cut = val(9);

    // ---- rain
    // the same body once more, seen from under the water: a dark shape with the other sky's light round it
    const under = new THREE.Scene(), from = new THREE.PerspectiveCamera(30, 1, 0.1, 20), shape = new THREE.WebGLRenderTarget(1024, 1024, { type: THREE.HalfFloatType, samples: 4 });
    const brow = val(new THREE.Vector3()), shade = new Body(set, 'you', new THREE.ShaderMaterial({ uniforms: { uBrow: brow }, side: THREE.DoubleSide, vertexShader: 'attribute vec4 paint; varying vec4 vPaint; varying vec3 vP,vN;\n#include <skinning_pars_vertex>\nvoid main(){ vec3 objectNormal=normal.xyz, transformed=position;\n#include <skinbase_vertex>\n#include <skinnormal_vertex>\n#include <skinning_vertex>\nvec4 w=modelMatrix*vec4(transformed,1.); vP=w.xyz; vN=mat3(modelMatrix)*objectNormal; vPaint=paint; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: 'varying vec4 vPaint; varying vec3 vP,vN; uniform vec3 uBrow; void main(){ vec3 v=normalize(cameraPosition-vP), n=normalize(vN); if(dot(n,v)<0.) n=-n; float nv=dot(n,v); vec3 base=pow(vPaint.rgb,vec3(2.2)); float up=dot(vP-uBrow,vec3(0.,.94,-.34)), hood=smoothstep(-.135,-.085,up)*step(length(vP.xz-uBrow.xz),.16); base*=mix(1.,mix(.50,.05,smoothstep(-.10,.035,up)),hood); float rim=pow(1.-nv,2.6)*(1.-hood); vec3 c=base*(vec3(.30,.36,.50)+vec3(.80,.62,.40)*max(dot(n,normalize(vec3(.4,.3,-.7))),0.))+vec3(2.6,1.7,.85)*rim*smoothstep(-.35,.5,n.x)+vec3(.35,.55,1.)*rim*smoothstep(.3,-.5,n.x)*.8; gl_FragColor=vec4(c,1.); }' })); under.add(shade.mesh);
    // the hood up, against the rain
    const hood = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying vec3 vP,vN,vL; void main(){ vec3 p=position; float low=smoothstep(.1,-1.,p.y); vec3 q=p*vec3(.132+.070*low,.190,.165+.02*low); q.y-=.05*low; q.z-=.018+.02*smoothstep(.2,1.,p.y); vL=p; vec4 w=modelMatrix*vec4(q,1.); vP=w.xyz; vN=mat3(modelMatrix)*normalize(p/vec3(.14,.172,.16)); gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: 'varying vec3 vP,vN,vL; void main(){ float hole=length(vec2(vL.x/.60,(vL.y+.30)/.76)); if(vL.z>0.&&hole<1.) discard; vec3 v=normalize(cameraPosition-vP), n=normalize(vN); bool in_=!gl_FrontFacing; if(dot(n,v)<0.) n=-n; float nv=dot(n,v), rim=pow(1.-nv,2.4); vec3 base=vec3(.25,.127,.014)*(in_?.10:1.); vec3 c=base*(vec3(.30,.36,.50)+vec3(.80,.62,.40)*max(dot(n,normalize(vec3(.4,.3,-.7))),0.)); if(!in_) c+=vec3(2.6,1.7,.85)*rim*smoothstep(-.35,.5,n.x)+vec3(.35,.55,1.)*rim*smoothstep(.3,-.5,n.x)*.8; if(vL.z>0.) c+=vec3(.9,.6,.3)*smoothstep(1.10,1.,hole)*.35; gl_FragColor=vec4(c,1.); }' })); under.add(hood); this.hood = hood;
    this.mirrorMe = (gl) => { gl.setRenderTarget(shape); gl.setClearColor(0, 0); gl.clear(true, true, false); gl.render(under, from); };
    Object.assign(this, { shade, from, shape, brow });

    const r = rng('rain'), rain = new THREE.InstancedBufferGeometry(), drops = new Float32Array(DROPS * 4); for (let i = 0; i < drops.length; i++) drops[i] = r();
    rain.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); rain.setIndex([0, 1, 2, 0, 2, 3]);
    rain.setAttribute('drop', new THREE.InstancedBufferAttribute(drops, 4)); rain.instanceCount = DROPS;
    const rainU = { ...U, uFall: val(new THREE.Vector3(0.9, -8.2, 0.7)), uRate: val(1), uNear: val(0), uDt: val(1e-3), uPix: val(new THREE.Vector2()) };
    const wet = new THREE.Mesh(rain, new THREE.ShaderMaterial({ vertexShader: RAIN_VERT, fragmentShader: RAIN_FRAG, uniforms: rainU, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, side: THREE.DoubleSide }));
    wet.frustumCulled = false; const sky1 = new THREE.Scene(); sky1.add(wet); // its own picture: the road is laid over the first one

    // ---- the road and the air, over the whole picture
    const sky = skyUniforms(); sky.uNoise.value = noiseBlock(); Object.assign(sky, { uIsle: val([...Array(6)].map(() => new THREE.Vector4())), uIsles: val(0) });
    const R = {
      ...U, ...sky, tSee: val(null), tSeeZ: val(null), tWet: val(null), tMir: val(null), tMirZ: val(null), uInvP: val(new THREE.Matrix4()), uCamW: val(new THREE.Matrix4()), uWide: val(new THREE.Matrix4()), uNF: val(new THREE.Vector2()), uRes: val(new THREE.Vector2()), uSeed: val(0), uN: val(1),
      uRip: val(1), uTime: val(0), uStep: val(new THREE.Vector4()), uLine: val(new THREE.Vector4()), uFrame: val(0), uCrack: val(0), uBroken: val(0),
      uTileP: val([...Array(9)].map(() => new THREE.Vector3())), uTileR: val([...Array(9)].map(() => new THREE.Matrix3())), uUpEye: val(new THREE.Vector3()), uDownEye: val(new THREE.Vector3()), uShow: val(1), uTip: val(0), uHead: val(new THREE.Vector3()), uNearWet: val(0.8), uDeckD: val(new THREE.Vector4()), uDriftD: val(new THREE.Vector3()), tLand: val(null), uPlate: val(new THREE.Matrix4()), uLand: val(0), uBlur: val(0), uWideSky: val(1), uMe: val(new THREE.Vector4()), tMe: val(null),
      uBound: val([...Array(FOLK)].map(() => new THREE.Vector4())), uCapA: val([...Array(FOLK * CAPS)].map(() => new THREE.Vector4())), uCapB: val([...Array(FOLK * CAPS)].map(() => new THREE.Vector4())), uUmb: val([...Array(FOLK)].map(() => new THREE.Vector4())), uUmbN: val([...Array(FOLK)].map(() => new THREE.Vector4())), uFolk: val(0),
    };
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: ROAD_VERT, fragmentShader: ROAD_FRAG, uniforms: R, depthTest: false, depthWrite: false, ...(ctx.options.tiles ? { defines: { TILES: '' }, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor } : {}) }));
    quad.frustumCulled = false; quad.renderOrder = ctx.options.tiles ? -400 : -500; root.add(quad);

    let see, mir, drizzle, first = 1; const cam = new THREE.PerspectiveCamera(), up = new THREE.Matrix4().makeScale(1, -1, 1); cam.matrixAutoUpdate = false; cam.matrixWorldAutoUpdate = false;
    const target = (w, h) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthTexture: Object.assign(new THREE.DepthTexture(w, h, THREE.FloatType), { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }) });
    quad.onBeforeRender = (gl, _scene, eye_) => {
      const eye = this.moved(eye_);
      const was = gl.getRenderTarget(), w = was?.width ?? 1920, h = was?.height ?? 1080;
      if (!see) { see = target(w, h); mir = target(w, h); drizzle = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthTexture: see.depthTexture }); R.tWet.value = drizzle.texture; R.tSee.value = see.texture; R.tSeeZ.value = see.depthTexture; R.tMir.value = mir.texture; R.tMirZ.value = mir.depthTexture; R.uRes.value.set(w, h); }
      const seed = ctx.hub.uHubSeed.value; if (seed <= first || seed < 0.06) first = Math.min(first, seed); const N = Math.max(1, Math.round(0.5 / first));
      R.uSeed.value = seed; R.uN.value = N; rainU.uPix.value.set(2 / w, 2 / h); rainU.uDt.value = (ctx.shot.shutter ?? 0.5) / 30 / N;
      R.uInvP.value.copy(eye.projectionMatrixInverse); R.uCamW.value.copy(eye.matrixWorld); U.uEye.value.setFromMatrixPosition(eye.matrixWorld); R.uNF.value.set(eye.near, eye.far);
      S.updateMatrixWorld();
      const draw = (to) => { gl.setRenderTarget(to); gl.setClearColor(0, 1); gl.clear(true, true, false); gl.render(S, cam); };
      cam.near = eye.near; cam.far = eye.far; cam.matrixWorld.copy(eye.matrixWorld); cam.matrixWorldInverse.copy(eye.matrixWorldInverse); cam.projectionMatrix.copy(eye.projectionMatrix); cam.projectionMatrixInverse.copy(eye.projectionMatrixInverse);
      self.cut.value = self.low; draw(see); gl.setRenderTarget(drizzle); gl.clear(true, false, false); gl.render(sky1, cam);
      // upside down, and a little wider, so a rough road still finds what it mirrors
      const P = cam.projectionMatrix.elements; for (const k of [0, 4, 8, 12]) P[k] *= 0.78; for (const k of [1, 5, 9, 13]) P[k] *= 0.72;
      R.uWide.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      cam.matrixWorldInverse.multiply(up); cam.matrixWorld.copy(cam.matrixWorldInverse).invert(); U.uEye.value.y *= -1; // the eye below the road
      this.mirrorMe(gl); R.tMe.value = shape.texture; self.cut.value = 9; draw(mir); U.uEye.value.y *= -1;
      gl.setRenderTarget(was);
    };
    const land = ctx.options.land ? await photographs(ctx, () => 0) : null, away = new THREE.PerspectiveCamera();
    this.shift = new THREE.Vector3(); this.moved = (eye) => { if (!ctx.options.tiles) return eye; away.near = eye.near; away.far = eye.far; away.matrixWorld.copy(eye.matrixWorld); away.matrixWorld.elements[12] += this.shift.x; away.matrixWorld.elements[13] += this.shift.y; away.matrixWorld.elements[14] += this.shift.z; away.matrixWorldInverse.copy(away.matrixWorld).invert(); away.projectionMatrix.copy(eye.projectionMatrix); away.projectionMatrixInverse.copy(eye.projectionMatrixInverse); return away; }; // seen through the broken puddle
    { const all = { ...skyUniforms(), ...fallFirst, uIsle: val([...Array(6)].map(() => new THREE.Vector4())), uIsles: val(0) }; fallLook(all, 0); }
    Object.assign(this, { S, U, R, rainU, crowd, self, quad, sky, land });
    return this;
  },

  update(f, ctx) {
    const { U, R, rainU, crowd, self } = this, tiles = ctx.options.tiles, T = (ctx.start - 90 + f) / 30;
    if (tiles) { // in the fall: only the nine pieces of road, going on from where the puddle left them
      this.quad.visible = f < tiles.until; if (!this.quad.visible) return;
      this.shift.copy(head(T).p).sub(tiles.eye(f).p); R.uBlur.value = 0.022 * (1 - ctx.smooth(0, tiles.until, f));
    }
    const [rt, rate] = rainClock(T); U.uRainT.value = rt; rainU.uRate.value = rate; rainU.uNear.value = T >= 72 / 30 - 1e-4 ? 1 : 0;
    // ---- people, their umbrellas, and what of them stands in the light
    let k = 0;
    const cap = (a, b, r) => { R.uCapA.value[k].set(a.x, a.y, a.z, r); R.uCapB.value[k++].set(b.x, b.y, b.z, 0); };
    crowd.forEach(({ w, body, brolly }, i) => {
      const at = walk(body, w, rt); k = i * CAPS;
      cap(body.where('thigh_l'), body.where('calf_l'), 0.085); cap(body.where('calf_l'), body.where('foot_l'), 0.06); cap(body.where('thigh_r'), body.where('calf_r'), 0.085); cap(body.where('calf_r'), body.where('foot_r'), 0.06);
      cap(body.where('pelvis').add(vec(0, w.coat ? -0.25 : 0.02, 0)), body.where('head').add(vec(0, 0.02, 0)), 0.155);
      R.uBound.value[i].set(at.x, 1.05, at.z, 1.25);
      if (brolly) {
        const hand = body.where('middle_01_' + w.hold), y = body.yaw * Math.PI / 180, tilt = w.tilt ?? [9, 0];
        const q = new THREE.Quaternion().setFromAxisAngle(vec(0, 1, 0), y).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler((tilt[0] + Math.cos(rt * 11.4 + i) * 0.9) * Math.PI / 180, 0.4 * i, (tilt[1] + body.sway * 1.6) * Math.PI / 180)));
        const n = vec(0, 1, 0).applyQuaternion(q); brolly.quaternion.copy(q); brolly.position.copy(hand).addScaledVector(n, 0.80); brolly.updateMatrixWorld(true);
        const c = brolly.position.clone().addScaledVector(n, -0.12); R.uUmb.value[i].set(c.x, c.y, c.z, (w.umbrella.r ?? 0.56) * 0.97); R.uUmbN.value[i].set(n.x, n.y, n.z, (w.umbrella.through ?? 0.5) * 0.35);
      } else R.uUmb.value[i].set(0, 0, 0, 0);
    });
    R.uFolk.value = crowd.length;
    // ---- you
    { const at = reflected(this.shade, this.from, T); this.hood.position.copy(at.at); this.hood.quaternion.copy(at.turn); this.brow.value.copy(at.at); } const me = you(self, T); self.mesh.visible = me.seen; self.low = me.cut;
    if (me.seen) { const i = crowd.length; k = i * CAPS; cap(self.where('calf_l'), self.where('foot_l'), 0.06); cap(self.where('calf_r'), self.where('foot_r'), 0.06); cap(self.where('thigh_l'), self.where('calf_l'), 0.09); cap(self.where('thigh_r'), self.where('calf_r'), 0.09); cap(self.where('pelvis'), self.where('head'), 0.16); R.uBound.value[i].set(self.where('pelvis').x, 1, self.where('pelvis').z, 1.25); R.uUmb.value[i].set(0, 0, 0, 0); R.uFolk.value++; }
    // ---- the puddle
    const p = puddleState(T, ctx);
    R.uRip.value = p.rip; R.uStep.value.set(...p.step); R.uLine.value.set(...p.lines); R.uFrame.value = p.frame; R.uCrack.value = p.glow; R.uBroken.value = p.broken ? 1 : 0; R.uShow.value = p.show; R.uTip.value = p.tip; R.uWideSky.value = p.wide; R.uMe.value.set(...p.me); R.uHead.value.copy(head(T).p);
    U.uPudC.value.set(...p.light); p.tiles.forEach((t, i) => { R.uTileP.value[i].copy(t.p); R.uTileR.value[i].setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(t.q)); });
    R.uUpEye.value.set(...p.up); R.uDownEye.value.set(...p.down); p.sky(this.sky);
    { const u = this.sky, F = fallFirst, d = u.uDrift.value, o = (T * 30 - 180) * 0.6; R.uDeckD.value.copy(F.uDeck.value); R.uDriftD.value.copy(F.uDrift.value); R.uDriftD.value.x += o; const h = F.uHeap.value; u.uHeap.value.set(h.x + R.uDriftD.value.x - d.x, h.y + R.uDriftD.value.z - d.z, h.z); } // the sky below is the fall's own, at its first frame
    if (this.land) { const shown = this.land(f, ctx); R.tLand.value = shown.picture; R.uPlate.value.copy(shown.matrix); R.uLand.value = 1; }
  },
};
