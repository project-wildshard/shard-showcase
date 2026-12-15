import * as T from 'three';
import {CLOUDFALL,cloudFallsWayDistance,cloudPostRoadDistance,cloudRootBed,cloudRootSeat} from './cloudroot-vale.mjs';
import {groundAtWalk,hash} from './world.mjs';
const base=cloudRootSeat(0,0),H=(i,j)=>hash(i,j,917382);
const colors=['#789056','#849654','#6f8743','#526f45','#966c53','#9e9566'].map(x=>new T.Color(x));
// Continuous tuft field, in independently culled strips. Height, wet bank,
 // patch position and light alter plant distribution; no game-ready mesh downloads.
export function cloudSedgeSeeds(){
 const cells=[];
 for(let b=0;b<18;b++){
  const a=-3460+b*340,p=cloudRootSeat(a+170,cloudRootBed(a+170));
  const samples=[];
  for(let n=0;n<702;n++){
   const i=b*743+n,s=a+H(i,1)*340,d=8+91*H(i,7)**1.7,side=n%2?-1:1,t=cloudRootBed(s)+side*d;
   const reed=.53+.28*Math.sin(s*.067+side*8+d*.18)+.15*Math.sin(s*.044-d*.18);
   if(H(i,8)>reed||Math.abs(s+1450)<8&&Math.abs(t-cloudRootBed(-1450))<43||
     Math.abs(s+1192)<19&&Math.abs(t-cloudRootBed(-1192)-30)<16||Math.min(cloudPostRoadDistance(s,t),cloudFallsWayDistance(s,t))<2.7)continue;
   const v=cloudRootSeat(s,t),y=groundAtWalk(v.x,v.z),bed=cloudRootSeat(s,cloudRootBed(s));
   const bank=y-groundAtWalk(bed.x,bed.z);
   if(bank<.83||bank>20.5||s>CLOUDFALL.s-30&&s<CLOUDFALL.s+82&&Math.abs(d)<27)continue;
   samples.push({...v,y,i,side,d,bloom:H(i,12)>.963&&d>13,wet:H(i,9)>.54+.006*d});
  }
  cells.push({...p,samples});
 }
 return cells;
}
export const cloudSedgeNear=(x,z)=>Math.hypot(x-base.x,z-base.z)<4200;
export function buildCloudSedgeMeadows(){
 const root=new T.Group();root.position.set(base.x,0,base.z);root.name='Stonebrook · sedge, fescue and bankside seed heads';
 const wind={value:0},material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91});
 material.onBeforeCompile=s=>{
  s.uniforms.meadowTime=wind;
  s.vertexShader='attribute float meadowBend; uniform float meadowTime;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float wave=.39*sin(meadowTime*2.15+position.x*.19-position.z*.064)+.12*sin(meadowTime*4.11+position.z*.21);
   transformed.x+=wave*meadowBend;transformed.z+=wave*meadowBend*.63;`);
 };
 const groups=[];let colonies=0,fronds=0,blooms=0;
 for(const cell of cloudSedgeSeeds()){
  const pos=[],col=[],bend=[],indices=[];
  function push(x,y,z,c,w){const i=pos.length/3;pos.push(x-base.x,y,z-base.z);col.push(...c.toArray());bend.push(w);return i;}
  for(const p of cell.samples){
   const scale=.27+H(p.i,5)*.68+(p.wet?.43:0),fan=4+Math.floor(H(p.i,12)*3);
   for(let n=0;n<fan;n++){
    const a=(n+H(p.i,n+15))*(2*Math.PI)/fan,L=scale*(.5+.5*H(p.i,n+67)),w=.051+.061*H(p.i,n+58);
    const u=Math.cos(a),v=Math.sin(a),X=p.x+u*.095,Z=p.z+v*.095,lean=.13*L+.19*H(p.i,n+221);
    const t=colors[(p.i+n)%4].clone().multiplyScalar(.85+.23*H(p.i,n+415)),root=t.clone().multiplyScalar(.47),tip=t.clone().lerp(colors[5],.2);
    const j=push(X-v*w,p.y-.071,Z+u*w,root,0);
    push(X+v*w,p.y-.07,Z-u*w,root,0);
    push(X+u*lean*.28-v*w*.56,p.y+.46*L,Z+v*lean*.28+u*w*.56,t,.13*L);
    push(X+u*lean*.28+v*w*.56,p.y+.46*L,Z+v*lean*.28-u*w*.56,t,.13*L);
    push(X+u*lean,p.y+L,Z+v*lean,tip,.52*L);
    indices.push(j,j+1,j+2,j+2,j+1,j+3,j+2,j+3,j+4);fronds++;
    if(p.bloom&&n<2){
     const seed=colors[4].clone().lerp(colors[5],H(p.i,n+41));
     const k=push(X+u*lean*.92-v*.058,p.y+L-.17,Z+v*lean*.92+u*.058,seed,.48*L);
     push(X+u*lean*.92+v*.052,p.y+L-.13,Z+v*lean*.92-u*.052,seed,.49*L);
     push(X+u*lean*1.11,p.y+L+.06,Z+v*lean*1.11,seed,.60*L);indices.push(k,k+1,k+2);blooms++;
    }
   }colonies++;
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(col,3)).setAttribute('meadowBend',new T.Float32BufferAttribute(bend,1)).setIndex(indices);
  g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,material);m.receiveShadow=true;root.add(m);groups.push({...cell,g,m});
 }
 let visible=0;
 return {root,receipt:{sedgeTufts:colonies,sedgeBlades:fronds,sedgeSeedHeads:blooms,sedgeTiles:groups.length},
  tick(t,x,z,altitude){wind.value=t;visible=0;for(const q of groups){q.m.visible=altitude<195&&Math.hypot(q.x-x,q.z-z)<550;if(q.m.visible)visible++;}},
  visible:()=>visible,dispose(){for(const q of groups)q.g.dispose();material.dispose();}};
}
