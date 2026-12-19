// The pictures of shots/spirit.js with only the spirit in them, to lay over
// another place: render.mjs spirit-layer --no-sky --frames 1-1
import spirit from './spirit.js';

export default { ...spirit, modules: spirit.modules.map((m) => (m.name === 'spirit' ? { ...m, who: ['you'], at: [[-61, 80]], holdout: true } : m)) };
