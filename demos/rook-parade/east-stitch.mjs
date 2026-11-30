import * as T from 'three';
import {batch,box,mat,rod,seed} from './kit.mjs';
import {groundY as eastVergeHeight} from '../east-gate-verge/terrain.mjs';

export const eastPlan=Object.freeze({
  plazaEast:-16, gate:[-8,0], towerZ:[-7.84,7.84], seam:[0,0],
  gateHeight:6.245, outsideGoal:[-5,0],
  route:[[-45,2.15],[-40,4.9],[-35,5.35],[-26,5.4],[-19,3.21],[-15,1.05],[-11,0],[-5,0],[6,0],[15,0]]
});
const stone=mat('#897c68',.87), bands=mat('#423d31',.79,.27), bronze=mat('#8d6746',.56,.53);
const glass=new T.MeshStandardMaterial({color:'#fdd8a5',emissive:'#eca350',emissiveIntensity:.43,roughness:.4});
const graphite=mat('#424b4e',.98), slate=mat('#574d44',.95);
export function gateLamp(){
 const g=new T.Group();g.name='WSC-PROP-096 Eastway threshold lamp';
 const foot=new T.Mesh(new T.CylinderGeometry(.22,.276,.139,8),stone);foot.position.y=.0695;g.add(foot);
 rod(g,stone,[0,.128,0],[0,.665,0],.176,.144,8);
 rod(g,bands,[0,.149,0],[0,.193,0],.184,.184,8);
 rod(g,bronze,[0,.640,0],[0,.72,0],.168,.175,8);
 rod(g,glass,[0,.72,0],[0,.896,0],.136,.136,8);
 for(let i=0;i<8;i++){
   const a=(i+.5)*Math.PI/4,x=.132*Math.cos(a),z=.132*Math.sin(a);
   rod(g,bands,[x,.72,z],[x,.917,z],.015,.013,5);
 }
 rod(g,bands,[0,.90,0],[0,.955,0],.170,.177,8);
 rod(g,bronze,[0,.95,0],[0,1.055,0],.184,.078,8);
 rod(g,bands,[0,1.051,0],[0,1.093,0],.057,.024,8);
 return batch(g);
}
const localX=worldX=>worldX+64;
function shoulderMesh(){
 const p=[],col=[], ix=[],c=new T.Color(), n=53,k=52;
 const low=new T.Color('#666650'), high=new T.Color('#85745f');
 for(let i=0;i<n;i++)for(let j=0;j<k;j++){
  const x=64+i*1.43,z=(j-(k-1)*.5)*1.18;
  const height=eastVergeHeight(z,64-x);
  p.push(x,height-.078,z);
  c.copy(low).lerp(high,seed(j*14+i*83)*.73+.13*Math.sin(j*.44));col.push(c.r,c.g,c.b);
  if(i&&j){const a=i*k+j;ix.push(a-k-1,a-k,a,a-k-1,a,a-1);}
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(ix);geo.computeVertexNormals();
 const o=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.94}));o.receiveShadow=true;return o;
}
function nameSign(){
 const c=document.createElement('canvas');c.width=640;c.height=160;
 const g=c.getContext('2d');g.fillStyle='#233230';g.fillRect(0,0,640,160);
 g.strokeStyle='#b58b5a';g.lineWidth=4;g.strokeRect(13,12,614,136);
 g.font='700 80px Georgia';g.textBaseline='middle';g.textAlign='center';g.fillStyle='#e7c797';
 g.fillText('EAST GATE',320,82,568);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
 const o=new T.Mesh(new T.PlaneGeometry(4.42,1.104),new T.MeshStandardMaterial({map:t,roughness:.79}));
 o.rotation.y=-Math.PI/2;
 return o;
}
export async function buildEast({scene,floor,tile,pavers,loader,instance,pine}){
 const names=['east-gate-central-span','wsc-module-005-east-gate-tower','wsc-arch-002-industrial-wall-bay','wsc-module-003-seam-gate-post',
   'wsc-module-031-x-braced-seam-gate','wsc-prop-016-town-banner','wsc-prop-014-planter-bed'];
 const [span,tower,bay,post,leaf,banner,planter]=await Promise.all(names.map(n=>loader.loadAsync('../../public/assets/wildshard-art/'+n+'.glb').then(v=>v.scene)));
 const obstacles=[],rotx=Math.PI/2;
 function add(src,x,y,z,yaw,scale,test=true){
  const o=src.clone(true);o.position.set(localX(x),y,z);o.rotation.y=yaw;
  if(typeof scale==='number')o.scale.setScalar(scale);else o.scale.set(...scale);
  o.traverse(r=>{if(r.isMesh){r.castShadow=true;r.receiveShadow=true;}});
  scene.add(o);if(test)obstacles.push(o);return o;
 }
 const lintel=add(span,-8,6.245,0,rotx,[1.78,.236,.67]);
 for(const s of [-1,1]){
  add(tower,-8,0,s*7.84,rotx,[.94,7.19/5.275,.65]);
  add(post,0,0,s*6.73,rotx,1);
  add(leaf,1.42,0,s*6.73,s<0?0:Math.PI,1);
  add(banner,-9.75,2.13,s*8.36,-rotx,.74,false);
  add(planter,-12.2,.058,s*8.10,rotx,.84);
 }
 const sign=nameSign();sign.position.set(localX(-9.55),7.02,0);scene.add(sign);
 obstacles.push(...instance(bay,[-1,1].flatMap(s=>Array.from({length:6},(_,j)=>[64,0,s*(8.12+j*3.595),rotx]))));
 obstacles.push(...instance(gateLamp(),[-1,1].flatMap(s=>[[-15,.059,s*5.04],[-10.5,.059,s*5.25],[-3.1,.056,s*5.21],[5.8,.02,s*5.19]].map(([x,y,z])=>[localX(x),y,z,0]))));
 instance(pine,[-1,1].flatMap(s=>Array.from({length:23},(_,j)=>{
  const x=67+seed(j*23+s*977)*62,z=s*(7+seed(j*33+s*131)*28);
  return [x,eastVergeHeight(z,64-x)-.078,z,seed(j*4+s)*6.28,.83+seed(j+s*81)*.86];
 })),false);
 scene.add(shoulderMesh());
 // The archived 8 m forelane starts at the plaza edge. Scale and
 // dimensions east of this lane are local art, not native placement.
 const gravel=mat('#766d58',.95), ash=mat('#8c8065',.96);
 for(const s of [-1,1]){
  // Fill and dress the masonry shoulders, including beneath both tower feet.
  tile(floor,gravel,56,-.177,s*15.44,16,.302,19);
  for(let i=0;i<14;i++)for(let j=0;j<12;j++){
   const x=48.57+i*1.142,z=s*(6.07+j*1.53+.73);
   tile(floor,(i+j)%3?ash:gravel,x,-.057,z,1.128,.082,1.49);
  }
  tile(floor,pavers[2],55.96,.018,s*6.10,15.95,.063,.34);
 }
 tile(floor,pavers[3],56,-.144,0,16,.30,12);
 for(let i=0;i<16;i++)for(let j=0;j<11;j++){
  const x=48.5+i,z=j-5;
  tile(floor,pavers[(i*11+j*7)%8],x,.005,z,.98,.09,.977);
 }
 tile(floor,graphite,99,-.10,0,70,.22,12);
 const dressing=new T.Group(), chalk=mat('#978463',.95);
 for(let i=0;i<13;i++){
  const x=65.3+i*4.9;
  tile(dressing,chalk,x,.011,.07,1.9,.006,.08);
  for(const s of [-1,1]){
    tile(dressing,slate,x,.015,s*5.82,4.7,.016,.27);
  }
 }
 scene.add(batch(dressing));
 lintel.updateWorldMatrix(true,true);
 const b=new T.Box3().setFromObject(lintel,true);
 return {obstacles,gateSpanMinY:b.min.y,gateOrigin:[-8,6.245,0]};
}
