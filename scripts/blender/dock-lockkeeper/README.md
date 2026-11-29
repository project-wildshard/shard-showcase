# Bronze Lockkeeper (WSC-ENM-021)

Original geometry and keyframes. Blender 4.3.2, Z-up, forward -Y, meters. From the repo root:

```sh
blender -b -t 4 --python-exit-code 1 --python scripts/blender/dock-lockkeeper/build.py
npm --prefix demos/forge-yard ci
npm --prefix demos/forge-yard run build
python -m http.server 5356 --bind 127.0.0.1
# In a second shell, with Playwright Chromium installed or CHROMIUM_BINARY set:
node demos/forge-yard/lockkeeper-smoke.mjs
```

An optional output directory after `--` enables isolated Blender rebuilds. The Python is the editable source; piece-level geometry, separate pivots and the clip poses are defined before export. Rigid-linked meshes are combined per joint at export, leaving 21 material primitives instead of a mesh per bolt. Ground, aperture and attack sockets are exported. The chassis has separate shutters, piston and bogies. All nine clips use the existing Forge Yard contract.

The 1.24 m warning lane marks a locked ram (18 HP). The first completed attack below half health instead vents in a 2.25 m ring (25 HP) and plays Special. After either attack, the cyan mark indicates an opening for 1.20 s; damage is 1.35× rounded up. The local demonstration uses zone contact, not a measured piston mesh sweep. The base enemy has normal player-selectable variant slots, not five newly authored enemies.
