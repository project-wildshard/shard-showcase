// A tint for each recorded square as the day goes on: tone (times its colour),
// lift (how much of its darkest shade is opened), relight 0..1 (how much our own
// sun models it again), sun (how strong that is), glow (its own lights, brighter).
const PLAIN = { tone: [1, 1, 1], lift: 0, relight: 0, sun: 0.5, glow: 0 };
/** from day to its evening, between these frames */
const late = (evening, day = {}, from = 560, to = 690) => [{ f: 0, ...PLAIN, ...day }, { f: from, ...PLAIN, ...day }, { f: to, ...PLAIN, ...evening }, { f: 749, ...PLAIN, ...evening }];
export const MOODS = {
  'pine-hollow': late({ tone: [1.22, 0.9, 0.66], lift: 0.25, relight: 0.5, sun: 0.3 }),
  cratefall: [{ f: 0, ...PLAIN }, { f: 400, ...PLAIN }, { f: 540, ...PLAIN, tone: [2.1, 1.85, 1.75], lift: 1.4, glow: 1.6 }, { f: 650, ...PLAIN, tone: [1.9, 1.65, 1.6], lift: 1, glow: 1.6 }, { f: 749, ...PLAIN, tone: [1.75, 1.4, 1.2], lift: 0.6, glow: 1.4 }],
  'signal-dunes': late({ tone: [1.18, 0.86, 0.7], lift: 0.15 }),
  brasscap: late({ tone: [1.05, 0.88, 0.82], lift: 0.3 }, { lift: 0.2 }),
  'sky-reach': late({ tone: [1.02, 0.78, 0.74] }),
  driftwood: late({ tone: [0.95, 0.8, 0.85], lift: 0.5 }, { lift: 0.6 }),
  nalati: [{ f: 0, ...PLAIN, lift: 1 }, { f: 300, ...PLAIN, lift: 0.6 }, { f: 560, ...PLAIN, lift: 0.6 }, { f: 690, ...PLAIN, tone: [1.12, 0.84, 0.66], lift: 0.6 }, { f: 749, ...PLAIN, tone: [1.12, 0.84, 0.66], lift: 0.6 }],
  mossgate: late({ tone: [1.1, 0.8, 0.62], lift: 0.2 }),
};
