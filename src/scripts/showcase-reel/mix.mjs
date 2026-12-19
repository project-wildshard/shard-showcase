// The reel's mix: the score, each room's effects on its own pictures, and a
// design layer (sub drops, risers, air, a closing hit) made here from sines
// and noise. All in numbers: every shot's effects are measured and set to the
// `level` the edit asks for, the score dips under a blow, and nothing rings on
// over the next world's picture.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SR = 48000;
const db = (x) => 10 ** (x / 20);

function wav(file) {
  const b = readFileSync(file), n = (b.length - 44) >> 1, f = new Float32Array(n);
  for (let i = 0; i < n; i++) f[i] = b.readInt16LE(44 + i * 2) / 32768;
  return f;
}
/** loudest 0.2 s of a stretch, as rms, of a signal with its sub taken off (the ear hears little there) */
function loud(x, a, z) {
  const win = SR / 5;
  let best = 1e-9, lp = 0;
  for (let i = a; i + win <= z; i += win / 4) {
    let s = 0;
    for (let k = i; k < i + win; k += 2) { const v = (x[k * 2] + x[k * 2 + 1]) / 2; lp += (v - lp) * 0.03; const h = v - lp; s += h * h; }
    best = Math.max(best, s / (win / 2));
  }
  return Math.sqrt(best);
}

export function mix(edit, stems, out) {
  const spb = 60 / edit.bpm, N = Math.round(edit.beats * spb * SR), at = (b) => Math.round(b * spb * SR);
  const m = edit.mix;
  const score = new Float32Array(readFileSync(join(stems, 'score.f32')).buffer.slice(0));
  const fx = new Float32Array(N * 2), design = new Float32Array(N * 2);
  const room = {};

  // --- the effects, shot by shot
  const shots = [];
  let b = 0;
  for (const s of edit.shots) { shots.push({ ...s, b }); b += s.beats; }
  const report = [];
  for (const s of shots) {
    if (!s.sfx?.length) continue;
    const x = (room[s.zone] ??= wav(join(stems, `${s.zone}.wav`)));
    const a = at(s.b), z = at(s.b + s.beats), tail = Math.round(m.tail * SR);
    const is = loud(x, a, Math.min(z, N)), g = Math.min(db(m.fx + (s.level ?? 0)) / is, db(30));
    report.push(`${s.zone}/${s.take} ${(20 * Math.log10(is)).toFixed(1)} dB -> ${(m.fx + (s.level ?? 0)).toFixed(1)}`);
    for (let i = Math.max(0, a - 240); i < Math.min(N, z + tail); i++) {
      const e = i < a ? (i - a + 240) / 240 : i < z ? 1 : (1 - (i - z) / tail) ** 2 * 0.7 + (i - z < 480 ? 0.3 * (1 - (i - z) / 480) : 0);
      // fully in by the end of the shot: the tail starts at its level there
      fx[i * 2] += x[i * 2] * g * e; fx[i * 2 + 1] += x[i * 2 + 1] * g * e;
    }
  }

  // --- the design layer
  let sd = 11;
  const rnd = () => { sd = (sd * 1664525 + 1013904223) % 4294967296; return sd / 2147483648 - 1; };
  const put = (i, l, r) => { if (i >= 0 && i < N) { design[i * 2] += l; design[i * 2 + 1] += r; } };
  const boom = (t0, g) => {
    const i0 = at(t0); let lp = 0;
    for (let i = 0; i < 2.4 * SR; i++) {
      const t = i / SR, n = rnd(); lp += (n - lp) * 0.35;
      const v = g * (0.8 * Math.sin(2 * Math.PI * (36.7 * t + (110 * (1 - Math.exp(-13 * t))) / 13)) * Math.exp(-2.6 * t) + 0.5 * lp * Math.exp(-28 * t) + 0.12 * lp * Math.exp(-5 * t));
      put(i0 + i, v, v);
    }
  };
  const riser = (t1, beats, g) => {
    const i1 = at(t1), n = Math.round(beats * spb * SR); let l = 0, r = 0, ph = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, e = k ** 2.4 * Math.min(1, (n - i) / 900), c = 0.04 + 0.6 * k * k;
      const a = rnd(), b2 = rnd(); l += (a - l) * c; r += (b2 - r) * c;
      ph += (2 * Math.PI * (146.8 * 2 ** (k * 2))) / SR;
      const tone = 0.10 * Math.sin(ph) + 0.06 * Math.sin(ph * 1.5);
      put(i1 - n + i, g * e * (0.5 * (a - l) * 0.5 + 0.5 * l + tone), g * e * (0.5 * (b2 - r) * 0.5 + 0.5 * r + tone));
    }
  };
  const air = (t1, g, side) => {
    const n = Math.round(0.42 * SR), i0 = at(t1) - Math.round(0.34 * SR); let lp = 0, hp = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, e = k < 0.8 ? (k / 0.8) ** 3 : ((1 - k) / 0.2) ** 1.5, a = rnd();
      lp += (a - lp) * (0.1 + 0.4 * k); hp += (lp - hp) * 0.03;
      const v = g * e * (lp - hp), pan = side * (2 * k - 1);
      put(i0 + i, v * (1 - 0.6 * Math.max(0, pan)), v * (1 + 0.6 * Math.min(0, pan)));
    }
  };
  for (const [t, g] of edit.design.booms) boom(t, g * db(m.boom));
  for (const [t, n, g = 1] of edit.design.risers) riser(t, n, g * db(m.riser));
  edit.design.air.forEach((t, i) => air(t, db(m.air), i % 2 ? 1 : -1));
  for (const s of shots) for (const [h, g] of s.hits ?? []) boom(s.b + h, g * db(m.hit));

  // --- the score under them: each stretch at its gain, dipping under every blow
  const gain = new Float32Array(N).fill(1);
  for (const [b0, b1, d] of edit.design.score) for (let i = at(b0); i < Math.min(N, at(b1)); i++) gain[i] = db(d);
  let sm = gain[0];
  for (let i = 0; i < N; i++) { sm += (gain[i] - sm) * 0.0006; gain[i] = sm; }
  for (const s of shots) for (const [h, g] of s.hits ?? []) {
    const i0 = at(s.b + h), d = 1 - db(-m.duck * Math.min(1, g));
    for (let i = -300; i < 0.5 * SR; i++) if (i0 + i >= 0 && i0 + i < N) gain[i0 + i] *= 1 - d * (i < 0 ? (i + 300) / 300 : Math.exp(-i / (0.14 * SR)));
  }
  const all = Buffer.alloc(N * 8), sg = db(m.score);
  const sum = (x) => { let s = 0; for (let i = 0; i < x.length; i++) s += x[i] * x[i]; return (10 * Math.log10(s / x.length + 1e-12)).toFixed(1); };
  for (let i = 0; i < N; i++) for (let c = 0; c < 2; c++) {
    const k = i * 2 + c, fade = Math.min(1, (N - i) / (0.5 * SR));
    score[k] *= gain[i] * sg;
    all.writeFloatLE((score[k] + fx[k] + design[k]) * fade, k * 4);
  }
  // how the three share each stretch, in dB of rms: what to look at when one buries another
  const part = (x, b0, b1) => { let s = 0; for (let i = at(b0) * 2; i < Math.min(N, at(b1)) * 2; i++) s += x[i] * x[i]; return Math.round(10 * Math.log10(s / (at(b1) - at(b0)) / 2 + 1e-12)); };
  const balance = edit.design.acts.map(([n, b0, b1]) => `${n} ${[score, fx, design].map((x) => part(x, b0, b1)).join('/')}`);
  writeFileSync(out, all);
  return { balance, rms: { score: sum(score), effects: sum(fx), design: sum(design) }, shots: report };
}
