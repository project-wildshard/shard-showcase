import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inkpetalGore,inkpetalLag} from './nari-cloth-motion.mjs';
test('stitched gore anchors do not drift; loose hem lags without excessive travel or sudden pop',()=>{
 for(const side of [-1,1])for(const rear of [false,true]){
  let prior=null;
  for(let i=0;i<90;i++){
   const p=2*Math.PI*i/90;
   const top=inkpetalLag(p,side,rear,.048,1,true),end=inkpetalLag(p,side,rear,.60,1,true);
   assert.deepEqual(top,{carry:.01,lag:0,lift:0,sway:0,flare:0});
   assert(Math.abs(end.lag)<.14&&end.lift<.016&&Math.abs(end.sway)<.017);
   if(prior)assert(Math.abs(end.lag-prior.lag)<.012);
   prior=end;
  }
  const anchor=(a,v,d)=>[(.16+d)*Math.sin((a-.5)*6.28318),-.094+v*.004,(.14+d)*Math.cos((a-.5)*6.28318)];
  const rim=inkpetalGore({u:.5,v:0,side,rear,L:1,b:{hip:.18},anchor});
  const hem=inkpetalGore({u:.5,v:1,side,rear,L:1,b:{hip:.18},anchor});
  assert(hem[1]<rim[1]-.26&&Math.abs(hem[0])<.225);
 }
});
import * as T from 'three';
import {inkpetalClearance} from './nari-cloth-clearance.mjs';
test('local hem fitting clears a flexed shin without swelling an already clear seam',()=>{
 const root=new T.Group(),p=new T.Group(),upper=new T.Group(),lower=new T.Group();
 root.add(p,upper);upper.add(lower);
 lower.position.y=-.39;lower.rotation.x=-.21;
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([.006,-.487,.037,.008,-.487,.160,.02,-.488,.154],3));
 const shell=new T.Mesh(g,new T.MeshBasicMaterial());p.add(shell);
 const leg={upper,lower,thigh:[[-.40,.058,.060,0,0],[.05,.083,.086,0,0]],shin:[[-.40,.052,.059,0,0],[.02,.050,.058,0,0]]};
 const collide=inkpetalClearance(p,[leg],1);collide();
 const pos=g.attributes.position;
 assert(pos.getZ(0)>.06);
 assert(Math.abs(pos.getZ(1)-.160)<.00001);
});
