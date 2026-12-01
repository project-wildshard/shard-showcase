# Glintline Channel · Hover Park W5a

Present-day art for W5a's exact D7 geometry, not a model of W07's historical vertical halfpipe. Two original decorative GLBs mark the arrival and board-rest area: **WSC-PROP-135 Glintline Entry Marker** and **WSC-PROP-136 Glintline Board Rack**. The sign lettering, wood and metals reproduce from `kit.mjs` without input textures. Both new fixtures remain outside the authored channel and both walls.

The original D7 wall source and proof are in the [native fixture](../native-hover-channel/README.md). Its two donor transforms, 45 × 8 m floor, 23.5 mm floor top and contact cue inlays remain pinned. Park paving and parked scale references are editorial. This browser art study does not add physics, a new collider, a native placement, a playable deployment or a phone acceptance claim.

## Reproduce the files and views

Use Three.js r187 and Playwright Chromium. Link the dependency directory as `__brasswick_deps__` at the art checkout root; make Playwright resolvable from this directory. Set `CHROMIUM_BINARY` and optional `CHROMIUM_EXTRA_ARGS`. Serve the checkout and run:

```sh
node demos/glintline-channel/bake.mjs http://127.0.0.1:5357/demos/glintline-channel/
node demos/glintline-channel/capture.mjs http://127.0.0.1:5357/demos/glintline-channel/ /tmp/glintline
```

Views: `arrival`, `cradle`, `hardware`. The browser uses unchanged mesh data and transforms for the two walls with a render-only patina shader over their orange materials. AABB checks keep the new fixtures outside the channel. Ray checks cover 819 flat floor samples, 1,274 exact wall matches, 78 inlay checks at +0.9 mm, and 85 unobstructed apron lines. These are static fit checks, not a new run of the stock-board physics tests.
