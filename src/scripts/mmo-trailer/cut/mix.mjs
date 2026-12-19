// The MMO trailer's mix: the score, each zone's own effects, the elder, and a layer made here from sines and noise
// (rain and city, wind and grass, the crack, the gods, the eight borders). mix.json is the data. Every stretch is
// measured and set to the loudness asked for; score and effects make way under the voice and dip under a blow.
import { readFileSync, writeFileSync } from 'node:fs';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SR = 48000, HERE = dirname(fileURLToPath(import.meta.url)), TAU = 2 * Math.PI;
const db = (x) => 10 ** (x / 20), mtof = (m) => 440 * 2 ** ((m - 69) / 12), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
/** the border's note climbs the scale of D, one step a border */
export const STEPS = [62, 64, 66, 67, 69, 71, 73, 74];

function wav(file) { // 16-bit stereo PCM, or the voice's 32-bit float mono, as floats
  const b = readFileSync(file); let at = 12, fmt, data;
  while (at < b.length - 8) { const id = b.toString('ascii', at, at + 4), n = b.readUInt32LE(at + 4); if (id === 'fmt ') fmt = { kind: b.readUInt16LE(at + 8), ch: b.readUInt16LE(at + 10), bits: b.readUInt16LE(at + 22) }; if (id === 'data') { data = b.subarray(at + 8, Math.min(b.length, at + 8 + n)); break; } at += 8 + n + (n & 1); }
  const n = data.length / (fmt.bits / 8), f = new Float32Array(n); for (let i = 0; i < n; i++) f[i] = fmt.bits === 32 ? data.readFloatLE(i * 4) : data.readInt16LE(i * 2) / 32768;
  return { f, ch: fmt.ch };
}
/** a two-pole filter run over one channel of an interleaved signal, in place */
function biquad(x, [b0, b1, b2, a1, a2], off = 0, step = 2) { let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = off; i < x.length; i += step) { const v = x[i], y = b0 * v + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = v; y2 = y1; y1 = y; x[i] = y; } return x; }
function shape(type, f, q, g = 0) { const w = TAU * f / SR, c = Math.cos(w), s = Math.sin(w), al = s / (2 * q), A = 10 ** (g / 40); let b, a; if (type === 'peak') { b = [1 + al * A, -2 * c, 1 - al * A]; a = [1 + al / A, -2 * c, 1 - al / A]; } if (type === 'high') { b = [(1 + c) / 2, -(1 + c), (1 + c) / 2]; a = [1 + al, -2 * c, 1 - al]; } if (type === 'low') { b = [(1 - c) / 2, 1 - c, (1 - c) / 2]; a = [1 + al, -2 * c, 1 - al]; } return [b[0] / a[0], b[1] / a[0], b[2] / a[0], a[1] / a[0], a[2] / a[0]]; }
const K1 = [1.53512485958697, -2.69169618940638, 1.19839281085285, -1.69065929318241, 0.73248077421585], K2 = [1, -2, 1, -1.99004745483398, 0.99007225036621];
/** loudness of a stretch (LUFS, without the gate), frames a to z */
export function lufs(x, a, z) { const y = x.slice(a * 2, z * 2); for (const c of [0, 1]) { biquad(y, K1, c); biquad(y, K2, c); } let s = 0; for (let i = 0; i < y.length; i++) s += y[i] * y[i]; return -0.691 + 10 * Math.log10(s / (y.length / 2) + 1e-12); }

/**
 * @param {object} o time and edit (the two JSON files), stems (folder), voice (folder of line-N.wav, or nothing), out
 * @returns {string[]} what each stretch came out at, for the log
 */
export function mix({ time, edit, stems, voice, out }) {
  const M = JSON.parse(readFileSync(join(HERE, 'mix.json'), 'utf8')), SPB = 60 / time.bpm, N = Math.round(time.frames / time.fps * SR), at = (b) => Math.round(b * SPB * SR), fr = (f) => Math.round(f / time.fps * SR);
  const stereo = () => new Float32Array(N * 2), score = new Float32Array(readFileSync(join(stems, 'score.f32')).buffer.slice(0)), fx = stereo(), made = stereo(), said = stereo(), log = [];
  let sd = 11; const rnd = () => { sd = (sd * 1664525 + 1013904223) % 4294967296; return sd / 2147483648 - 1; };
  const put = (bus, i, l, r) => { if (i >= 0 && i < N) { bus[i * 2] += l; bus[i * 2 + 1] += r; } };
  /** a gain line from [from, to, dB] stretches, moving over `ms` round each edge */
  const line = (parts, ms) => { const g = new Float32Array(N), k = 1 - Math.exp(-1 / (ms / 1000 * SR)); let i = 0, v = 0; const p = parts.map(([a, z, d]) => [at(a), at(z), db(d)]); for (let n = 0; n < N; n++) { while (i < p.length - 1 && n >= p[i + 1][0]) i++; const want = n >= p[i][0] && n < p[i][1] + SR * 2 ? p[i][2] : v; v = n ? v + (want - v) * k : want; g[n] = v; } return g; };

  // --- the score, each stretch at its loudness
  const ride = line(M.score.map(([a, z, want]) => { const is = lufs(score, at(a), at(z)); log.push(`${a}:${is.toFixed(1)}`); return [a, z, want - is]; }), 45);
  for (const [a, z, go] of M.mute) { const n = go * SR, i0 = at(a); for (let i = i0; i < at(z); i++) ride[i] *= i - i0 < n ? (1 - (i - i0) / n) ** 2 : 0; }

  // --- the zones' own effects
  const stem = {};
  for (const [zone, a, z, want] of M.fx) {
    const file = join(stems, `${zone}.wav`); if (!existsSync(file)) continue;
    const { f } = (stem[zone] ??= wav(file)), i0 = at(a) - 240, i1 = at(z), tail = Math.round(0.45 * SR), g = db(Math.min(30, want - lufs(f, at(a), Math.min(i1, N))));
    for (let i = Math.max(0, i0); i < Math.min(N, i1 + tail); i++) { const e = i < at(a) ? (i - i0) / 240 : i < i1 ? 1 : (1 - (i - i1) / tail) ** 2; fx[i * 2] += f[i * 2] * g * e; fx[i * 2 + 1] += f[i * 2 + 1] * g * e; }
  }

  // --- the beds: long noises, each set to its loudness
  const noise = (lo, hi) => { const s = stereo(); return { s, fill: (a, z, env) => { for (let i = a; i < z; i++) { const e = env((i - a) / (z - a), (i - a) / SR); s[i * 2] = rnd() * e; s[i * 2 + 1] = rnd() * e; } for (const c of [0, 1]) { biquad(s, shape('high', lo, 0.7), c); biquad(s, shape('low', hi, 0.7), c); } return s; } }; };
  const beds = {
    rain(a, z) { // steady rain, drops near you, a wet street, a far horn; it sinks away as the puddle clears
      const s = noise(500, 7500).fill(a, z, (k) => 0.22 * clamp(k * 30) * (1 - ease((k - 0.6) / 0.4)) ** 1.5), c = noise(60, 340).fill(a, z, (k, t) => (0.5 + 0.2 * Math.sin(t * 1.1)) * clamp(k * 20) * (1 - ease((k - 0.55) / 0.4)) ** 1.5);
      for (let i = a * 2; i < z * 2; i++) s[i] += c[i] * 0.9;
      const n = z - a; for (let d = 0; d < 420; d++) { const u = (rnd() + 1) / 2, i0 = a + Math.floor(u * n * 0.9), f = 900 + 2600 * (rnd() + 1), g = 0.09 * (0.4 + 0.6 * Math.abs(rnd())) * (1 - ease((u - 0.5) / 0.35)), p = rnd(); for (let i = 0; i < 900; i++) { const v = g * Math.sin(TAU * f * i / SR) * Math.exp(-i / 130); put(s, i0 + i, v * (1 - p) / 2, v * (1 + p) / 2); } }
      for (const [t, f] of [[0.7, 311], [0.7, 392]]) for (let i = 0; i < 0.7 * SR; i++) { const e = Math.min(1, i / 1500, (0.7 * SR - i) / 6000), v = 0.028 * e * (Math.sin(TAU * f * i / SR) + 0.5 * Math.sin(TAU * 2 * f * i / SR) + 0.3 * Math.sin(TAU * 3 * f * i / SR)); put(s, a + t * SR + i, v, v * 0.5); }
      for (let w = 0; w < 5; w++) for (let i = 0, lp = 0; i < 0.16 * SR; i++) { lp += (rnd() - lp) * 0.22; const v = 0.34 * lp * Math.exp(-i / 1500); put(s, a + Math.round((0.25 + w * 0.56) * SR) + i, v, v); } // your own steps, wet
      return s;
    },
    fall: (a, z) => { const s = noise(180, 2600).fill(a, z, (k, t) => ease(k * 5) * (1 - ease((k - 0.86) / 0.14)) * (0.75 + 0.25 * Math.sin(t * 5.1) * Math.sin(t * 2.3))); return s; },
    meadow: (a, z) => { const s = noise(240, 2000).fill(a, z, (k, t) => clamp(k * 14) * clamp((1 - k) * 14) * (0.5 + 0.28 * Math.sin(t * 0.9) + 0.2 * Math.sin(t * 2.3 + 1))), r = noise(2500, 7000).fill(a, z, (k, t) => 0.3 * clamp(k * 14) * clamp((1 - k) * 14) * Math.max(0, Math.sin(t * 1.3) * Math.sin(t * 3.1 + 2)) ** 2); for (let i = a * 2; i < z * 2; i++) s[i] += r[i]; return s; },
    high: (a, z) => noise(300, 1700).fill(a, z, (k, t) => clamp(k * 8) * clamp((1 - k) * 10) * (0.7 + 0.3 * Math.sin(t * 1.7))),
    rumble: (a, z) => { const s = noise(45, 210).fill(a, z, (k, t) => ease(k * 4) * clamp((1 - k) * 12) * (0.7 + 0.3 * Math.sin(t * 2.6))); let p = 0; for (let i = a; i < z; i++) { const k = (i - a) / (z - a); p += TAU * (62 + 7 * Math.sin(k * 9)) / SR; const v = 0.11 * ease(k * 3) * clamp((1 - k) * 10) * Math.tanh(3 * Math.sin(p) + 1.4 * Math.sin(p * 1.5)); s[i * 2] += v; s[i * 2 + 1] += v; } return s; },
  };
  for (const [kind, a, z, want] of M.beds) { const s = beds[kind](at(a), Math.min(N, at(z))), g = db(want - lufs(s, at(a), Math.min(N, at(z)))); for (let i = at(a) * 2; i < Math.min(N, at(z) + SR / 10) * 2; i++) made[i] += s[i] * g; }

  // --- single sounds
  const sub = (b, g, f = 49) => { let lp = 0; for (let i = 0; i < 1.5 * SR; i++) { const t = i / SR; lp += (rnd() - lp) * 0.3; const ph = TAU * (f * t + 9 * (1 - Math.exp(-12 * t))), v = g * ((0.62 * Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * Math.exp(-3.4 * t) + 0.5 * lp * Math.exp(-26 * t)); put(made, at(b) + i, v, v); } };
  const sweep = (b, secs, g, way = 1) => { const n = Math.round(secs * SR), i0 = at(b) - Math.round(n * 0.72); let l = 0, h = 0; for (let i = 0; i < n; i++) { const k = i / n, e = k < 0.72 ? (k / 0.72) ** 2.6 : (1 - (k - 0.72) / 0.28) ** 1.6; l += (rnd() - l) * (0.08 + 0.35 * Math.min(1, k / 0.72)); h += (l - h) * 0.04; const p = way * (1 - 2 * k), v = g * e * (l - h); put(made, i0 + i, v * (1 - 0.6 * clamp(p)), v * (1 - 0.6 * clamp(-p))); } };
  const riser = (b, beats, g) => { const n = Math.round(beats * SPB * SR), i1 = at(b); let l = 0, r = 0, ph = 0; for (let i = 0; i < n; i++) { const k = i / n, e = k ** 2.4 * Math.min(1, (n - i) / 700), c = 0.05 + 0.5 * k * k; l += (rnd() - l) * c; r += (rnd() - r) * c; ph += TAU * 146.8 * 2 ** (k * 1.5) / SR; const t = 0.06 * Math.sin(ph) + 0.04 * Math.sin(ph * 1.5); put(made, i1 - n + i, g * e * (l + t), g * e * (r + t)); } };
  /** struck glass: partials that are not in tune with each other, dying at their own speeds */
  const glass = (i0, f, g, secs, pan = 0) => [1, 1.51, 2.32, 3.17, 4.4].forEach((q, n) => { const w = TAU * f * q / SR, d = secs * SR / (1 + n * 0.9), a = g / (1 + n * 0.8); for (let i = 0; i < d * 5; i++) { const v = a * Math.sin(w * i) * Math.exp(-i / d) * Math.min(1, i / 40); put(made, i0 + i, v * (1 - pan) , v * (1 + pan)); } });

  // the puddle: one drop, then nothing, then it cracks nine times
  const crack = time.shots.find((s) => s.name === 'puddle').start + edit.shots.puddle.crack;
  { const i0 = fr(crack - 24); let ph = 0; for (let i = 0; i < 0.22 * SR; i++) { const t = i / SR; ph += TAU * (520 + 900 * (1 - Math.exp(-t * 22))) / SR; const v = 0.1 * Math.sin(ph) * Math.exp(-t * 26) * Math.min(1, i / 60); put(made, i0 + i, v, v); } }
  for (let n = 0; n < 9; n++) { const i0 = fr(crack) + Math.round([0, 0.045, 0.075, 0.16, 0.21, 0.3, 0.42, 0.5, 0.61][n] * SR), g = n ? 0.2 : 0.55, p = rnd() * 0.6; let h = 0; for (let i = 0; i < 0.09 * SR; i++) { const x = rnd(); h += (x - h) * 0.35; const v = g * (x - h) * Math.exp(-i / 420) * (i % 3 ? 1 : 1.5); put(made, i0 + i, v * (1 - p), v * (1 + p)); } glass(i0, 620 + 240 * n % 900, g * 0.1, 0.13, p); }
  sub(crack / time.framesPerBeat, 0.42, 46); riser(15, 1.9, 0.34); sweep(15, 1.2, 0.5); sub(15, 0.3);
  // light gathering in the grass; a tap as each stone on the table wakes; the borders lighting from above
  const shot = (n) => time.shots.find((s) => s.name === n).start;
  for (let n = 0; n < 34; n++) { const t = n / 34, i0 = fr(shot('waking') + 8 + t * 76); glass(i0, mtof([74, 76, 78, 81, 83, 86][(Math.abs(rnd()) * 6) | 0]), 0.011 * (0.4 + t), 0.18, rnd() * 0.7); }
  [0, ...STEPS].forEach((m, i) => { const i0 = fr(shot('elder') + 31 + i * 8); let lp = 0; for (let k = 0; k < 0.12 * SR; k++) { lp += (rnd() - lp) * 0.3; const v = (0.05 * Math.sin(TAU * 190 * k / SR) + 0.05 * lp) * Math.exp(-k / 900); put(made, i0 + k, v, v); } if (m) glass(i0, mtof(m), 0.011, 0.3, (i - 4) / 8); });
  STEPS.forEach((m, i) => { const i0 = fr(shot('grid') + 194 + i * 9); glass(i0, mtof(m), 0.02, 0.45, (i - 3.5) / 6); });
  sweep(54, 2.2, 0.16, -1); sub(58, 0.3); riser(76, 2, 0.3);
  // the eight borders: one sound, a step higher each time
  edit.borders.list.forEach(({ beat }, i) => {
    const f = mtof(STEPS[i]), i0 = at(beat), g = 1 + i * 0.04; sweep(beat, 0.75, 0.62 * g, 1); sub(beat, 0.34 * g, 49);
    for (const [q, a, d] of [[0.5, 0.05, 0.5], [1, 0.085, 0.75], [1.5, 0.035, 0.5], [2, 0.05, 0.5], [3, 0.022, 0.3], [4.02, 0.012, 0.2]]) for (const side of [-1, 1]) { const w = TAU * f * q * (1 + side * 0.0016) / SR; for (let k = -Math.round(0.2 * SR); k < d * SR * 2.2; k++) { const e = k < 0 ? (1 + k / (0.2 * SR)) ** 3 : Math.exp(-k / (d * SR * 0.5)), v = a * g * e * Math.sin(w * (k + SR)); put(made, i0 + k, side < 0 ? v : v * 0.25, side > 0 ? v : v * 0.25); } }
  });
  // the sound stops; a far wind; then the blows, the eyes, the crowd, the title
  riser(113, 1.8, 0.4); const blows = edit.shots.blows.stand.map(([f, s]) => [(shot('blows') + f + s.hit[0]) / time.framesPerBeat, s.hit[1]]); for (const [b, g] of blows) { sub(b, 0.36 * g, 47); sweep(b - 1, 0.4, 0.3, b % 4 ? 1 : -1); }
  for (let i = 0; i < 8; i++) { const b = 129.5 + i / 2; sub(b, 0.17 + i * 0.012, 52 + i * 1.5); sweep(b, 0.4, 0.2, i % 2 ? 1 : -1); } sub(133.5, 0.45, 44); riser(133.5, 1.6, 0.3);
  for (let i = 0; i < 8; i++) sweep(136.4 + i * 0.34, 0.8, 0.13 + i * 0.008, i % 2 ? 1 : -1); riser(140, 1.5, 0.42); sub(140, 0.62, 46); sub(146, 0.34, 46); sweep(140, 0.9, 0.5);

  // --- the elder, dry and near, with a little of the place round it
  const lines = [];
  if (voice) time.voice.forEach((v, n) => {
    const { f } = wav(join(voice, `line-${n}.wav`)), x = Float32Array.from(f), i0 = fr(v.at + edit.voice.nudge[n]);
    biquad(x, shape('high', 85, 0.7), 0, 1); biquad(x, shape('peak', 260, 0.9, -2), 0, 1); biquad(x, shape('peak', 3200, 0.8, 3), 0, 1);
    let e = 0; for (let i = 0; i < x.length; i++) { const p = x[i] * x[i]; e += (p - e) * (p > e ? 0.004 : 0.00025); const d = 10 * Math.log10(e + 1e-9) + 20; if (d > 0) x[i] *= db(-d * 0.55); }
    const y = new Float32Array(x.length * 2); for (let i = 0; i < x.length; i++) y[i * 2] = y[i * 2 + 1] = x[i]; const g = db(M.voice.level - lufs(y, 0, x.length)), room = db(M.voice.room);
    for (let i = 0; i < x.length; i++) put(said, i0 + i, x[i] * g, x[i] * g);
    for (const [ms, a, p] of [[19, 0.8, -0.6], [31, 0.7, 0.6], [47, 0.6, -0.3], [71, 0.5, 0.4], [103, 0.4, -0.5], [149, 0.28, 0.5], [211, 0.2, 0]]) for (let i = 0, l = 0; i < x.length; i++) { l += (x[i] - l) * 0.35; put(said, i0 + i + Math.round(ms * 48), l * g * room * a * (1 - p), l * g * room * a * (1 + p)); }
    lines.push([i0, i0 + x.length]);
  });

  // --- together: everything else makes way for the voice, and the score for a blow
  const duck = new Float32Array(N).fill(1), dip = new Float32Array(N).fill(1);
  { const low = db(-M.voice.duck); let v = 1; const open = new Uint8Array(N); for (const [a, z] of lines) open.fill(1, Math.max(0, a - SR * 0.16), Math.min(N, z - SR * 0.05)); for (let i = 0; i < N; i++) { v += ((open[i] ? low : 1) - v) * (open[i] ? 1 / (0.055 * SR) : 1 / (0.28 * SR)); duck[i] = v; } }
  for (const [b, g] of [...blows, ...edit.borders.list.map((x) => [x.beat, 0.6])]) { const i0 = at(b), d = 1 - db(-3 * Math.min(1, g)); for (let i = 0; i < 0.4 * SR; i++) if (i0 + i < N) dip[i0 + i] *= 1 - d * Math.exp(-i / (0.1 * SR)) * Math.min(1, i / 200); }
  const all = Buffer.alloc(N * 8), rest = Buffer.alloc(N * 8), only = Buffer.alloc(N * 8), end = 0.35 * SR;
  for (let i = 0; i < N; i++) for (let c = 0; c < 2; c++) { const k = i * 2 + c, fade = Math.min(1, (N - i) / end), r = (score[k] * ride[i] * dip[i] + fx[k] + made[k]) * duck[i] * fade, v = said[k] * fade; all.writeFloatLE(r + v, k * 4); rest.writeFloatLE(r, k * 4); only.writeFloatLE(v, k * 4); }
  writeFileSync(out, all); writeFileSync(out.replace('.f32', '-rest.f32'), rest); writeFileSync(out.replace('.f32', '-said.f32'), only); writeFileSync(out.replace('.f32', '-lines.json'), JSON.stringify(lines.map((l) => l.map((x) => x / SR))));
  return [`score by stretch ${log.join(' ')}`];
}
