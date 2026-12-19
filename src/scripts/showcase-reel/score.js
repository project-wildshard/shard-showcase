// The reel's score, rendered offline in the browser with Pine Hollow's own
// instruments and its music reverb (src/audio/inst.ts, dsp.ts, music.ts there):
// one piece in D minor at 128 bpm, written against edit.json's beats. Served
// from Pine Hollow's source by sound.mjs, which is why these imports start at `/src`.
//
//   b0-8     cold open      brass and drums, full
//   b8-32    the worlds     eight bars of 3/4: a chord and a step of the tune per world
//   b32-56   the play       4/4, running
//   b56-76   the fights     brass on the blows, a chord a beat at the end, then all of it drops away
//   b76-84   the breath     bells; D major blooms where the fire is lit (b78); a heart; a held breath
//   b84-113  the bosses     everything, widening to half time for the mountain (b106)
//   b114     the last blow, b116-128 the card: Bb, C, D major under the title (b118)
import { AudioEngine } from '/src/audio/audio.ts';
import { bq, gain, mtof, noise, osc } from '/src/audio/dsp.ts';
import { bell, brass, choir, pluck, swell, taiko, timpani } from '/src/audio/inst.ts';

const SR = 48000, BEAT = 60 / 128, LEN = 60;

/** the same random numbers every time, so a re-render is the same piece */
function seed(a) {
  Math.random = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const CH = {
  Dm: [50, 53, 57], Bb: [46, 50, 53], F: [53, 57, 60], C: [48, 52, 55], Gm: [43, 50, 58], A: [45, 49, 52], Asus: [45, 50, 52],
  Eb: [51, 55, 58], D: [50, 54, 57], D5: [50, 57, 62],
};

function compose(c, bus) {
  const at = (b) => b * BEAT;
  const lane = (name, v) => (bus[name] ??= gain(c, v, bus.out));
  const on = (name, v, f) => { c.out = lane(name, v); f(); };
  /** bowed strings: two detuned saws and an octave, quick enough to change on a cut */
  const str = (b, m, beats, g, a = 0.09, lp = 1800) => on('strings', 1, () => {
    const f = mtof(m), hold = Math.max(0, beats * BEAT - a - 0.05);
    osc(c, { t: at(b), type: 'sawtooth', f, dur: 0.35, a, hold, g, detune: -7, lp, vib: 5, vibDepth: 5 });
    osc(c, { t: at(b), type: 'sawtooth', f, dur: 0.35, a, hold, g, detune: 8, lp });
    osc(c, { t: at(b), type: 'triangle', f: f / 2, dur: 0.35, a, hold, g: g * 0.5, lp: 900 });
  });
  const spic = (b, m, g) => on('ost', 1, () => {
    const f = mtof(m), t = at(b);
    osc(c, { t, type: 'sawtooth', f, dur: 0.13, a: 0.004, g, lp: 1900, lp2: 300, q: 2 });
    osc(c, { t, type: 'sawtooth', f: f * 1.004, dur: 0.11, a: 0.004, g: g * 0.6, lp: 1500, lp2: 260 });
    osc(c, { t, type: 'sine', f: f / 2, dur: 0.15, a: 0.004, g: g * 0.8 });
  });
  const low = (b, m, beats, g) => on('bass', 1, () => {
    if (m < 34) m += 12; // below this a laptop or a phone plays nothing
    const f = mtof(m), hold = Math.max(0, beats * BEAT - 0.1);
    osc(c, { t: at(b), type: 'triangle', f, dur: 0.15, a: 0.02, hold, g, lp: 500 });
    osc(c, { t: at(b), type: 'sine', f: f / 2, dur: 0.15, a: 0.02, hold, g: g * 0.8 });
  });
  const horn = (b, m, beats, g, a = 0.05) => on('brass', 1, () => brass(c, at(b), mtof(m), beats * BEAT * 1.15, g, a));
  const tune = (b, notes, g, oct = false) => { for (const [m, n] of notes) { horn(b, m, n, g); if (oct) horn(b, m + 12, n, g * 0.55); b += n; } };
  const stab = (b, ch, g, beats = 0.8) => { for (const m of CH[ch]) horn(b, m, beats, g, 0.02); horn(b, CH[ch][0] - 12, beats, g * 1.2, 0.02); };
  // the drums of the score are tuned: a timpani on the bass note of the bar, never a D under an E flat
  const BASS = [[0, 38], [4, 46], [6, 48], [7, 45], [8, 38], [11, 46], [14, 41], [17, 48], [20, 43], [23, 41], [26, 46], [29, 45], [32, 38], [36, 46], [40, 48], [44, 38], [48, 46], [52, 48], [56, 38], [58, 46], [60, 43], [62, 45], [64, 38], [66, 48], [68, 38], [69, 41], [70, 43], [71, 45], [72, 46], [73, 48], [74, 38], [88, 46], [92, 48], [96, 38], [100, 46], [104, 48], [106, 39], [110, 45], [111, 46], [112, 48], [113, 45], [114, 38], [116, 46], [117, 48], [118, 38]];
  const bass = (b) => BASS.findLast(([at0]) => at0 <= b + 1e-6)[1];
  const boom = (b, g) => on('drums', 1, () => { taiko(c, at(b), 52, g, 0.9); timpani(c, at(b), mtof(bass(b)), g * 0.6, 1.6); });
  const lo = (b, g) => on('drums', 1, () => taiko(c, at(b), 52 + (b * 7) % 2, g, 0.6));
  const hi = (b, g) => on('drums', 1, () => { taiko(c, at(b), 118, g, 0.3); noise(c, { t: at(b), dur: 0.09, a: 0.001, g: g * 0.55, type: 'bandpass', f: 1900, q: 0.6 }); });
  const hat = (b, g) => on('hats', 1, () => noise(c, { t: at(b), dur: 0.035, a: 0.001, g, type: 'highpass', f: 7000 }));
  const crash = (b, g) => on('hats', 1, () => noise(c, { t: at(b), dur: 1.6, a: 0.002, g, type: 'highpass', f: 4200 }));
  const grid = (b0, b1, pat, f, g) => { for (let i = 0; b0 + i / 4 < b1 - 1e-6; i++) { const ch = pat[i % pat.length]; if (ch !== '.') f(b0 + i / 4, g * (ch === 'X' ? 1.25 : 1)); } };
  const run = (b0, b1, root, g, shape = [0, 0, 7, 0, 0, 0, 2, 0, 0, 0, 7, 0, 3, 0, 2, 0]) => { for (let i = 0; b0 + i / 4 < b1 - 1e-6; i++) spic(b0 + i / 4, root + shape[i % 16], g * (i % 4 ? 0.85 : 1.25)); };

  // --- cold open: two blows, then a rush into the first world
  for (const [b, ch, n] of [[0, 'D5', 2], [2, 'Dm', 2], [4, 'Bb', 2], [6, 'C', 1], [7, 'Asus', 1]]) { stab(b, ch, 0.085, n); low(b, CH[ch][0] - 12, n, 0.13); boom(b, 0.5); for (const m of CH[ch]) str(b, m + 12, n, 0.022); }
  crash(0, 0.10); crash(4, 0.08);
  run(0, 8, 38, 0.055); grid(0, 8, 'X..x..x.X.x.x.xx', lo, 0.3); grid(0, 8, '....X.......X..x', hi, 0.3); grid(0, 8, 'x.xx', hat, 0.03);

  // --- the worlds: 3/4, one bar a world, the tune entering from the second
  const W = [['Dm', [[69, 2], [74, 1]]], ['Bb', [[74, 2], [72, 1]]], ['F', [[69, 1], [72, 1], [77, 1]]], ['C', [[76, 2], [72, 1]]], ['Gm', [[74, 1], [77, 1], [82, 1]]], ['F', [[81, 2], [77, 1]]], ['Bb', [[74, 1], [77, 1], [79, 1]]], ['A', [[76, 1.5], [73, 1.5]]]];
  W.forEach(([ch, notes], i) => {
    const b = 8 + i * 3, k = 0.75 + i * 0.05, [r, t3, t5] = CH[ch];
    low(b, r - 12, 3, 0.11 * k);
    for (const m of [r, t3, t5]) str(b, m + (i > 3 ? 12 : 0), 3, 0.026 * k, 0.12, 1500 + i * 150);
    [0, 2, 4, 5, 4, 2].forEach((s, j) => on('pluck', 1, () => pluck(c, at(b + j / 2), mtof([r, r, t3, t3, t5, r + 12][s] + 12), 0.075 * k, 0.8, 4200)));
    tune(b, notes.map(([m, n]) => [m - 12, n]), 0.052 * k, i > 3);
    boom(b, 0.34 * k); lo(b + 1, 0.16 * k); lo(b + 2, 0.16 * k); lo(b + 2.5, 0.12 * k);
    if (i > 2) for (let j = 0; j < 12; j++) hat(b + j / 4, 0.016 * k * (j % 4 ? 0.7 : 1.2));
    if (i > 3) for (let j = 0; j < 12; j++) spic(b + j / 4, r - 12 + [0, 0, 7, 0, 12, 0, 7, 0, 0, 0, 7, 0][j], 0.034);
  });
  for (let j = 0; j < 8; j++) hi(30 + j / 4, 0.10 + j * 0.028);
  on('hats', 1, () => swell(c, at(30), 2 * BEAT - 0.02, 0.06));

  // --- the play: running
  const P = [[32, 'Dm', 4, [[74, 3], [69, 1]]], [36, 'Bb', 4, [[70, 2], [74, 1], [77, 1]]], [40, 'C', 4, [[76, 3], [72, 1]]], [44, 'Dm', 4, [[74, 1.5], [76, 1.5], [77, 1]]], [48, 'Bb', 4, [[77, 2], [74, 1], [70, 1]]], [52, 'C', 4, [[72, 1.5], [76, 1.5], [79, 1]]]];
  for (const [b, ch, n, notes] of P) {
    const r = CH[ch][0] > 49 ? CH[ch][0] - 12 : CH[ch][0];
    run(b, b + n, r, 0.052); low(b, r, n, 0.10);
    for (const m of CH[ch]) str(b, m + 12, n, 0.02, 0.05, 2200);
    tune(b, notes.map(([m, k]) => [m - 12, k]), 0.06, b >= 44);
    grid(b, b + n, 'X..x..x...x.x...', lo, 0.36); grid(b, b + n, '....X.......X..x', hi, 0.34); grid(b, b + n, 'X.xxx.xxX.xxx.xx', hat, 0.03);
  }
  boom(32, 0.6); crash(32, 0.11); boom(44, 0.4); boom(48, 0.4); crash(48, 0.06);

  // --- the fights: the blows are the brass
  for (const [b, ch] of [[56, 'Dm'], [58, 'Bb'], [60, 'Gm'], [62, 'A'], [64, 'Dm'], [66, 'C'], [68, 'Dm'], [69, 'F'], [70, 'Gm'], [71, 'A'], [72, 'Bb'], [73, 'C']]) {
    const n = b < 68 ? 2 : 1, r = CH[ch][0] > 49 ? CH[ch][0] - 12 : CH[ch][0];
    run(b, b + n, r, 0.058, [0, 0, 12, 0, 0, 7, 0, 0]); low(b, r, n, 0.12);
    if (n === 2) { stab(b, ch, 0.04, 0.4); stab(b + 1, ch, 0.08, 0.9); boom(b + 1, 0.46); } else { stab(b, ch, 0.088, 0.7); boom(b, 0.5); for (const m of CH[ch]) str(b, m + 24, 1, 0.02, 0.02, 3000); }
    for (const m of CH[ch]) str(b, m + 12, n, 0.022, 0.04, 2400);
  }
  grid(56, 68, 'X.x...x.X..x..x.', lo, 0.34); grid(56, 68, '....X..x....X.xx', hi, 0.32); grid(56, 74, 'Xxxx', hat, 0.032);
  grid(68, 74, 'X.xx', lo, 0.36); grid(68, 74, '..X.', hi, 0.34);
  crash(56, 0.08); crash(68, 0.09);
  // the sea goes out, and the band with it
  stab(74, 'Dm', 0.07, 1.6); boom(74, 0.5); crash(74, 0.08); str(74, 74, 3, 0.02, 0.05, 1600); str(74, 81, 3, 0.014, 0.05, 1600); low(74, 38, 2, 0.1);
  for (let j = 0; j < 8; j++) spic(74 + j / 4, 50 + [0, 7, 3, 2, 0, -2, -5, -12][j], 0.045 * (1 - j * 0.09));

  // --- the breath
  str(76, 62, 2, 0.02, 0.5, 900); str(76, 69, 2, 0.018, 0.5, 900); low(76, 38, 2, 0.06);
  on('bells', 1, () => { bell(c, at(76), mtof(69), 0.07, 2); bell(c, at(77), mtof(74), 0.07, 2); bell(c, at(77.5), mtof(76), 0.05, 2); });
  for (const m of [62, 66, 69, 74]) str(78, m, 2.2, 0.026, 0.12, 2600);
  on('choir', 1, () => { for (const m of [66, 69, 74]) choir(c, at(78), mtof(m), 2.6 * BEAT, 0.035, 0.12); });
  on('bells', 1, () => { bell(c, at(78), mtof(78), 0.1, 3); bell(c, at(78.5), mtof(81), 0.07, 2.5); bell(c, at(79), mtof(86), 0.07, 2.5); bell(c, at(79.5), mtof(81), 0.05, 2); });
  low(78, 38, 2, 0.11); boom(78, 0.22);
  low(80, 38, 2, 0.1); str(80, 50, 2, 0.02, 0.2, 700); str(80, 57, 2, 0.016, 0.2, 700);
  for (const b of [80, 80.35, 81, 81.35]) lo(b, b % 1 ? 0.2 : 0.32);
  on('bells', 1, () => { bell(c, at(80), mtof(69), 0.04, 2); bell(c, at(81), mtof(70), 0.04, 2); });
  for (let j = 0; j < 16; j++) str(82 + j / 8, j % 2 ? 75 : 74, 0.125, 0.006 + j * 0.0012, 0.01, 2600);
  low(82, 38, 2, 0.08); on('hats', 1, () => swell(c, at(82), 2 * BEAT - 0.02, 0.075));
  for (let j = 0; j < 12; j++) on('drums', 1, () => timpani(c, at(82.5 + j / 8), mtof(38), 0.03 + j * 0.012, 0.4));

  // --- the bosses
  const B = [[84, 'Dm', 4, [[74, 3], [69, 1]]], [88, 'Bb', 4, [[70, 2], [74, 1], [77, 1]]], [92, 'C', 4, [[76, 2], [79, 1], [76, 1]]], [96, 'Dm', 4, [[77, 3], [74, 1]]], [100, 'Bb', 4, [[77, 1.5], [79, 1.5], [82, 1]]], [104, 'C', 2, [[84, 1], [79, 1]]]];
  for (const [b, ch, n, notes] of B) {
    const r = CH[ch][0] > 49 ? CH[ch][0] - 12 : CH[ch][0];
    run(b, b + n, r, 0.06, [0, 0, 12, 0, 0, 0, 7, 0, 0, 0, 12, 0, 8, 0, 7, 0]); low(b, r, n, 0.13);
    for (const m of CH[ch]) { str(b, m + 12, n, 0.026, 0.04, 2600); str(b, m + 24, n, 0.012, 0.04, 3200); }
    tune(b, notes.map(([m, k]) => [m - 12, k]), 0.068, true);
    for (let j = 0; j < n; j += 2) { stab(b + j, ch, 0.045, 0.5); stab(b + j + 1, ch, 0.07, 0.8); boom(b + j, 0.45); boom(b + j + 1, 0.5); }
    grid(b, b + n, 'X.xx..x.X.x.x.xx', lo, 0.36); grid(b, b + n, '....X..x....X.xx', hi, 0.36); grid(b, b + n, 'Xxxx', hat, 0.034);
    if (b >= 96) on('choir', 1, () => { for (const m of CH[ch]) choir(c, at(b), mtof(m + 12), n * BEAT, 0.035, 0.08); });
  }
  boom(84, 0.8); crash(84, 0.14); crash(92, 0.07); crash(100, 0.1);
  // the mountain: half time
  stab(106, 'Eb', 0.1, 2); stab(108, 'Eb', 0.085, 2); low(106, 39, 4, 0.15); crash(106, 0.13);
  tune(106, [[67, 2], [70, 1], [72, 1]], 0.075, true);
  on('choir', 1, () => { for (const m of [63, 67, 70, 75]) choir(c, at(106), mtof(m), 4 * BEAT, 0.05, 0.06); });
  for (const m of CH.Eb) { str(106, m + 12, 4, 0.03, 0.04, 2600); str(106, m + 24, 4, 0.016, 0.04, 3200); }
  for (const b of [106, 107, 108, 109]) boom(b, b % 2 ? 0.45 : 0.75);
  grid(106, 110, 'X.....x.X...x.xx', lo, 0.34); run(106, 110, 39, 0.05); grid(106, 110, 'X.x.', hat, 0.03);
  // three blows, rising
  [['A', 45], ['Bb', 46], ['C', 48]].forEach(([ch, r], i) => {
    const b = 110 + i; stab(b, ch, 0.1, 0.8); boom(b, 0.62); low(b, r, 1, 0.14); run(b, b + 1, r, 0.06, [0, 0, 12, 12]);
    for (const m of CH[ch]) { str(b, m + 12, 1, 0.028, 0.02, 2800); str(b, m + 24, 1, 0.018, 0.02, 3400); }
    horn(b, [73, 74, 76][i], 1, 0.06, 0.02);
    for (let j = 0; j < 4; j++) { hi(b + j / 4, 0.22 + i * 0.04); hat(b + j / 4, 0.034); }
  });
  // the held breath under the last wind-up
  str(113, 81, 1, 0.022, 0.02, 3000); str(113, 82, 1, 0.018, 0.02, 3000); low(113, 45, 0.9, 0.1);
  on('hats', 1, () => swell(c, at(113), BEAT - 0.02, 0.1));
  for (let j = 0; j < 8; j++) on('drums', 1, () => timpani(c, at(113 + j / 8), mtof(45), 0.06 + j * 0.03, 0.4));

  // --- the last blow
  stab(114, 'D5', 0.12, 2.2); boom(114, 0.95); crash(114, 0.16); low(114, 38, 2, 0.16);
  on('choir', 1, () => { for (const m of [62, 69, 74]) choir(c, at(114), mtof(m), 2 * BEAT, 0.045, 0.03); });
  for (const m of [62, 69, 74, 81]) str(114, m, 2, 0.02, 0.03, 2400);
  grid(115, 116, 'x.xx', lo, 0.3);

  // --- the card: home
  for (const [b, ch, n] of [[116, 'Bb', 1], [117, 'C', 1]]) { stab(b, ch, 0.085, 1); low(b, CH[ch][0] - 12 + 12, n, 0.13); boom(b, 0.55); for (const m of CH[ch]) { str(b, m + 12, n, 0.028, 0.03, 2600); str(b, m + 24, n, 0.016, 0.03, 3200); } run(b, b + 1, CH[ch][0], 0.05, [0, 12, 7, 12]); }
  tune(116, [[70, 1], [72, 1]], 0.07, true); for (let j = 0; j < 4; j++) hi(117 + j / 4, 0.2 + j * 0.05);
  boom(118, 0.9); crash(118, 0.15); stab(118, 'D', 0.085, 4); low(118, 38, 4, 0.14);
  tune(118, [[74, 2], [69, 1], [74, 1]], 0.07, true);
  for (const m of [62, 66, 69, 74, 78]) str(118, m, 4, 0.024, 0.05, 2600);
  on('choir', 1, () => { for (const m of [62, 66, 69, 74]) choir(c, at(118), mtof(m), 6 * BEAT, 0.045, 0.05); });
  run(118, 124, 50, 0.032, [0, 7, 12, 7, 16, 12, 7, 12, 0, 7, 12, 7, 16, 12, 7, 12]); grid(118, 122, 'X...x...X...x.x.', lo, 0.3);
  boom(122, 0.55); horn(122, 78 - 12, 2, 0.06); horn(122, 78, 2, 0.045); stab(122, 'D', 0.05, 2); low(122, 38, 5.5, 0.12);
  for (const m of [62, 66, 69, 74, 81]) str(122, m, 5, 0.02, 0.05, 2200);
  boom(124, 0.8); crash(124, 0.09); stab(124, 'D', 0.075, 3); horn(124, 74, 3, 0.05); horn(124, 81, 3, 0.035);
  on('bells', 1, () => { [[118, 86], [119, 90], [120, 93], [121, 90], [122, 86], [123, 90], [124, 98], [124.5, 93], [125, 90], [126, 86]].forEach(([b, m]) => bell(c, at(b), mtof(m), 0.05, 2.6)); });
}

export async function renderScore(post) {
  seed(7);
  const ctx = new OfflineAudioContext(2, SR * LEN, SR);
  const audio = AudioEngine.offline(ctx);
  audio.setVolumes({ master: 1, sfx: 0, music: 1, ambience: 0 });
  const m = audio.musicEng, c = m.c;
  m.state = 'none'; m.style = null;
  // the engine's own compressor and limiter glue a game's mix; a score that has to build goes
  // round them, through the score's reverb only
  const out = ctx.createGain(); out.gain.value = 0.5; out.connect(ctx.destination);
  m.out.disconnect(); m.out.connect(out);
  const conv = ctx.createConvolver(); conv.buffer = audio.bank.ir('music', { dur: 2.4, decay: 2.2, pre: 0.02, damp: 2, bright: 0.6, early: 8 });
  const send = ctx.createGain(); send.gain.value = 0.3; m.out.connect(send); send.connect(conv); conv.connect(out);
  c.t = 0; c.p = 1;
  compose(c, { out: m.out });
  const buf = await ctx.startRendering();
  audio.dispose();
  const f = new Float32Array(buf.length * 2), L = buf.getChannelData(0), R = buf.getChannelData(1);
  let peak = 0;
  for (let i = 0; i < buf.length; i++) { f[i * 2] = L[i]; f[i * 2 + 1] = R[i]; peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); }
  await fetch(post, { method: 'POST', body: new Blob([f.buffer]) });
  return JSON.stringify({ seconds: buf.duration, peakDb: Math.round(200 * Math.log10(peak + 1e-9)) / 10, missing: [] });
}
window.renderScore = renderScore;
