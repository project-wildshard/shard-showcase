# Plumb Intake · East E03 environment study

The grey and polished E03 mockups show a low octagonal object, orange industrial surrounds and a high perch silhouette. This local 24 × 32 m court interprets those visual anchors as stormwater infrastructure. Its plan is not an archived coordinate survey. It is not part of the live game.

- **WSC-MODULE-045:** stepped stormwater intake with an inset drain chamber. The static ripple surface is a separate scene element. The basin mesh includes a closed underside.
- **WSC-PROP-093:** wall-mounted grate, braces, brass locating ring and amber approach marker. Its three scene placements put the deck at 3.588 / 4.218 / 4.848 m above paving. They are placeholders for placement, not proof of drone docking.
- Local towers, court, gutter bars, process pipes and signage are editable in `scene.mjs`. `kit.mjs` is the procedural source for both standalone GLBs. Reused tracked models: WSC-PROP-041 tank, WSC-PROP-056 pot (distance tier), WSC-PROP-013 lamp, WSC-PROP-009 pallets and WSC-PROP-014 planting (far tier).

From the art checkout, supply Three 0.187.0 through the `__brasswick_deps__` symlink and Playwright 1.65.0 as a package import. Run a static web server at repo root, then:

```sh
node demos/plumb-intake/bake.mjs http://127.0.0.1:5357/demos/plumb-intake/
node demos/plumb-intake/capture.mjs http://127.0.0.1:5357/demos/plumb-intake/ /tmp/plumb-captures
```

Use `CHROMIUM_BINARY` for a standalone Chromium executable if appropriate. Three views are captured at desktop and emulated portrait size. The two flat floor ribbons get 710 downward samples per camera; this only checks geometry contact, not a playable route, collision or physical iPhone performance. This changes no enemy, combat, quest, production scene or native spawn data.
