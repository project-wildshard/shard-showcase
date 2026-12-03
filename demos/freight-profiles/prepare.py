"""Verify exact Copperline Yard inputs and regenerate the local preview entry."""
from pathlib import Path
from hashlib import sha256
import json
d=Path(__file__).resolve().parent
for path,want in json.loads((d/'pins.json').read_text()).items():
    p=d/(path if path.startswith('../../') else '../../public/assets/wildshard-art/'+path)
    assert sha256(p.read_bytes()).hexdigest()==want,path
src=(d/'../copperline-yard/scene.mjs').read_text()
def replace(a,b):
    global src
    assert src.count(a)==1,a
    src=src.replace(a,b)
replace("'./kit.mjs'","'../copperline-yard/kit.mjs';\nimport {overlayFreight} from './study.mjs'")
replace('place(dock,-5.35,.019,49.8,Math.PI,1,true);','const fittedDock=place(dock,-5.35,.019,49.8,Math.PI,1,true);')
replace('place(shed,3.2,.017,62.25,Math.PI,1,true);','const fittedShed=place(shed,3.2,.017,62.25,Math.PI,1,true);')
replace('repeat(pallet,palletRows,true);repeat(container,containerRows,true);','const pallets=repeat(pallet,palletRows,true),priorCargo=repeat(container,containerRows.filter((_,i)=>i%2===1),true),swapped=containerRows.filter((_,i)=>i%2===0),spools=[];\nconst stock=swapped.map(row=>place(container,...row,true));')
replace('place(spool,x,.006,z,1.32,s,true);','spools.push(place(spool,x,.006,z,1.32,s,true));')
src=src[:src.index('const views={ threshold:')]+'''await overlayFreight({T,scene,camera,renderer,sky,zone,mb,old:[fittedDock,fittedShed,...walls,...racks,...pallets,...priorCargo,...spools],stock,swapped,prior:{hits,minClear,maxStep,dividerBays:walls.length,reels:racks.length}});
'''
(d/'context.generated.mjs').write_text(src)
