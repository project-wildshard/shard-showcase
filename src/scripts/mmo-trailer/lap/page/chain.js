// What a border in the middle of the lap needs and border.js has no field for:
// three borders in a row, each with worlds before and after it. `chain` changes
// the text of border.js and glsl.js as the page loads them, and stops with an
// error if a line has moved. All of it is asked for by fields of the sheet.
//
//   lit       [[frame, 0-1], ...]  the spark in the chest, when `through` is another border's
//   daylight  [[frame, 0-1], ...]  how far `sunlight` has come in
//   noBack, noBody  worlds whose picture, or whose hero, is never seen: they take no texture
//   world.risen     [[frame, 0-1], ...]  when its `lift` comes
//   wall.rise [from, to]  frames over which it comes up: none of its light before
//   wall.drawn [from, to]  frames over which it is drawn away behind the hero, in place of `shut`: its far end comes running in, one
//             upright edge of light that crosses the picture from right to left with the new world behind it. It keeps its height to the end
//   press     [[frame, 0-1], ...]  the dark under each foot of the first hero as it comes down, where the room's sun throws the shadow elsewhere
//   ring      how bright the ripple is where a wall is touched (0.46)
//   contact   how hot the line is where a wall stands on the ground (1; less on bright sand)
//   near      metres on both sides of a wall over which its light comes up as the lens goes through it: without it the picture jumps in one frame
//   flash     how much of the flash at a touch (1; less on a bright place)
//   floor     where sparks come to rest (0.02 m); far below where the ground falls away
//   dust      { tint, amount, reach, high, speed }  a cloud of it hanging before the last wall (metres)
//   world.trace  [[frame, 0-1], ...]  how much of its hero's shadow lies there
//   spill     what comes through a wall from the world behind it, below
// Beside these: a take may be shorter than the sheet, as long as its wall is
// shut or not yet in the picture, and the light's trails belong to the last two
// walls and to both heroes.
(() => {
  const graft = (text, pairs) => pairs.reduce((s, [find, put]) => { const n = s.split(find).length - 1; if (n !== 1) throw new Error(`the border rig has changed: ${n} places for ${find}`); return s.replace(find, () => put); }, text);

  const border = (text) => graft(text, [
    ['const j = w.take ? f - takes[w.take].start : 0; if (w.take && (j < 0 || j >= takes[w.take].frames.length)) throw new Error(`${w.take} has no picture for frame ${f}`);', 'const j = w.take ? clamp(f - takes[w.take].start, 0, takes[w.take].frames.length - 1) : 0;'],
    ['/played/${id(f - takes[w.take].start)}.jpg`', '/played/${id(j)}.jpg`'], ['/bare/${id(f - takes[w.take].start)}.jpg`', '/bare/${id(j)}.jpg`'], ['/depth/${id(f - takes[w.take].start)}.png`', '/depth/${id(j)}.png`'],
    ['j = f - k.start, c = k.track(j)', 'j = clamp(f - k.start, 0, k.frames.length - 1), c = k.track(j)'],
    ['lit = f <= S.through ? 1 : 1 - smooth(S.through, S.sparkGone, f);', 'lit = S.lit ? line(S.lit, f) : f <= S.through ? 1 : 1 - smooth(S.through, S.sparkGone, f);'],
    ['v * (0.12 + 0.88 * smooth(S.hit, S.through + 4, f))', 'v * (S.daylight ? line(S.daylight, f) : 0.12 + 0.88 * smooth(S.hit, S.through + 4, f))'],
    ['((o.w.lift ?? 1) - 1) * smooth(S.through, S.through + 26, f)', '((o.w.lift ?? 1) - 1) * (o.w.risen ? line(o.w.risen, f) : smooth(S.through, S.through + 26, f))'],
    ['const shut = (w) => (w.shut ? 1 - smooth(...w.shut, f) : 1), power = (w) => (w.power ?? 1) * shut(w) * ', 'const risen = (w) => (w.rise ? smooth(...w.rise, f) : 1), shut = (w) => (w.drawn ? Number(f < w.drawn[1]) : w.shut ? 1 - smooth(...w.shut, f) : 1), power = (w) => (w.power ?? 1) * (w.drawn ? 1 - smooth(...w.drawn, f) : shut(w)) * risen(w) * '],
    ['uDim: S.walls.map((w) => 1 - 0.85 * smooth(hit(w), ends(w) + 2, f))', 'uDim: S.walls.map((w) => risen(w) * (1 - 0.85 * smooth(hit(w), ends(w) + 2, f)))'],
    ['uHeight: S.walls.map(', 'uDrawn: S.walls.flatMap((w) => LAP_CHAIN.drawn(w, f, shutter, cam)), uHeight: S.walls.map('],
    ['uHero: [hero.at[0], 0, hero.at[2]],', 'uHero: [hero.at[0], 0, hero.at[2]], uStep: LAP_CHAIN.steps(S, f, worlds), uPress: S.press ? line(S.press, f) : 0,'],
    ['T = { vel: target(W, H, true),', 'T = { none: target(1, 1), vel: target(W, H, true),'],
    ['tPlayed: o.back, tBare: o.bare, tMask: o.mask, uRes: res }, T.clean)', 'tPlayed: o.mask ? o.back : o.bare, tBare: o.bare, tMask: o.mask ?? T.none.t, uRes: res, uTrace: o.w.trace ? line(o.w.trace, f) : 1 }, T.clean)'], // past its end a take has no mask: its hero must not stay in the picture
    ['uFlash: flash', 'uFlash: flash * (S.flash ?? 1)'],
    ['Math.max(0.02, at[1]', 'Math.max(S.floor ?? 0.02, at[1]'],
    ['clean: program(VERT, G.CLEAN)', 'clean: program(VERT, LAP_CHAIN.clean(G.CLEAN))'],
    ['morph: program(VERT, G.MORPH)', 'morph: program(VERT, LAP_CHAIN.MORPH)'],
    ['uT: o.change }', 'uT: o.change, uRes: res, uHeart: o.hero.chest, uTall: Math.abs(o.hero.feet[1] - o.hero.head[1]) }'],
    ['tBack: T.back.map((t) => t.t), tBackZ: worlds.map((o) => o.backZ ?? black), tBody: T.body.map((t) => t.t), tBodyZ: worlds.map((o) => o.depth ?? black)', 'tBack: T.back.map((t) => t.t).filter(LAP_CHAIN.keeps(S.noBack)), tBackZ: worlds.map((o) => o.backZ ?? black).filter(LAP_CHAIN.keeps(S.noBack)), tBody: T.body.map((t) => t.t).filter(LAP_CHAIN.keeps(S.noBody)), tBodyZ: worlds.map((o) => o.depth ?? black).filter(LAP_CHAIN.keeps(S.noBody))'],
    ['G.JOIN(S.worlds.length, S.walls.length)', 'LAP_CHAIN.join(G.JOIN(S.worlds.length, S.walls.length), S)'],
    ['names = Object.keys(t0.frames[0].bones)', 'names = [...new Set(Object.values(takes).flatMap((t) => Object.keys(t.frames[0].bones)))]'],
    ['const first = S.walls[0], spirit = (x) => (S.walls.length > 1 ? x > first.at && x < S.walls[1].at : x < first.at);', 'const [first, second] = S.walls.slice(-2), spirit = (x) => x > first.at && x < second.at;'],
    ["if (S.worlds.some((w) => w.as === 'light') && t === t0) {", "if (S.worlds.some((w) => w.as === 'light')) {"],
    ['if (heart && f >= S.hit && lit > 0) {', 'LAP_CHAIN.spill({ S, f, put, t, off, bone, names, mix, random });\n      if (heart && f >= S.hit && lit > 0) {'],
  ]);

  // one hero's light becoming the next one's: the limbs go in to the light in the chest and the new ones come out of it, so
  // that the body is one piece all the way. tA goes, tB comes.
  const MORPH = `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D tA,tB; uniform float uT,uTall; uniform vec2 uRes,uHeart; out vec4 o;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
void main(){ vec4 a=texture(tA,uv), b=texture(tB,uv); vec2 q=(uv-uHeart)*vec2(uRes.x/uRes.y,1.)/uTall; float d=length(q)+(noise(q*14.+3.)-.5)*.12;
  float go=mix(1.35,.30,smoothstep(0.,.78,uT)), come=mix(.22,1.35,smoothstep(.22,1.,uT)), w=.09;
  float A=a.a*(1.-smoothstep(go-w,go+w,d)), B=b.a*(1.-smoothstep(come-w,come+w,d)), al=1.-(1.-A)*(1.-B); vec3 c=(b.rgb*B+a.rgb*A*(1.-B))/max(al,1e-4);
  float edge=max(a.a*exp(-pow((d-go)/.07,2.))*A,b.a*exp(-pow((d-come)/.07,2.))*B), core=exp(-d*d/.05)*4.*uT*(1.-uT);
  o=vec4(c+vec3(.55,.8,.95)*edge*1.2+vec3(1.,.86,.6)*core*.7,al); }`;

  /** a hero's shadow goes with him: `trace` 0 is the place as if he had never been there */
  const clean = (text) => graft(text, [['uniform vec2 uRes;', 'uniform vec2 uRes; uniform float uTrace;'], ['step(.02,m))', 'max(step(.02,m),1.-uTrace))']]);

  /** where a wall's edge is while it is drawn away: the angle from straight back, and how far it goes while the shutter is open. The picture's own right side to its left */
  const drawn = (w, f, shutter, cam) => {
    if (!w.drawn || f < w.drawn[0] - 1) return [9, 0]; const back = cam.axes[2], to = (g) => { const k = Math.max(0, Math.min(1, (g - w.drawn[0]) / (w.drawn[1] - w.drawn[0]))); return 1 - 2 * (k * 0.55 + k * k * 0.45); };
    const middle = Math.atan2(Math.abs(back[2]), back[0]), half = Math.atan(cam.tan[0]) * 1.12, at = (g) => middle + half * to(g); return [at(f), (at(f + shutter / 2) - at(f - shutter / 2)) * 0.3]; // a shorter shutter than the rooms': a line, and not a band
  };

  /** the feet of the hero the sheet's `press` is for: where they are along and across, and how high */
  const steps = (S, f, worlds) => { const o = S.press && worlds.find((w) => w.w.as === 'played' && w.hero?.bones?.footL); return o ? ['footL', 'footR'].flatMap((n) => { const p = o.hero.bones[n]; return [p[0], p[2], Math.max(0, p[1])]; }) : [0, 0, 9, 0, 0, 9]; };

  /** dust hanging before the last wall, blown back through it: behind the hero, in every world but the last */
  const dust = ({ tint, amount = 0.3, reach = 5, high = 4, speed = 5 }) => `if(i<N-1){ float a=max(z0,uBodyZ[i]-.4), b=min(min(zb,ze),a+20.), tau=0.; if(b>a){ for(int j=0;j<8;j++){ vec3 X=C+D*mix(a,b,(float(j)+.5)/8.); float d=max(uWall[W-1]-X.x,0.);
        tau+=exp(-d/${reach.toFixed(2)})*exp(-max(X.y+.5,0.)/${high.toFixed(2)})*smoothstep(.28,.68,fbm(vec2((X.x+uTime*${speed.toFixed(2)})*.42,X.y*.75+X.z*.3-uTime*.5))); } tau*=(b-a)/8.*length(D)*${amount.toFixed(3)}*uPower[W-1]; c+=T*vec3(${tint.map((v) => v.toFixed(3))})*(1.-exp(-tau)); T*=exp(-tau); } }
      vec3 P=C+D*zb;
      if(zb<ze||!out1)`;

  /** the shader without the pictures nobody sees: 16 are all a card gives it */
  const join = (text, S) => {
    const n = S.worlds.length, left = (no = []) => { let k = 0; return Array.from({ length: n }, (_, i) => (no.includes(i) ? -1 : k++)); };
    const cut = (s, names, no) => { const at = left(no), size = at.filter((v) => v >= 0).length; for (const name of names) { at.forEach((to, i) => { if (to !== i) s = s.replaceAll(to < 0 ? new RegExp(`(if\\(i==${i}\\)[ {]*)[^;]*\\b${name}\\[${i}\\][^;]*;`, 'g') : `${name}[${i}]`, to < 0 ? (m, a) => a + (name === 'tBack' ? 'return vec3(0.);' : name === 'tBody' ? 'return vec4(0.);' : name === 'tBodyZ' ? 'b=0.;' : 'return 5000.; vec4 d=vec4(0.);') : `${name}[${to}]`); }); s = s.replace(`${name}[N]`, `${name}[${size}]`); } return s; };
    // the causeway between two walls has ends: past one, its floor is not there, and the stone's broken face is
    text = graft(text, [
      ['float stripZ(int i,vec3 C,vec3 D){ return uZKind[i]==2&&D.y<-.001?-C.y/D.y:3000.; }', `float endOf(int i,vec3 C,vec3 D){ if(uZKind[i]!=2||D.y>-.001) return 0.; float t=-C.y/D.y, x=C.x+D.x*t; return i<W&&C.x>uWall[i]&&x>uWall[i]?(uWall[i]-C.x)/D.x+.002:0.; }
float stripZ(int i,vec3 C,vec3 D){ float e=endOf(i,C,D); return e>0.?e+1.:uZKind[i]==2&&D.y<-.001?-C.y/D.y:3000.; }`],
      ['if(uZKind[i]==2&&D.y<-.001){ vec3 P=C+D*(-C.y/D.y);', `float end=endOf(i,C,D); if(end>0.){ vec2 q=(C+D*end).zy; float block=noise(vec2(q.x*1.7,floor(q.y*2.2)*7.)), seam=smoothstep(.06,.0,abs(fract(q.y*2.2)-.5)-.44); return vec3(.018,.028,.05)*(.5+.8*block+.5*fbm(q*5.))*(1.-seam*.5)*exp(q.y*1.1); }
  if(uZKind[i]==2&&D.y<-.001){ vec3 P=C+D*(-C.y/D.y);`],
      ['foot=exp(-max(up,0.)/.13)*2.6+exp(-max(up,0.)/.75)*.55', 'foot=exp(-abs(up)/.13)*2.6+exp(-abs(up)/(up<0.?.25:.75))*.55'], // a wall over the edge is lit at the edge, not all the way down
      ['*smoothstep(.02,.9,uHeight[k]); }', '*smoothstep(.02,.9,uHeight[k])*mix(1.,smoothstep(3.,13.,uHeight[k]),smoothstep(.1,-.4,q.y)); }'], // what lies below the road goes first
      ...(S.near ? [['g+=T*sk*smoothstep(0.,.3,cov)', `g+=T*sk*smoothstep(0.,.3,cov)*smoothstep(0.,${S.near.toFixed(2)},abs(C.x-uWall[k]))`]] : []),
      ...(S.dust ? [['vec3 P=C+D*zb;\n      if(zb<ze||!out1)', dust(S.dust)]] : []),
      ['(exp(-d/.07)*1.1+', `(exp(-d/.07)*${(1.1 * (S.contact ?? 1)).toFixed(3)}+`], ['(exp(-d/.07)*1.6+', `(exp(-d/.07)*${(1.6 * (S.contact ?? 1)).toFixed(3)}+`],
      ['*h*.46*uPower[k]', `*h*${(S.ring ?? 0.46).toFixed(3)}*uPower[k]`],
    ]);
    if (S.press) text = graft(text, [
      ['uniform vec3 uTint[W];', 'uniform vec3 uTint[W]; uniform vec3 uStep[2]; uniform float uPress;'],
      ['  if(ground){ float s=shadeOf(P)', '  if(ground&&uPress>0.&&uSpirit[i]<.5) for(int k=0;k<2;k++){ vec2 q=(P.xz-uStep[k].xy-vec2(.07,0.))/vec2(.32,.19); mul*=1.-uPress*(.88*exp(-dot(q,q))*exp(-max(uStep[k].z-.10,0.)/.14)+.24*exp(-dot(q,q)*.14)); }\n  if(ground){ float s=shadeOf(P)']]);
    if (S.walls.some((w) => w.drawn)) text = graft(text, [
      ['uniform vec3 uTint[W];', 'uniform vec3 uTint[W]; uniform vec2 uDrawn[W];'],
      ['float cov=cover(k,q);', `float cov=cover(k,q); if(uDrawn[k].x<8.){ // the edge is torn a little and hangs, and the light in the cloth runs down to it
        float by=atan(abs(D.z),-D.x), step1=abs(uDrawn[k].y)/float(SUB), edge=uDrawn[k].x+uDrawn[k].y*((float(s)+.5)/float(SUB)-.5)+.034*(noise(vec2(by*3.+D.y/length(D.xz)*2.2,uTime*1.3))-.5), in1=edge-by, w=max(.0016,step1*.7);
        float fold=pow(noise(vec2(in1*130.,q.y*.05+uTime)),3.)*1.4+pow(noise(vec2(in1*47.+4.,q.y*.03)),2.)*.6, on=smoothstep(0.,.25,cov);
        if(k==W-1) g+=T*on*(mix(uTint[k],vec3(1.,.98,.94),.8)*exp(-in1*in1/(w*w))*3.2+mix(uTint[k],vec3(1.),.45)*(in1>0.?exp(-in1/.05)*(.10+.75*fold):exp(in1/.006)*.35));
        cov*=smoothstep(-w,w,in1); }`]]);
    return cut(cut(text, ['tBackZ', 'tBack'], S.noBack), ['tBodyZ', 'tBody'], S.noBody);
  };

  // ------------------------------------------------------------------ spill
  // sheet `spill`: [{ wall, kind, from, to, n }], the frames between which it is born.
  //   sparks  steel: from the wire where it comes out of the wall, white to orange, falling
  //   sand    a sheet of it blown back through the wall, low and fast, with pale dust in it
  //   dust    soft clouds of it, an arm's length across; give it `tints`
  //   embers  red dust on warm air, slow, rising
  const KINDS = {
    sparks: { tints: [[1, 0.95, 0.85], [1, 0.72, 0.34], [0.6, 0.9, 1]], up: [2.28, 2.42], v: [-4.5, 1.2], lift: [-0.6, 2.8], side: 3.4, fall: 9.8, drag: 1.3, life: [6, 22], size: [0.8, 2.2], bright: 4, trail: 1.1, near: 0.5, wide: 0.1 },
    dust: { tints: [[1, 0.6, 0.3]], up: [0, 1.8], v: [-5, -1.5], lift: [0, 0.8], side: 1, fall: -0.2, drag: 1.6, life: [16, 34], size: [110, 330], bright: 0.05, trail: 0.3 },
    sand: { tints: [[1, 0.62, 0.26], [1, 0.72, 0.4], [0.95, 0.5, 0.2]], up: [0, 1.7], v: [-7.5, -2.5], lift: [0, 1.6], side: 1.4, fall: 2.4, drag: 1.5, life: [10, 26], size: [1, 3.4], bright: 3.4, trail: 0.9 },
    embers: { tints: [[1, 0.42, 0.18], [1, 0.62, 0.3], [1, 0.3, 0.14]], up: [0, 2.6], v: [-3.2, 0.6], lift: [0.1, 1.5], side: 1.2, fall: -0.4, drag: 1.3, life: [14, 38], size: [1, 3], bright: 3.2, trail: 0.7 },
  };
  let made = null;
  const spill = ({ S, f, put, random }) => {
    if (!S.spill) return;
    made = made ?? S.spill.map((s, i) => { const K = { ...KINDS[s.kind], ...s }, r = random(811 + i * 37 + S.walls[s.wall].at * 10), of = ([a, b]) => a + (b - a) * r(); return { K, at: S.walls[s.wall].at, bits: Array.from({ length: s.n ?? 500 }, () => ({ born: s.from + (s.to - s.from) * r(), y: of(K.up), z: (r() - (K.near ?? 0.62)) * (K.wide ?? 7), v: [of(K.v), of(K.lift), (r() - 0.5) * K.side], life: of(K.life), size: K.size[0] + (K.size[1] - K.size[0]) * r() ** 3, tint: K.tints[Math.floor(r() * K.tints.length)], a: r() * 9 })) }; });
    for (const { K, at, bits } of made) for (const b of bits) {
      const age = f - b.born; if (age < 0 || age > b.life) continue;
      const pos = (a) => { const s = a / 30, e = (1 - Math.exp(-s * K.drag)) / K.drag; return [at + b.v[0] * e, Math.max(S.floor ?? 0.01, b.y + b.v[1] * e - K.fall * s * s / 2), b.z + b.v[2] * e + 0.12 * Math.sin(b.a + s * 5) * s]; }, q = age / b.life;
      put(pos(Math.max(0, age - K.trail)), pos(age + 0.2), b.tint, Math.min(1, age / 1.5) * (1 - q) ** 1.3 * K.bright, b.size * 3, b.size * 3);
    }
  };
  globalThis.LAP_CHAIN = { MORPH, clean, drawn, steps, border, join, spill, keeps: (no = []) => (_, i) => !no.includes(i) };
})();
