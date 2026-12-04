"""Reconstruct the archived street and historic washstand as a matched comparison."""
from pathlib import Path
from hashlib import sha256
import subprocess,sys
p=Path(__file__).resolve().parent
for row in (p/'pins.sha256').read_text().splitlines():
    h,n=row.split(); x=p/n
    if sha256(x.read_bytes()).hexdigest()!=h: raise ValueError(n)
subprocess.run([sys.executable,str(p/'../rook-after-rain/prepare.py')],check=True)
ctx=(p/'../rook-after-rain/context.generated.mjs').read_text()
a="from './study.generated.mjs'"
assert ctx.count(a)==1,a
window_marker="if(Math.abs(x)<5.5)tile(detail,rook?amber:brass"
assert ctx.count(window_marker)==1
ctx=ctx.replace(window_marker, "if(Math.abs(x)<5.5&&!(rook&&(x===-2.20||x===-4.23)&&new URLSearchParams(location.search).get('context')!=='legacy'))tile(detail,rook?amber:brass")
(p/'baseline.generated.mjs').write_text(ctx)
s=(p/'../rook-after-rain/study.generated.mjs').read_text()
def patch(a,b):
    global s
    if s.count(a)!=1:raise ValueError(a)
    s=s.replace(a,b)
patch("import {relight} from './after-rain.mjs';","import {relight} from '../rook-after-rain/after-rain.mjs';\nimport {assembleStudy} from './study.mjs';")
patch("const weather=opt.get(\"mode\")===\"v501\"?null:relight({scene,sky,sun,layers});","const weather=opt.has('dusk')?relight({scene,sky,sun,layers}):null;")
patch(" const hit=new T.Raycaster(),down=new T.Vector3(0,-1,0);"," const hero=assembleStudy({scene,camera,paved,layers,blocked,dress,r,curve:C,opt});\n const hit=new T.Raycaster(),down=new T.Vector3(0,-1,0);")
patch("if(bb.some(b=>p.x>=b.min.x&&p.x<=b.max.x&&p.z+j*.15>=b.min.z&&p.z+j*.15<=b.max.z))objectOverlap++;","if(bb.some(b=>p.x>=b.min.x&&p.x<=b.max.x&&p.z+j*.15>=b.min.z&&p.z+j*.15<=b.max.z))objectOverlap++;\n    hero.checkRoute(p.x,p.z+j*.15);")
patch("camera.position.copy(p);camera.lookAt(a);","camera.position.copy(p);camera.lookAt(hero.lookAt(p,a,t));hero.setTime(t*8);")
patch("exposure:r.toneMappingExposure,pathM:","exposure:r.toneMappingExposure,hero:hero.proof,pathM:")
patch(" window.measureAtLowRasterScale="," window.setBankDetail=()=>hero.detail();\n window.setHeroTime=(t)=>{hero.setTime(t);r.render(scene,camera);};\n window.measureAtLowRasterScale=")
(p/'study.generated.mjs').write_text(s)
