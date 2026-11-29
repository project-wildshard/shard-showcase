# Brasswick Fountain Court

Local Three.js world-art study for W01 / W0b. The mockup places teal water
at the foot of the town obelisk with warm stone, clay roofs and market
cloth. This study keeps the tracked plaza shell in place, substitutes the
water primitive only, and dresses the view with tracked catalogue donors.
It adds eight shaped bronze fittings, moving streams, droplets, ripples,
a procedural mineral finish, and a daylight sky. No new binaries or
placements are shipped to the playable zone.

Use Node.js, Three.js 0.187.0, Playwright 1.65.0 and a compatible Chromium
binary. Link `demos/brasswick-plaza/node_modules` and `__brasswick_deps__`
(at repo root) to the external dependency directory, then:

```sh
node --test demos/brasswick-plaza/fountain.test.mjs
python -m http.server 5356 --bind 127.0.0.1
# Separate terminal, with CHROMIUM_BINARY pointing at Chromium:
node demos/brasswick-plaza/capture.mjs \
  http://127.0.0.1:5356/demos/brasswick-plaza/ /tmp/brasswick
```

Without a `t` parameter, the scene loops. With `?t=1.25` it holds an
exact review frame. The two camera framings are not walk paths. Tests
verify that the water footprint remains inside the coping and captures
change between phases without allocating new geometry. Render counters
include the scene and shadow pass, not a phone performance measurement.
The moving water is a visual effect, not a water or collision system.

## Workshop Lane

Add `?view=street` to stage a 36 m shop-lined lane based on W0b's
closed shopfront direction, not the full planned 72 m Main Street.
The view reuses four tracked merchant gables and the flower tub,
pennant and far tree models. Original reusable parts are the
curved copper storefront bay, ashlar pavement and gutter, and
the masonry postern. `street-kit.mjs` builds all three from code.
No new binary art is required. The rear postern is not one of the
six named gates. Unit tests and nine staged ray samples check that
the 5.1 m lane stays clear and the arch has at least 2.44 m of
headroom in those samples. This is not native traversal validation.

```sh
node --test demos/brasswick-plaza/{street,fountain}.test.mjs
node demos/brasswick-plaza/capture.mjs \
  http://127.0.0.1:5356/demos/brasswick-plaza/ /tmp/workshop-lane street
```
