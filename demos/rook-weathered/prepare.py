"""Derive a scoped material comparison from immutable Sluice Court source."""
from pathlib import Path
from hashlib import sha256
d=Path(__file__).resolve().parent
old=d/'../rook-sluice'
def check(path,expected):
    b=path.read_bytes()
    assert sha256(b).hexdigest()==expected,path
    return b
source=check(old/'prepare.py','615be6c239af3a815372a46b50de480f8f98f505aa09c733d0d5a855344d5595')
check(old/'sluice.mjs','f621b74294e0573dc5aa97fb3421eb2831e1df492336128443137faaf102e28a')
pin=check(old/'pins.json','dc9759ee64159a8d1db29a7e5eff6fce3723978311c960c722375f2525ceddc0')
# Execute the pinned generator in this room, not in the donor checkout.
(d/'pins.json').write_bytes(pin)
exec(compile(source,str(old/'prepare.py'),'exec'),{'__file__':__file__})
def patch(file,edits):
    path=d/file
    t=path.read_text()
    for a,b in edits:
        assert t.count(a)==1,a
        t=t.replace(a,b,1)
    path.write_text(t)
patch('context.generated.mjs',[
    ("from './sluice.mjs'", "from '../rook-sluice/sluice.mjs';\nimport {applyShopFinish,applyDonorFinish} from './materials.mjs'"),
    ("const all=new T.Group(),blocked=[]", "const finish=new URLSearchParams(location.search).get('mode')!=='v500';\nconst all=new T.Group(),blocked=[]"),
    ("function label(text,sub", "if(finish)applyShopFinish({ochre,verm,teal,dark,patina,antique,cream,stone,walnut});\nfunction label(text,sub"),
    ("const bottom=o=>", "if(finish)applyDonorFinish(house);\nconst bottom=o=>"),
])
patch('study.generated.mjs',[
    ("from './sluice.mjs'","from '../rook-sluice/sluice.mjs';\nimport {applyCourtFinish} from './materials.mjs'"),
    (' scene.updateMatrixWorld(true);',' if(opt.get("mode")!=="v500")applyCourtFinish(scene);\n scene.updateMatrixWorld(true);'),
    (" window.rendererStats=()", " window.measureAtLowRasterScale=()=>r.setPixelRatio(.35);\n window.rendererStats=()"),
])
