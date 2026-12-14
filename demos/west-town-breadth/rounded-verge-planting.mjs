import * as T from 'three';
const names=['Low verge planting outside the gate approaches','Ground-seated bent sedges in irregular wet patches'];
const olive=['#718150','#879163','#728451','#718356','#83995c'].map(v=>new T.Color(v));
const dry=new T.Color('#b4a575');
const hash=(i,j)=>{let x=Math.imul(i+37217,1103515245)^Math.imul(j+81,20782141);x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);return ((x^(x>>>16))>>>0)/4294967296;};
function rebuild(donor,index){
 const a=donor.geometry.attributes.position;
 if(donor.geometry.index||a.count%6!==0)throw Error('Expected paired source planting faces: '+donor.name);
 const p=[],n=[],c=[],ix=[];
 for(let i=0;i<a.count;i+=6){
  const k=i/6+index*1379,x=a.getX(i),y=a.getY(i),z=a.getZ(i),head=a.getY(i+4);
  if(head<=y||a.getX(i+1)!==a.getX(i+3)||a.getZ(i+2)!==a.getZ(i+5))throw Error('Original planting layout changed');
  const scattered=(Math.sin(x*.62+Math.sin(z*.78))*.5+.5)*(Math.sin(z*.56)*.34+.66),h0=Math.min(.34,(head-y)*(.61+.53*scattered));
  const tone=olive[Math.floor(hash(k,1)*olive.length)];
  for(let j=0;j<(k%7<2?4:3);j++){
   const h=h0*(.52+.52*hash(k,j+3)),az=6.283185*(hash(k,7)+j*.381966),ux=Math.sin(az),uz=Math.cos(az),vx=uz,vz=-ux;
   const w=.0075+.0090*hash(k,j+12),lean=h*(.38+.41*hash(k,j+41)),s=.051*hash(k,j+91);
   const tx=x+ux*s,tz=z+uz*s,top=k%19<3?dry:tone;
   const o=p.length/3;
   for(let step=0;step<4;step++){
    const u=step/4;const b=lean*u*u,wy=w*Math.sin((u*.88+.12)*Math.PI),y1=y+h*Math.sin(u*Math.PI*.53),nuy=Math.sqrt(1-u*.38);
    for(const side of [-1,0,1]){
     p.push(tx+b*ux+vx*wy*side,y1+wy*(1-Math.abs(side))*.68,tz+b*uz+vz*wy*side);
     const inv=1/Math.hypot(.59,nuy);n.push((ux*.49+vx*.33*side)*inv,nuy*inv,(uz*.49+vz*.33*side)*inv);
     const f=.57+.54*u+.07*hash(k,j+81);c.push(top.r*f,top.g*f,top.b*f);
    }
   }
   const cc=1.07+.10*hash(k,32);p.push(tx+lean*ux,y+.965*h,tz+lean*uz);n.push(ux*.52,.85,uz*.52);c.push(top.r*cc,top.g*cc,top.b*cc);
   for(let m=0;m<3;m++)for(let side=0;side<2;side++){
    const v=o+m*3+side;ix.push(v,v+3,v+1,v+1,v+3,v+4);
   }
   ix.push(o+9,o+12,o+10,o+10,o+12,o+11);
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
  .setAttribute('normal',new T.Float32BufferAttribute(n,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ix);
 g.computeBoundingBox();g.computeBoundingSphere();
 // Upward custom normals give thin foliage light from both faces. The visible
 // back face would otherwise darken to black while looking across the field.
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91});
 mat.customProgramCacheKey=()=> 'wildshard-curved-verge-canopy-v1';
 mat.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n#ifdef DOUBLE_SIDED\n normal *= faceDirection;\n#endif');};
 const plant=new T.Mesh(g,mat);plant.name='Low curved foliage · '+donor.name;plant.receiveShadow=true;plant.castShadow=false;plant.matrixAutoUpdate=false;plant.matrix.copy(donor.matrix);
 return {plant,originalSeats:a.count/6,ribbons:p.length/39,triangles:ix.length/3};
}
export function buildRoundedVergePlanting(scene,base){
 const layers=names.map((name,i)=>{
  const donor=scene.getObjectByName(name);
  if(!donor?.isMesh||!donor.parent||base.getObjectByName(name))throw Error('Verge improvement needs named generated scenery: '+name);
  const pack=rebuild(donor,i);donor.parent.add(pack.plant);return {name,donor,...pack,wasVisible:donor.visible};
 });
 const toggle=on=>{for(const {donor,plant,wasVisible} of layers){plant.visible=on&&wasVisible;donor.visible=!on&&wasVisible;}};
 toggle(true);
 return {toggle,receipt:{visualOnly:true,nativeGroundUnchanged:true,nativeCollidersAdded:0,drawBatches:layers.length,layers:layers.map(({name,originalSeats,ribbons,triangles})=>({name,originalSeats,ribbons,triangles}))}};
}
