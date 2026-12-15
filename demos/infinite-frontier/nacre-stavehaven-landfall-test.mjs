import assert from 'node:assert/strict';
import {NACRE_STAVE_COURSE,nacreCoastPassage,nacreSkiffDocks,nacreSkiffHull,nacreSkiffMoor} from './nacre-coast-skiff-route.mjs';
import {landingJetties,nacreJettySeat,nacreJettyFloor,nacreJettyDeck} from './nacre-landing-jetty-field.mjs';
import {STAVE_TRACE} from './nacre-stavehaven-field.mjs';
import {nacreSeat} from './nacre-sound-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
import {buildNacreLandingJetty} from './nacre-landing-jetty.mjs';
const dock=nacreSkiffDocks[2],jetty=landingJetties[2],voyage=nacreCoastPassage(0);
for(let i=1;i<NACRE_STAVE_COURSE.length;i++){
 const a=NACRE_STAVE_COURSE[i-1],b=NACRE_STAVE_COURSE[i],dx=b.x-a.x,dz=b.z-a.z,n=Math.ceil(Math.hypot(dx,dz)/3.1);
 for(let j=0;j<n;j++){
  const q={x:a.x+dx*j/n,z:a.z+dz*j/n};
  assert(nacreSkiffHull(q.x,q.z,Math.atan2(dx,dz)),JSON.stringify({i,j,q}));
  voyage.advance(q);
 }
}
voyage.advance(dock);
assert(nacreSkiffMoor({...dock,vesselSpeed:0})===2&&nacreSkiffMoor({...dock,vesselSpeed:3})===-1);
assert(voyage.landedStave(2)&&!voyage.passed(2)&&!voyage.landedStave(1));
for(let d=jetty.end+.3;d<=jetty.start;d+=.6){
 const p=nacreJettySeat(jetty,d),deck=nacreJettyDeck(jetty,d);
 assert(nacreJettyFloor(p.x,p.z,groundAtWalk(p.x,p.z),deck)>WATER+1);
}
const foot=nacreJettySeat(jetty,jetty.start+.1),path=nacreSeat(STAVE_TRACE[0].s,STAVE_TRACE[0].v);
assert(Math.hypot(foot.x-path.x,foot.z-path.z)<1.1&&groundAtWalk(foot.x,foot.z)>WATER+4);
const model=buildNacreLandingJetty(jetty);assert(model.receipt.boards>170&&model.receipt.drawCalls===4);model.dispose();
console.log(JSON.stringify({voyageMetres:voyage.state().distance,thirdBerth:true,footpathJoinsDryLand:true,boards:model.receipt.boards}));
