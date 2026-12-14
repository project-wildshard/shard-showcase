import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x), L=T.MathUtils.lerp,TAU=2*Math.PI;
const h=(i,j)=>{const t=Math.sin(i*72.61+j*157.231+29.832)*43315.228;return t-Math.floor(t);};
const hues=[
 ['#213b2f','#38614a','#4e7d52','#8c9d52','#a9bd67'],
 ['#3c4133','#495944','#627747','#7f8f54','#a59d64'],
 ['#3a4541','#4c6460','#588371','#78a388','#a7c2a0'],
].map(a=>a.map(C));
function bank(){
 const xyz=[],rgb=[],ix=[],bend=[];
 return {p(v,c,w=0){const i=xyz.length/3;xyz.push(...v.toArray());rgb.push(...c.toArray());bend.push(w);return i;},
  tr(a,b,c){ix.push(a,b,c);},
  build(m){const b=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3))
    .setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setAttribute('windMask',new T.Float32BufferAttribute(bend,1)).setIndex(ix);
   b.computeVertexNormals();b.computeBoundingSphere();const o=new T.Mesh(b,m);o.receiveShadow=true;return o;},
 };
}
function blade(m,p,dir,size,w,arch,col,mask){
 const a=V(-dir.z,0,dir.x).normalize(),ids=[];
 for(let j=0;j<=8;j++){
  const t=j/8,stem=p.clone().addScaledVector(dir,size*t).add(V(0,size*(arch*Math.sin(t*Math.PI*.87)-.21*t*t),0));
  const width=w*(.05+.95*Math.sin(Math.PI*t)**.74)*(1.+.07*Math.sin(16.*Math.PI*t));
  const ridge=stem.clone().add(V(0,.24*width,0)),left=stem.clone().addScaledVector(a,width).add(V(0,-.225*width,0));
  const right=stem.clone().addScaledVector(a,-width*.87).add(V(0,-.21*width,0));
  ids.push([m.p(left,col.clone().multiplyScalar(.82+.16*t),mask*t),m.p(ridge,col.clone().multiplyScalar(1.05+.12*t),mask*t),m.p(right,col.clone().multiplyScalar(.92+.14*t),mask*t)]);
  if(j)for(let k=0;k<2;k++){
   m.tr(ids[j-1][k],ids[j][k],ids[j-1][k+1]);
   m.tr(ids[j][k],ids[j][k+1],ids[j-1][k+1]);
  }
 }
}
function stem(m,a,b,r,shade){
 const direction=b.clone().sub(a).normalize(),side=V(-direction.z,0,direction.x);
 if(side.lengthSq()<.01)side.set(1,0,0);
 side.normalize();const n=direction.clone().cross(side).normalize(),rings=[];
 for(const [j,p] of [a,b].entries())rings.push(Array.from({length:6},(_,k)=>{
  const t=k/6*TAU,h=r*(j?.47:1);
  return m.p(p.clone().addScaledVector(side,h*Math.cos(t)).addScaledVector(n,h*Math.sin(t)),shade.clone().multiplyScalar(.83+(k%3)*.09));
 }));
 for(let k=0;k<6;k++){const j=(k+1)%6;m.tr(rings[0][k],rings[0][j],rings[1][k]);m.tr(rings[1][k],rings[0][j],rings[1][j]);}
}
export function growParkGlasshouseNursery(scene,base,floorY){
 const house=scene.getObjectByName('Park orchard · vaulted propagation house'),native=base.getObjectByName('WIP_precinct_ground');
 if(!house?.isGroup||!native?.isMesh)throw Error('Expected the signed Park propagation house');
 scene.updateMatrixWorld(true);
 const glass=house.children.filter(o=>o.isMesh&&o.material?.isMeshPhysicalMaterial),b=new T.Box3();
 const basic=house.getObjectByName('Rebuilt block plaster');
 for(const p of glass)b.union(new T.Box3().setFromObject(p,true));
 const cx=(b.min.x+b.max.x)/2,z0=b.min.z,z1=b.max.z;
 if(glass.length!==29||!basic?.isMesh||Math.abs(cx+128.6)>.014||Math.abs(z0-94.2)>.014||Math.abs(z1-z0-13.82)>.036)
  throw Error('Glasshouse bay or existing seed leaves were replaced');
 const e=[...Array(7).keys()].flatMap(k=>[...Array(9).keys()].map(j=>floorY(cx+L(-5.31,5.31,k/6),z0+L(-.35,14.17,j/8))));
 if(e.some(q=>!Number.isFinite(q)||q<-.19||q>.44))throw Error('Original nursery footing is incomplete');
 const sill=Math.max(...e)+.33,plant=bank(),support=bank(),terrain=native.geometry,shell=glass.map(o=>o.geometry),seats=[];
 const wood=C('#604b36'),ribs=C('#63593b'),time={value:0};
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.78,side:T.DoubleSide});
 material.customProgramCacheKey=()=> 'park-nursery-swept-leaves-v1';
 material.onBeforeCompile=s=>{
  s.uniforms.nurseryTime=time;
  const k='#include <begin_vertex>';
  s.vertexShader='attribute float windMask;uniform float nurseryTime;\n'+s.vertexShader.replace(k,k+`
   float v=sin(position.z*2.58+position.x*.88+nurseryTime*2.23)*.54+sin(position.z*4.62-nurseryTime*3.13)*.18;
   transformed.x+=v*.066*windMask;
   transformed.z+=cos(position.x*5.2+nurseryTime*1.92)*.034*windMask;
  `);
  s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.024;');
 };
 let leaves=0,trees=0,short=0,rootClearance=Infinity;
 for(const side of [-1,1])for(let k=0;k<5;k++){
  const x=cx+side*2.68,z=L(z0+1.65,z1-1.65,k/4),a= floorY(x,z);
  const y=Math.max(sill,a+.30)+.58;seats.push([x,y,z]);
  for(let j=0;j<9;j++){
   const i=(side===1?256:0)+k*39+j,px=x+(j%3-1)*.35,zz=z+(Math.floor(j/3)-1)*.40,origin=V(px,y+.221,zz),mode=(k*3+j+side+4)%3;
   const palette=hues[mode];
   const tall=(k===1||k===3)&&j%3===1||j===4&&k===2;
   if(tall){
    const length=L(.76,1.43,h(i,37)),mid=origin.clone().add(V(.054*side,length*.58,.034)),top=origin.clone().add(V(.13*side,length,.062));
    stem(support,origin,mid,.024,wood);stem(support,mid,top,.016,ribs);
    for(let l=0;l<16;l++){
     const u=.14+.86*l/15,angle=i*.78+l*2.399963,dir=V(Math.cos(angle),.06,Math.sin(angle)).normalize();
     const root=origin.clone().lerp(top,u),span=(.27+.30*h(i,l+45))*(1.03-u*.35);
     rootClearance=Math.min(rootClearance,Math.abs(root.x-cx)-span-.067);
     blade(plant,root,dir,span,span*(mode===2?.21:.31),.17+.25*h(i,l+87),palette[(i+l)%5],u*.94);
     leaves++;
    }
    trees++;
   }else{
    const count=6+(i%5),size=.21+.15*h(i,76);
    for(let l=0;l<count;l++){
     const theta=TAU*l/count+h(i,l)*.7,dir=V(Math.cos(theta),0,Math.sin(theta));
     rootClearance=Math.min(rootClearance,Math.abs(px-cx)-size-.067);
     blade(plant,origin,dir,size*(.69+.48*h(i,l+25)),.058+.033*h(i,l+73),.28+.53*h(i,l+12),palette[(l+i)%5],.6);
     leaves++;
    }
    short++;
   }
  }
 }
 const container=new T.Group();container.name='Park glasshouse · living nursery canopies in the ten original bays';
 const h0=plant.build(material);h0.name='Climbing citrus, dark hellebores and long silver leaves';h0.castShadow=true;
 const t=support.build(new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide}));t.name='Tapered nursery stems seated in original pots';t.castShadow=true;
 container.add(h0,t);scene.add(container);
 const previousVisibility=basic.visible;
 function toggle(on){
  if(native.geometry!==terrain||glass.some((o,i)=>o.geometry!==shell[i]))throw Error('The signed enclosure or floor changed');
  basic.visible=on?false:previousVisibility;container.visible=!!on;
 }
 function at(seconds){
  if(!Number.isFinite(seconds))throw Error('Nursery animation position must be finite');
  time.value=seconds;
 }
 if(rootClearance<1.33||seats.length!==10||leaves<725)throw Error('Nursery graduates must match the pots and keep the clear aisle '+[rootClearance,leaves]);
 toggle(true);
 return {toggle,at,root:container,receipt:{originalGlassPatches:glass.length,originalTables:seats.length,originalPots:short+trees,
  sculptedLeafBlades:leaves,tallCitrusCanopies:trees,shortCanopies:short,minHalfAisleMeters:+rootClearance.toFixed(2),
  proceduralFoliageMotion:true,sourceGroundUnchanged:true,addedDraws:2,addedColliders:0}};
}
