# Ember Censer and Reef Chisel

- WSC-WPN-032: a short chop weapon with seven curved cage ribs mounted between turned collars, and a fired ceramic core visible through the open slots. The whole cage follows the Head joint.
- WSC-WPN-033: a slim thrust weapon with a skewed chisel edge formed in the actual thickness sections, a bronze socket and green inset.

Rebuild from root with `blender -b -t 4 --python-exit-code 1 --python scripts/blender/forge-roster/build.py -- /tmp/censer-and-chisel 032 033`. The editable generator owns the geometry and the two short weapon actions; Walker uses its existing Chop and Thrust body motions. Forge Yard adds both to the local selector. No public playable deployment.
