// A continuous planted ground form beyond Park Gate, not another layer of small props.
// Existing paths, final rail, and rooted willow seats keep their original elevations.
import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const V=(...n)=>new T.Vector3(...n),C=x=>new T.Color(x);
const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp;
const nativeWays=/road|gate_route|gravel|observation_path|footpath|pedestrian|station|threshold/i;
function R(a,b,c=0){const p=Math.sin(a*104.22+b*127.91+c*71.43)*41453.605;return p-Math.floor(p);}
const glens=[
 {name:'West reed meadow',side:-1,z:[65,113],x:[7.5,10.9],span:9.4,rise:1.52,tone:'#74885b',gold:'#a1a16b'},
 {name:'East willow fold',side:1,z:[66,108],x:[7.9,11.2],span:8.7,rise:1.20,tone:'#788657',gold:'#a69e68'}
];
function checkedMaterial(P,Q,idx){
 const g=new T.BufferGeometry().setIndex(idx).setAttribute('position',new T.Float32BufferAttribute(P,3))
  .setAttribute('color',new T.Float32BufferAttribute(Q,3));g.computeVertexNormals();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide});
 const o=new T.Mesh(g,m);o.receiveShadow=true;return o;
}
export function buildParkMeadowShoulders(scene,base,floorY,willow){
 if(willow?.route?.length!==142||willow.route.samples!==693||willow.treeSeats.length<6)throw Error('Rooted Park and original route required');
 const group=new T.Group(),d=drafter(),r=new T.Raycaster(),guards=[],probes=[];
 group.name='Park through trail · east/west meadow folds';
 base.updateMatrixWorld(true);
 base.traverse(o=>{
  if(!o.isMesh||!nativeWays.test(o.name+' '+o.parent?.name))return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.max.z<61||b.min.z>115||b.max.x<-121||b.min.x>-70||b.min.y>.46)return;
  guards.push([o,b]);
 });
 if(guards.length<3)throw Error('Protected Park paths unavailable');
 const rootFade=x=>S(x,7,9.1);
 function sample(a,t,u){
  const z=L(...a.z,t),bend=.47*Math.sin(4.7*t+.4*a.side)+.30*Math.sin(9.11*t+2.1);
  const x=-95+a.side*(L(...a.x,t)+bend+a.span*u);
  if(Math.abs(x+95)<7.45)return null;
  const peers=guards.filter(([,b])=>x>=b.min.x-.07&&x<=b.max.x+.07&&z>=b.min.z-.07&&z<=b.max.z+.07).map(q=>q[0]);
  const y=floorY(x,z);
  if(y===null||!Number.isFinite(y)||y<-.09||y>.33)return null;
  r.set(V(x,y+.7,z),V(0,-1,0));r.far=.94;if(r.intersectObjects(peers,false).length)return null;
  const tree=Math.min(...willow.treeSeats.map(p=>Math.hypot(x-p.x,z-p.z)));
  const taper=S(t,0,.17)*(1-S(t,.79,1))*S(u,0,.31)*(1-S(u,.60,1))*S(tree,.88,3.65);
  const meadow=a.rise*taper*(.74+.24*Math.sin(9.94*t+a.side*u*1.17)**2+.14*Math.sin(u*7.13+t*5.6));
  const ridge=.23*taper*Math.cos(4.12*u-t*3.2)*Math.sin(z*.20+u);
  const h=Math.max(0,meadow+ridge)*rootFade(Math.abs(x+95));
  return {x,z,y:y+h+.009,h,tree};
 }
 let terrainFaces=0,grass=0,anchorCount=0,peak=0;
 const stems=[],gridSize=[58,14];
 for(const [side,a] of glens.entries()){
  const [N,Mm]=gridSize,P=[],Q=[],idx=[],ids=new Map();
  const damp=C('#536852'),tone=C(a.tone),gold=C(a.gold);
  for(let i=0;i<=N;i++)for(let j=0;j<=Mm;j++){
   const t=i/N,u=j/Mm,o=sample(a,t,u);
   if(!o)continue;
   ids.set(i+':'+j,P.length/3);
   P.push(o.x,o.y,o.z);anchorCount++;
   const dry=.24+.37*Math.sin(3.3*t+u*5.2)**2;
   const color=tone.clone().lerp(damp,dry*(.45+.35*Math.abs(u-.52))).lerp(gold,.32*S(o.h,.31,1.10)).multiplyScalar(.91+.16*R(i,j,side));
   Q.push(...color.toArray());peak=Math.max(peak,o.h);
  }
  for(let i=0;i<N;i++)for(let j=0;j<Mm;j++){
   const points=[ids.get(i+':'+j),ids.get((i+1)+':'+j),ids.get((i+1)+':'+(j+1)),ids.get(i+':'+(j+1))];
   if(points.some(x=>x===undefined))continue;
   const [a,b,c,f]=points;idx.push(a,b,c,a,c,f);terrainFaces+=2;
  }
  const ridge=checkedMaterial(P,Q,idx);ridge.name=a.name+' graded bank';group.add(ridge);probes.push({name:a.name,checkedVertices:P.length/3,triangles:idx.length/3});
  for(let i=0;i<375;i++){
   const t=R(i,5,side),u=.14+.76*R(i,7,side),o=sample(a,t,u);
   if(!o||o.h<.16||o.tree<1.45||R(i,4,side)>.65+.18*Math.sin(o.z*.47))continue;
   for(let j=0;j<7;j++){
    const th=j*2.399963+TAU*R(i,j,side),reg=V(Math.cos(th),0,Math.sin(th)),base=V(o.x,o.y+.013,o.z);
    const h=.10+.47*R(i,j,4),reach=.055+.13*R(j,i,2),w=.015+.014*R(j,i,3),q=reg.clone().cross(V(0,1,0)).multiplyScalar(w);
    const bend=base.clone().addScaledVector(reg,reach*.46).add(V(0,h*.57,0)),tip=base.clone().addScaledVector(reg,reach).add(V(0,h,0));
    const v0=base.clone().sub(q),v1=base.clone().add(q),v2=bend.clone().sub(q.clone().multiplyScalar(.56)),v3=bend.clone().add(q.clone().multiplyScalar(.56));
    const tcol=tone.clone().lerp(j%3===0?gold:damp,.20+.48*R(i,j,side));
    for(const v of [v0,v1,v2,v1,v3,v2,v2,v3,tip])stems.push({v:v.toArray(),c:tcol.toArray()});
    grass++;
   }
   if(i%31===0&&o.h>.30){
    const w=.14+.19*R(i,18,side),h=.089+.135*R(i,21,side);
    d.add('limestone',new T.DodecahedronGeometry(1,0).scale(w,h,w*1.27).rotateY(R(i,22,side)*2)
     .translate(o.x,o.y+.044,o.z),C('#8f8a76'),null,.040,i+side*101);
   }
  }
 }
 if(terrainFaces<700||grass<480||peak<.5)throw Error('Insufficient open Park meadow area outside signed ways');
 const obj=checkedMaterial(stems.flatMap(s=>s.v),stems.flatMap(s=>s.c),stems.map((_,i)=>i));obj.name='Park bank grasses and seed heads';group.add(obj);
 d.attach(group);scene.add(group);
 return {root:group,toggle:on=>group.visible=!!on,receipt:{banks:probes,terrainFaces,grassStems:grass,originalGroundSamples:anchorCount,
  treeSeatCountRetained:willow.treeSeats.length,highestFold:+peak.toFixed(3),protectedNativeSurfaces:guards.length,route:willow.route,addedColliderCount:0,originalMeadowRetained:true}};
}
const TAU=2*Math.PI;
