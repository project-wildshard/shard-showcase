import * as T from 'three';
import {saltglassLocal,saltglassSeat,SALTGLASS} from './saltglass-archipelago-field.mjs';
import {groundAtWalk,hash} from './world.mjs';
const houses=[{u:420,v:-633,l:12.4,w:10.2,h:4.7},{u:438,v:-635,l:15.2,w:11.3,h:5.7},
 {u:461,v:-632,l:19.1,w:10.7,h:5.0},{u:485,v:-634,l:17.6,w:11.0,h:5.9}];
const anchor=saltglassSeat(450,-634),tau=Math.PI*2,V=(x,y,z)=>new T.Vector3(x,y,z);
const paint=['#9f9e86','#bcaa8f','#cfbc9e','#684b3a','#725943','#375b60','#906044','#b69364','#6e6955'].map(c=>new T.Color(c));
// The shell is continuous at walking distance. Actual shutter openings are
// cut in the backing rather than revealing bright sky through each joint.
const shellPaint=['#8b7458','#a58b68','#ae9673','#805d46','#604934','#74807b'].map(c=>new T.Color(c));
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide});
const h=(u,v)=>{const p=saltglassSeat(u,v);return groundAtWalk(p.x,p.z);};
export function saltglassArcadesAllow(x,z){
 const q=saltglassLocal(x,z);
 for(const p of houses){
  const u=q.u-p.u,v=q.v-p.v;
  if(Math.abs(u)>p.l*.53||Math.abs(v)>p.w*.53)continue;
  if(v<-p.w*.49+.32)return false;
  if(Math.abs(v-p.w*.47)<.38&&[-p.l*.44,0,p.l*.44].some(a=>Math.abs(u-a)<.41))return false;
 }
 return true;
}
export function buildEastSpitArcades(){
 const root=new T.Group();root.name='East Spit · open wind houses';root.position.set(anchor.x,0,anchor.z);root.rotation.y=SALTGLASS.yaw;
 const P=[],C=[],Ix=[];let masonry=0,tiles=0,sockets=0;
 const Q=(u,y,v)=>V(u-450,y,v+634);
 function join(a,b,c,d,m){
  const j=P.length/3;for(const e of [a,b,c,d]){P.push(...e.toArray());C.push(...m.toArray());}
  Ix.push(j,j+1,j+2,j,j+2,j+3);
 }
 const noise=(i,j)=>.76+.26*hash(i,j,49112);
 function pole(u,v,top,hue){
  const g=h(u,v),r=.25; sockets++;
  for(let i=0;i<8;i++){
   const a=i*tau/8,b=(i+1)*tau/8,p=(a,y,r)=>Q(u+Math.cos(a)*r,y,v+Math.sin(a)*r);
   join(p(a,g-.2,r*1.29),p(b,g-.2,r*1.29),p(b,top,r),p(a,top,r),paint[hue].clone().multiplyScalar(noise(i,u)));
  }
 }
 for(const [id,p] of houses.entries()){
  const ext=p.l*.515,e=p.v-p.w*.48,fr=p.v+p.w*.49,
    high=Math.max(h(p.u-ext,e),h(p.u+ext,e),h(p.u-ext,fr),h(p.u+ext,fr))+2.9;
  const roof=(u,t)=>{t=Math.max(0,Math.min(1,t));
   const z=p.v+(t*2-1)*p.w*.57,omega=Math.sin(Math.PI*t);
   return Q(u,high+p.h*(omega**.81)+.19*Math.cos(u*.283-id)*omega,z);
  };
  for(let i=0;i<41;i++)for(let j=0;j<18;j++){
   const u=p.u-ext+(i/41)*2*ext,v=p.u-ext+((i+1.12)/41)*2*ext;
   join(roof(u,j/18),roof(v,j/18),roof(v,(j+1.06)/18),roof(u,(j+1.06)/18),paint[5+(id%2)].clone().multiplyScalar(noise(i+id,j)));tiles++;
  }
  for(const u of [-p.l*.44,0,p.l*.44]){pole(p.u+u,fr,high,3);pole(p.u+u,e,high,4);}
  const runs=38, course=9, left=p.u-ext, width=2*ext;
  const skin=(f,t,z)=>{const x=left+f*width,g=h(x,e);return Q(x,g-.5+(high+1-g)*t,z);};
  const open=(row,column)=>row>2&&row<6&&column%9>2&&column%9<6;
  for(let row=0;row<course;row++){
   for(let col=0;col<runs;col++){
    if(open(row,col))continue;
    const x=col/runs,x2=(col+1)/runs,y=row/course,y2=(row+1)/course;
    const stone=shellPaint[0].clone().lerp(shellPaint[2],.30+.19*hash(col,Math.floor(row/2),731));
    join(skin(x,y,e-.035),skin(x2,y,e-.035),skin(x2,y2,e-.035),skin(x,y2,e-.035),stone);
    const cuts=1+((row+col+id)%7===0?1:0);
    for(let k=0;k<cuts;k++){
     const l=(col+k/cuts+.021)/runs,r=(col+(k+1)/cuts-.021)/runs;
     const skew=(hash(col,row,701)-.5)*.014/course;
     const d0=.022+.055*hash(col,row,618),tone=shellPaint[1].clone()
       .lerp(shellPaint[(col%23===0)?3:2],hash(col,row,482)*.54)
       .multiplyScalar(.89+.20*hash(col,id+row*4,723));
     join(skin(l,y+.024/course,e+d0),skin(r,y+.018/course+skew,e+d0),
          skin(r,y2-.019/course,e+d0),skin(l,y2-.022/course+skew,e+d0),tone);masonry++;
    }
    // Deep timber reveals at only the edges of the real shutter openings.
    const jamb=shellPaint[4];
    for(const [edge,f] of [[col-1,x],[col+1,x2]]){
     if(edge<0||edge>=runs||!open(row,edge))continue;
     join(skin(f,y,e+.26),skin(f,y,e-.22),skin(f,y2,e-.22),skin(f,y2,e+.26),jamb);
    }
    if(open(row+1,col)||open(row-1,col)){
     const t=open(row+1,col)?y2:y;
     join(skin(x,t,e+.26),skin(x2,t,e+.26),skin(x2,t,e-.22),skin(x,t,e-.22),jamb);
    }
   }
  }
  for(const a of [-1,1])for(let j=0;j<11;j++){
   const t=j/11,s=(j+1)/11,top=roof(p.u+a*ext,t),next=roof(p.u+a*ext,s);
   if(j>3&&j<7)continue;
   join(top.clone().setY(high+.1),top,next,next.clone().setY(high+.1),paint[8].clone().multiplyScalar(noise(id,j)));
  }
  for(let j=0;j<11;j++){
   const bay=j<5?-.36:j<8?.14:.36;
   const u=p.u+p.l*bay+(hash(j,id,3212)-.5)*1.2;
   const v=p.v+p.w*(.13+.23*hash(j,id,9222)),g=h(u,v),w=.16+.36*hash(j,id,81752);
   const aheight=.40+.49*hash(id,j,5916);
   const profile=[[0,.48],[.13,.71],[.42,.99],[.68,1],[.87,.72],[.95,.57],[1,.64],[1,.48],[.9,.45],[.54,.42]];
   for(let k=0;k<14;k++){
    const a=k*tau/14,b=(k+1)*tau/14;
    const pos=(a,[y,r])=>Q(u+Math.cos(a)*w*r,g-.022+y*aheight,v+Math.sin(a)*w*r);
    for(let band=0;band<profile.length-1;band++){
     const color=paint[j%3+6].clone().lerp(shellPaint[5],band===3||band===6?.48:.10)
       .multiplyScalar(.92+.13*hash(j,band,2231));
     join(pos(a,profile[band]),pos(b,profile[band]),pos(b,profile[band+1]),pos(a,profile[band+1]),color);
    }
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(Ix);
 g.computeVertexNormals();g.computeBoundingSphere();const mesh=new T.Mesh(g,mat);mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);
 return {root,receipt:{houses:houses.length,roofTiles:tiles,laidMasonry:masonry,postSeats:sockets,draws:1},dispose(){g.dispose();}};
}
