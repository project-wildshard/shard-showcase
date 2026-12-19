// The sky of the other world: sunlit cloud with depth, marched through a block
// of noise, and broken pieces of land drifting in it. The puddle shows it, and
// the fall goes through it, so both are the same place.
import * as THREE from 'three';

/** a repeating block of noise: r billows, g b a finer and finer wisps */
export function noiseBlock(size = 128) {
  const n = size, data = new Uint8Array(n * n * n * 4);
  const hash = (x, y, z, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683) ^ Math.imul(s, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  const worley = (cells, seed) => {
    const pts = new Float32Array(cells ** 3 * 3);
    for (let z = 0, i = 0; z < cells; z++) for (let y = 0; y < cells; y++) for (let x = 0; x < cells; x++) for (let k = 0; k < 3; k++) pts[i++] = hash(x, y, z, seed + k);
    const out = new Float32Array(n ** 3), c = cells / n;
    for (let z = 0, i = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, i++) {
      const px = x * c, py = y * c, pz = z * c, ix = px | 0, iy = py | 0, iz = pz | 0; let d = 9;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let e = -1; e < 2; e++) {
        const j = (((iz + e + cells) % cells * cells + (iy + b + cells) % cells) * cells + (ix + a + cells) % cells) * 3;
        const dx = ix + a + pts[j] - px, dy = iy + b + pts[j + 1] - py, dz = iz + e + pts[j + 2] - pz, q = dx * dx + dy * dy + dz * dz; if (q < d) d = q;
      }
      out[i] = 1 - Math.min(1, Math.sqrt(d));
    }
    return out;
  };
  const value = (cells, seed) => {
    const out = new Float32Array(n ** 3), c = cells / n, f = (t) => t * t * (3 - 2 * t), L = (a, b, t) => a + (b - a) * t;
    const at = (x, y, z) => hash(x % cells, y % cells, z % cells, seed);
    for (let z = 0, i = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, i++) {
      const px = x * c, py = y * c, pz = z * c, ix = px | 0, iy = py | 0, iz = pz | 0, u = f(px - ix), v = f(py - iy), w = f(pz - iz);
      out[i] = L(L(L(at(ix, iy, iz), at(ix + 1, iy, iz), u), L(at(ix, iy + 1, iz), at(ix + 1, iy + 1, iz), u), v), L(L(at(ix, iy, iz + 1), at(ix + 1, iy, iz + 1), u), L(at(ix, iy + 1, iz + 1), at(ix + 1, iy + 1, iz + 1), u), v), w);
    }
    return out;
  };
  const w = [4, 8, 16, 32].map((c, i) => worley(c, 11 * i + 1)), v = [4, 8, 16].map((c, i) => value(c, 7 * i + 90));
  for (let i = 0; i < n ** 3; i++) {
    const perlin = v[0][i] * 0.55 + v[1][i] * 0.3 + v[2][i] * 0.15, f1 = w[0][i] * 0.6 + w[1][i] * 0.28 + w[2][i] * 0.12;
    const base = Math.min(1, Math.max(0, (perlin - (1 - f1) * 0.55) / (1 - (1 - f1) * 0.55 + 1e-4)));
    data[i * 4] = base * 255; data[i * 4 + 1] = (w[1][i] * 0.6 + w[2][i] * 0.28 + w[3][i] * 0.12) * 255; data[i * 4 + 2] = (w[2][i] * 0.65 + w[3][i] * 0.35) * 255; data[i * 4 + 3] = perlin * 255;
  }
  const t = new THREE.Data3DTexture(data, n, n, n);
  t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true;
  return t;
}

/** the numbers a sky is drawn with; a shot may change any of them */
export const skyUniforms = () => ({
  uNoise: { value: null },
  uSunD: { value: new THREE.Vector3(0.5, 0.55, 0.4).normalize() }, uSunC: { value: new THREE.Vector3(4.6, 3.9, 2.9) },
  uTop: { value: new THREE.Vector3(0.12, 0.30, 0.70) }, uLow: { value: new THREE.Vector3(0.75, 0.80, 0.86) }, uGold: { value: new THREE.Vector3(1.5, 1.05, 0.62) },
  uDeck: { value: new THREE.Vector4(900, 2100, 0.52, 0.030) }, // bottom, top, cover, thickness
  uDrift: { value: new THREE.Vector3() }, uAir: { value: 0.00007 },
});

export const SKY_WORLD = /* glsl */ `
precision highp sampler3D;
uniform sampler3D uNoise; uniform vec3 uSunD,uSunC,uTop,uLow,uGold,uDrift; uniform vec4 uDeck; uniform float uAir;
vec3 clearSky(vec3 d){
  float h=clamp(d.y,0.,1.), s=max(dot(d,uSunD),0.); vec3 c=mix(uLow,uTop,1.-pow(1.-h,2.4)); c=mix(c,uLow*.92,smoothstep(0.,-.4,d.y));
  float az=dot(normalize(d.xz+1e-5),normalize(uSunD.xz))*.5+.5; c=mix(c,uGold,pow(az,2.5)*exp(-abs(d.y)*3.)*.75);
  return c+uGold*(pow(s,6.)*.22+pow(s,60.)*.55+pow(s,900.)*3.);
}
float cloudAt(vec3 p,float fine){
  float h=(p.y-uDeck.x)/(uDeck.y-uDeck.x); if(h<0.||h>1.) return 0.;
  vec3 q=p+uDrift; float w=textureLod(uNoise,vec3(q.xz/9000.,.37),0.).a, w2=textureLod(uNoise,vec3(q.xz/3900.,.71).xzy,0.).a;
  float cover=clamp(uDeck.z+(w-.5)*1.1+(w2-.5)*.7,0.,1.);
  float tall=mix(.35,1.,smoothstep(.35,.8,w2)); float shape=smoothstep(0.,.10,h)*smoothstep(tall,tall*.35,h);
  vec4 n=textureLod(uNoise,q/vec3(1500.,1150.,1500.),0.); float b=n.r*.75+n.g*.25;
  float d=b*shape-(1.-cover)*.62; if(d<=0.) return 0.;
  if(fine>0.){ vec3 f=textureLod(uNoise,q/310.+vec3(0.,h*.2,0.),0.).gba; float e=f.x*.6+f.y*.4; d-=(1.-e)*.17*fine*(1.2-d); if(fine>1.){ float e2=textureLod(uNoise,q/67.,0.).g; d-=(1.-e2)*.06; } }
  return clamp(d*3.2,0.,1.);
}
float lit(vec3 p){ // how much sun is left at p
  float t=0., s=38.; for(int i=0;i<5;i++){ vec3 q=p+uSunD*(s*.5+t); t+=cloudAt(q,i<2?.6:0.)*s; p+=uSunD*s; s*=1.8; } return t*uDeck.w; }
float hg(float c,float g){ float g2=g*g; return .0796*(1.-g2)/pow(1.+g2-2.*g*c,1.5); }
// rgb light gathered, a what still comes through; stops at far
vec4 clouds(vec3 ro,vec3 rd,float far,float jit,int steps){
  float a=(uDeck.x-ro.y)/rd.y, b=(uDeck.y-ro.y)/rd.y; if(a>b){ float q=a; a=b; b=q; }
  if(abs(rd.y)<1e-4){ a=0.; b=far; if(ro.y<uDeck.x||ro.y>uDeck.y) return vec4(0.,0.,0.,1.); }
  a=max(a,0.); b=min(b,min(far,16000.)); if(b<=a) return vec4(0.,0.,0.,1.);
  float T=1.; vec3 L=vec3(0.); float c=dot(rd,uSunD); float ph=mix(hg(c,.65),hg(c,-.18),.45)*12.566, t=a, near=a<1.?1.:0.;
  float span=b-a; float N=float(steps);
  for(int i=0;i<steps;i++){
    float x0=float(i)/N, x1=float(i+1)/N; float k=span>1500.?1.9:1.25; float t0=a+span*pow(x0,k), t1=a+span*pow(x1,k); float dt=t1-t0; t=mix(t0,t1,jit);
    vec3 p=ro+rd*t; float d=cloudAt(p,t<700.?2.:t<5000.?1.:.5); if(d<=.002) continue;
    float od=d*uDeck.w*dt, h=clamp((p.y-uDeck.x)/(uDeck.y-uDeck.x),0.,1.); float s=lit(p);
    // light that has bounced on inside keeps the shadowed side soft and warm
    float sun=exp(-s)*ph+.55*exp(-s*.32)*mix(1.,ph,.3)+.28*exp(-s*.09); float edge=1.-.55*exp(-d*7.);
    vec3 amb=mix(uLow*.55+uGold*.10,uTop*.7+uLow*.5,h)*.62;
    vec3 c0=uSunC*sun*.20*edge+amb; c0=mix(clearSky(normalize(vec3(rd.x,max(rd.y,.02),rd.z))),c0,exp(-t*uAir));
    float q=exp(-od); L+=T*(1.-q)*c0; T*=q; if(T<.012){ T=0.; break; }
  }
  return vec4(L,T);
}
// ---- drifting land: a turf cap on a torn root of rock
float isle(vec3 p,float r,float s){
  float a=atan(p.z,p.x), l=length(p.xz), e=r*(.82+.22*sin(a*2.+s)+.12*sin(a*5.+s*2.3)+.07*sin(a*9.+s*4.));
  float y=p.y/r; vec3 q=p/r; float n=textureLod(uNoise,q*.33+s,0.).g, n2=textureLod(uNoise,q*1.3+s,0.).b;
  float root=e*pow(clamp(1.+y*.78,0.,1.),.62)*(.62+.6*n); float side=y<0.?root:e*sqrt(clamp(1.-y*y*9.,0.,1.));
  float d=l-side-(n2-.5)*r*.10*step(y,0.); float top=p.y-r*(.07+.16*n*smoothstep(1.,.2,l/e)); return max(max(d*.62,top),-p.y-r*1.32);
}
uniform vec4 uIsle[6]; uniform int uIsles;
float isles(vec3 p,out int id){ float d=1e5; id=0; for(int i=0;i<6;i++){ if(i>=uIsles) break; vec3 q=p-uIsle[i].xyz; float r=uIsle[i].w, b=length(q+vec3(0.,r*.4,0.))-r*1.6; float k=b>r*.4?b:isle(q,r,float(i)*2.7+1.); if(k<d){ d=k; id=i; } } return d; }
// rgb, and how far away (or 1e5)
vec4 drifting(vec3 ro,vec3 rd,float far){
  float t=0.; int id; for(int i=0;i<90;i++){ float d=isles(ro+rd*t,id); if(d<.0012*t+.02){ break; } t+=d*.85; if(t>far) return vec4(0.,0.,0.,1e5); }
  if(t>far) return vec4(0.,0.,0.,1e5); vec3 p=ro+rd*t; float e=max(.25,t*.0015); int j; float d0=isles(p,j);
  vec3 n=normalize(vec3(isles(p+vec3(e,0.,0.),j)-d0,isles(p+vec3(0.,e,0.),j)-d0,isles(p+vec3(0.,0.,e),j)-d0));
  vec3 q=p-uIsle[id].xyz; float r=uIsle[id].w; float turf=smoothstep(-.02,.03,q.y/r+(textureLod(uNoise,q/r*2.1,0.).b-.5)*.12);
  float lay=.75+.5*textureLod(uNoise,vec3(q.xz/r*.4,q.y/r*3.),0.).g; float bush=textureLod(uNoise,q/r*2.9,0.).g;
  vec3 col=mix(vec3(.34,.24,.17)*lay,mix(vec3(.20,.34,.07),vec3(.08,.19,.05),smoothstep(.45,.75,bush)),turf);
  float sh=0.; { float s=r*.04; int k; for(int i=0;i<10;i++){ float d=isles(p+n*e*2.+uSunD*s,k); sh=max(sh,1.-clamp(d/s*7.,0.,1.)); s+=max(d,r*.03); if(s>r*2.5) break; } }
  float nl=max(dot(n,uSunD),0.); vec3 c=col*(uSunC*nl*(1.-sh)*.318+mix(uLow*.55+uGold*.12,uTop*.9+uLow*.4,n.y*.5+.5)*.55);
  return vec4(mix(clearSky(normalize(vec3(rd.x,max(rd.y,.03),rd.z))),c,exp(-t*uAir*2.4)),t);
}
// the whole sky along a ray, from a place in it
vec3 skyWorld(vec3 ro,vec3 rd,float jit,int steps){
  vec4 land=drifting(ro,rd,6000.); vec4 c=clouds(ro,rd,min(land.w,30000.),jit,steps);
  vec3 back=land.w<9e4?land.rgb:clearSky(rd); return c.rgb+c.a*back;
}
`;
