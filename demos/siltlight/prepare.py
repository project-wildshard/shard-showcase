"""Regenerate the local dusk preview from exact Ferncut source and profile."""
from pathlib import Path
from hashlib import sha256
import json
d=Path(__file__).resolve().parent
for f,want in json.loads((d/'pins.json').read_text()).items():
    assert sha256((d/f).read_bytes()).hexdigest()==want,f
src=(d/'../ferncut-mouth/scene.mjs').read_text()
def change(a,b):
    global src
    assert src.count(a)==1,a
    src=src.replace(a,b)
change("import {runnel,trailpost,shard} from './kit.mjs';","import {runnel,trailpost,shard} from '../ferncut-mouth/kit.mjs';\nimport {siltlight} from './study.mjs';")
change("from './strata.mjs'","from '../ferncut-mouth/strata.mjs'")
src=src[:src.index("const pos=()=>")]+'''await siltlight({T,sc,cam,r,terrain,liner,artWall,mark,drain,sky,sun,S,lant,inside,south,near});
'''
(d/'context.generated.mjs').write_text(src)
