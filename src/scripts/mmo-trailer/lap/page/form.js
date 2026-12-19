// One traveller becoming the next between two walls, always a whole person. The
// light body of the one is bent, limb by limb, until it stands as the other
// does; on the way the one picture gives place to the other. What they ride goes
// before and comes after: it crumbles towards the rider and grows out from them.
// Takes the place of chain.js's MORPH (a light drawn in to the chest, which for
// some frames was a ball). Runs after chain.js, before border.js.
//
// A take says where its rider's joints are (frame.person, page/zones-b.js). The
// rim rider has only his hands: the rest of him sits where a horseman's does.
(() => {
  const C = globalThis.LAP_CHAIN, W = 1920, H = 1080;
  const JOINTS = ['head', 'neck', 'hips', 'elbowL', 'handL', 'elbowR', 'handR', 'kneeL', 'footL', 'kneeR', 'footR'], at = (n) => JOINTS.indexOf(n);
  const LIMBS = [['hips', 'neck', 0.23], ['neck', 'head', 0.20], ['neck', 'elbowL', 0.11], ['elbowL', 'handL', 0.10], ['neck', 'elbowR', 0.11], ['elbowR', 'handR', 0.10], ['hips', 'kneeL', 0.14], ['kneeL', 'footL', 0.12], ['hips', 'kneeR', 0.14], ['kneeR', 'footR', 0.12]];
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  // the figure on the way from the one to the other: a leap, arms and legs wide, so that it is a person at a glance (metres from the hips, ahead and up)
  const LEAP = { hips: [0, 0], neck: [0.16, 0.50], head: [0.27, 0.80], elbowL: [0.44, 0.56], handL: [0.70, 0.72], elbowR: [-0.12, 0.28], handR: [-0.38, 0.20], kneeL: [0.36, -0.16], footL: [0.26, -0.60], kneeR: [-0.14, -0.42], footR: [-0.52, -0.62] };

  const SHAPE = `
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
const vec2 AS=vec2(${(W / H).toFixed(6)},1.);
float ragged(vec2 p){ return (noise(p*26.)-.5)*.16+(noise(p*70.+9.)-.5)*.06; }
float seg(vec2 p,vec2 a,vec2 b){ vec2 d=b-a; return length(p-a-d*clamp(dot(p-a,d)/max(dot(d,d),1e-7),0.,1.)); }
// how far outside a person standing so this place is, in metres (below 0: inside)
float outside(vec2 p,vec2 J[11],float m,float head){ float d=9.; for(int i=0;i<10;i++) d=min(d,seg(p,J[int(uLimb[i].x)],J[int(uLimb[i].y)])/m-uLimb[i].z); return min(d,length(p-J[0])/m-head); }`;

  const MORPH = `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D tA,tB; uniform float uT,uMetre[2],uReach[2]; uniform vec2 uFrom[11],uTo[11],uLeap[11]; uniform vec3 uLimb[10]; out vec4 o; // joints in heights of the picture; uMetre: a metre there
${SHAPE}
// the place in the old picture that has come to p, each limb pulling by how near it is
vec2 bent(vec2 p,vec2 J[11],vec2 K[11],float m){ vec2 sum=vec2(0.); float n=0.; for(int i=0;i<10;i++){ vec2 a=J[int(uLimb[i].x)],b=J[int(uLimb[i].y)],A=K[int(uLimb[i].x)],B=K[int(uLimb[i].y)],d=b-a,D=B-A; float l=dot(d,d)+1e-6, L=dot(D,D)+1e-6, u=dot(p-a,d)/l, v=dot(p-a,vec2(-d.y,d.x))/sqrt(l);
    vec2 q=A+D*clamp(u,-1.,2.)+vec2(-D.y,D.x)/sqrt(L)*v; float far=seg(p,a,b)/m, w=1./pow(.012+max(far-uLimb[i].z*.35,0.),2.4); sum+=(q-p)*w; n+=w; } return p+sum/n; }
void main(){ vec2 p=uv*AS; float t=smoothstep(.04,.96,uT), m=mix(uMetre[0],uMetre[1],t), rough=ragged(p), wide=smoothstep(.02,.40,t)*smoothstep(.98,.60,t);
  vec2 J[11]; for(int i=0;i<11;i++) J[i]=mix(mix(uFrom[i],uTo[i],t),mix(uFrom[2],uTo[2],t)+uLeap[i]*m,wide*.85);
  float d=outside(p,J,m,.27), own=outside(p,J,m,.19), dA=outside(p,uFrom,uMetre[0],.27), dB=outside(p,uTo,uMetre[1],.27);
  // the steeds
  vec4 a=texture(tA,uv), b=texture(tB,uv); float go=mix(uReach[0],-.25,smoothstep(-.1,.5,uT)), come=mix(-.25,uReach[1],smoothstep(.5,1.,uT));
  float A=a.a*(1.-smoothstep(go-.10,go+.02,dA+rough))*smoothstep(-.06,.03,dA), B=b.a*(1.-smoothstep(come-.10,come+.02,dB+rough))*smoothstep(-.06,.03,dB);
  float edge=a.a*exp(-pow((dA+rough-go)/.07,2.))*smoothstep(0.,.1,uT)+b.a*exp(-pow((dB+rough-come)/.07,2.))*smoothstep(1.,.9,uT);
  // the person
  vec4 x=texture(tA,bent(p,J,uFrom,m)/AS), y=texture(tB,bent(p,J,uTo,m)/AS); float turn=smoothstep(.30,.70,uT), me=1.-smoothstep(-.03,.04,d);
  vec4 q=vec4(mix(x.rgb*x.a,y.rgb*y.a,turn),mix(x.a,y.a,turn)); q.rgb/=max(q.a,1e-3); q.a*=me;
  float mid=smoothstep(.02,.26,uT)*smoothstep(.98,.74,uT), core=1.-smoothstep(-.075,-.035,own), rim=smoothstep(-.17,-.05,own); vec3 plain=mix(vec3(.36,.58,.80),vec3(.80,.93,1.),rim); // whatever the pictures leave open, the body is there
  q.rgb=mix(plain,q.rgb,smoothstep(.1,.8,q.a)); q.a=max(q.a,core*mid);
  float S=1.-(1.-A)*(1.-B); vec3 s=(a.rgb*A*(1.-B)+b.rgb*B)/max(S,1e-4); float al=1.-(1.-S)*(1.-q.a); vec3 c=(q.rgb*q.a+s*S*(1.-q.a))/max(al,1e-4);
  o=vec4(c+vec3(.55,.8,.95)*min(edge,1.)*.8+vec3(.10,.16,.2)*mid*q.a,max(al,min(edge,1.)*.5*S)); }`;

  const limbs = LIMBS.flatMap(([x, y, r]) => [at(x), at(y), r]);
  /** a rider's joints in the border's own space, on frame i of a take */
  const joints = (t, i) => {
    const F = t.frames[i], l = Math.hypot(...t.way), w = t.way.map((v) => v / l), o = t.frames[t.cross].world, own = (p) => [(p[0] - o[0]) * w[0] + (p[2] - o[2]) * w[1], p[1] - F.world[1], -(p[0] - o[0]) * w[1] + (p[2] - o[2]) * w[0]];
    if (F.person) { const up = hop(t, i); return Object.fromEntries(Object.entries(F.person).map(([k, v]) => { const p = own(v); p[1] += up; return [k, p]; })); }
    const b = F.bones; if (b.footL && b.footR && b.chest) { // no more than chest, head, hands and feet (border-1's hunter): the joints between them, a little bent
      const mid = (p, q, k, ahead = 0, down = 0) => p.map((v, i) => v + (q[i] - v) * k + (i === 0 ? ahead : i === 1 ? -down : 0)), up = mid(b.chest, b.head, 0.6), hip = mid(b.chest, b.head, -0.75);
      return { hips: hip, neck: up, head: mid(b.chest, b.head, 1.25), handL: b.handL, handR: b.handR, elbowL: mid(up, b.handL, 0.5, -0.05, 0.1), elbowR: mid(up, b.handR, 0.5, -0.05, 0.1), kneeL: mid(hip, b.footL, 0.5, 0.12), kneeR: mid(hip, b.footR, 0.5, 0.12), footL: b.footL, footR: b.footR };
    }
    const L = b.handL, R = b.handR, hips = [(L[0] + R[0]) / 2 - 0.18, (L[1] + R[1]) / 2 + 0.01, (L[2] + R[2]) / 2], on = (x, y, z) => [hips[0] + x, hips[1] + y, hips[2] + z], s = L[2] > R[2] ? 1 : -1;
    return { hips, neck: on(0.13, 0.46, 0), head: on(0.25, 0.62, 0), handL: L, handR: R, elbowL: on(0.22, 0.20, 0.26 * s), elbowR: on(-0.06, 0.12, -0.26 * s), kneeL: on(0.05, -0.30, 0.30 * s), kneeR: on(0.05, -0.30, -0.30 * s), footL: on(-0.07, -0.69, 0.34 * s), footR: on(-0.07, -0.69, -0.34 * s) };
  };
  const spot = (t, f, cam, onScreen) => { const i = Math.max(0, Math.min(t.frames.length - 1, f - t.start)), J = joints(t, i), P = JOINTS.map((n) => onScreen(cam, J[n]) ?? [0.5, 0.5, 8]); return { at: P.flatMap((p) => [p[0] * W / H, p[1]]), metre: 1 / 2 / cam.tan[1] / P[at('hips')][2] * (t.size ?? 1), chest: t.frames[i].chest }; };
  /** how far what they ride stands out from the rider, metres; and the change itself: page/border.js eases it, here it runs evenly */
  const REACH = { hunter: 0.8, wire: 1.4, razor: 0.9, rim: 1.9, vault: 1.9, leap: 0.7, reef: 3, wild: 1.9, charge: 1.1 }, even = (o, f, S) => Math.max(0, Math.min(1, (f - S.mid) / (o.w.change ?? 5) / 2 + 0.5));
  // the parts of him still in the old world, and already in the new, go and come with the rest
  const CUT = (text) => graft(text, [['uniform vec2 uRes; out vec4 o;', `uniform vec2 uRes; out vec4 o; uniform vec2 uStand[11]; uniform vec3 uLimb[10]; uniform float uScale,uKeep;${SHAPE}`], ['o=vec4(c,a); }', 'if(uKeep<90.) a*=1.-smoothstep(uKeep-.10,uKeep+.02,outside(uv*AS,uStand,uScale,.27)+ragged(uv*AS)); o=vec4(c,a); }']]);
  const kept = ({ o, f, S, cam, onScreen, takes }) => {
    const w = S.worlds.find((q) => Array.isArray(q.body)), side = w ? w.body.indexOf(o.w.body) : -1; if (side < 0) return { uKeep: 99 }; const x = even({ w }, f, S), a = spot(o.t, f, cam, onScreen), far = REACH[o.w.body] ?? 2;
    return { uStand: a.at, uScale: a.metre, uLimb: limbs, uKeep: side ? (x >= 1 ? 99 : -0.25 + (far + 0.25) * smooth(0.5, 1, x)) : (x <= 0 ? 99 : far - (far + 0.25) * smooth(-0.1, 0.5, x)) };
  };
  /** what the shader asks for */
  const uniforms = ({ o, f, S, cam, onScreen, takes }) => { const a = spot(takes[o.w.body[0]], f, cam, onScreen), b = spot(takes[o.w.body[1]], f, cam, onScreen); return { uFrom: a.at, uTo: b.at, uMetre: [a.metre, b.metre], uReach: o.w.body.map((n) => REACH[n] ?? 2), uT: even(o, f, S), uLimb: limbs, uLeap: JOINTS.flatMap((n) => [LEAP[n][0], -LEAP[n][1]]) }; };
  /** the light in the chest goes from the one's to the other's, and does not jump */
  const heart = ({ worlds, hero, f, S, takes }) => { const o = worlds.find((w) => w.body2); if (!o) return hero.chest; const [a, b] = o.w.body.map((n) => takes[n].frames[f - takes[n].start].chest); return mix(a, b, smooth(0.04, 0.96, even(o, f, S))); };
  const graft = (text, pairs) => pairs.reduce((s, [find, put]) => { if (s.split(find).length !== 2) throw new Error('the border rig has changed: ' + find); return s.replace(find, () => put); }, text);
  /** wall.enter [from, to]  frames over which the world behind it slides in at the picture's right side, as far as straight aside. -9: all of it is there */
  const enter = (S, f, cam) => S.walls.map(({ enter: e }) => { if (!e || f >= e[1]) return -9; const back = cam.axes[2], right = Math.atan2(Math.abs(back[2]), back[0]) + Math.atan(cam.tan[0]) * 1.02, k = Math.max(0, (f - e[0]) / (e[1] - e[0])); return right + (Math.PI / 2 - 0.004 - right) * k; });
  const join = C.join; C.join = (text, S) => (S.walls.some((w) => w.enter) ? graft(join(text, S), [['uniform vec3 uTint[W];', 'uniform vec3 uTint[W]; uniform float uEnter[W];'], ['if(cov<.999){ vec3 w=relight', 'cov*=smoothstep(-.0015,.0015,atan(abs(D.z),-D.x)-uEnter[k]); if(cov<.999){ vec3 w=relight']]) : join(text, S));
  /** take.hop: how far over the old ground a hero is, metres, for each of its frames. The walls stand on that ground, and not at the feet of one who leaps */
  const hop = (s, i) => { if (!s.hop) return 0; const k = Math.max(0, Math.min(s.hop.length - 1.001, i)), n = Math.floor(k); return s.hop[n] + (s.hop[n + 1] - s.hop[n]) * (k - n); };
  const over = (s, at) => (i) => { const c = at(i); c.eye[1] += hop(s, i); return c; };
  const border = C.border; globalThis.LAP_FORM = { uniforms, heart, kept, CUT, enter, hop, over };
  C.MORPH = MORPH;
  C.border = (text) => graft(border(text), [['p[1] - m.frames[i].world[1], -(p[0]', 'p[1] - m.frames[i].world[1] + LAP_FORM.hop(s, i), -(p[0]'], ['cams.push({ at: track(c, c.at, c.dir), start', 'cams.push({ at: LAP_FORM.over(S.takes[name], track(c, c.at, c.dir)), start'], ['uHeight: S.walls.map(', 'uEnter: LAP_FORM.enter(S, f, cam), uHeight: S.walls.map('], ['cut: program(VERT, G.CUT)', 'cut: program(VERT, LAP_FORM.CUT(G.CUT))'], ['run(P.cut, { tPlayed: o.body, tMask: o.mask, uRes: res }', 'run(P.cut, { tPlayed: o.body, tMask: o.mask, uRes: res, ...LAP_FORM.kept({ o, f, S, cam, onScreen, takes }) }'], ['uT: o.change, uRes: res,', 'uT: o.change, ...LAP_FORM.uniforms({ o, f, S, cam, onScreen, takes }), uRes: res,'], ['const heart = [...hero.chest, hero.off], d = [(hero.chest[0] * 2 - 1) * cam.tan[0], (1 - hero.chest[1] * 2) * cam.tan[1], -1]', 'const chest = LAP_FORM.heart({ worlds, hero, f, S, takes }), heart = [...chest, hero.off], d = [(chest[0] * 2 - 1) * cam.tan[0], (1 - chest[1] * 2) * cam.tan[1], -1]']]);
})();
