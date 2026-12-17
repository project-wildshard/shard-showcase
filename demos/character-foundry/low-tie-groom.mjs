import * as T from 'three';

const random=n=>{const v=Math.sin(n*91.313+8.37)*43587.67;return v-Math.floor(v);};
const V=(x,y,z)=>new T.Vector3(x,y,z);

// The taper moves after the head and body; the wrapped root stays
// fixed. Depth never travels towards the neck or a raised coat.
export function tiedTailFlex(phase,walk,t){
 const w=t*t*(3-2*t),a=walk?1:.28;
 const drift=a*(.016*Math.sin(phase-.49)+.0044*Math.sin(2*phase-.83));
 const bounce=a*(.0067*Math.cos(phase*2-.61)+.0014*Math.sin(3*phase-.35));
 const away=a*.007*(.5+.5*Math.sin(phase-.83));
 return [drift*w,bounce*w,-away*w];
}

// Sweep the skull-fitted roots down behind the ears into a low tie.
// The tapering tail is two interleaved locks that follow the head, not
// a rigid oblong cap or a high knot moved down.
export function addLowTie(parent,base,scalp){
 const mat=base.clone();mat.vertexColors=true;mat.roughness=.66;
 mat.customProgramCacheKey=()=>'foundry-low-tied-locks-v1';
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 tieUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntieUV=uv;');
  shader.fragmentShader='varying vec2 tieUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float filament=tieUV.x*30.+.31*sin(tieUV.y*15.)+.17*sin(tieUV.y*51.);
   float fiber=.5+.5*cos(filament*6.283185);
   diffuseColor.rgb*=.86+.24*mix(.5,fiber,1.-smoothstep(.24,1.44,fwidth(filament)));
  `);
 };
 const P=scalp.attributes.position,N=scalp.attributes.normal,pts=[],faces=[],uv=[],tones=[];
 const scalpPoint=(u,v,offset)=>{
  const x=((u%1+1)%1)*64,y=T.MathUtils.clamp(v,0,.9999)*40,i=Math.floor(x),j=Math.floor(y),a=j*65+i;
  const blend=attr=>new T.Vector3().fromBufferAttribute(attr,a).lerp(new T.Vector3().fromBufferAttribute(attr,a+1),x-i)
   .lerp(new T.Vector3().fromBufferAttribute(attr,a+65).lerp(new T.Vector3().fromBufferAttribute(attr,a+66),x-i),y-j);
  return blend(P).addScaledVector(blend(N).normalize(),offset);
 };
 const tie=scalpPoint(.503,.15,.011).add(V(.014,-.007,-.014));
 const bundle=(points,radius,sides,count,aspect,key)=>{
  const c=new T.CatmullRomCurve3(points),frame=c.computeFrenetFrames(count,false),base=pts.length/3,dye=.75+.28*random(key+31);
  for(let i=0;i<=count;i++){
   const t=i/count,C=c.getPointAt(t),taper=(.27+.73*Math.sin(Math.PI*t)**.64)*(1-.71*t**6);
   for(let j=0;j<=sides;j++){
    const u=j/sides,a=u*Math.PI*2,r=radius*taper*(1+.083*Math.sin(7*a+t*9+key));
    const p=C.clone().addScaledVector(frame.normals[i],r*Math.cos(a)).addScaledVector(frame.binormals[i],r*aspect*Math.sin(a));
    pts.push(...p.toArray());uv.push(u,t);
    const tone=dye*(.87+.17*Math.cos(a)**2);tones.push(tone,tone,tone);
    if(i<count&&j<sides){const k=base+i*(sides+1)+j,l=k+sides+1;faces.push(k,k+1,l,l,k+1,l+1);}
   }
  }
 };
 for(let i=0;i<52;i++){
  const u=(i+.39)/52,root=.084+.37*random(i+407),front=Math.cos(u*2*Math.PI);
  const route=[];
  for(let k=0;k<=9;k++){
   const t=k/9,blend=t*t*(3-2*t),posU=u+(.5-u)*blend;
   const posV=root*(1-t)+.154*t+.063*Math.sin(Math.PI*t)*Math.max(0,front);
   const p=scalpPoint(posU,posV,.0012+.0021*Math.sin(Math.PI*t));
   if(t>.72)p.lerp(tie,(t-.72)/.28);
   route.push(p);
  }
  bundle(route,.00145+.0011*random(i),7,25,.42,i);
 }
 const tailStart=pts.length/3;
 for(let k=0;k<22;k++){
  const key=k*2.13,a=k*Math.PI*2/22,long=.074+.083*random(key+900),bend=.018*Math.sin(a);
  const offset=V(.010*Math.cos(a),.008*Math.sin(a),.006*Math.cos(a*2));
  bundle([tie.clone().add(offset),tie.clone().add(V(.017+bend,-.020,-.030)).addScaledVector(offset,1.48),
   tie.clone().add(V(-.003+bend,-long*.62,-.041)).addScaledVector(offset,1.37),
   tie.clone().add(V(-.028+.014*random(key+22)+bend,-long,-.057-.013*random(key+23)))],
   .0039+.0024*random(key+7),9,32,.70,key);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(tones,3)).setIndex(faces);
 g.computeVertexNormals();const hair=new T.Mesh(g,mat);hair.name='low tied directional locks';hair.castShadow=true;parent.add(hair);
 const ring=new T.Mesh(new T.TorusGeometry(.0102,.0017,8,29),new T.MeshStandardMaterial({color:0x67553d,roughness:.84}));
 ring.position.copy(tie);ring.rotation.set(.74,.10,.13);parent.add(ring);
 const attr=g.getAttribute('position'),rest=Float32Array.from(attr.array);
 const normal=g.getAttribute('normal'),baseNormal=Float32Array.from(normal.array);
 g.computeBoundingSphere();g.boundingSphere.radius+=.027;
 let last=Infinity,oldWalk=null;
 parent.userData.fitGroom=(phase,walk)=>{
  if(Math.abs(phase-last)<.018&&walk===oldWalk)return;
  last=phase;oldWalk=walk;
  const row=Array.from({length:33},(_,i)=>tiedTailFlex(phase,walk,i/32));
  for(let j=tailStart;j<attr.count;j++){
   const i=j*3,k=Math.floor((j-tailStart)/10)%33;
   const [x,y,z]=row[k];
   attr.array[i]=rest[i]+x;attr.array[i+1]=rest[i+1]+y;attr.array[i+2]=rest[i+2]+z;
   // Transport normals with the field's local shear. This keeps
   // highlights moving with the locks without rebuilding the scalp.
   const a=row[Math.max(0,k-1)],b=row[Math.min(32,k+1)],width=k===0||k===32?1:2;
   const gx=(b[0]-a[0])*224/width,gz=(b[2]-a[2])*224/width;
   const nx=baseNormal[i],ny=baseNormal[i+1]+gx*baseNormal[i]+gz*baseNormal[i+2],nz=baseNormal[i+2];
   const unit=1/Math.max(1e-8,Math.hypot(nx,ny,nz));
   normal.setXYZ(j,nx*unit,ny*unit,nz*unit);
  }
  attr.needsUpdate=true;normal.needsUpdate=true;
 };
 return hair;
}
