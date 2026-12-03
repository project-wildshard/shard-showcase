"""Verify original study files and expose the review scene as a module."""
import hashlib,json,re
from pathlib import Path
root=Path(__file__).resolve().parent
pins=json.loads((root/'pins.json').read_text())
for name,h in pins.items():
 p=(root/name) if name.startswith('../../') else (root/'../../public/assets/wildshard-art'/name)
 assert hashlib.sha256(p.read_bytes()).hexdigest()==h,name
old=root.parent/'rock-lookout'
s=(old/'lookout.mjs').read_text()
def sub(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
sub("const options=new URLSearchParams(location.search),windward=options.has('windward');","const options=new URLSearchParams(location.search),windward=true;")
sub("try{\n  const shelf=buildLookout();","export const host=await (async()=>{\n  const shelf=buildLookout();")
sub("put('wsc-prop-044-lookout-bench',...site.bench,Math.PI/2,1,true),","put('wsc-prop-044-lookout-bench',...site.bench,Math.PI/2,1,true).then(o=>{o.name='Locked vista bench';return o}),")
sub("put('wsc-prop-046-conifer-tree-far',-10.2,topY(-10.2,-3.88),-3.88,.7,1.15,true),","put('wsc-prop-046-conifer-tree-far',-10.2,topY(-10.2,-3.88),-3.88,.7,1.15,true).then(o=>{o.name='Pinned near pine';return o}),")
sub("  frame();addEventListener('resize',frame);","  // The additive study owns its camera and capture.")
sub("  document.documentElement.dataset.ready='true';\n}catch(e){document.getElementById('error').textContent=e.message;console.error(e)}","  return {scene,shelf,bench,overlay,camera,renderer:r,site};\n})();")
(old/'cairnlight-host.generated.mjs').write_text(s)
