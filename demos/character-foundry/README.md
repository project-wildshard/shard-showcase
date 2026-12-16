# Character Foundry
An early local try-on demo, not a production character creator. Input is preset-based: two bodies, six faces, eight hairstyles, six skin tones and five hair colors. All appearance choices are available on both bodies. The underwear base stays visible when slots are empty; manual orbit and a walking preview are included.

`avatar.mjs` is the editable source. A common skeleton/pivot convention drives both bodies; pieces are fitted from their shared anthropometric measurements, not scaled whole-body costumes. Robe replaces torso and trousers; gloves, shoulder pairs and boots remain independently equipable. Motion preview does not require a server backend.

The catalog defines 20 distinct class styles and 360 design records across six equipment slots and three grades. Only the 48 Ironward, Thornrunner, Glass Oracle, Salt Marshal, Ember Smith, Hollow Monk, Reef Weaver and Moon Cantor field entries have prototype wearable geometry. The remaining records are explicitly planned. Each wearable must pass both body presets and mixed-set checks before counting as a completed asset. The initial mesh collection is a starting point, not finished art.

Serve this repository over HTTP and open `demos/character-foundry/`. The demo pins Three.js 0.187.0 in its import map; development can serve that dependency locally. Run `node --test demos/character-foundry/catalog.test.mjs` for catalog/slot rules.

Browser check from the repository root: make Playwright, Chromium and the pinned Three.js available, serve with `python -m http.server 8000`, then run `node demos/character-foundry/smoke.mjs`. The smoke opens both bodies, walks, checks real outfit selection and robe conflicts, and saves screenshots in a temporary directory. Set `CHROMIUM_BINARY` only if using a system Chromium.

Use **Export current outfit** to copy the versioned JSON, then paste it into **Loadout JSON** and apply it on another browser. The loader uses only known preset and gear IDs, enforcing slot conflicts. It does not save your data to a server.
