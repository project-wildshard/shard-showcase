# Forge Yard filter bank

Two new maintenance-wall assets: a duplex strainer with cast flutes and rolled copper inlets, and a gauge manifold with nested instrument bezels, two jade sight glasses, and a drain handwheel. Both are local decorative assets, with no fluid simulation, moving parts or collision changes. The wall fixes stay outside the playable bounds and are not added to Signal Breakwater.

Build from the repo root: `blender -b -t 4 --python-exit-code 1 --python scripts/blender/forge-filter-bank/build.py -- "$PWD/art/props/forge-filter-bank" /tmp/forge-filter-studio`. The final path is optional; renders are never needed to reconstruct the two GLBs. The source builds individual pieces and joins by material only for export.
