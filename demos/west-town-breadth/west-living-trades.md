# Living West Gate trade fronts
Open `demos/west-town-breadth/?preset=civic-west-living-trades` in the existing preview. The under-canopy cargo hoist, self-levelling balance and pinned fabric run one 5.6-second work cycle. These are environmental animations, not gameplay interactables. The original route, floor and navigation geometry are unchanged, and the previous still working porch preset is retained.

Each visual station checks its signed West frontage lot and the existing floor before seating. Everything is editable Three.js source. Run `node west-living-trades-test.mjs` to check mounting, motion and negative cases, and `node capture-west-living-trades.mjs URL OUT` for fixed-camera renders with motion disabled in playback and sampled at controlled phases.
