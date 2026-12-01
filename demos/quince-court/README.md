# Quince Court · West Park Gate

A small orchard pocket on the west flank of the Park Gate walk. The same open-pruned quince GLB is used at five different scales and rotations; procedural construction models tapered branches, individual folded leaves and hanging gold fruit. The carved cistern is a separate static module, not a working water system.

The original Park Gate route, two benches, 70 trees, paving join and portal datum are retained. New positions use the route and existing scatter arrays for fit, not manual edits to the baseline. This is an art extension, not native collision, a new gate, or a physical phone test.

Install Three 0.187 and Playwright 1.65 in scratch. Link that node_modules as `__brasswick_deps__` at the repository root and as `node_modules` in this demo. Serve the repo root using a static HTTP server. Run `node demos/quince-court/bake.mjs <demo-url>` for standalone GLB generation and reimport. Run `node demos/quince-court/capture.mjs <demo-url> <scratch-output>` for desktop and portrait screenshots and fit checks. Set `CHROMIUM_BINARY` and optional `CHROMIUM_EXTRA_ARGS` for custom Chromium. Use `?crossing&view=approach` in the browser.
