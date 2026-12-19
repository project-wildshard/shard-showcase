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
//   ring      how bright the ripple is where a wall is touched (0.46)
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
    ['const shut = (w) => (w.shut ? 1 - smooth(...w.shut, f) : 1), power = (w) => (w.power ?? 1) * shut(w) * ', 'const risen = (w) => (w.rise ? smooth(...w.rise, f) : 1), shut = (w) => (w.shut ? 1 - smooth(...w.shut, f) : 1), power = (w) => (w.power ?? 1) * shut(w) * risen(w) * '],
    ['uDim: S.walls.map((w) => 1 - 0.85 * smooth(hit(w), ends(w) + 2, f))', 'uDim: S.walls.map((w) => risen(w) * (1 - 0.85 * smooth(hit(w), ends(w) + 2, f)))'],
    ['tBack: T.back.map((t) => t.t), tBackZ: worlds.map((o) => o.backZ ?? black), tBody: T.body.map((t) => t.t), tBodyZ: worlds.map((o) => o.depth ?? black)', 'tBack: T.back.map((t) => t.t).filter(LAP_CHAIN.keeps(S.noBack)), tBackZ: worlds.map((o) => o.backZ ?? black).filter(LAP_CHAIN.keeps(S.noBack)), tBody: T.body.map((t) => t.t).filter(LAP_CHAIN.keeps(S.noBody)), tBodyZ: worlds.map((o) => o.depth ?? black).filter(LAP_CHAIN.keeps(S.noBody))'],
    ['G.JOIN(S.worlds.length, S.walls.length)', 'LAP_CHAIN.join(G.JOIN(S.worlds.length, S.walls.length), S)'],
    ['names = Object.keys(t0.frames[0].bones)', 'names = [...new Set(Object.values(takes).flatMap((t) => Object.keys(t.frames[0].bones)))]'],
    ['const first = S.walls[0], spirit = (x) => (S.walls.length > 1 ? x > first.at && x < S.walls[1].at : x < first.at);', 'const [first, second] = S.walls.slice(-2), spirit = (x) => x > first.at && x < second.at;'],
    ["if (S.worlds.some((w) => w.as === 'light') && t === t0) {", "if (S.worlds.some((w) => w.as === 'light')) {"],
    ['if (heart && f >= S.hit && lit > 0) {', 'LAP_CHAIN.spill({ S, f, put, t, off, bone, names, mix, random });\n      if (heart && f >= S.hit && lit > 0) {'],
  ]);

  /** the shader without the pictures nobody sees: 16 are all a card gives it */
  const join = (text, S) => {
    const n = S.worlds.length, left = (no = []) => { let k = 0; return Array.from({ length: n }, (_, i) => (no.includes(i) ? -1 : k++)); };
    const cut = (s, names, no) => { const at = left(no), size = at.filter((v) => v >= 0).length; for (const name of names) { at.forEach((to, i) => { if (to !== i) s = s.replaceAll(to < 0 ? new RegExp(`(if\\(i==${i}\\)[ {]*)[^;]*\\b${name}\\[${i}\\][^;]*;`, 'g') : `${name}[${i}]`, to < 0 ? (m, a) => a + (name === 'tBack' ? 'return vec3(0.);' : name === 'tBody' ? 'return vec4(0.);' : name === 'tBodyZ' ? 'b=0.;' : 'return 5000.; vec4 d=vec4(0.);') : `${name}[${to}]`); }); s = s.replace(`${name}[N]`, `${name}[${size}]`); } return s; };
    // the causeway between two walls has ends: past one, its floor is not there, and the stone's broken face is
    text = graft(text, [
      ['float stripZ(int i,vec3 C,vec3 D){ return uZKind[i]==2&&D.y<-.001?-C.y/D.y:3000.; }', `float endOf(int i,vec3 C,vec3 D){ if(uZKind[i]!=2||D.y>-.001) return 0.; float t=-C.y/D.y, x=C.x+D.x*t; return i<W&&C.x>uWall[i]&&x>uWall[i]?(uWall[i]-C.x)/D.x+.002:0.; }
float stripZ(int i,vec3 C,vec3 D){ float e=endOf(i,C,D); return e>0.?e+1.:uZKind[i]==2&&D.y<-.001?-C.y/D.y:3000.; }`],
      ['if(uZKind[i]==2&&D.y<-.001){ vec3 P=C+D*(-C.y/D.y);', `float end=endOf(i,C,D); if(end>0.){ vec2 q=(C+D*end).zy; float block=noise(vec2(q.x*1.7,floor(q.y*2.2)*7.)), seam=smoothstep(.06,.0,abs(fract(q.y*2.2)-.5)-.44); return vec3(.06,.08,.115)*(.5+.8*block+.5*fbm(q*5.))*(1.-seam*.5)*exp(q.y*1.1); }
  if(uZKind[i]==2&&D.y<-.001){ vec3 P=C+D*(-C.y/D.y);`],
      ['foot=exp(-max(up,0.)/.13)*2.6+exp(-max(up,0.)/.75)*.55', 'foot=exp(-abs(up)/.13)*2.6+exp(-abs(up)/(up<0.?.25:.75))*.55'], // a wall over the edge is lit at the edge, not all the way down
      ['*h*.46*uPower[k]', `*h*${(S.ring ?? 0.46).toFixed(3)}*uPower[k]`],
    ]);
    return cut(cut(text, ['tBackZ', 'tBack'], S.noBack), ['tBodyZ', 'tBody'], S.noBody);
  };

  // ------------------------------------------------------------------ spill
  // sheet `spill`: [{ wall, kind, from, to, n }], the frames between which it is born.
  //   sparks  steel: from the wire where it comes out of the wall, white to orange, falling
  //   sand    a sheet of it blown back through the wall, low and fast, with pale dust in it
  //   embers  red dust on warm air, slow, rising
  const KINDS = {
    sparks: { tints: [[1, 0.95, 0.85], [1, 0.72, 0.34], [0.6, 0.9, 1]], up: [2.28, 2.42], v: [-4.5, 1.2], lift: [-0.6, 2.8], side: 3.4, fall: 9.8, drag: 1.3, life: [6, 22], size: [0.8, 2.2], bright: 4, trail: 1.1, near: 0.5, wide: 0.1 },
    sand: { tints: [[1, 0.8, 0.52], [1, 0.88, 0.68], [0.95, 0.7, 0.42]], up: [0, 1.7], v: [-7.5, -2.5], lift: [0, 1.6], side: 1.4, fall: 2.4, drag: 1.5, life: [10, 26], size: [0.8, 2.4], bright: 0.95, trail: 0.9 },
    embers: { tints: [[1, 0.42, 0.18], [1, 0.62, 0.3], [1, 0.3, 0.14]], up: [0, 2.6], v: [-3.2, 0.6], lift: [0.1, 1.5], side: 1.2, fall: -0.4, drag: 1.3, life: [14, 38], size: [0.9, 2.6], bright: 1.5, trail: 0.7 },
  };
  let made = null;
  const spill = ({ S, f, put, random }) => {
    if (!S.spill) return;
    made = made ?? S.spill.map((s, i) => { const K = { ...KINDS[s.kind], ...s }, r = random(811 + i * 37 + S.walls[s.wall].at * 10), of = ([a, b]) => a + (b - a) * r(); return { K, at: S.walls[s.wall].at, bits: Array.from({ length: s.n ?? 500 }, () => ({ born: s.from + (s.to - s.from) * r(), y: of(K.up), z: (r() - (K.near ?? 0.62)) * (K.wide ?? 7), v: [of(K.v), of(K.lift), (r() - 0.5) * K.side], life: of(K.life), size: K.size[0] + (K.size[1] - K.size[0]) * r() ** 3, tint: K.tints[Math.floor(r() * K.tints.length)], a: r() * 9 })) }; });
    for (const { K, at, bits } of made) for (const b of bits) {
      const age = f - b.born; if (age < 0 || age > b.life) continue;
      const pos = (a) => { const s = a / 30, e = (1 - Math.exp(-s * K.drag)) / K.drag; return [at + b.v[0] * e, Math.max(0.01, b.y + b.v[1] * e - K.fall * s * s / 2), b.z + b.v[2] * e + 0.12 * Math.sin(b.a + s * 5) * s]; }, q = age / b.life;
      put(pos(Math.max(0, age - K.trail)), pos(age + 0.2), b.tint, Math.min(1, age / 1.5) * (1 - q) ** 1.3 * K.bright, b.size * 3, b.size * 3);
    }
  };
  globalThis.LAP_CHAIN = { border, join, spill, keeps: (no = []) => (_, i) => !no.includes(i) };
})();
