# Brazen Switchback · W5c Hover Park concept fit-up

Four views of a separate studio layout for the three archived WSC-PLAN-009 rails, next to two actual W5a terrain exports. The 12 m flat rail sits along the apron; the descent runs beside the 1.8 m funbox ramp, and the bent rail is outside the 3.5 m bowl lip. The last bend points away from the supported lip in this staging. An authored transition into the bowl is still open, not something this composition proves. No change to the existing three 20 m rails, map, scoring or controls.

New assets are the slate queuing apron (WSC-MODULE-064, 5.8 m × 2.767 m) and a slotted oak hoverboard rack (WSC-PROP-113, 2.79 m wide). The original board and cache-finish variant are set dressing and not part of either export. The park ground, pinstriping, forest and movable camera are studio construction. For asset revisions start with `kit.mjs`; the helper in the neighboring Bracken Deck demo is versioned in this repo. `asset-proof.json` records exact standalone reimports and hashes.

## Rebuild and inspect

Use Node and serve the repository root over localhost, not the live game. Install `three@0.187.0` and `playwright@1.65.0` outside the checkout. Link that node_modules once at repository root as `__brasswick_deps__` for the browser import map and link it as `demos/brazen-switchback/node_modules` for the Node CLI. Set `CHROMIUM_BINARY` for a system executable or install Playwright Chromium. Then:

```sh
python -m http.server 5357 --bind 127.0.0.1
# separate terminal:
node demos/brazen-switchback/bake.mjs http://127.0.0.1:5357/demos/brazen-switchback/
node demos/brazen-switchback/capture.mjs http://127.0.0.1:5357/demos/brazen-switchback/ /tmp/switchback
```

Use `?view=park`, `switch`, `kink`, or `rack`. The capture checks all seven donor hashes, exact flat crown span and peak heights, 90 sampled points under ten foot plates against ground and donor exclusion, 729 clear floor samples in the 0.90 m queuing aisle, and page/network errors for desktop and portrait. It is not a collider, grind/catch, trick-scoring, low-end GPU or physical iPhone test. The exported model receipts cover geometry only.
