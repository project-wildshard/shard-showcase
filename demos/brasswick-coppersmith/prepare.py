from hashlib import sha256
from pathlib import Path
d=Path(__file__).resolve().parent
for line in (d/'pins.sha256').read_text().splitlines():
    want,path=line.split(maxsplit=1)
    assert sha256((d.parent.parent/path).read_bytes()).hexdigest()==want,path
src=(d.parent/'brasswick-plaza/plaza.mjs').read_text()
def patch(a,b):
    global src
    assert src.count(a)==1,a
    src=src.replace(a,b)
patch("from './fountain.mjs';","from '../brasswick-plaza/fountain.mjs';")
patch("from './street-kit.mjs';","from '../brasswick-plaza/street-kit.mjs';\nimport {finishStudio} from './studio.mjs';")
patch("const streetView=query.get('view')==='street';","const streetView=true;")
patch('  let buildings=0;', '  let buildings=0, workshop; const retained=[];')
patch('bay.position.set(street.x+side*3.60,.03,z-2.11);scene.add(bay);','bay.position.set(street.x+side*3.60,.03,z-2.11);scene.add(bay);\n      retained.push(bay); if(side<0&&z===3.7)workshop=bay;')
start=src.index('  const started=performance.now();')
end=src.index('} catch(e)',start)
src=src[:start]+'''  finishStudio({T,r,scene,camera,sky,street,workshop,retained,ground:scene.getObjectByName('Workshop Lane · split ashlar roadway and drainage')});
'''+src[end:]
(d/'context.generated.mjs').write_text(src)
print('Exact seven Brasswick donor files verified.')
