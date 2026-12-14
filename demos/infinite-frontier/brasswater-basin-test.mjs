import assert from 'node:assert/strict';
import {WATER,groundAtWalk,land,NEAR,TILE} from './world.mjs';
import {climate} from './frontier-climate.mjs';
import {brasswater,brasswaterWorld,brasswaterField} from './brasswater-basin.mjs';
import {buildBrasswaterPalms} from './brasswater-palms.mjs';
import {buildBrasswaterSoundings} from './brasswater-soundings.mjs';
import {Matrix4,Vector3} from 'three';

let wet=0,banks=0;
for(let v=-410;v<=410;v+=10)for(let u=-250;u<=250;u+=10){
 const p=brasswaterWorld(u,v),y=groundAtWalk(p.x,p.z);
 if(y<WATER)wet++;
 if(y>=WATER&&y<WATER+4)banks++;
}
assert(wet>750&&banks>180);
assert.equal(brasswaterField(0,0,77,()=>.4),null);
assert.equal(climate(brasswater.x,brasswater.z).name,'Brasswater Oasis');
const a=brasswaterWorld(-151,-175),b=brasswaterWorld(-151,-64);
for(let i=0;i<=80;i++){
 const q=brasswaterWorld(-151,-175+i*1.34);
 assert(groundAtWalk(q.x,q.z)>WATER+.55);
}
let stemCells=0,rooted=0;const v=new Vector3(),m=new Matrix4();
for(let cx=-77;cx<=-73;cx++)for(let cz=-39;cz<=-36;cz++){
 const root=buildBrasswaterPalms(cx,cz,NEAR,1);
 if(root.total)stemCells++;
 for(const g of root.root.children){
  for(let j=0;j<g.count;j++){
   g.getMatrixAt(j,m);v.setFromMatrixPosition(m);
   assert(Math.abs(v.y+.115-groundAtWalk(cx*TILE+v.x,cz*TILE+v.z))<.00013);
   rooted++;
  }
 }
}
const depth=buildBrasswaterSoundings();assert(rooted>160&&depth.image.data.length===231*231*4);
console.log(JSON.stringify({waterSquareMetresApprox:wet*100,shoreCells:banks,palmTileCount:stemCells,rootSamples:rooted,bankRouteMetres:Math.hypot(a.x-b.x,a.z-b.z)}));
