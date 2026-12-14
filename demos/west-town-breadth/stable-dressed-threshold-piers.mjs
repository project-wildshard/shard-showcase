import * as T from 'three';
const C=x=>new T.Color(x),V=(...a)=>new T.Vector3(...a);
const posts=[[-42.812,-72.08],[-29.224,-72.08]];
const R=(i,j)=>{const k=Math.sin(i*94.27+j*43.39+.15)*19334.957;return k-Math.floor(k);};
const limestone=['#8a8069','#99917c','#ac9c84','#a49a83','#9b8c77'].map(C);
function batch(){
 const P=[],Tints=[],idx=[];
 function add(points,cs,indices){
  const start=P.length/3;for(const p of points)P.push(...p.toArray());for(const c of cs)Tints.push(...c.toArray());idx.push(...indices.map(i=>i+start));
 }
 function mesh(name,roughness,metalness){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3))
   .setAttribute('color',new T.Float32BufferAttribute(Tints,3)).setIndex(idx);
  g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness,metalness}));
  m.name=name;m.castShadow=true;m.receiveShadow=true;return m;
 }
 return {add,mesh};
}
function outline(w,d){
 const t=.21;
 return [[-w+t*w,-d],[w-t*w,-d],[w,-d+t*d],[w,d-t*d],[w-t*w,d],[-w+t*w,d],[-w,d-t*d],[-w,-d+t*d]];
}
function course(batch,c,seed,x,z,y,h,w,d){
 const P=[],T=[],I=[];
 const profile=[[0,.926],[.071,1],[.93,1],[1,.913]];
 for(const [i,[t,f]] of profile.entries()){
  const a=outline(w*f,d*f);
  for(const [j,[u,v]] of a.entries()){
   const jitter=(R(seed,j)-.5)*.010;
   P.push(V(x+u,y+h*t+jitter,z+v));T.push(c.clone().multiplyScalar((i===3?1.045:i===0?.76:.87)+.19*R(seed,j+8*i)));
   if(i){const l=(j+1)%8,r=(i-1)*8,n=i*8;I.push(r+j,n+j,r+l,r+l,n+j,n+l);}
  }
 }
 for(let m=1;m<7;m++){I.push(0,m,m+1);I.push(24,25+m,24+m);}
 batch.add(P,T,I);
}
export function buildStableDressedThresholdPiers(scene,base){
 const old=scene.getObjectByName('Paddock entrance ashlar piers and aged field rails');
 if(!old?.isGroup||old.children.length!==1||old.children[0].name!=='Offset hand-set stone piers')
   throw Error('Expected the exact older visual threshold piers');
 const stock=old.children[0],geometry=stock.geometry,native=[];
 base.traverse(o=>{if(o.isMesh&&/^Paddockchute_fence_/.test(o.name))native.push([o,o.geometry]);});
 if(native.length<120)throw Error('Expected retained original rail field');
 const oldVisibility=old.visible,stone=batch(),bronze=batch(),checked=[];
 for(const [i,[x,z]] of posts.entries()){
  const offsets=[.040,.248,.419,.590,.764,.939,1.116,1.291,1.472,1.658,1.844,2.014];
  for(let j=0;j<offsets.length-1;j++){
   const t=j/(offsets.length-2),w=j===0?.495:.421-.064*t,d=j===0?.480:.415-.056*t;
   const c=limestone[(j*7+i*3)%limestone.length].clone().lerp(limestone[2],.16);
   course(stone,c,j+15*i,x+(R(i,j)-.5)*.007,z,offsets[j]+.005,
    offsets[j+1]-offsets[j]-.013,w,d);
  }
  course(stone,limestone[2],61+i,x,z,2.005,.073,.426,.417);
  course(stone,limestone[0].clone().lerp(limestone[2],.35),72+i,x,z,2.077,.082,.489,.469);
  course(stone,limestone[4],81+i,x,z,2.160,.094,.465,.441);
  course(stone,limestone[2],102+i,x,z,2.255,.090,.357,.337);
  course(bronze,C('#79715b'),27+i,x,z,2.337,.048,.259,.247);
  checked.push([x,z]);
 }
 const root=new T.Group();root.name='North Stable gate · two tapered dressed limestone piers';
 root.add(stone.mesh('Bevelled continuous octagonal limestone courses',.89,0),bronze.mesh('Weathered bronze coping inserts',.65,.25));
 scene.add(root);
 const hold=new T.Box3().setFromObject(root,true);
 for(const o of root.children){
  const p=o.geometry.attributes.position;
  for(let j=0;j<p.count;j++)if(p.getX(j)>-42&&p.getX(j)<-30)throw Error('New dressing entered original hoof track');
 }
 if(hold.min.y<0||hold.max.y>2.43)throw Error('The approved threshold headroom or edges moved');
 const toggle=on=>{
  if(stock.geometry!==geometry||native.some(([o,g])=>o.geometry!==g))throw Error('Native threshold references changed');
  old.visible=on?false:oldVisibility;root.visible=!!on;
 };
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,seatedReplacementPiers:checked,nativeFenceMeshesKept:native.length,
  preservedLaneBounds:[-42,-30],modeledCourses:32,addedColliders:0,drawBatches:2}};
}
