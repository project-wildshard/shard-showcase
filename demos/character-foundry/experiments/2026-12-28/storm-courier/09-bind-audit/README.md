# Independent #09 source audit
Run `python audit.py` from any working directory with Python 3 + NumPy and the
pinned sibling #03 and #08 assets. It compares ordered joint names, hierarchical
paths, raw bind matrices and world matrices. The only parent-space difference
is a 180-degree Y correction, not different joint indices/weights. It does not
check copying a mesh into the browser or a posed contact. `blender -b -P
fit-stations.py` measures simple authored XYZ cross sections on #08 in rest;
recorded only to distinguish a cuff shape problem from a pose problem.
