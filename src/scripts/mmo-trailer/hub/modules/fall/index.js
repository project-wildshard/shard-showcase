// The fall: through nine panes of sky, into cloud, out over the broken grid,
// and into soft light. You hang at the origin and the world comes up past you,
// so the hub's own sun and shadows can light your hands.
import * as THREE from 'three';
import { Body, loadPeople } from '../earth/people.js';
import { AIR_FRAG, LAND_FRAG } from './air.js';
import { buildLands, LAND_VERT } from './lands.js';
import { hands, look, MOTES, paneAt, place, shine } from './score.js';
import { noiseBlock, skyUniforms } from './sky.js';
import timeline from '../../../timeline.json';

const val = (value) => ({ value });

/** skin that turns to light from the fingertips back; the sleeve burns away ahead of it */
function handMaterial(ctx, U) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.52, side: THREE.DoubleSide });
  m.defines = { ...m.defines, HUB_WRAP: 0.22, HUB_NOHAZE: '' };
  return ctx.patch(m, 'mmo-hands', (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 along; varying vec4 vAlong; varying vec3 vRest;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAlong=along; vRest=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vAlong; varying vec3 vRest; uniform float uTurn,uPulse;
      float handEdge(){ return uTurn-vAlong.x+.05*(hubFbm3(vRest*38.)-.5)+.022*(hubNoise3(vRest*160.)-.5); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float he=handEdge(), hl=smoothstep(0.,.012,he); bool cloth=vAlong.y>.5;
      if(cloth&&he>-.004) discard;
      diffuseColor.rgb=pow(diffuseColor.rgb,vec3(2.2));
      if(!cloth){ float pore=hubNoise3(vRest*900.)*.5+hubNoise3(vRest*420.)*.5; diffuseColor.rgb*=.93+.14*pore; diffuseColor.rgb*=mix(vec3(1.),vec3(1.10,.93,.90),smoothstep(.45,.75,hubNoise3(vRest*55.))); }
      else diffuseColor.rgb*=.8+.4*hubFbm3(vRest*30.);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif(cloth) roughnessFactor=.34; else roughnessFactor=.46+.2*hubNoise3(vRest*300.);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { float b=cloth?.0016:.00022, k=cloth?70.:620.; vec3 e=vec3(.002,0.,0.); float f0=hubFbm3(vRest*k), fx=hubFbm3((vRest+e.xyy)*k), fy=hubFbm3((vRest+e.yxy)*k), fz=hubFbm3((vRest+e.yyx)*k); vec3 g=(vec3(fx,fy,fz)-f0)/.002*b; normal=normalize(normal-(viewMatrix*vec4(g-dot(g,normal)*normal,0.)).xyz); }`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
      { vec3 v=normalize(vViewPosition); float nv=abs(dot(normal,v)), fr=pow(1.-nv,2.2);
        float vein=smoothstep(.52,.60,hubFbm3(vRest*vec3(70.,70.,26.)+vec3(0.,0.,uPulse*.6)))*.5; float fine=hubFbm3(vRest*120.+uPulse);
        vec3 inner=vec3(.24,.50,.95)*(.30+.35*fine)+vec3(1.,.62,.24)*(vein*.8+.55*smoothstep(.12,.0,abs(vAlong.z)))*nv;
        vec3 glow=inner*1.7+vec3(.62,.88,1.)*(fr*3.2+.10); float a=.66+.34*fr; // see-through in the middle, bright at the rim
        float ring=exp(-abs(he)/.006)+.35*exp(-abs(he)/.03); gl_FragColor.rgb=mix(gl_FragColor.rgb,glow,hl)+vec3(1.,.80,.46)*ring*(cloth?3.2:2.6);
        if(hl>.5&&hubHash(gl_FragCoord.xy+fract(uHubSeed*61.8)*917.)>a) discard; }`);
  });
}

export default {
  async build(root, ctx) {
    const sky = skyUniforms(), U = { ...sky, uEye: val(new THREE.Vector3()), uIsle: val([...Array(6)].map(() => new THREE.Vector4())), uIsles: val(0), uDeck2: val(new THREE.Vector4()) };
    sky.uNoise.value = noiseBlock(); look(U, 40);
    const L = new THREE.Scene(), land = new THREE.ShaderMaterial({ vertexShader: LAND_VERT, fragmentShader: LAND_FRAG, uniforms: U, side: THREE.DoubleSide });
    for (const g of buildLands(ctx, timeline.squares, ctx.sun.dir)) { const m = new THREE.Mesh(g, land); m.frustumCulled = false; L.add(m); }

    const R = {
      ...U, tLand: val(null), tLandZ: val(null), uInvP: val(new THREE.Matrix4()), uCamW: val(new THREE.Matrix4()), uWide: val(new THREE.Matrix4()), uNF: val(new THREE.Vector2(2, 12000)), uSeed: val(0), uN: val(1), uWhite: val(0), uFog: val(0), uWhiteC: val(new THREE.Vector3(1.25, 1.2, 1.02)),
      uPane: val([...Array(9)].map(() => new THREE.Vector4())), uPaneX: val([...Array(9)].map(() => new THREE.Vector4())), uPaneT: val([...Array(9)].map(() => new THREE.Vector3())),
    };
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: AIR_FRAG, uniforms: R, depthTest: false, depthWrite: false }));
    quad.frustumCulled = false; quad.renderOrder = -500; quad.userData.sky = true; root.add(quad);
    const cam = new THREE.PerspectiveCamera(); cam.matrixAutoUpdate = false; cam.matrixWorldAutoUpdate = false; let rt, first = 1;
    quad.onBeforeRender = (gl, _s, eye) => {
      const was = gl.getRenderTarget(), w = was?.width ?? 1920, h = was?.height ?? 1080;
      if (!rt) { rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthTexture: Object.assign(new THREE.DepthTexture(w, h, THREE.FloatType), { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }) }); R.tLand.value = rt.texture; R.tLandZ.value = rt.depthTexture; }
      const seed = ctx.hub.uHubSeed.value; first = Math.min(first, seed); R.uSeed.value = seed; R.uN.value = Math.max(1, Math.round(0.5 / first));
      R.uInvP.value.copy(eye.projectionMatrixInverse); R.uCamW.value.copy(eye.matrixWorld);
      // the world is drawn from where you really are; the hub's camera only shakes about the origin
      cam.near = 2; cam.far = 12000; cam.fov = eye.fov + 5; cam.aspect = w / h; cam.updateProjectionMatrix();
      const P = cam.projectionMatrix.elements, E = eye.projectionMatrix.elements; P[8] = E[8]; P[9] = E[9];
      cam.matrixWorld.copy(eye.matrixWorld).setPosition(this.at.clone().add(new THREE.Vector3().setFromMatrixPosition(eye.matrixWorld))); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
      U.uEye.value.setFromMatrixPosition(cam.matrixWorld); R.uWide.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      gl.setRenderTarget(rt); gl.setClearColor(0, 1); gl.clear(true, true, false); gl.render(L, cam); gl.setRenderTarget(was);
    };

    // ---- your hands
    const set = await loadPeople(), HU = { uTurn: val(-1), uPulse: val(0) }, body = new Body(set, 'hands', handMaterial(ctx, HU)), geo = body.mesh.geometry, paint = geo.attributes.paint, n = paint.count;
    const color = new Float32Array(n * 3), along = new Float32Array(n * 4), p = new THREE.Vector3(), rest = body.rest;
    const tip = { l: rest.middle_03_l.tail, r: rest.middle_03_r.tail }, elbow = { l: rest.lowerarm_l.head, r: rest.lowerarm_r.head };
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < 3; k++) color[i * 3 + k] = paint.getComponent(i, k);
      p.fromBufferAttribute(geo.attributes.position, i); const s = p.x > 0 ? 'l' : 'r', ax = elbow[s].clone().sub(tip[s]), q = p.clone().sub(tip[s]);
      along[i * 4] = q.dot(ax) / ax.lengthSq(); along[i * 4 + 1] = paint.getComponent(i, 3) < 0.4 ? 1 : 0; // cloth is the smoother of the two
      const palm = rest['middle_01_' + s].head.clone().lerp(rest['hand_' + s].head, 0.5); along[i * 4 + 2] = p.distanceTo(palm);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(color, 3)); geo.setAttribute('along', new THREE.BufferAttribute(along, 4));
    body.mesh.castShadow = true; body.mesh.receiveShadow = true; body.mesh.name = 'hands'; root.add(body.mesh);

    // ---- beads of rain that fell in with you, splinters of the panes, sparks off your hands
    const r = ctx.rng('motes'), g = new THREE.InstancedBufferGeometry(), seeds = new Float32Array(MOTES * 4); for (let i = 0; i < seeds.length; i++) seeds[i] = r();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('seed', new THREE.InstancedBufferAttribute(seeds, 4)); g.instanceCount = MOTES;
    const MU = { uF: val(0), uFell: val(0), uPix: val(new THREE.Vector2(1 / 960, 1 / 540)), uStep: val(1), uPalm: val([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]), uSpark: val(0), uBead: val(1), uSplint: val(0), uMist: val(0) };
    const motes = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: MU, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, side: THREE.DoubleSide,
      vertexShader: `#include <common>
        attribute vec4 seed; uniform float uF,uFell,uStep,uSpark,uBead,uSplint,uMist; uniform vec2 uPix; uniform vec3 uPalm[4]; varying vec2 vQ; varying vec3 vC;
        void main(){ float id=float(gl_InstanceID); vec3 p,c; float s; vec3 v=vec3(0.); vQ=position.xy; float kind=mod(id,3.);
          if(kind<.5){ // beads: they fall as fast as you, nearly
            vec3 B=vec3(2.4,2.6,2.0); float up=uF*(.004+.012*seed.w); p=fract(seed.xyz+vec3(0.,up,0.))*B-B*.5; p.y-=.6; s=.0016+.0030*seed.w*seed.w; c=vec3(1.1,1.0,.85)*uBead*(.6+3.*pow(fract(seed.x*37.+uF*.07),12.)); v=vec3(0.,.03,0.); if(length(p)<.28) s=0.; }
          else if(kind<1.5){ // splinters and thin cloud: they hang, you fall past
            vec3 B=vec3(34.,90.,26.); p=vec3(seed.x-.5,fract(seed.y+uFell/B.y)-.5,seed.z-.5)*B; s=mix(.010,.05,seed.w*seed.w); c=mix(vec3(1.2,1.,.7),vec3(.7,.95,1.2),step(.5,seed.x))*uSplint*.5; v=vec3(0.,1.,0.)*uStep; if(length(p.xz)<1.2) s=0.; }
          else { // sparks: light leaving your hands
            float a=fract(seed.x+uF*(.022+.02*seed.y)), born=uF-a/(.022+.02*seed.y); int h=seed.z<.5?0:2; vec3 base=mix(uPalm[h],uPalm[h+1],seed.w); float t=seed.y*6.28+a*5.; p=base+vec3(cos(t),0.,sin(t))*(.025+.10*a*seed.w)+vec3(0.,a*(.20+.55*seed.y),0.)+vec3(seed.x-.5,seed.w-.5,seed.y-.5)*.05; s=.0005+.0009*seed.y*seed.y; c=mix(vec3(1.4,.95,.45),vec3(.6,.95,1.5),step(.45,fract(seed.w*7.)))*3.2*uSpark*sin(3.1416*a)*step(fract(seed.y*13.),.75); v=vec3(0.,.02,0.); }
          vec4 a0=projectionMatrix*viewMatrix*vec4(p-v*.5*uStep,1.), a1=projectionMatrix*viewMatrix*vec4(p+v*.5*uStep,1.); vec2 d=(a1.xy/a1.w-a0.xy/a0.w)/uPix; float dl=length(d); d=dl>1e-3?d/dl:vec2(0.,1.); float w=s/max(a0.w,.05)*projectionMatrix[1][1]/uPix.y, w2=max(w,.8); vec4 e=mix(a0,a1,position.y*.5+.5); e.xy+=(vec2(-d.y,d.x)*position.x+d*position.y)*w2*uPix*e.w;
          gl_Position=(s<=0.||a0.w<.12||a1.w<.12)?vec4(2.,2.,2.,1.):e; vC=c*min(1.,w*w/(w2*w2)+.1*w/w2); }`,
      fragmentShader: `varying vec2 vQ; varying vec3 vC;
        #include <common>
        #include <hub_pars>
        void main(){ if(uHubPass!=0) discard; float r=dot(vQ,vQ); if(r>1.) discard; gl_FragColor=vec4(vC*(1.-r)*(1.-r),0.); }`,
    }));
    motes.frustumCulled = false; motes.renderOrder = 20; root.add(motes);
    // the cloud you are in, between you and your own hands
    const mist = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { uA: val(0), uC: val(new THREE.Vector3()) }, transparent: true, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'varying vec2 vUv; uniform float uA; uniform vec3 uC; void main(){ gl_FragColor=vec4(uC,uA); }' }));
    mist.frustumCulled = false; mist.renderOrder = 30; root.add(mist);
    Object.assign(this, { U, R, body, HU, MU, mist, at: new THREE.Vector3() });
    return this;
  },

  update(f, ctx) {
    const { U, R, body, HU, MU, mist } = this;
    look(U, f); this.at.copy(place(f));
    for (let i = 0; i < 9; i++) { const p = paneAt(i, f, this.at); R.uPane.value[i].set(...p.at); R.uPaneX.value[i].set(...p.x); R.uPaneT.value[i].set(...p.tint); }
    const s = shine(f); R.uWhite.value = s.white; R.uFog.value = s.fog; R.uWhiteC.value.set(...s.whiteC); mist.material.uniforms.uA.value = s.mist; mist.material.uniforms.uC.value.set(...s.mistC); mist.visible = s.mist > 0.001;
    hands(body, f, ctx); HU.uTurn.value = s.turn; HU.uPulse.value = f * 0.05;
    MU.uF.value = f; MU.uFell.value = place(0).y - this.at.y; MU.uStep.value = Math.max(0.02, 1.5 / 48 * 0.5 * 29); MU.uSpark.value = s.spark; MU.uBead.value = s.bead; MU.uSplint.value = s.splint;
    ['l', 'r'].forEach((h, i) => { MU.uPalm.value[i * 2].copy(body.where('middle_02_' + h)); MU.uPalm.value[i * 2 + 1].copy(body.where('lowerarm_' + h).lerp(body.where('hand_' + h), 0.6)); });
  },
};
