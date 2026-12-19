// The MMO trailer's score: one tune in D through 90 s at 100 bpm, 150 beats, written note by note against
// timeline.json and rendered offline in the browser. Pine Hollow's own instruments and music reverb do most of
// it (src/audio/inst.ts, dsp.ts, music.ts there); the eight zones' lead instruments are built here from that
// game's oscillators and noise. Served from Pine Hollow's source by sound.mjs, so these imports start at `/src`.
//
// THE TUNE is eight bars, and its first bar is the hook: D . A . . B A, a fifth up, a step over and back. Its
// rhythm (1, 1.5, .5, 1) and the answer's (1, .5, .5, 2) carry the whole film. It is heard in pieces until the lap,
// where each zone plays one bar of it on its own instrument, and is left hanging on a C sharp when the sound stops:
//
//   bar    1 D       2 Em      3 Bm      4 G        5 D/F#    6 Em     7 A        8 G A
//   zone   Pine H.   Cratefall Dunes     Brasscap   Sky R.    Driftw.  Nalati     Mossgate
//   lead   horn      steel     lute      twang      flute     marimba  fiddle     recorder, bells, everyone
//   mark   D         E         F#        G          A         B        C#         D   (mix.mjs's border sound: up the scale)
//
//   b0-5     open       the hook at once, full band
//   b5-9     Earth      the hook in D minor, a music box in the rain
//   b9-15    puddle     nothing: the score stops
//   b15-23   the fall   the hook upside down, coming down
//   b23-51   waking, the village, the gods: thin, under the elder; D minor when the sky fills
//   b51-76   the grid   the tune's first bars on horns, then running
//   b76-108  the lap    all eight bars; b108 cut dead, on the dominant
//   b113-129 the blows  the hook at double speed in D minor, a chord a blow
//   b129-135 the eyes   a cluster that grows a note with each pair
//   b135-140 the crowd  harp and voices, under the last question
//   b140-150 the title  the hook, and at last its D
import { AudioEngine } from '/src/audio/audio.ts';
import { bq, gain, mtof, noise, osc } from '/src/audio/dsp.ts';
import { bell, brass, choir, pluck, swell, taiko, timpani } from '/src/audio/inst.ts';

const SR = 48000, BEAT = 0.6, LEN = 90;

/** the same random numbers every time, so a re-render is the same piece */
function seed(a) {
  Math.random = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// close chords for the middle of the band; the bass note is given apart
const CH = { D: [57, 62, 66], Em: [55, 59, 64], Bm: [54, 59, 62], G: [55, 59, 62], A: [57, 61, 64], A7: [55, 61, 64], Asus: [57, 62, 64], Dm: [57, 62, 65], Bb: [58, 62, 65], Gm: [55, 58, 62], C: [55, 60, 64], D9: [57, 62, 64] };
export const TUNE = [
  [[62, 1], [69, 1.5], [71, 0.5], [69, 1]], [[67, 1], [64, 0.5], [66, 0.5], [67, 2]],
  [[66, 1], [71, 1.5], [73, 0.5], [74, 1]], [[71, 1], [67, 0.5], [69, 0.5], [71, 2]],
  [[74, 1], [78, 1.5], [76, 0.5], [74, 1]], [[76, 1], [71, 0.5], [74, 0.5], [76, 2]],
  [[73, 1], [76, 1.5], [78, 0.5], [79, 1]], [[78, 1], [74, 0.5], [76, 0.5], [73, 2]],
];

function compose(c, bus, solo, later) {
  const at = (b) => b * BEAT;
  const lane = (name) => (bus[name] ??= gain(c, 1, bus.out));
  // a note is only built when the render gets near it: thousands of waiting oscillators would slow it to a crawl
  const on = (b, name, f) => { if (!solo || name.startsWith('lead')) later.push({ t: at(b), f: () => { c.out = lane(name); f(); } }); };

  // --- the band
  const str = (b, m, beats, g, a = 0.12, lp = 1800, name = 'strings') => on(b, name, () => {
    const f = mtof(m), hold = Math.max(0, beats * BEAT - a - 0.05), dur = 0.4;
    osc(c, { t: at(b), type: 'sawtooth', f, dur, a, hold, g, detune: -7, lp, vib: 5.1, vibDepth: 0.0035 });
    osc(c, { t: at(b), type: 'sawtooth', f, dur, a, hold, g, detune: 8, lp });
    osc(c, { t: at(b), type: 'triangle', f: f / 2, dur, a, hold, g: g * 0.35, lp: 900 });
  });
  const pad = (b, ch, beats, g, a = 0.5, lp = 1400, up = 0) => { for (const m of CH[ch]) str(b, m + up, beats, g, a, lp); };
  const spic = (b, m, g) => on(b, 'ost', () => {
    const f = mtof(m), t = at(b);
    osc(c, { t, type: 'sawtooth', f, dur: 0.15, a: 0.004, g, lp: 2600, lp2: 420, q: 1.4 });
    osc(c, { t, type: 'sawtooth', f: f * 1.004, dur: 0.13, a: 0.004, g: g * 0.6, lp: 2000, lp2: 360 });
  });
  const low = (b, m, beats, g) => on(b, 'bass', () => {
    const f = mtof(m), hold = Math.max(0, beats * BEAT - 0.1);
    osc(c, { t: at(b), type: 'sawtooth', f, dur: 0.16, a: 0.015, hold, g: g * 0.5, lp: 520 });
    osc(c, { t: at(b), type: 'triangle', f, dur: 0.16, a: 0.015, hold, g: g * 0.75, lp: 700 });
    osc(c, { t: at(b), type: 'triangle', f: f * 2, dur: 0.14, a: 0.015, hold, g: g * 0.22, lp: 1200 }); // what a phone can play of it
  });
  const horn = (b, m, beats, g, a = 0.05, name = 'brass') => on(b, name, () => brass(c, at(b), mtof(m), beats * BEAT * 1.12, g, a));
  const stab = (b, ch, g, beats = 0.8, bass = 0) => { for (const m of CH[ch]) horn(b, m - 12, beats, g, 0.02); for (const m of CH[ch]) horn(b, m, beats, g * 0.6, 0.02); if (bass) horn(b, bass, beats, g * 1.1, 0.02); };
  const harp = (b, m, g, d = 1.1, bright = 3600) => on(b, 'pluck', () => pluck(c, at(b), mtof(m), g, d, bright));
  const sing = (b, ms, beats, g, a = 0.25) => on(b, 'choir', () => { for (const m of ms) choir(c, at(b), mtof(m), beats * BEAT * 1.1, g, a); });
  const tink = (b, m, g, d = 1.4) => on(b, 'bells', () => bell(c, at(b), mtof(m), g, d));
  // the drums; the kettle is tuned to the bass note it is given
  const boom = (b, g, m = 38) => on(b, 'drums', () => { taiko(c, at(b), 58, g, 0.8); timpani(c, at(b), mtof(m < 41 ? m + 12 : m), g * 0.45, 1.2); });
  const dum = (b, g) => on(b, 'drums', () => taiko(c, at(b), 66 + (b * 7) % 3, g, 0.42));
  const tek = (b, g) => on(b, 'drums', () => { taiko(c, at(b), 150, g * 0.6, 0.2); noise(c, { t: at(b), dur: 0.08, a: 0.001, g: g * 0.6, type: 'bandpass', f: 2300, q: 0.7 }); });
  const snare = (b, g) => on(b, 'drums', () => { noise(c, { t: at(b), dur: 0.13, a: 0.001, g, type: 'bandpass', f: 2600, q: 0.4 }); osc(c, { t: at(b), f: 230, f2: 180, glide: 0.05, dur: 0.09, a: 0.001, g: g * 0.5 }); });
  const hat = (b, g) => on(b, 'hats', () => noise(c, { t: at(b), dur: 0.04, a: 0.001, g, type: 'highpass', f: 6500 }));
  const crash = (b, g) => on(b, 'hats', () => noise(c, { t: at(b), dur: 1.5, a: 0.002, g, type: 'highpass', f: 3800 }));
  const rush = (b, beats, g) => on(b, 'hats', () => swell(c, at(b), beats * BEAT - 0.03, g));
  const roll = (b, beats, m, g0, g1) => { const n = Math.round(beats * 8); for (let j = 0; j < n; j++) on(b, 'drums', () => timpani(c, at(b + j / 8), mtof(m), g0 + (g1 - g0) * (j / n) ** 1.6, 0.35)); };
  const grid = (b0, pat, f, g) => [...pat].forEach((ch, i) => { if (ch !== '.') f(b0 + i / 4, g * (ch === 'X' ? 1.3 : 1)); });
  const run = (b0, beats, root, g, shape) => { for (let i = 0; i < beats * 4; i++) spic(b0 + i / 4, root + shape[i % shape.length], g * (i % 4 ? 0.82 : 1.25)); };
  const PULSE = [0, 12, 7, 12, 0, 12, 7, 14, 0, 12, 7, 12, 0, 12, 14, 12];

  // --- the eight leads
  const LEAD = {
    horn: (b, m, n, g) => { horn(b, m, n, g * 0.95, 0.04, 'lead'); horn(b, m - 12, n, g * 0.55, 0.04, 'lead'); },
    steel: (b, m, n, g) => on(b, 'lead', () => { m += 12; const f = mtof(m), t = at(b); osc(c, { t, type: 'square', f: f / 2, dur: 0.25 + n * 0.25, a: 0.003, g: g * 0.5, lp: 3200, lp2: 500, q: 2, drive: 2 }); for (const [r, k, d] of [[1, 1, 0.9], [2.76, 0.4, 0.35], [5.4, 0.2, 0.16]]) osc(c, { t, f: f * r / 2, dur: d * (0.5 + n * 0.4), a: 0.001, g: g * k }); noise(c, { t, dur: 0.05, a: 0.0005, g: g * 0.7, type: 'bandpass', f: 3100, q: 1.2 }); }),
    lute: (b, m, n, g) => on(b, 'lead', () => { const hits = n >= 1 ? [0, ...Array.from({ length: Math.round(n * 4) - 2 }, (_, i) => 0.5 + i / 4)] : [0]; hits.forEach((h, i) => { for (const [d, k] of [[-6, 1], [6, 0.8]]) osc(c, { t: at(b + h) + (d > 0 ? 0.008 : 0), type: 'sawtooth', f: mtof(m), detune: d, dur: 0.42, a: 0.002, g: g * k * (i ? 0.5 : 1), lp: 3400, lp2: 360, q: 1.6 }); noise(c, { t: at(b + h), dur: 0.02, a: 0.0005, g: g * 0.35, type: 'bandpass', f: 2400, q: 1 }); }); }),
    twang: (b, m, n, g) => on(b, 'lead', () => { for (const [dt, k] of [[0, 1], [0.15, 0.34], [0.3, 0.14]]) { const t = at(b) + dt, f = mtof(m); osc(c, { t, type: 'sawtooth', f: f * 0.972, f2: f, glide: 0.05, dur: 0.35 + n * 0.35, a: 0.002, g: g * k, lp: 4200, lp2: 620, q: 2.2, vib: 5.5, vibDepth: 0.006 }); osc(c, { t, type: 'square', f: f / 2, dur: 0.3 + n * 0.25, a: 0.002, g: g * k * 0.4, lp: 1400, lp2: 300 }); } }),
    flute: (b, m, n, g, name = 'lead') => on(b, name, () => { const t = at(b), f = mtof(m), hold = Math.max(0.02, n * BEAT - 0.12); osc(c, { t, type: 'triangle', f, dur: 0.16, a: 0.05, hold, g: g * 1.2, vib: 5.2, vibDepth: 0.007, lp: 3600 }); osc(c, { t, type: 'sawtooth', f, dur: 0.14, a: 0.06, hold, g: g * 0.28, vib: 5.2, vibDepth: 0.007, lp: 2600 }); noise(c, { t, dur: 0.14, a: 0.03, hold, g: g * 0.22, type: 'bandpass', f: f * 2, q: 1.5 }); }),
    marimba: (b, m, n, g) => on(b, 'lead', () => { const k = n >= 1 ? Math.round(n * 4) : 1; for (let i = 0; i < k; i++) for (const o of [0, 12]) { const t = at(b + i / 4) + o * 0.0004, f = mtof(m + o), v = g * (i ? 0.62 : 1.2) * (o ? 0.5 : 1); osc(c, { t, f, dur: 0.34, a: 0.001, g: v }); osc(c, { t, type: 'triangle', f: f * 2, dur: 0.2, a: 0.001, g: v * 0.4, lp: 5000 }); osc(c, { t, f: f * 4, dur: 0.08, a: 0.001, g: v * 0.28 }); noise(c, { t, dur: 0.025, a: 0.0005, g: v * 0.3, type: 'bandpass', f: 1800, q: 0.9 }); } }),
    fiddle: (b, m, n, g, name = 'lead') => on(b, name, () => { const t = at(b), f = mtof(m), hold = Math.max(0.02, n * BEAT - 0.1), o = bq(c, 'peaking', 1150, 1.1, c.out); o.gain.value = 7; const h = bq(c, 'highpass', 240, 0.7, o); for (const d of [-5, 5]) osc(c, { t, type: 'sawtooth', f: f * 0.955, f2: f, glide: 0.08, dur: 0.12, a: 0.03, hold, g: g * 0.6, detune: d, vib: 6, vibDepth: 0.011, lp: 3800, to: h }); noise(c, { t, dur: 0.08, a: 0.01, hold: 0.04, g: g * 0.25, type: 'bandpass', f: 2600, q: 0.8 }); }),
    recorder: (b, m, n, g) => { LEAD.flute(b, m, n, g * 0.8); tink(b, m + 12, g * 0.42, 0.9); horn(b, m - 12, n, g * 0.75, 0.03, 'lead'); str(b, m, n, g * 0.4, 0.03, 3200, 'lead'); },
  };
  const play = (b, notes, f, g, up = 0) => { for (const [m, n] of notes) { f(b, m + up, n, g); b += n; } };
  const HOOK = TUNE[0], MINOR = [[62, 1], [69, 1.5], [70, 0.5], [69, 1]];

  // === b0 the open: the hook at once
  boom(0, 0.6, 38); crash(0, 0.11); stab(0, 'D', 0.05, 1.8, 38); low(0, 38, 2, 0.14); low(2, 43, 2, 0.13); low(4, 45, 1, 0.13); boom(2, 0.4, 43); boom(4, 0.42, 45);
  pad(0, 'D', 2, 0.028, 0.03, 2600); pad(2, 'G', 2, 0.028, 0.06, 2600); pad(4, 'A', 1, 0.03, 0.04, 2800);
  play(0, HOOK, horn, 0.085); play(0, HOOK, horn, 0.045, 12); horn(4, 73, 1, 0.06); play(0, [[74, 1], [81, 1.5], [83, 0.5], [81, 1], [85, 1]], (b, m, n, g) => str(b, m, n, g, 0.03, 3400), 0.02);
  run(0, 5, 50, 0.05, PULSE); grid(0, 'X..x..x.X..x..x.X.xx', dum, 0.3); grid(0, 'X.xxX.xxX.xxX.xxXxxx', hat, 0.03); rush(3.5, 1.5, 0.05);

  // === b5 Earth: a music box, in the minor
  play(5, MINOR, (b, m, n, g) => { tink(b, m + 12, g, 2); harp(b, m, g * 0.9, 1.6, 2200); }, 0.06);
  pad(5, 'Dm', 4, 0.013, 0.4, 900); low(5, 38, 2, 0.06); low(7, 46, 2, 0.06); harp(7.5, 58, 0.04); harp(8, 62, 0.04); harp(8.5, 65, 0.035);

  // === b15 the fall: the hook upside down
  boom(15, 0.5, 47); crash(15, 0.08);
  for (const [b, ch, r, top] of [[15, 'Bm', 47, 86], [17, 'G', 43, 83], [19, 'Em', 40, 79], [21, 'A', 45, 76]]) {
    pad(b, ch, 2, 0.026, 0.1, 2400); pad(b, ch, 2, 0.013, 0.1, 3000, 12); low(b, r, 2, 0.12); sing(b, CH[ch].map((m) => m + 12), 2, 0.022, 0.1);
    for (let i = 0; i < 8; i++) harp(b + i / 4, top - [0, 3, 7, 10, 12, 15, 19, 22][i] + (i % 2), 0.055, 0.7);
    run(b, 2, r, 0.028, [0, 7, 12, 7]); boom(b + 1, 0.16, r);
  }
  play(15, [[86, 1], [79, 1.5], [78, 0.5], [79, 1], [76, 1], [73, 1], [71, 1], [69, 1]], (b, m, n, g) => str(b, m, n, g, 0.06, 3000), 0.036); play(15, [[74, 1], [67, 1.5], [66, 0.5], [67, 1], [64, 1], [61, 1], [59, 1], [57, 1]], horn, 0.045);
  rush(21, 1.9, 0.04);

  // === b23 waking: harp and breath, under the voice
  pad(23, 'D9', 4.2, 0.014, 0.9, 1000); low(23, 38, 4, 0.075); pad(27, 'Bm', 3, 0.014, 0.7, 1100); low(27, 47, 3, 0.065); pad(30, 'G', 1.6, 0.017, 0.5, 1300); low(30, 43, 1.5, 0.075); pad(31.5, 'A', 1.6, 0.018, 0.3, 1500); low(31.5, 45, 1.5, 0.075);
  play(24, HOOK, (b, m, n, g) => { harp(b, m + 12, g, 1.8, 2800); harp(b, m, g * 0.7, 1.4, 1800); }, 0.07); play(28, [[66, 1], [62, 0.5], [64, 0.5], [66, 1], [67, 1], [69, 1]], (b, m, n, g) => harp(b, m + 12, g, 1.6, 2800), 0.065);
  for (const [b, m] of [[23, 50], [23.5, 57], [25.5, 62], [26.5, 57], [27, 54], [28.5, 59], [29.5, 62], [30, 55], [30.5, 62], [31, 59], [31.5, 57], [32, 61], [32.5, 64]]) harp(b, m, 0.05, 1.5, 1800);
  sing(30, [62, 67, 71], 1.6, 0.013, 0.5); sing(31.5, [64, 69, 73], 1.6, 0.016, 0.3); play(32, [[73, 0.5], [76, 0.5]], (b, m, n, g) => LEAD.flute(b, m, n, g, 'wind'), 0.03);

  // === b33 into the village
  play(33, [[74, 1], [69, 0.5], [71, 0.5]], (b, m, n, g) => { LEAD.flute(b, m, n, g, 'wind'); harp(b, m, g); }, 0.06);
  for (const [b, ch, r, n] of [[33, 'D', 38, 2], [35, 'G', 43, 2], [37, 'Em', 40, 2], [39, 'Bm', 47, 2], [41, 'G', 43, 2], [43, 'Em', 40, 1.5], [44.5, 'A', 45, 1.5]]) {
    pad(b, ch, n, 0.0145, 0.2, 1300); low(b, r, n, 0.075);
    for (let i = 0; i < n * 2; i++) harp(b + i / 2, [r + 12, CH[ch][0], CH[ch][1], CH[ch][2]][i % 4], 0.056, 1, 2600);
  }
  grid(33, 'X..x..x.X..x..x.X..x..x.', dum, 0.09); grid(33, '..x...x...x...x...x...x.', tek, 0.05); grid(39, 'x.....x.x.....x.x.....x.....', dum, 0.06);
  play(43.5, [[76, 0.5], [74, 0.5], [73, 1], [69, 0.5]], (b, m, n, g) => LEAD.fiddle(b, m, n, g, 'wind'), 0.035);

  // === b46 the gods: D minor, and steps
  for (const [b, ch, r, n] of [[46, 'Dm', 38, 2], [48, 'Bb', 46, 2], [50, 'A', 45, 1]]) { boom(b, 0.5, r); low(b, r, n, 0.15); pad(b, ch, n, 0.024, 0.1, 1700); sing(b, CH[ch].map((m) => m - 5 + 5), n, 0.032, 0.12); stab(b, ch, 0.03, n * 0.9, r); }
  play(46, [[62, 1], [69, 1.5], [70, 0.5], [69, 2]], horn, 0.05); boom(47, 0.2, 38); boom(49, 0.25, 46); for (let i = 0; i < 20; i++) str(46 + i / 4, i % 2 ? 70 : 69, 0.25, 0.005 + i * 0.0006, 0.02, 2400); rush(49, 2, 0.04);

  // === b51 the grid: the land opens, the tune on horns where the voice rests
  for (const [b, ch, r, n, k] of [[51, 'D9', 38, 3, 0.5], [54, 'G', 43, 2, 0.55], [56, 'A', 45, 2, 0.65], [58, 'D', 38, 4, 1], [62, 'Em', 40, 2, 0.75], [64, 'Bm', 47, 2, 0.8], [66, 'G', 43, 2, 0.95], [68, 'A', 45, 2, 1.1], [70, 'D', 38, 2, 0.95], [72, 'Asus', 45, 2, 1], [74, 'A', 45, 2, 1.15]]) {
    pad(b, ch, n, 0.023 * k, 0.15, 1300 + 900 * k); low(b, r, n, 0.12 * k + 0.02);
    for (let i = 0; i < n * 4; i++) harp(b + i / 4, [r + 12, CH[ch][0], CH[ch][1], CH[ch][2], CH[ch][1] + 12, CH[ch][2], CH[ch][1], CH[ch][0]][i % 8], 0.05 * (0.7 + 0.3 * k) * (i % 4 ? 0.8 : 1.1), 0.8, 3200);
  }
  play(58, HOOK, horn, 0.085); play(58, HOOK, horn, 0.04, 12); play(58, HOOK, (b, m, n, g) => str(b, m, n, g, 0.05, 3000), 0.03, 12); sing(58, [62, 66, 69], 4, 0.026, 0.2); boom(58, 0.45, 38); crash(58, 0.08); dum(60, 0.22); dum(61, 0.2); dum(61.5, 0.18);
  play(62, TUNE[1], (b, m, n, g) => str(b, m, n, g, 0.08, 2000), 0.028); play(66, [[71, 1], [67, 0.5], [69, 0.5], [73, 2]], horn, 0.05); sing(66, [62, 67, 71], 2, 0.02); sing(68, [64, 69, 73], 2, 0.026);
  run(66, 10, 50, 0.034, [0, 12, 0, 12]); grid(66, 'X...x...X.x.x.xxX..x..x.X..x..x.X..x..x.', dum, 0.24); grid(70, 'X.xxX.xxX.xxX.xxXxxxXxxx', hat, 0.024); boom(70, 0.4, 38); boom(72, 0.35, 45); boom(74, 0.35, 45);
  play(70, [[74, 0.5], [76, 0.5], [78, 0.5], [81, 0.5], [79, 1], [76, 1], [81, 1], [85, 1]], (b, m, n, g) => str(b, m, n, g, 0.03, 3200), 0.026); roll(74, 2, 45, 0.02, 0.2); rush(74, 1.95, 0.07); sing(74, [64, 69, 73], 2, 0.03, 0.6);

  // === b76 the lap: the whole tune, a bar a world
  const BARS = [
    ['D', 38, 'horn', 0.105, 'X..x..x.X.x...x.', '................', 'x...x...x...x...'], ['Em', 40, 'steel', 0.14, 'X...x.x.X...x.x.', '....X.......X...', 'x.x.x.x.x.x.x.x.'],
    ['Bm', 47, 'lute', 0.28, 'X..xx.X.X..xx.x.', '..x..x.x..x..x.x', 'x..xx..xx..xx..x'], ['G', 43, 'twang', 0.19, 'X.....x.X.x...x.', '....X.......X..x', 'xxXxxxXxxxXxxxXx'],
    ['D', 42, 'flute', 0.115, 'X.....x.X.......', '....X.......X...', 'x.xxx.xxx.xxx.xx'], ['Em', 40, 'marimba', 0.19, 'X..x..X...x.X...', '....x..x....X..x', 'xxXxxxXxxxXxxxXx'],
    ['A7', 45, 'fiddle', 0.13, 'X.xxX.xxX.xxX.xx', '....X.......X.X.', 'x.xxx.xxx.xxx.xx'], ['G', 43, 'recorder', 0.12, 'X.xxX.xxX.xxXxxx', '....X..x....XXXX', 'XxxxXxxxXxxxXxxx'],
  ];
  BARS.forEach(([ch, r, lead, lg, d1, d2, h], i) => {
    const b = 76 + i * 4, k = 0.74 + i * 0.05, two = i === 7;
    play(b, TUNE[i], LEAD[lead], lg); // the zone's own voice
    play(b, TUNE[i], (bb, m, n, g) => str(bb, m, n, g, 0.04, 2600), 0.012 * k, i > 3 ? 0 : 12); // the same thread behind every one
    boom(b, 0.5 * k, r); crash(b, 0.075 * k); grid(b, d1, dum, 0.3 * k); grid(b, d2, i === 3 ? snare : tek, 0.26 * k); grid(b, h, hat, 0.028 * k);
    for (const [bb, cc, rr, n] of two ? [[b, 'G', 43, 2], [b + 2, 'A', 45, 2]] : [[b, ch, r, 4]]) {
      low(bb, rr, n / 2, 0.14 * k); low(bb + n / 2, rr + (two || i % 2 ? 0 : 12), n / 2, 0.12 * k); pad(bb, cc, n, 0.02 * k, 0.05, 2000 + i * 120); run(bb, n, rr + 12, 0.04 * k, i === 6 ? [0, 0, 7, 7] : i === 1 ? [0, 0, 12, 0, 0, 12, 0, 10] : PULSE);
      if (i > 3) sing(bb, CH[cc].map((m) => m + 12), n, 0.017 + i * 0.0015, 0.08); if (i > 4) { stab(bb, cc, 0.022 * k, 0.6, rr); stab(bb + 1.5, cc, 0.018 * k, 0.4); }
    }
    if (i === 0) for (let j = 0; j < 8; j++) harp(b + j / 2, CH.D[j % 3] + 12, 0.04);
    if (i === 1) for (const j of [1, 3]) on(b, 'drums', () => { for (const q of [1, 2.71, 4.3]) osc(c, { t: at(b + j), f: 620 * q, dur: 0.16 / q, a: 0.0005, g: 0.035 / q }); });
    if (i === 4) for (let j = 0; j < 16; j++) harp(b + j / 4, CH.D[j % 3] + 12 + (j % 6 > 2 ? 12 : 0), 0.035, 0.6);
    if (i === 5) for (const j of [0.5, 1.5, 2.5, 3.5]) on(b, 'pluck', () => { for (const m of CH.Em) pluck(c, at(b + j), mtof(m + 12), 0.032, 0.25, 3000); });
  });
  rush(106, 1.98, 0.085); roll(106.5, 1.5, 45, 0.03, 0.24);

  // === b108: nothing, then the sky gathers itself
  low(110, 38, 3, 0.07); pad(110.2, 'Dm', 2.8, 0.013, 0.9, 900); for (const b of [110.5, 111.5, 112.5]) { dum(b, 0.17); dum(b + 0.3, 0.1); } rush(111.5, 1.48, 0.07); roll(111.5, 1.5, 45, 0.015, 0.2); for (let i = 0; i < 8; i++) str(112 + i / 8, [62, 63, 65, 67, 69, 70, 72, 73][i], 0.15, 0.02 + i * 0.002, 0.01, 2800);

  // === b113 the blows: the hook at double speed, a chord a blow; the blow is on the second beat
  [['Dm', 38], ['Bb', 46], ['Gm', 43], ['A', 45], ['Dm', 38], ['C', 48], ['Bb', 46], ['A', 45]].forEach(([ch, r], i) => {
    const b = 113 + i * 2, k = 0.8 + i * 0.045, top = [62, 62, 67, 69, 69, 72, 74, 76][i], six = ch === 'A' || ch === 'C' ? 9 : ch === 'Bb' ? 9 : 8;
    play(b, [[top, 0.5], [top + 7, 0.5]], horn, 0.066 * k); play(b + 1, [[top + six, 0.5], [top + 7, 0.5]], horn, 0.066 * k); play(b, [[top, 0.5], [top + 7, 0.5], [top + six, 0.5], [top + 7, 0.5]], (bb, m, n, g) => str(bb, m, n, g, 0.02, 3200), 0.024 * k);
    stab(b, ch, 0.026 * k, 0.4, r); stab(b + 1, ch, 0.055 * k, 0.9, r); boom(b, 0.28 * k, r); boom(b + 1, 0.62 * k, r); crash(b + 1, 0.07 * k);
    low(b, r, 1, 0.13 * k); low(b + 1, r, 1, 0.15 * k); pad(b, ch, 2, 0.022 * k, 0.03, 2500); run(b, 2, r > 45 ? r : r + 12, 0.05 * k, [0, 0, 12, 0, 0, 7, 0, 0]);
    grid(b, 'X.xxX..x', dum, 0.3 * k); grid(b, '..x.X.xx', tek, 0.24 * k); grid(b, 'Xxxx', hat, 0.03 * k); grid(b + 1, 'Xxxx', hat, 0.03 * k);
    if (i > 3) sing(b, CH[ch].map((m) => m + 12), 2, 0.026, 0.05);
  });

  // === b129 the eyes: one more note in the sky with each pair
  boom(129, 0.6, 38); low(129, 38, 4, 0.13); pad(129, 'Dm', 4, 0.016, 0.3, 1100); sing(129, [50, 57], 4, 0.03, 0.3);
  [50, 51, 57, 58, 62, 63, 69, 70].forEach((m, i) => { const b = 129.5 + i / 2; str(b, m, 133.4 - b, 0.011 + i * 0.0006, 0.06, 1500 + i * 160); tink(b, m + 12, 0.055, 1.4); dum(b, 0.16 + i * 0.015); });
  boom(133, 0.55, 46); low(133, 46, 1, 0.14); stab(133, 'Bb', 0.04, 0.95, 46); boom(134, 0.6, 45); low(134, 45, 1, 0.15); stab(134, 'A', 0.05, 0.95, 45); sing(133, [62, 65, 70], 1, 0.035, 0.05); sing(134, [64, 69, 73], 1, 0.04, 0.05); roll(133.5, 1.5, 45, 0.03, 0.16);

  // === b135 the crowd: the land again, quiet, growing under the question
  for (const [b, ch, r, n, k] of [[135, 'G', 43, 2, 0.62], [137, 'Em', 40, 1.5, 0.74], [138.5, 'A', 45, 1.5, 1]]) { pad(b, ch, n, 0.021 * k, 0.12, 1600); low(b, r, n, 0.11 * k); for (let i = 0; i < n * 4; i++) harp(b + i / 4, [r + 12, CH[ch][0], CH[ch][1], CH[ch][2], CH[ch][0] + 12, CH[ch][2], CH[ch][1], CH[ch][0]][i % 8], 0.056 * (0.75 + 0.25 * k), 0.8, 3200); sing(b, CH[ch], n, 0.017 * k, 0.2); }
  rush(138, 1.97, 0.08); roll(138.9, 1.1, 45, 0.02, 0.26); play(139.25, [[69, 0.25], [71, 0.25], [73, 0.25]], horn, 0.07);

  // === b140 the title: the hook, and home
  for (const [b, ch, r, n] of [[140, 'D', 38, 4], [144, 'G', 43, 1], [145, 'A', 45, 1], [146, 'D', 38, 3.6]]) { boom(b, b === 140 ? 0.85 : 0.55, r); stab(b, ch, b === 140 ? 0.07 : 0.055, Math.min(n, 2.5), r); low(b, r, n, 0.16); pad(b, ch, n, 0.028, 0.03, 2600); pad(b, ch, n, 0.015, 0.03, 3200, 12); sing(b, CH[ch].map((m) => m + 12), n, 0.032, 0.05); }
  crash(140, 0.15); crash(146, 0.11);
  const HOME = [[62, 1], [69, 1.5], [71, 0.5], [69, 1], [66, 0.5], [67, 0.5], [64, 1], [62, 3.4]];
  play(140, HOME, horn, 0.1); play(140, HOME, horn, 0.062, 12); play(140, HOME, (b, m, n, g) => str(b, m, n, g, 0.03, 3400), 0.034, 12); play(140, HOME, (b, m, n, g) => tink(b, m + 12, g, 1.2), 0.032);
  run(140, 6, 50, 0.042, PULSE); grid(140, 'X..x..x.X..x..x.X...X.xx', dum, 0.32); grid(140, '....X.......X.......X.xx', tek, 0.24); grid(140, 'X.xxX.xxX.xxX.xxX.xxXxxx', hat, 0.03);
  for (let i = 0; i < 12; i++) harp(146 + i / 4, [62, 66, 69, 74, 78, 81, 86, 81, 78, 74, 69, 66][i], 0.06 * (1 - i * 0.04), 1.4); play(147, [[69, 1], [74, 2]], horn, 0.05);
}

async function render(solo) {
  seed(11);
  const ctx = new OfflineAudioContext(2, SR * LEN, SR), audio = AudioEngine.offline(ctx);
  audio.setVolumes({ master: 1, sfx: 0, music: 1, ambience: 0 });
  const m = audio.musicEng, c = m.c; m.state = 'none'; m.style = null;
  // the engine's own compressor and limiter glue a game's mix; a score that has to build goes round them
  const out = ctx.createGain(); out.gain.value = 0.5; out.connect(ctx.destination); m.out.disconnect(); m.out.connect(out);
  const conv = ctx.createConvolver(); conv.buffer = audio.bank.ir('music', { dur: 2.2, decay: 1.9, pre: 0.02, damp: 2, bright: 0.65, early: 8 });
  const send = ctx.createGain(), hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 220; send.gain.value = 0.26; m.out.connect(send); send.connect(hp); hp.connect(conv); conv.connect(out);
  c.t = 0; c.p = 1;
  const notes = []; compose(c, { out: m.out }, solo, notes); notes.sort((a, b) => a.t - b.t);
  const upTo = (t) => { while (notes.length && notes[0].t < t) notes.shift().f(); };
  upTo(1); for (let t = 0.5; t < LEN; t += 0.5) { const s = Math.round(t * SR / 128) * 128 / SR; void ctx.suspend(s).then(() => { upTo(s + 1); void ctx.resume(); }); }
  const buf = await ctx.startRendering(); audio.dispose(); return buf;
}
/** posts score.f32 (stereo float) and lead.f32, the lap's lead instruments by themselves, to check they are heard */
window.renderScore = async (post) => {
  let peak = 0, seconds = 0;
  for (const [name, solo] of [['score.f32', false], ['lead.f32', true]]) {
    const buf = await render(solo), L = buf.getChannelData(0), R = buf.getChannelData(1), f = new Float32Array(buf.length * 2); seconds = buf.duration;
    for (let i = 0; i < buf.length; i++) { f[i * 2] = L[i]; f[i * 2 + 1] = R[i]; if (!solo) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); }
    await fetch(post + name, { method: 'POST', body: new Blob([f.buffer]) });
  }
  return JSON.stringify({ seconds, peakDb: Math.round(200 * Math.log10(peak + 1e-9)) / 10 });
};
