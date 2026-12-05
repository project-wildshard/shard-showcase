import csv, hashlib, json, argparse
from pathlib import Path
parser=argparse.ArgumentParser()
parser.add_argument('lots',type=Path)
parser.add_argument('output', type=Path)
args=parser.parse_args()
src=args.lots
args.output.mkdir(parents=True,exist_ok=True)
expected='4d6a89bea6ee246169407d48bb14dfc44ecda6e5ccdcf23f5cc2ef494437d61d'
assert hashlib.sha256(src.read_bytes()).hexdigest()==expected
lots=json.loads(src.read_text()); assert len(lots)==44
facets=['north','east','south','west','north-east','south-east','south-west','north-west']
roof_targets={'roof arrival':[ -124.6,16.15,-18.13],'landed roof outlook':[-111.8,13.7,-13.4]}
gate_roof_targets={
 8:{'roof plaza outlook':[-12.55,13.0,-12.35],'roof edge':[-12.43,13.0,-12.65]},
 9:{'roof plaza outlook':[-12.5,13.0,12.4],'roof edge':[-12.57,13.0,12.65]},
}
special_targets={6:roof_targets,7:{'stable arcade':[-25.2,1.7,-54.3]},16:{'north upper exterior':[-75,1.79,-74.2]},31:{'south upper exterior':[-120.4,1.7,72.8]},**gate_roof_targets}
park_targets={
 'outside garden west':[-96.2,1.7,81.6],
 'outside garden east':[-92.2,1.7,87.5],
 'outside return promenade':[-94.7,1.7,88.5],
}
areas=[]
for i,lot in enumerate(lots,1):
 x=(lot['x0']+lot['x1'])/2;z=(lot['z0']+lot['z1'])/2
 areas.append({'id':f'W0b-LOT-{i:02d}','name':lot.get('label') or f'{lot["kind"]} {i:02d}','kind':lot['kind'],'xyz':[x,1.7,z],'extentXZ':[lot['x0'],lot['x1'],lot['z0'],lot['z1']], 'facets':facets+list(special_targets.get(i,{}))})
for name,x,z in [('East',-8,0),('Stable',-36,-60),('Movers',-95,-60),('West',-128,0),('Park',-95,60),('Range',-36,60)]:
 areas.append({'id':'W0b-GATE-'+name.upper(),'name':name+' Gate','kind':'gate','xyz':[x,1.7,z],'facets':['inside approach','arch and threshold','outside looking in','outside looking onward']+(list(park_targets) if name=='Park' else [])})
for s in [
 ('PLAZA','Civic plaza',[-36,1.7,0],['arrival','center','north perimeter','south perimeter','civic assets']),
 ('MAIN','Main Street',[-89,1.7,0],['westbound','eastbound','north footway','south footway']),
 ('CROSS','Cross lane',[-95,1.7,0],['northbound','southbound','street junction']),
 ('ALLEY-N','North back alley',[-95,1.7,-34],['westbound','eastbound','blind corners']),
 ('ALLEY-S','South back alley',[-95,1.7,34],['westbound','eastbound','blind corners']),
 ('WALL','Town wall',[-68,1.7,0],['north runs','east runs','south runs','west runs','walkable connections']),
 ]:
 areas.append({'id':'W0b-'+s[0],'name':s[1],'kind':'district','xyz':s[2],'facets':s[3]})
with (args.output/'west-town-coverage.csv').open('x',newline='') as f:
 w=csv.writer(f,lineterminator="\n");w.writerow(['area_id','name','kind','target_x','target_y','target_z','facet','visibility','desktop_evidence','portrait_evidence','score','tier','status'])
 for area in areas:
  for facet in area['facets']:
   target=special_targets.get(int(area['id'][-2:]),{}).get(facet,area['xyz']) if area['id'].startswith('W0b-LOT-') else area['xyz']
   if area['id']=='W0b-GATE-PARK':target=park_targets.get(facet,target)
   w.writerow([area['id'],area['name'],area['kind'],*target,facet,'to verify','','','','5','unreviewed'])
(args.output/'west-town-scope.json').write_text(json.dumps({
 'scope':'West Town plan W0b. Packed data and art studies are not a released town.',
 'sources':{'lotJsonSHA256':expected,'townPlanGitBlob':'b2781a24bb52a99abbdf400b1e3243c3b1d028ae','gateProofGitBlob':'125ce0a06e87cf310ff221664baa53406d73ab29','planGitBlob':'9c977b4830fd697f4e2edde0e482f7768ccffeaf'},
 'areas':areas},indent=2)+'\n')
print(len(areas),'areas;',sum(len(x['facets']) for x in areas),'candidate sections and angles;',len(lots),'buildings')
