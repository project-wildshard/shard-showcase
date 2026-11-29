# Silt Sickle and Gull Trident

Two original local Forge Yard weapons. WSC-WPN-030 uses a hooked, thick-backed sweep blade built from cubic-interpolated cross-sections with a narrow inside cutting edge. WSC-WPN-031 uses three independently shaped tines surrounding two genuine open channels, braced by copper inlays at their roots. They have different outlines and functions, not recolors.

Each rides Walker’s existing mount and uses the current Sweep or Thrust action, with two rigid weapon joints, grip/tip sockets and Ready/attack clips. Local arena tuning: 18 damage and 2.27 m sweep versus 23 damage and 3.19 m thrust. These are rules, not claims about measured rendered contact.

Editable Blender Python: `blender -b -t 4 --python-exit-code 1 --python scripts/blender/forge-roster/build.py -- /tmp/forge-pair 030 031`. Validate the complete weapon export folder with `python scripts/blender/forge-roster/verify.py art/weapons/forge-roster`. Both remained within the export budget. All 44 local unit checks passed, including an exact one-hit close-range scenario for each of the 18 selectable weapons. No production gameplay deployment.

Both exact exports landed one close hit in 402 × 874 Chromium using ordinary touch controls. Silt Sickle dealt 18 in Sweep and Gull Trident dealt 23 in Thrust. Both grip and tip sockets loaded. This did not measure maximum reach or hit mesh geometry, and was not a full fight. The rig and gameplay receipt is `art/weapons/forge-roster/silt-gull-proof.json`.
