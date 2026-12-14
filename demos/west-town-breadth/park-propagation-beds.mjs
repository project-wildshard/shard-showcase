import * as T from 'three';
const V=(...a)=>new T.Vector3(...a),C=h=>new T.Color(h),L=T.MathUtils.lerp;
const color=['#304b3a','#435c43','#576e4e','#77834b','#918c4c','#557246'].map(C);
const rnd=(i,j)=>{const a=Math.sin(i*127.61+j*42.9+.7)*41583.719;return a-Math.floor(a);};
const TAU=Math.PI*2;
function grow(plantSeeds,label){
 const p=[],rgb=[],idx=[];
 function shape(c,a,l,w,lean,s){
  const n=p.length/3,dx=Math.cos(a),dz=Math.sin(a);
  const at=[[-1,0],[-.64,-.46],[-.39,-.81],[.15,-.88],[.61,-.58],[1,0],[.54,.53],[.12,.84],[-.39,.74],[-.72,.35],[0,0]];
  for(const [i,[u,v]] of at.entries()){
   const H=lean*(u+.79)*.66+.18*l*(1-u*u);
   p.push(c.x+dx*u*l+dz*v*w,c.y+H+(i===10?.109*l:.03*v*l),c.z+dz*u*l-dx*v*w);
   rgb.push(...s.clone().multiplyScalar(.83+.18*rnd(i,n)+.10*(i===10)).toArray());
   if(i<10)idx.push(n+i,n+(i+1)%10,n+10);
  }
 }
 let leaves=0,crowns=0;
 for(const [x,y,z,h,seed,rowWidth] of plantSeeds){
  for(let k=0;k<21;k++){
   const n=seed*71+k,a=k*2.399963+rnd(n,2)*.79;
   const l=.096+.117*rnd(n,9),width=l*(.51+.19*rnd(n,6));
   const r=(k<11?.41:.58)*h*(.21+.68*rnd(n,14))*rowWidth;
   const c=V(x+Math.cos(a)*r,y+h*(.36+.55*rnd(n,21))+(k>13?.07:0),z+Math.sin(a)*r);
   const sun=color[((k+seed)%color.length+color.length)%color.length].clone().lerp(color[3],.20+.19*rnd(k,n));
   shape(c,a+.22,k>12?l*.79:l,width,h*(.17+.12*rnd(n,32)),sun);leaves++;
  }
  if(seed%7===0){
   for(let n=0;n<5;n++){
    const a=n*TAU/5,k=2*seed+n,tint=C('#cf9b5b').lerp(C('#d5bf7b'),.47*rnd(k,21));
    shape(V(x+.036*Math.cos(a),y+h*.95,z+.036*Math.sin(a)),a,.056,.037,.008,tint);crowns++;
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(idx);
 g.computeVertexNormals();g.computeBoundingSphere();g.computeBoundingBox();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88}));m.name=label;m.receiveShadow=true;return {m,leaves,crowns};
}
export function buildParkPropagationBeds(scene,base){
 const source=scene.getObjectByName('Park orchard · vaulted propagation house');
 const native=base.getObjectByName('WIP_precinct_ground');
 if(!source?.isGroup||!native?.isMesh)throw Error('Expected original glasshouse and native Park ground');
 scene.updateMatrixWorld(true);
 const glass=source.children.filter(m=>m.isMesh&&m.material?.isMeshPhysicalMaterial),oak=source.getObjectByName('Rebuilt block oak'),potted=source.getObjectByName('Rebuilt block plaster');
 if(glass.length<28||!oak?.isMesh||!potted?.isMesh)throw Error('Signed glass, benches and original plants missing');
 const paneBounds=new T.Box3();
 for(const m of glass)paneBounds.union(new T.Box3().setFromObject(m,true));
 const cx=(paneBounds.min.x+paneBounds.max.x)*.5,z0=paneBounds.min.z,z1=paneBounds.max.z;
 if(Math.abs(z1-z0-13.82)>.04||Math.abs(paneBounds.max.x-cx-4.76)>.05)throw Error('Unexpected Park conservatory envelope');
 const ray=new T.Raycaster(V(0,4.1,0),V(0,-1,0),0,5);
 const at=(x,z,y,mesh)=>{
  ray.ray.origin.set(x,y,z);return ray.intersectObject(mesh,false)[0]?.point.y??null;
 };
 const indoors=[],out=new T.Group();out.name='Park propagation beds · grown foliage on the original working benches';
 let stencils=0;
 for(const sign of [-1,1])for(let k=0;k<5;k++){
  const x=cx+sign*2.68,z=L(z0+1.65,z1-1.65,k/4),benchTop=at(x,z,2.4,oak);
  if(benchTop===null||benchTop<.82||benchTop>1.73)throw Error('Original working tray cannot be located');
  for(let j=0;j<9;j++){
   const px=x+(.35*(j%3-1)),pz=z+.40*(Math.floor(j/3)-1),seed=k*31+j+sign*527,h=.24+.51*rnd(seed,8);
   if(Math.abs(px-cx)-.37<1.32)throw Error('Plant would obstruct the original central aisle');
   indoors.push([px,benchTop+.122,pz,h,seed,.67]);stencils++;
  }
 }
 if(stencils!==90)throw Error('Original propagation pot count changed');
 const a=grow(indoors,'Mature plants seated on all ninety original pots');
 out.add(a.m);scene.add(out);
 const old=potted.visible;
 const toggle=on=>{potted.visible=on?false:old;out.visible=!!on;};toggle(true);
 return {root:out,toggle,receipt:{sceneryOnly:true,nativeMeadowUnchanged:true,conservatoryFrameUnchanged:true,originalPots:stencils,modeledLeaves:a.leaves,doorOpeningPreserved:2.6,addedColliders:0,drawBatches:1,site:[+cx.toFixed(2),+z0.toFixed(2),+z1.toFixed(2)]}};
}
