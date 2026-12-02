import * as T from 'three';
import {batch,box,mat,mesh,rod,seed,extrude} from '../bracken-deck/kit.mjs';
const metal=mat('#435258',.81,.44),rib=mat('#2e383b',.71,.54),rust=mat('#926447',.73,.39);
const sand=mat('#81745e',.97),oxide=mat('#627771',.77,.43),brass=mat('#96734b',.67,.57);
const coppers=['#827d59','#7b7254','#8c7959','#697a69','#9c7e56','#6e7762'].map(c=>mat(c,.78,.52));
const amber=mat('#c98748',.50,.18);
amber.emissive.set('#f1a349');amber.emissiveIntensity=.42;
const glass=mat('#75a49c',.39,.23);glass.emissive.set('#66c3b6');glass.emissiveIntensity=.30;
const grip=mat('#7c633a',.8,.24);
function folded(x,z){
 // The east bay rides higher; plan curve eases the silhouette down at both tips.
 return 4.38+.39*Math.sin((x+7.25)*Math.PI/14.5)+.061*(x+7.1)+.20*Math.cos(z*.58);
}
function skin(m,x0,x1,z0,z1,fn,thick){
 const p=[],ix=[];
 const path=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
 for(const d of [0,-thick])for(const [x,z] of path)p.push(x,fn(x,z)+d,z);
 ix.push(0,3,2,0,2,1,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();
 const o=new T.Mesh(g.toNonIndexed(),m);o.geometry.computeVertexNormals();return o;
}
export function canopy(){
 const g=new T.Group();g.name='WSC-MODULE-087 Switchglass split copper canopy';
 const zig=(x,z)=>folded(x,z)+(z<-0.75?.57:0);
 for(const z of [-3.23,2.82])for(const x of [-5.98,-2.22,2.3,5.98]){
  box(g,sand,x,.202,z,.66,.404,.67);
  box(g,brass,x,.421,z,.49,.073,.49);
  const y=z<0?folded(x,z)+.50:folded(x,z)-.055;
  rod(g,rib,[x,.42,z],[x-.15,y,z],.164,.129,8);
  for(const h of [.65,1.23,3.25]){
   box(g,h===3.25?oxide:metal,x-.05,h,z,.365,.102,.366);
   for(const f of [-1,1]){
    rod(g,brass,[x+f*.17,h,z],[x+f*.203,h,z],.024,.020,8);
   }
  }
  for(const n of [-1,1]){
   rod(g,rust,[x-.046,y-.91,z],[x+n*.89-.15,y-.10,z],.073,.055,9);
   rod(g,metal,[x-.125,y-.52,z],[x-.125,y-.09,z+n*.67],.053,.049,8);
  }
 }
 for(let i=0;i<41;i++){
  const x0=-7.25+i*.354,x1=x0+.353;const m=coppers[(i*30+Math.floor(seed(i*74)*15))%6];
  for(const [z0,z1] of [[-4.38,-2.5],[-2.5,-.76],[-.75,1.65],[1.65,3.62]]){
   const t=(x,z)=>folded(x,z)+(z1<=-.76?.57:0)+(z<-4?.05:0);
   g.add(skin(m,x0,x1,z0,z1,t,.085));
   if(i%2===0)rod(g,oxide,[x0,t(x0,z0)+.003,z0],[x0,t(x0,z1)+.003,z1],.023,.021,6);
  }
  const z=-.756,yy=folded(x0,z),v=folded(x1,z);
  const pane=box(g,i%5===0?amber:glass,(x0+x1)*.5,(v+yy)*.5+.256,z,.351,.368,.071);
  pane.rotation.z=Math.atan2(v-yy,.354);
  box(g,metal,x0,yy+.252,z,.043,.435,.113);
  if(i%6===0)for(const z of [-4.373,3.607]){
   const y=zig(x0,z);
   rod(g,brass,[x0,y-.01,z],[x0,y+.04,z],.044,.025,8);
  }
 }
 for(const side of [-1,1]){
  const z=side<0?-4.38:3.62;
  for(let i=1;i<=20;i++){
   const dx=14.5/20,a=-7.25+(i-1)*dx,b=a+dx;
   rod(g,metal,[a,zig(a,z)-.075,z],[b,zig(b,z)-.075,z],.060,.054,9);
  }
 }
 for(const x of [-5.96,5.96])for(const z of [-3.11,2.71]){
  const h=zig(x,z)-.34;
  rod(g,rib,[x,h+.26,z],[x,h,z],.076,.058,8);
  const c=box(g,amber,x,h-.10,z,.35,.20,.35);c.rotation.y=Math.PI*.246;
  box(g,rib,x,h-.219,z,.324,.075,.321);
 }
 return batch(g);
}
function signCanvas(flip){
 const c=document.createElement('canvas');c.width=512;c.height=256;const ctx=c.getContext('2d');
 ctx.fillStyle=flip?'#5f432e':'#264448';ctx.fillRect(0,0,512,256);
 ctx.strokeStyle=flip?'#d6a768':'#9bb9a1';ctx.lineWidth=6;ctx.strokeRect(17,17,478,222);
 ctx.fillStyle='#efdbb6';ctx.textAlign='center';ctx.font='bold 53px Arial';ctx.fillText(flip?'TITAN ROAD':'C1 LOADING',256,104);
 ctx.font='bold 24px Arial';ctx.fillText(flip?'EAST CUT':'WEST CUT',256,150);
 const q=flip?-1:1; // Looking south from the approach: east projects to screen-left.
 ctx.beginPath();ctx.moveTo(256+q*71,195);ctx.lineTo(256+q*26,169);ctx.lineTo(256+q*26,183);ctx.lineTo(256-q*63,183);ctx.lineTo(256-q*63,207);ctx.lineTo(256+q*26,207);ctx.lineTo(256+q*26,221);ctx.closePath();ctx.fill();
 for(let i=0;i<1100;i++){
  const x=seed(i*57+19)*512,y=seed(i*149+73)*256,d=seed(i*41);
  ctx.globalAlpha=.05+d*.18;ctx.fillStyle=i%2?'#ddc7a4':'#252c24';ctx.fillRect(x,y,.4+d*3.2,.51+d*.93);
 }
 const t=new T.CanvasTexture(c);t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,roughness:.59,metalness:.08});
}
export function wayfinder(){
 const g=new T.Group();g.name='WSC-PROP-142 Gauntlet split-lane wayfinder';
 const shape=[[-.87,-.28],[.87,-.28],[1.01,-.12],[1.01,.12],[.87,.28],[-.87,.28],[-1.01,.12],[-1.01,-.12]];
 for(const s of [-1,1]){
  const x=s*1.03;
  box(g,sand,x,.105,0,.56,.21,.64);box(g,grip,x,.224,0,.42,.076,.46);
  box(g,rib,x,1.112,0,.146,1.75,.168);
  const k=extrude(g,metal,shape,.10,.028);k.position.set(x,1.845,-.067);
  const plaque=mesh(g,new T.PlaneGeometry(1.79,.497),signCanvas(s>0),x,1.845,-.097);plaque.rotation.y=Math.PI;
  for(const k of [-.923,.923])for(const h of [1.652,2.032])rod(g,brass,[x+k,h,-.061],[x+k,h,-.115],.026,.020,7);
  box(g,s>0?amber:glass,x,2.157,0,1.29,.047,.086);
 }
 return batch(g);
}
