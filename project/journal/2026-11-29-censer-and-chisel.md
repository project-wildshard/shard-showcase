# Ember Censer and Reef Chisel

- WSC-WPN-032: a short chop weapon with seven curved cage ribs mounted between turned collars, and a fired ceramic core visible through the open slots. The whole cage follows the Head joint.
- WSC-WPN-033: a slim thrust weapon with a skewed chisel edge formed in the actual thickness sections, a bronze socket and green inset.

Rebuild from root with `blender -b -t 4 --python-exit-code 1 --python scripts/blender/forge-roster/build.py -- /tmp/censer-and-chisel 032 033`. The editable generator owns the geometry and the two short weapon actions; Walker uses its existing Chop and Thrust body motions. Forge Yard adds both to the local selector. No public playable deployment.

The exact GLBs are 181,200 and 115,116 bytes (3,144 and 1,456 triangles). Both have grip and tip sockets, and both weapon joints move. With portrait touch at 402 × 874, Censer landed one close 27-damage Chop and Chisel one close 22-damage Thrust. All 44 unit tests passed, including the one-hit simulation across 20 selectable weapons. The contact test does not measure maximum reach or mesh-to-mesh blade contact.
