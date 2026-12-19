// A room without its hero still has his shadow: he is hidden from the lens by
// his layers, which three also reads when it draws the shadow maps. For that
// one call he is put back.
(() => {
  if (!window.WORLD || window.WORLD.mode !== 'room' || !window.WORLD.hero) return;
  const cfg = window.MMO_ZONES[window.WORLD.hero.zone];
  for (const r of window.MMO.renderers) {
    const s = r.shadowMap; if (!s || typeof s.render !== 'function') continue; const was = s.render;
    s.render = function (...a) {
      let who = []; try { who = cfg.hero(); } catch { /* a game that draws while it still loads has no hero yet */ }
      const on = []; for (const h of who) if (h) h.traverse((o) => { if ((o.isMesh || o.isPoints) && !(o.layers.mask & 1)) { o.layers.enable(0); on.push(o); } });
      try { return was.apply(this, a); } finally { for (const o of on) o.layers.disable(0); }
    };
  }
})();
