"""Regenerate the v504 browser scene with its original finished screens."""
import hashlib
from pathlib import Path
import subprocess,sys
here=Path(__file__).resolve().parent
for row in (here/'pins.sha256').read_text().splitlines():
    digest, name=row.split()
    if hashlib.sha256((here/name).read_bytes()).hexdigest()!=digest:
        raise ValueError('Unexpected archived source: '+name)
subprocess.run([sys.executable,str(here/'../alderglass-screens/prepare.py')],check=True)
src=(here/'../alderglass-screens/study.generated.mjs').read_text()

def patch(a,b):
    global src
    if src.count(a)!=1:
        raise ValueError(a)
    src=src.replace(a,b)

patch("from './patina.mjs';","from '../alderglass-screens/patina.mjs';\nimport {refinishShore} from './shore.mjs';")
patch("finish=p.get('mode')==='refinished'","finish=true, shoreOn=p.get('mode')==='shore'")
patch('scene.add(floor);','const shoreSources=refinishShore(floor,shoreOn);scene.add(floor);')
patch('materialShape,screenDetail:','materialShape,shoreSources,shoreEnabled:shoreOn,wetlineM:-.26,screenDetail:')
patch("window.setClothDetail=()=>{\n const eye=chosen.model.localToWorld(v(portrait?1.25:2.85,3.18,portrait?7.35:8.4));\n const target=chosen.model.localToWorld(v(-.26,4.33,0));",
      "window.setBankDetail=()=>{\n const eye=v(-6.86,1.12,3.72);\n const target=v(-4.38,-.13,1.92);")
src=src.replace('Material-only browser study. Both cuts use the same authored terrain, screen geometry, lights, floor heights and camera.',
                'Shoreline material-only browser study. Both cuts use the exact v504 finished screens, basin meshes, lights and camera.')
src=src.replace("Alderglass Screens","Alderglass Shoreline")
(here/'study.generated.mjs').write_text(src)
