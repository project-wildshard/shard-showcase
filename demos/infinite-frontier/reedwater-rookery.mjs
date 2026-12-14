import {tidalTimber,sailWeave} from './frontier-surface-craft.mjs';
import {growReedwaterBanks} from './reedwater-plants.mjs';
import * as T from 'three';
import {hash,SEED,WATER,groundAtWalk} from './world.mjs';
import {reedwaterRookery,reedwaterGateStation,rookeryCabins,dockGate,walkRookeryY,rookeryWidth,onRookery,reedwaterEnd} from './reedwater-crossing.mjs';

const C=x=>new T.Color(x),P=(x,y,z)=>[x,y,z],V=(x,y,z)=>new T.Vector3(x,y,z),L=T.MathUtils.lerp;
const wood=['#574636','#785a43','#826245','#927351','#a4845e','#886c56'].map(C);
const wcover=['#48594f','#546a5e','#617368','#69745e','#7c8271','#7f8373'].map(C);
const mold=[C('#745b3f'),C('#473e32'),C('#aa8b5e')];
const clay=[C('#775646'),C('#987256'),C('#9c7555')];
const brass=new T.MeshStandardMaterial({color:'#987747',metalness:.46,roughness:.68});
const rope=new T.MeshStandardMaterial({color:'#9a8659',roughness:.94});
const fabric=sailWeave(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91}));
const oak=tidalTimber(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91}),{submergedY:7.0,abrasion:1.1});
const stucco=tidalTimber(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89}),{submergedY:7.0,abrasion:.89});
const tiles=new T.MeshStandardMaterial({vertexColors:true,roughness:.83,side:T.DoubleSide});
const glow=new T.MeshBasicMaterial({color:'#f7c579'});
const tint=(palette,i,j)=>palette[Math.floor(hash(i,j,SEED+2309)*palette.length)].clone().multiplyScalar(.84+.25*hash(j,i,SEED+2310));

function buildLayer(root,material,name){
 const vertices=[],cols=[],ix=[];
 const add=(p,t)=>{const i=vertices.length/3;vertices.push(...p);cols.push(...t.toArray());return i;};
 const face=(a,b,c,d,t)=>{const k=[add(a,t),add(b,t),add(c,t),add(d,t)];ix.push(k[0],k[1],k[2],k[0],k[2],k[3]);};
 const beam=(a,b,xWidth,zWidth,t)=>{
  const a0=[a[0]-xWidth/2,a[1],a[2]-zWidth/2],a1=[a[0]+xWidth/2,a[1],a[2]-zWidth/2],a2=[a[0]+xWidth/2,a[1],a[2]+zWidth/2],a3=[a[0]-xWidth/2,a[1],a[2]+zWidth/2];
  const B=a=>[a[0]+b[0]-a0[0]-xWidth/2,b[1],a[2]+b[2]-a0[2]-zWidth/2];
  const [b0,b1,b2,b3]=[a0,a1,a2,a3].map(B);
  face(a0,a1,b1,b0,t);face(a1,a2,b2,b1,t.clone().multiplyScalar(.85));
  face(a2,a3,b3,b2,t);face(a3,a0,b0,b3,t.clone().multiplyScalar(.91));
  face(b0,b1,b2,b3,t.clone().multiplyScalar(1.11));
 };
 function bake(shadow=false){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vertices,3)).setAttribute('color',new T.Float32BufferAttribute(cols,3)).setIndex(ix);
  g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,material);m.name=name;m.receiveShadow=true;m.castShadow=shadow;root.add(m);
  return m;
 }
 return {add,face,beam,bake};
}
function bind(root,a,b,r,mat=rope,segments=9){
 const start=V(...a),fin=V(...b),middle=start.clone().lerp(fin,.5).add(V(0,-.20,0));
 const tube=new T.TubeGeometry(new T.CatmullRomCurve3([start,middle,fin]),segments,r,5,false);
 const mesh=new T.Mesh(tube,mat);root.add(mesh);return mesh;
}
function ornament(root,g,mat,x,y,z,shadow=false){
 const mesh=new T.Mesh(g,mat);mesh.position.set(x,y,z);mesh.receiveShadow=true;mesh.castShadow=shadow;root.add(mesh);return mesh;
}
function shelf(z){
 const width=rookeryWidth(z),a=walkRookeryY(z);
 return [width,a];
}
const rootAt=(u,v)=>{const q=onRookery(u,v);return groundAtWalk(q.x,q.z);};
function buildDeck(root){
 // The beam extents use the same functions as foot collision.
 const planks=buildLayer(root,oak,'Skived cedar deck and graded landfall'),posts=buildLayer(root,oak,'Piled boardwalk and cross-bracing');
 let n=0;
 for(let z=-8;z<reedwaterEnd;z+=.46){
  const Z=Math.min(reedwaterEnd,z+.438),[a,y]=shelf(z),[b,Y]=shelf(Z);
  const lips=[[-a,y,z],[a,y,z],[b,Y,Z],[-b,Y,Z]],down=lips.map(q=>[q[0],q[1]-.112,q[2]]);
  const t=tint(wood,n,29);
  planks.face(lips[3],lips[2],lips[1],lips[0],t);
  for(let k=0;k<4;k++){const j=(k+1)%4;planks.face(lips[k],lips[j],down[j],down[k],t.clone().multiplyScalar(.76));}
  n++;
 }
 let braces=0,lanterns=0;
 for(let v=-5;v<reedwaterEnd;v+=3.67){
  const [w,y]=shelf(v),next=Math.min(v+3.55,reedwaterEnd-.55),[d,Y]=shelf(next);
  for(const k of [-1,1]){
   const end=k*(w-.35),to=k*(d-.35),yBase=y-.22,bottom=Math.min(y-.50,rootAt(end,v)-.31);
   posts.beam(P(end*.97,bottom,v),P(end,y+.85,v),.22,.23,tint(wood,k,v));
   posts.beam(P(k*w*.37,bottom,v+.06),P(k*w*.36,y-.14,v+.06),.185,.20,mold[0]);
   const l=w- .46,offset=v+ .18;
   posts.face(P(k*l,yBase,offset),P(k*d*.91,Y-.21,next),P(k*d*.89,Y-.49,next),P(k*(l-.21),yBase-.28,offset),mold[1]);
   if(w<4.2&&d<4.2||w>10&&d>10)bind(root,P(end,y+.68,v),P(to,Y+.68,next),.022);
   if(v>8&&v<224&&Math.floor(v/3.67)%4===0&&k===1){
    posts.beam(P(end,y,v),P(end-.02,y+2.54,v+.04),.146,.151,mold[1]);
    posts.beam(P(end-.32,y+2.48,v-.06),P(end-.37,y+2.66,v+.06),.39,.19,mold[1]);
    ornament(root,new T.CylinderGeometry(.106,.139,.32,7),glow,end-.32,y+2.20,v);
    ornament(root,new T.ConeGeometry(.19,.16,7),brass,end-.32,y+2.423,v);
    lanterns++;
   }
  }
  posts.face(P(-w+.22,y-.23,v),P(w-.22,y-.23,v),P(w-.22,y-.48,v),P(-w+.22,y-.48,v),mold[1]);braces++;
 }
 planks.bake(true);posts.bake(true);
 return {planks:n,braces,lanterns};
}

function buildCabin(root,c,k){
 const {u,v,w,l}=c,base=walkRookeryY(v),y0=base+.15;
 const wall=buildLayer(root,stucco,c.name+' painted panels'),woodwork=buildLayer(root,oak,c.name+' driftwood frame'),roof=buildLayer(root,tiles,c.name+' layered reed tiles');
 const wallY=2.83+.33*(k%2),top=4.72+.38*k,hWidth=w*.61,hLength=l*.57;
 const x0=u-w/2,x1=u+w/2,z0=v-l/2,z1=v+l/2;
 for(const end of [-1,1]){
  const x=end===-1?x0:x1;
  for(const z of [z0,z0+l*.31,z1-l*.31,z1]){
   const bottom=Math.min(y0-.13,rootAt(x,z)-.31);
   woodwork.beam(P(x-.045,bottom,z),P(x,y0+wallY+.12,z),.20,.24,tint(wood,k+5,z));
  }
  // Broad side opening faces the market walk. Window/doors are holes in
  // the wall panels, not black squares sculpted onto an opaque facade.
  const windows=end===c.door?[
   [z0+.09,z0+l*.26,0,wallY],
   [z0+l*.26,z0+l*.62,2.09,wallY],
   [z0+l*.62,z1-.12,0,wallY],
  ]:[
   [z0+.08,z0+l*.34,0,wallY],[z0+l*.34,z0+l*.60,0,.91],[z0+l*.34,z0+l*.60,1.78,wallY],[z0+l*.6,z1-.08,0,wallY],
  ];
  for(const [lo,hi,yA,yB] of windows){
   const strips=Math.ceil((hi-lo)/.62);
   for(let j=0;j<strips;j++){
    const a=L(lo,hi,j/strips),b=L(lo,hi,(j+1)/strips)-.017,t=tint(clay,k*97+j,end+Math.round(yA*10));
    wall.face(P(x,y0+yA,a),P(x,y0+yA,b),P(x,y0+yB,b),P(x,y0+yB,a),t);
   }
  }
  for(const z of [z0+l*.26,z0+l*.62])woodwork.beam(P(x,y0,z),P(x,y0+wallY+.09,z),.13,.144,mold[1]);
  woodwork.face(P(x-.07,y0+2.09,z0),P(x-.07,y0+2.09,z1),P(x-.07,y0+2.27,z1),P(x-.07,y0+2.27,z0),mold[0]);
 }
 for(const z of [z0,z1]){
  const panels=11;
  for(let j=0;j<panels;j++){
   const a=L(x0,x1,j/panels),b=L(x0,x1,(j+1)/panels)-.019;
   wall.face(P(a,y0,z),P(b,y0,z),P(b,y0+wallY,z),P(a,y0+wallY,z),tint(wood,k,j));
  }
  woodwork.face(P(x0,y0+.12,z+.034),P(x1,y0+wallY,z+.034),P(x1,y0+wallY-.37,z+.034),P(x0,y0-.15,z+.034),mold[1]);
 }
 const curve=(a,b)=>{
  const x=a*hWidth,z=b*hLength;
  const ridge=top+1.23*Math.pow(Math.abs(b),3.83),eave=wallY+.32+.74*Math.pow(Math.abs(b),2.1);
  const arched=(1-Math.pow(Math.abs(a),1.55))*(ridge-eave)+eave;
  return P(u+x,y0+arched+.57*Math.pow(Math.abs(a*b),3),v+z);
 };
 const strips=22, courses=20+4*k;
 for(let j=0;j<courses;j++)for(let i=0;i<strips;i++){
  const x0=L(-1,1,i/strips),x1=L(-1,1,(i+1)/strips),z0=L(-1,1,j/courses),z1=L(-1,1,(j+1)/courses);
  const [a,b,c,d]=[curve(x0,z0),curve(x1,z0),curve(x1,z1),curve(x0,z1)];
  roof.face(a,b,c,d,tint(wcover,k*761+i*17,j).multiplyScalar(j%3?.98:.89));
  if(j%2===0){
   const e=a.slice(),f=b.slice();e[1]+=.062;f[1]+=.062;
   roof.face(a,b,f,e,tint(wood,k+i,j));
  }
 }
 for(const sx of [-1,0,1]){
  const P=Array.from({length:48},(_,i)=>V(...curve(sx,L(-1,1,i/47))));
  const seam=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),50,sx?.058:.108,7,false),brass);seam.receiveShadow=true;root.add(seam);
 }
 const pitchWire=buildLayer(root,fabric,c.name+' awning and trade pennants');
 const x=c.door===1?x1:x0;
 // Folded sailcloth curtains over side openings vary by house tint.
 const awnings=[C('#a86542'),C('#436e70'),C('#88483d'),C('#987963')];
 for(let j=0;j<12;j++){
  const z=L(z0+l*.22,z0+l*.65,j/12),Z=z+l*.43/12;
  const a=P(x,y0+2.57,z),b=P(x+c.door*(.97+.02*Math.sin(j)),y0+2.22+.08*Math.cos(j*.7),z),
    c0=P(b[0],b[1]-.09*Math.sin(j*.87),Z),d=P(x,y0+2.57,Z);
  pitchWire.face(a,b,c0,d,awnings[k].clone().multiplyScalar(j%3?.89:1.15));
 }
 pitchWire.bake();woodwork.bake(true);wall.bake();roof.bake(true);
 return {name:c.name,tilePatches:courses*strips};
}

function buildGate(root){
 const top=walkRookeryY(dockGate),width=rookeryWidth(dockGate),Pillars=buildLayer(root,oak,'Painted lintels and sluice frame');
 const door=new T.Group();door.position.set(0,top+.08,dockGate);root.add(door);
 const screens=buildLayer(door,oak,'Lifting reed lattice');
 for(const [j,u] of [-width+.29,-3.46,-1.77,0,1.77,3.46,width-.29].entries()){
  if(j===0||j===6)Pillars.beam(P(u,rootAt(u,dockGate)-.33,dockGate),P(u,top+7.31-Math.abs(u)*.31,dockGate),.38,.48,tint(wood,j,97));
  if(j>0){const a=u-1.45;for(let k=0;k<7;k++){
   const x=L(a,u,k/7);screens.beam(P(x,0,0),P(x+.14,2.46,.02),.078,.095,tint(wood,j,k));
  }}
 }
 for(const at of [.10,.89,2.31]){
  screens.face(P(-width+.15,at,-.065),P(width-.15,at,-.065),P(width-.15,at+.17,-.065),P(-width+.15,at+.17,-.065),mold[1]);
 }
 const w=width-.22;
 const shoulders=Array.from({length:49},(_,i)=>{
  const a=L(-1,1,i/48);return V(a*w,top+4.02+3.18*(1.-a*a),dockGate);
 });
 const curve=new T.CatmullRomCurve3(shoulders);
 const bar=new T.Mesh(new T.TubeGeometry(curve,52,.21,9,false),brass);
 bar.castShadow=true;root.add(bar);
 for(const sx of [-1,1])bind(root,P(sx*w*.7,top+5.66,dockGate-.05),P(sx*w*.7,top+2.56,dockGate-.05),.052,rope);
 for(const x of [-2,0,2]){
  const y=top+6.43-.21*Math.abs(x);
  ornament(root,new T.CylinderGeometry(.12,.18,.52,9),glow,x,y,dockGate-.42);
  ornament(root,new T.ConeGeometry(.27,.26,8),brass,x,y+.4,dockGate-.42);
 }
 const ctl=reedwaterGateStation,sy=walkRookeryY(ctl.v);
 Pillars.beam(P(ctl.u,sy,ctl.v),P(ctl.u,sy+1.22,ctl.v),.31,.31,mold[1]);
 const handle=ornament(root,new T.TorusGeometry(.41,.051,9,30),brass,ctl.u,sy+1.30,ctl.v-.23);
 Pillars.bake(true);screens.bake(true);
 let lift=0;
 return {tick(t,dt,open){const goal=open?3.96:0;lift=L(lift,goal,Math.min(1,dt*2.8));door.position.y=top+.08+lift;handle.rotation.z=lift*.85;return lift;}, get clear(){return lift>2.74;}};
}
export function createReedwaterRookery(){
 const root=new T.Group();root.name='Reedwater Rookery';root.position.set(reedwaterRookery.x,0,reedwaterRookery.z);root.rotation.y=reedwaterRookery.yaw;
 const boardwalk=buildDeck(root),buildings=rookeryCabins.map((c,i)=>buildCabin(root,c,i)),gate=buildGate(root);
 const plants=growReedwaterBanks();root.add(plants.root);
 return {root,gate,receipt:{boardwalk,buildings,plants:plants.counts,walkableMetres:reedwaterEnd+8}};
}
