import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {opalBasins,opalBasinOffset,opalSeat,opalSwimEntry,opalWaterAt} from './opal-terraces.mjs';
import {opalPierLocal} from './opal-reed-pier-field.mjs';
import {opalRimSideDistance} from './opal-west-rim-field.mjs';
const O=opalSeat(0,0),A=opalSwimEntry(),TAU=Math.PI*2,H=(a,b)=>hash(a,b,634814);
const green=['#798d69','#687c58','#84906a','#a7ac76','#a2935a'].map(c=>new T.Color(c));
const straw=new T.Color('#c4ad79');
export const opalReedsNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<4530;
export function opalReedSites(){
 const groups=[];
 for(const b of opalBasins){
  const center=opalSeat(b.s,b.t),plants=[];
  for(let k=0;k<697;k++){
   const i=b.i*701+k,t=TAU*H(i,3),a=1.001+.109*H(i,9)**1.65;
   const p=opalSeat(...opalBasinOffset(b,t,a));
   const w=opalPierLocal(p.x,p.z);
   if(H(i,8)>.72+.22*Math.sin(t*11+b.d)*Math.sin(t*3-b.d)||opalWaterAt(p.x,p.z)||
    opalRimSideDistance(p.x,p.z)<3.2||Math.hypot(p.x-A.x,p.z-A.z)<7||
    w.s>-18&&w.s<90&&Math.abs(w.v)<7.9)continue;
   const y=groundAtWalk(p.x,p.z),g=Math.hypot(y-groundAtWalk(p.x+1,p.z),y-groundAtWalk(p.x,p.z+1));
   if(y-b.y>12.7||y-b.y<.25||g>.61)continue;
   plants.push({...p,y,i,t,len:.35+1.05*H(i,28)**1.3,bright:H(i,17)>.85});
  }
  groups.push({...center,b,plants});
 }
 return groups;
}
export function buildOpalReeds(){
 const root=new T.Group();root.name='Opal · emerald reeds and pearl plumes';root.position.set(O.x,0,O.z);
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide});
 const wind={value:0};
 m.onBeforeCompile=s=>{
  s.uniforms.opalReedWind=wind;
  s.vertexShader='attribute float reedSoft; uniform float opalReedWind;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float low=sin(opalReedWind*2.61+position.x*.098-position.z*.030);
   float gust=sin(opalReedWind*.82+position.x*.054+position.z*.09);
   float f=.10*low+.16*gust+.043*sin(opalReedWind*6.4-position.z*.23);
   transformed.x+=reedSoft*f;transformed.z+=reedSoft*f*.71;`);
 };
 let stems=0,plumes=0,colonies=0;const bands=[];
 for(const g of opalReedSites()){
  const P=[],C=[],S=[],I=[];
  function point(x,y,z,c,f){const a=P.length/3;P.push(x-O.x,y,z-O.z);C.push(...c.toArray());S.push(f);return a;}
  for(const a of g.plants){
   for(let n=0;n<6;n++){
    const angle=TAU*(n+.19+.43*H(a.i,n+12))/6,c=Math.cos(angle),s=Math.sin(angle),L=a.len*(.65+.49*H(a.i,n+52));
    const w=.043+.028*H(a.i,n+65),lean=(.22+.43*H(a.i,n+17))*L;const color=green[(a.i+n)%green.length].clone();
    const k0=P.length/3;
    for(let j=0;j<=3;j++){
     const t=j/3,z=lean*t*t,b=w*(1-.94*t*t),c0=color.clone().multiplyScalar(.56+.54*t);
     point(a.x+c*z-s*b,a.y+t*L-.025,a.z+s*z+c*b,c0,.67*L*t*t);
     point(a.x+c*z+s*b,a.y+t*L-.025,a.z+s*z-c*b,c0,.67*L*t*t);
     if(j){const k=k0+j*2;I.push(k-2,k-1,k+1,k-2,k+1,k);}
    }
    stems++;
    if(a.bright&&n<2){
     const x=a.x+c*(lean+.017),y=a.y+L,z=a.z+s*(lean+.017),t=straw.clone().lerp(color,H(a.i,n+55)*.30);
     for(const roll of [0,Math.PI/2]){
      const u=Math.cos(roll),v=Math.sin(roll),d=.067+.035*H(a.i,n+4),f=.69*L,q=P.length/3;
      point(x-u*d*.39,y-.115,z-v*d*.39,t,f);
      point(x+u*d*.4,y-.114,z+v*d*.4,t,f);
      point(x+u*d,y+.13,z+v*d,t,f+.09);
      point(x+c*.041,y+.275,z+s*.041,t.clone().multiplyScalar(1.16),f+.11);
      point(x-u*d,y+.12,z-v*d,t,f+.09);
      I.push(q,q+1,q+2,q,q+2,q+3,q,q+3,q+4);
     }plumes++;
    }
   }
   colonies++;
  }
  const geometry=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('reedSoft',new T.Float32BufferAttribute(S,1)).setIndex(I);
  geometry.computeVertexNormals();geometry.computeBoundingSphere();const mesh=new T.Mesh(geometry,m);mesh.receiveShadow=true;root.add(mesh);bands.push({...g,mesh,geometry});
 }
 let active=0;
 return {root,receipt:{opalReedClumps:colonies,opalReedBlades:stems,opalReedPlumes:plumes,opalReedBands:bands.length},
  tick(t,x,z,air){wind.value=t;active=0;for(const b of bands){const d=Math.hypot(x-b.x,z-b.z);b.mesh.visible=!air&&d<1375;if(b.mesh.visible)active++;}},
  state:()=>({opalReedBedsLive:active,opalReedTime:wind.value}),dispose(){for(const b of bands)b.geometry.dispose();m.dispose();}};
}
