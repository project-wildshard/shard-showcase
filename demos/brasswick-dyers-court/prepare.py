"""Rebuild a disposable preview from the exact archived Brasswick street."""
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
patch("from './street-kit.mjs';","from '../brasswick-plaza/street-kit.mjs';\nimport {finishCourt} from './court.mjs';")
patch("const streetView=query.get('view')==='street';","const streetView=true;")
patch('  let buildings=0;', '  let buildings=0, originalGround, originalPostern, originalTree;')
patch('scene.add(ground);','scene.add(ground);originalGround=ground;')
patch('scene.add(postern);','scene.add(postern);originalPostern=postern;')
patch("use('wsc-prop-012-deciduous-tree-far',street.x-2.35,-.005,-30.9),","use('wsc-prop-012-deciduous-tree-far',street.x-2.35,-.005,-30.9).then(tree=>{originalTree=tree}),")
start=src.index('  const started=performance.now();')
end=src.index('} catch(e)',start)
src=src[:start]+'''  finishCourt({T,r,scene,camera,sky,street,originalGround,originalPostern,originalTree});
'''+src[end:]
(d/'context.generated.mjs').write_text(src)
print('Exact seven Brasswick donor files verified.')
