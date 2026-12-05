import assert from 'node:assert/strict';
import {buildServiceArcade} from './service-arcade.mjs';
import {buildWashArch} from './wash-arch.mjs';
import {buildWorkshop} from './workshop.mjs';
function compare(a,b){
 assert.equal(a.name,b.name);
 const old=[],now=[];
 for(const [src,out] of [[a,old],[b,now]])src.traverse(o=>{if(o.isMesh)out.push(o)});
 assert.equal(old.length,now.length);
 const treated=[];
 for(let j=0;j<old.length;j++){
   const x=old[j],y=now[j],g=y.geometry;
   assert.equal(x.name,y.name);
   for(const k of ['position','normal','color','uv']){
     const i=x.geometry.attributes[k],n=g.attributes[k];
     assert.equal(!!i,!!n);
     if(i) assert.deepEqual(i.array,n.array);
   }
   assert.deepEqual(x.geometry.index?.array,g.index?.array);
   const a=g.attributes.quarryDatum, s=g.attributes.quarrySpan;
   if(a){
     assert.equal(a.itemSize,4);assert.equal(a.count,g.attributes.position.count);
     assert.equal(s.itemSize,3);assert.equal(s.count,a.count);
     const seeds=new Set();
     for(let i=0;i<a.count;i++){
       for(const t of [a.getX(i),a.getY(i),a.getZ(i),a.getW(i),s.getX(i),s.getY(i),s.getZ(i)])assert.ok(Number.isFinite(t));
       assert.ok(s.getX(i)>=.039&&s.getY(i)>=.039);
       seeds.add(a.getW(i));
     }
     assert.ok(seeds.size>=4);
     assert.match(y.material.customProgramCacheKey(),/Rook-quarried-ashlar/);
     treated.push({mesh:y.name,vertices:a.count,stonePhases:seeds.size});
   }else{const a=x.material.toJSON(),b=y.material.toJSON();delete a.uuid;delete b.uuid;assert.deepEqual(a,b);}
 }
 return treated;
}
const h={
 wash:compare(buildWashArch(),buildWashArch(true)),
 repair:compare(buildServiceArcade(true),buildServiceArcade(true,true)),
 forge:compare(buildWorkshop(true,true,true),buildWorkshop(true,true,true,true))
};
assert.deepEqual(Object.values(h).map(x=>x.length),[3,1,1]);console.log(JSON.stringify(h,null,2));
