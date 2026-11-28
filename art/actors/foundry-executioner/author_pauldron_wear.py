"""Paint abrasion by measured distance to the crest and flange edges."""
import bpy, heapq, math, sys
from collections import Counter,defaultdict
s=bpy.context.scene
c=bpy.data.collections['Executioner | Editable Form'].objects

def boundary(m):
 counts=Counter(e for p in m.polygons for e in p.edge_keys);nbr=defaultdict(list)
 for (a,b),n in counts.items():
  if n==1:nbr[a].append(b);nbr[b].append(a)
 assert nbr and all(len(v)==2 for v in nbr.values())
 first=min(nbr);v=first;past=None;result=[]
 while True:
  result.append(v);a,b=nbr[v];past,v=v,b if past==a else a
  if v==first:break
 assert len(result)==len(nbr)
 return result

for name,start,end in [('Pauldron raised crest',8,83),('Right pauldron | drawn flange',4,43)]:
 o=c[name];m=o.data
 edge=boundary(m)[start:end];assert len(edge)>20
 paths=defaultdict(list)
 for p in m.edges:
  a,b=p.vertices
  w=(m.vertices[a].co-m.vertices[b].co).length
  paths[a].append((b,w));paths[b].append((a,w))
 distance=[float('inf')]*len(m.vertices)
 candidates=[]
 for i,k in enumerate(edge):
  t=min(1.,i/5,(len(edge)-1-i)/5)
  # Rounded, subdued endpoints instead of a full wire outline.
  d=.011*(1.-t)**2
  distance[k]=d;heapq.heappush(candidates,(d,k))
 while candidates:
  d,i=heapq.heappop(candidates)
  if d!=distance[i]:continue
  for j,w in paths[i]:
   v=d+w
   if v<distance[j]:
    distance[j]=v;heapq.heappush(candidates,(v,j))
 attr=m.attributes.new('_WSC_RIM_WEIGHT','FLOAT','POINT')
 for i,d in enumerate(distance):
  x=min(1.,d/.024);attr.data[i].value=1.-x*x*(3.-2.*x)
 m.update()
s['executioner_edge_attributes']=True
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
