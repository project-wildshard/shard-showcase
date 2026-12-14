import * as T from 'three';
import {junctionApproachPoints} from './west-junction-approach-walk.mjs';

const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), TAU=2*Math.PI;
const c=h=>new T.Color(h), lerp=T.MathUtils.lerp;
function rng(i,j=0){const t=Math.sin((i+.1)*73.5131+(j+.77)*132.871)*43168.791;return t-Math.floor(t);}
const palettes=[
 ['#314835','#3c5637','#526948','#788253','#9c9a62'],
 ['#394b2e','#485c35','#637446','#858a4b','#aca45d'],
 ['#405440','#4c5c48','#626c54','#798368','#9a9a75']
].map(a=>a.map(c));
const brown=['#4c483e','#6d6250','#827458','#9b875f'].map(c);
const groundColors=['#626342','#707753','#7f8356','#8d8958','#a1956d'].map(c);

const patches=[
 // Restrained, low wind breaks on the meadow side rather than across a route.
 {id:11,start:[-237,-81.9],end:[-204.7,-64.8],width:[6.7,5.2],h:2.65,trees:9},
 {id:31,start:[-155,-78.5],end:[-179.9,-77.2],width:[3.8,3.5],h:1.15,trees:6},
 {id:47,start:[-239,-121.3],end:[-213,-137.7],width:[5.1,6.8],h:3.08,trees:9},
 {id:79,start:[-203,-139.8],end:[-172.1,-131.1],width:[6.7,4.7],h:1.72,trees:8}
];
const life=p=>({dx:p.end[0]-p.start[0],dz:p.end[1]-p.start[1],len:Math.hypot(p.end[0]-p.start[0],p.end[1]-p.start[1])});
const safeFoot=(px,pz)=>junctionApproachPoints.slice(1).every(([x,z],i)=>{
 const [u,w]=junctionApproachPoints[i],dx=x-u,dz=z-w;
 const t=T.MathUtils.clamp(((px-u)*dx+(pz-w)*dz)/(dx*dx+dz*dz),0,1);
 return Math.hypot(px-u-t*dx,pz-w-t*dz)>5.6;
});

function stripPosition(p,t,s){
 const {dx,dz,len}=life(p),
  sweep=Math.sin(Math.PI*t)*(Math.sin(t*7.2+p.id)*1.23+.73*Math.sin(t*15.6+p.id*.3)),
  taper=(.48+.51*Math.sin(Math.PI*t)**.62),
  span=lerp(...p.width,t)*taper*(1+.15*Math.sin(t*11.7+s*3.2)),
  off=sweep+s*span;
 return [p.start[0]+t*dx-off*dz/len,p.start[1]+t*dz+off*dx/len];
}
function rise(p,t,s){
 const f=Math.sin(Math.PI*t)**1.28*(1-Math.abs(s)**1.71)**1.85;
 const chip=.74+.17*Math.sin(t*21.21+p.id*.22+s*2.)+.12*Math.cos(t*10.3+s*6.4);
 return p.h*f*chip;
}
function builder(){
 const pos=[],colors=[],ids=[];
 return {vertex(x,z,y,tint){const k=pos.length/3;pos.push(x,y,z);colors.push(...tint.toArray());return k;},
  at(q,tint){return this.vertex(q.x,q.z,q.y,tint);},face(a,b,c){ids.push(a,b,c);},
  geometry(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(ids);g.computeVertexNormals();g.computeBoundingSphere();return g;}};
}
function branch(builder,path,rad,k){
 const n=8;
 let prev=[];
 for(let i=0;i<path.length;i++){
  const p=path[i],dir=path[Math.min(path.length-1,i+1)].clone().sub(path[Math.max(0,i-1)]).normalize();
  const normal=(Math.abs(dir.y)>.87?v(1,0,0):v(0,1,0)).cross(dir).normalize(),bitan=dir.clone().cross(normal);
  const now=[];
  for(let j=0;j<n;j++){
   const a=TAU*j/n,r=rad[i]*(.86+.25*rng(j,k));
   const q=p.clone().addScaledVector(normal,r*Math.cos(a)).addScaledVector(bitan,r*Math.sin(a));
   now.push(builder.at(q,brown[(j+k)%4].clone().multiplyScalar(.83+.22*rng(j+i,k))));
  }
  if(i)for(let j=0;j<n;j++){const l=(j+1)%n;builder.face(prev[j],prev[l],now[l]);builder.face(prev[j],now[l],now[j]);}
  prev=now;
 }
}
function crownGeo(seed,pal){
 const b=builder();
 for(let i=0;i<245;i++){
  // Tight internal leaf masses with separate peripheral strays. A lobed
  // envelope warps the otherwise round template before scaling.
  const j=i+seed*733,z=1-2*(i+.46)/245,a=i*2.39996323+.43*rng(j,14),
   rad=Math.sqrt(Math.max(0,1-z*z)),lobes=.79+.17*Math.sin(a*5.2+z*2.1)+.10*Math.cos(a*7.41-z*3);
  const core=(.43+.55*Math.cbrt(rng(j,27)))*lobes,at=v(core*rad*Math.cos(a),z*core,core*rad*Math.sin(a));
  const h=rng(j,80)*TAU,n=v(Math.cos(h),.38*(rng(j,11)-.5),Math.sin(h)).normalize();
  const l=v(-n.z,.42*(rng(j,13)-.5),n.x).normalize(),fold=n.clone().cross(l).normalize();
  const length=.155+.115*rng(j,5),width=length*(.41+.22*rng(j,17));
  const ring=[[-1,0],[-.45,-.61],[.19,-.92],[.73,-.47],[1,0],[.61,.53],[.03,.90],[-.62,.54]];
  const tone=pal[Math.min(pal.length-1,Math.max(0,Math.floor(2.7+z*1.35+rng(j,39)*2.1-1)))].clone().multiplyScalar(.78+.33*rng(j,56));
  const ids=ring.map(([u,w])=>b.at(at.clone().addScaledVector(n,length*u)
   .addScaledVector(l,width*w).addScaledVector(fold,length*.14*u*u),tone));
  const center=b.at(at.clone().addScaledVector(fold,-length*.20),tone.clone().multiplyScalar(1.15));
  for(let t=0;t<8;t++)b.face(ids[t],ids[(t+1)%8],center);
 }
 return b.geometry();
}
const turfWorld=`
 float jsg(vec2 p){vec3 c=fract(p.xyx*vec3(.111,.1039,.13787));c+=dot(c,c.yxz+19.19);return fract((c.x+c.y)*c.z);}
 float jsn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(jsg(i),jsg(i+vec2(1.,0.)),f.x),mix(jsg(i+vec2(0.,1.)),jsg(i+vec2(1.)),f.x),f.y);}
`;
function mixedGround(){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide});
 m.customProgramCacheKey=()=>'junction-shelterbelt-turf-v1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 jsTurf;varying float jsEdge;attribute float jsAlpha;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\njsTurf=position;jsEdge=jsAlpha;');
  s.fragmentShader='varying vec3 jsTurf;varying float jsEdge;\n'+turfWorld+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float anisotropic=jsn(jsTurf.xz*vec2(.86,1.43)),tuft=jsn(jsTurf.xz*5.12);
   float detail=jsn(jsTurf.xz*27.3)*(1.-smoothstep(.023,.096,max(length(dFdx(jsTurf)),length(dFdy(jsTurf)))));
   diffuseColor.rgb*=.78+.29*anisotropic+.17*tuft+.12*detail;
   float border=clamp(jsEdge*1.28+.25*(anisotropic-.54),0.,1.);
   if(border<.999){float j=smoothstep(.01,.66,border);float threshold=jsg(mod(gl_FragCoord.xy,512.));if(threshold>j)discard;}
  `);
 };
 return m;
}
export function buildWestJunctionShelterbelt(scene,base,floorY){
 const native=base.getObjectByName('WIP_precinct_ground');
 if(!native?.isMesh||typeof floorY!=='function')throw Error('Junction shelterbelt requires the existing precinct floor');
 scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(),down=v(0,-1,0),woods=builder(),rock=[],clumps=[[],[],[]],summaries=[];
 const terrain=native.geometry,group=new T.Group();group.name='West Junction · coppice and rolled meadows';
 const barriers=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===native||o.isInstancedMesh)return;
  const b=new T.Box3().setFromObject(o);
  if(b.min.x> -148||b.max.x< -246||b.min.z> -56||b.max.z< -150||b.max.y<.025||b.min.y>6)return;
  if(b.max.x-b.min.x>160||b.max.z-b.min.z>160)return;
  barriers.push([o,b]);
 });
 let tests=0;
 function seat(x,z,h){
  if(!safeFoot(x,z)||Math.hypot(x+206,z+104)<24.22)return null;
  const y=floorY(x,z);if(!Number.isFinite(y)||Math.abs(y)>.095)return null;
  tests++;
  const picks=barriers.filter(([,b])=>b.min.x-.02<=x&&b.max.x+.02>=x&&b.min.z-.02<=z&&b.max.z+.02>=z&&b.min.y<h+.19).map(([o])=>o);
  ray.set(v(x,h+.18,z),down);ray.far=h+.38;
  if(ray.intersectObjects(picks,false).some(hit=>hit.point.y>y+.012))return null;
  return y;
 }
 for(const p of patches){
  const mesh=builder(),alpha=[],w=48,s=16,placed=[];
  for(let i=0;i<=w;i++)for(let j=0;j<=s;j++){
   const u=i/w,t=2*j/s-1,[x,z]=stripPosition(p,u,t),h=rise(p,u,t),root=seat(x,z,h);
   const opacity=root===null?0:Math.min(1,h/.16);
   alpha.push(opacity);
   const tone=groundColors[Math.min(4,Math.floor(4.7*(rng(i*17+j,p.id)*.54+.46*(1-Math.abs(t)))))].clone();
   mesh.vertex(x,z,(root??0)+(root===null?0:h)-.018,tone);
  }
  let faces=0;
  for(let i=0;i<w;i++)for(let j=0;j<s;j++){
   const a=i*(s+1)+j,b=a+1,d=a+s+1,e=d+1;
   if([a,b,d,e].filter(x=>alpha[x]>.03).length<2)continue;
   mesh.face(a,b,d);mesh.face(b,e,d);faces+=2;
  }
  if(faces<650)throw Error('Too much native geometry under Junction green belt '+p.id+' '+faces);
  const geo=mesh.geometry();geo.setAttribute('jsAlpha',new T.Float32BufferAttribute(alpha,1));
  const skirt=new T.Mesh(geo,mixedGround());skirt.receiveShadow=true;skirt.name='Seated low field fold '+p.id;group.add(skirt);
  for(let i=0;i<156&&placed.length<p.trees;i++){
   const q=p.id*201+i,t=.06+.88*rng(q,1),s=(rng(q,2)-.5)*1.69,[x,z]=stripPosition(p,t,s),h=rise(p,t,s),root=seat(x,z,h+.16);
   if(root===null||placed.some(a=>Math.hypot(x-a[0],z-a[1])<2.45)||h<.22)continue;
   if([[-.64,0],[.64,0],[0,-.64],[0,.64]].some(([a,b])=>seat(x+a,z+b,h+.45)===null))continue;
   const tall=(p.id===31?3.45:4.04)+rng(q,10)*(p.id===31?3.04:5.23),
    spread=tall*(.25+.133*rng(q,8)),shift=(rng(q,7)-.48)*tall*.46,
    y=root+h-.12,foot=v(x,y,z),waist=v(x+shift*.32,y+tall*.37,z+.12),
    fork=v(x+shift*.66,y+tall*.68,z+.35),tip=v(x+shift,y+tall*.92,z+.39),r=.071+tall*.021;
   branch(woods,[foot,waist,fork,tip],[r*1.21,r*.74,r*.40,.025],q);
   for(let k=0;k<7;k++){
    const az=k*2.399963+rng(q,20)*TAU,rr=k===0?.10:.55+.41*rng(k+q,35),
     end=v(x+shift+Math.cos(az)*rr*spread,y+tall*(k===0?.94:.67+.26*rng(q,k+69)),z+Math.sin(az)*rr*spread+.37);
    const start=k%3===1?waist:fork,bend=start.clone().lerp(end,.54);bend.y-=tall*.064;
    branch(woods,[start,bend,end],[r*.43,r*.24,.016],q+k);
    const size=spread*(k===0?.66:.56+.27*rng(q,k+21));
    clumps[(k+q)%3].push([end,size*(.86+.16*rng(q,k+42)),size*(.55+.23*rng(q,k+31)),size,az]);
   }
   placed.push([x,z]);if(i%3!==1)rock.push([x+.30,y,z-.36,r*1.9+rng(q,44)*.61,q]);
  }
  if(placed.length!==p.trees)throw Error('Unseated Junction trees '+[p.id,placed.length,p.trees]);
  summaries.push({id:p.id,faces,trees:placed.length,rootedNearOriginalGrade:true,maxDesignRise:p.h});
 }
 const stem=new T.Mesh(woods.geometry(),new T.MeshStandardMaterial({vertexColors:true,roughness:.94}));
 stem.name='Uneven split stems and seven tapered limbs per tree';
 stem.receiveShadow=true;stem.castShadow=true;group.add(stem);
 const obj=new T.Object3D();
 for(const [i,clump] of clumps.entries()){
  const g=new T.InstancedMesh(crownGeo(i+14,palettes[i]),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.92}),clump.length);
  g.name='Wind-shaped layered leaf crowns '+i;
  for(const [n,[p,x,y,z,a]] of clump.entries()){
   obj.position.copy(p);obj.rotation.set(.11*Math.sin(a),a,.17*Math.cos(a));obj.scale.set(x,y,z);obj.updateMatrix();g.setMatrixAt(n,obj.matrix);
  }
  g.computeBoundingSphere();g.receiveShadow=true;g.castShadow=true;group.add(g);
 }
 const stones=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),
   new T.MeshStandardMaterial({color:'#817e66',roughness:.98}),rock.length);
 for(const [i,[x,y,z,q,k]] of rock.entries()){
  obj.position.set(x,y+.11*q,z);obj.rotation.set(k*.73,k*.43,k*.22);obj.scale.set(q*1.52,q*.66,q);obj.updateMatrix();
  stones.setMatrixAt(i,obj.matrix);stones.setColorAt(i,c(i%3===0?'#d4c8ad':'#a69e88'));
 }
 stones.name='Stone noses at rooted tree seats';stones.computeBoundingSphere();stones.receiveShadow=true;group.add(stones);
 if(native.geometry!==terrain)throw Error('The native preview floor may not be edited by the green belt');
 scene.add(group);
 return {root:group,toggle:on=>{group.visible=!!on;},receipt:{sceneryOnly:true,originalFloorUnchanged:true,collidersAdded:0,
  greenery:clumps.flat().length,treeSeats:summaries.reduce((n,x)=>n+x.trees,0),sampledSafePositions:tests,
  nativeMeshBarriers:barriers.length,subareas:summaries,drawBatches:group.children.length}};
}
