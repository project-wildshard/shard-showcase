# Character Foundry
An early local try-on demo, not a production character creator. Input is preset-based: multiple body, face, and hairstyle presets, six skin tones, five hair colors, independent eye colors and three facial-hair choices. Choose a named study to start from a matched look, then customize individual options. Alternate outfits and hairstyles live beside the original studies; they do not replace defaults. The opaque base garment is bound to the continuous lower-body mesh and stays visible when slots are empty; manual orbit, face-detail framing and a walking preview are included.

`avatar.mjs` is the editable source. A common skeleton/pivot convention drives all body presets; pieces are fitted from their shared anthropometric measurements, not scaled whole-body costumes. Robe replaces torso and trousers; gloves, shoulder pairs and boots remain independently equipable. The treadmill preview uses a shared two-joint gait solver with a planted support phase and raised swing; it does not require a server backend.

The catalog defines 20 class styles and 360 core designs across six equipment slots and three grades, plus separately equippable variants such as River Path and Frostline. All 20 classes have six selectable Field prototypes. Masterwork outfits appear when all six original pieces are available; check the Wardrobe or `catalog.mjs` for current availability. The full geometry check fits each selectable piece to the supported body presets individually. Mixed loadouts and movement have separate visual checks. These prototypes are an editable starting point, not finished character art.

Serve this repository over HTTP and open `demos/character-foundry/`. The demo pins Three.js 0.187.0 in its import map; development can serve that dependency locally. Run `node --test demos/character-foundry/*.test.mjs` for catalog rules, loadouts and stride support/reach checks.

Browser check from the repository root: make Playwright, Chromium and the pinned Three.js available, serve with `python -m http.server 8000`, then run `node demos/character-foundry/smoke.mjs`. The smoke opens multiple body presets, walks, checks real outfit selection and robe conflicts, and saves screenshots in a temporary directory. Set `CHROMIUM_BINARY` only if using a system Chromium.

Use **Export current outfit** to copy the versioned JSON, then paste it into **Loadout JSON** and apply it on another browser. The loader uses only known preset and gear IDs, enforcing slot conflicts. It does not save your data to a server.

The current visual iteration uses compact CC0 head/upper-body/leg derivatives with original fitting transforms and outfit materials. The source, clipping and morph extraction steps are documented in [assets/NOTICE.md](assets/NOTICE.md). Run `python demos/character-foundry/check-reference-assets.py` to verify all active mesh assets and their memory footprint. The showroom builds its neutral reflection rig locally, with no HDRI download. No external Blender project, debug capture, or unused reference mesh is required by the browser.

`sun-exile-kit.mjs` contains the Sun Exile lamellar panels, asymmetrical shoulders, wrapped gloves, sash trousers, split coat and lower wraps. `eye-motion.mjs` controls brief eyelid closure separate from the head and iris transforms.

Run `node demos/character-foundry/geometry-smoke.mjs` for a fast all-items/all-bodies finite-position and triangle-index check. It exercises the fitted walking pose without waiting for a separate rendered screenshot of every kit. Use the regular browser smoke for visual fit and UI checks.

Use Full figure for silhouette and gait, Outfit detail for torso layers, and Face detail for the selected head and hair. Close-up framing follows body or hairstyle changes without resetting the orbit. Review lighting changes the live key, fill, rim, and exposure without replacing or editing the model.

For quick comparison, pick a class in the design catalog, then select Wear field gear or Wear field coat. If the class has a complete Masterwork kit, separate buttons load its matched gear or coat. Both load only modeled compatible pieces, and every slot stays independently editable.
