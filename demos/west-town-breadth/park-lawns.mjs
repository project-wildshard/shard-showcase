import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(...p)=>new T.Vector3(...p);
const wave=k=>{const a=Math.sin(k*79.177+.566)*19551.49;return a-Math.floor(a);};
// Preserve the existing north/south center run and established Range
// board near (-86,79.47). Pockets are outside the old clipped planter line.
const beds=[
 {name:'West orchard inlet',x:-105.3,z:74.55,rx:4.05,rz:3.65,rate:0,seed:17,trees:[[-105.75,75.1,4.19]]},
 {name:'West windbreak',x:-106.65,z:87.5,rx:5.5,rz:4.03,rate:0,seed:47,trees:[[-110.28,87.43,4.60],[-104.49,88.51,5.19]]},
 {name:'East entry garden',x:-83.39,z:69.4,rx:4.44,rz:2.53,rate:1,seed:177,trees:[[-82.3,69.6,3.7]]},
 {name:'Range-side rest garden',x:-82.53,z:89.01,rx:5.32,rz:3.75,rate:1,seed:291,trees:[[-83.7,90.25,4.66],[-79.7,88.25,4.05]]},
];
const color=[
 ['#4b6348','#687f47','#768659','#849157','#8c915b','#627346'],
 ['#697a47','#897c44','#9b8a4b','#708650','#878e51','#a18c52']
].map(xs=>xs.map(x=>new T.Color(x)));
const stone=new T.Color('#8a8572'),soilColor=new T.Color('#66604a'),bark=new T.Color('#665640');
export function landscapeParkLawns({scene,floorY,renewBeds=null}){
 const rock=[],wood=[],soils=[],leafPos=[],leafClr=[],receipt=[];
 const shade=(g,c)=>{
  const q=g.index?g.toNonIndexed():g;if(q!==g)g.dispose();
  const a=new Float32Array(q.attributes.position.count*3);
  for(let i=0;i<a.length;i+=3)a.set(c.toArray(),i);
  q.setAttribute('color',new T.BufferAttribute(a,3));return q;
 };
 const tri=(c,...pts)=>{for(const p of pts){leafPos.push(...p.toArray());leafClr.push(...c.toArray());}};
 const geomBranch=(a,b,w,tw,k)=>{
  const dir=b.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.clone().normalize());
  wood.push(shade(new T.CylinderGeometry(tw,w,dir.length()+.02,7).applyQuaternion(q).translate(...a.clone().lerp(b,.5).toArray()),bark.clone().multiplyScalar(.78+.40*wave(k))));
 };
 const leaf=(c,x,y,z,wide,long,ang,n,k)=>{
  const d=V(Math.sin(ang)*long,.18*long*Math.sin(k),Math.cos(ang)*long),w=V(Math.cos(ang)*wide,.12*wide,-Math.sin(ang)*wide),v=V(x,y,z);
  const f=v.clone().add(V(.025,n,0));
  const a=v.clone().sub(d),b=v.clone().add(w),h=v.clone().add(d),e=v.clone().sub(w);
  tri(c,a,b,f,b,h,f);tri(c.clone().multiplyScalar(.86),h,e,f,e,a,f);
 };
 const safe=(x,z)=>{
  const y=floorY(x,z);
  if(y===null||y<-.09||y>.18||Math.abs(x+95)<5.9||(x+86)**2+(z-79.47)**2<11.56)return null;
  return y;
 };
 for(const p of beds){
  const painted=[],live=[];let edgeStones=0;
  const renew=renewBeds?.has(p.name);
  for(let i=0;i<36;i++){
   const k=i+p.seed*7,angle=i*Math.PI*2/36,w=.94+.055*Math.sin(angle*3+p.seed)+.04*wave(k);
   const x=p.x+p.rx*w*Math.cos(angle),z=p.z+p.rz*w*Math.sin(angle),y=safe(x,z);
   if(y===null)continue;
   painted.push([x,y,z]);
   if(renew&&![2,3,14,24,25,32].includes(i))continue;
   const g=new T.IcosahedronGeometry(1,1)
    .scale(.29+.24*wave(k+18),.115+.065*wave(k+12),.23+.16*wave(k+27)).rotateY(angle).translate(x,y+.047,z);
   rock.push(shade(g,stone.clone().multiplyScalar(.79+.34*wave(k+26))));edgeStones++;
  }
  if(painted.length!==36)throw Error('Planted shoulder needs continuous original ground: '+p.name);
  const pts=[],tints=[],edges=[];
  const add=(x,y,z,s)=>{
   pts.push(x,y,z);const q=soilColor.clone().multiplyScalar(s);tints.push(...q.toArray());
  };
  const y=safe(p.x,p.z);if(y===null)throw Error('Garden centre unsupported');
  add(p.x,y+.021,p.z,.88);
  for(let j=1;j<=4;j++)for(let i=0;i<36;i++){
   const [x,_,z]=painted[i],u=T.MathUtils.lerp(p.x,x,j/4),v=T.MathUtils.lerp(p.z,z,j/4),h=safe(u,v);
   if(h===null)throw Error('Interior garden patch unsupported');
   add(u,h+.021,v,.79+.27*wave(i*41+j*139+p.seed));
   const k=1+(j-1)*36+i,l=1+(j-1)*36+(i+1)%36;
   if(j===1)edges.push(0,l,k);else edges.push(k-36,l-36,k,l-36,l,k);
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)).setAttribute('color',new T.Float32BufferAttribute(tints,3)).setIndex(edges);
  g.computeVertexNormals();soils.push(g.toNonIndexed());g.dispose();
  for(const [x,z,h] of (renew?[]:p.trees)){
   const yy=safe(x,z);if(yy===null||Math.abs(x+95)-h*.55<5.1)throw Error('Tree crown obstructs the established centre run');
   const id=p.seed*431+x*5.3+z*13.6,root=V(x,yy,z);
   const elbow=V(x-.20+h*.06,yy+h*.37,z+.16),fork=V(x+.11,yy+h*.68,z-.15);
   geomBranch(root,elbow,h*.039,h*.028,id);geomBranch(elbow,fork,h*.028,h*.017,id+1);
   for(let j=0;j<11;j++){
    const k=id*19+37*j,a=j*2.39996+.12*wave(k),extent=h*(.17+.31*wave(k+3)),
      end=V(fork.x+extent*Math.cos(a),yy+h*(.71+.28*wave(k+7)),fork.z+extent*Math.sin(a));
    geomBranch(elbow.clone().lerp(fork,.17+.07*j),end,h*.010,h*.008,k+11);
    for(let v=0;v<48;v++){
     const q=k*41+67*v,r=h*.144*Math.sqrt(wave(q)),a2=v*2.39996;
     const c=color[p.rate][Math.floor(wave(q+13)*6)];
     leaf(c,end.x+r*Math.cos(a2),end.y+(wave(q+7)-.38)*h*.17,end.z+r*Math.sin(a2),h*(.045+.024*wave(q+3)),h*(.073+.031*wave(q+5)),6.283*wave(q+9),.042,q);
    }
   }
   live.push({x,z,height:h,support:yy,rootOffset:Math.abs(x+95)});
  }
  for(let i=0;i<249;i++){
   const k=p.seed*313+i*157,a=wave(k)*Math.PI*2,r=.89*Math.sqrt(wave(k+11));
   const x=p.x+p.rx*r*Math.cos(a),z=p.z+p.rz*r*Math.sin(a),y=safe(x,z);
   if(y===null)continue;
   const rise=.13+.36*wave(k+2),spread=.064+.043*wave(k+5),green=color[p.rate][Math.floor(wave(k+7)*6)];
   leaf(green,x,y+rise*.56,z,spread,rise*.69,a,.059,k);
   leaf(green.clone().multiplyScalar(.84),x+.08,y+rise*.49,z+.04,spread,rise*.51,a+1.66,.031,k+4);
  }
  receipt.push({name:p.name,center:[p.x,p.z],extent:[p.rx,p.rz],edgeStones,trees:live,excludedCentreHalfWidth:5.9});
 }
 const group=new T.Group();group.name='Park orchard and rest garden shoulders';
 let triangles=0;
 const attach=(geometry,name,sides=T.FrontSide,shadow=false)=>{
  geometry.computeVertexNormals();
  const m=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,side:sides,roughness:.97}));m.name=name;
  m.receiveShadow=true;m.castShadow=shadow;triangles+=geometry.attributes.position.count/3;group.add(m);
 };
 for(const [geos,name,shadow,side] of [[soils,'Dark supported soil beds',false,T.DoubleSide],[rock,'Dressed orchard bed stones',true,T.FrontSide],[wood,'Curved orchard boughs',true,T.FrontSide]]){
  const g=mergeGeometries(geos);geos.forEach(a=>a.dispose());if(!g)throw Error('Could not batch '+name);
  attach(g,name,side,shadow);
 }
 const lg=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(leafPos,3)).setAttribute('color',new T.Float32BufferAttribute(leafClr,3));
 attach(lg,'Orchard leaves and garden understory',T.DoubleSide,true);
 scene.add(group);
 return {pockets:receipt,triangles,addedMeshes:4,visualOnly:true};
}
