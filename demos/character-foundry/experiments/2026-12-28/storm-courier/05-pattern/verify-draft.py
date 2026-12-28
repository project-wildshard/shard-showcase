from pathlib import Path
import json
p=Path(__file__).resolve().parent
d=json.loads(p.joinpath('draft-panels.json').read_text())
jo=[]
for a,b in zip(d,d[1:]):
 jo.append(dict(pieces=[a['piece'],b['piece']],max_arc_join_error_rad=max(abs(j[1]-k[0]) for j,k in zip(a['edge_azimuth_radians_11_samples'],b['edge_azimuth_radians_11_samples'])),hem_join_error_m=abs(a['hem_m'][1]-b['hem_m'][0]),shoulder_join_error_m=abs(a['shoulder_m'][1]-b['shoulder_m'][0])))
assert max(max(list(q.values())[1:]) for q in jo)<1e-8
p.joinpath('draft-join-check.json').write_text(json.dumps(dict(notes='Shared azimuth and Z at the five shell joins. Identical loft shape function on both sides. Not a simulated garment.',joins=jo),indent=2)+'\n')
