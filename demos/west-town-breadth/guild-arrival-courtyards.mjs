import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(...x)=>new T.Vector3(...x),C=x=>new T.Color(x),{lerp:L}=T.MathUtils;
const H=(a,b)=>{const n=Math.sin(a*92.371+b*117.133+.31)*41749.197;return n-Math.floor(n);};
const courts=[
 {name:'Mercer’s cloth exchange',side:-1,sites:[[-98.72,-11.56],[-99.8,-13.37],[-96.6,-12.2],[-94.67,-13.55],[-100.82,-15.31],[-98.46,-16.89]],w:5.41,l:3.90,yaw:-.11,shade:'#8f624b',shadow:'#654b39',kind:0},
 {name:'Joiners’ weighing court',side:1,sites:[[-97.4,11.72],[-96.2,13.26],[-99.31,10.72],[-94.85,14.55],[-97.08,16.34],[-100.41,14.61]],w:5.14,l:3.76,yaw:.105,shade:'#557d70',shadow:'#4a675d',kind:1},
];
function stack(){
 const parts=[];
 function add(g,color,k=0){
  const m=g.index?g.toNonIndexed():g;if(m!==g)g.dispose();
  for(const n of Object.keys(m.attributes))if(n!=='position'&&n!=='normal')m.deleteAttribute(n);
  const n=m.attributes.position.count,colors=new Float32Array(n*3),c=C(color);
  const tint=c.clone().multiplyScalar(.90+.20*H(k,31+parts.length));
  for(let a=0;a<n;a++)tint.toArray(colors,a*3);
  m.setAttribute('color',new T.BufferAttribute(colors,3));parts.push(m);
 }
 function rod(a,b,w,d,color,round=false){
  const A=V(...a),B=V(...b),v=B.clone().sub(A),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),v.clone().normalize());
  const g=round?new T.CylinderGeometry(.82,1,1,12):new T.BoxGeometry(1,1,1);
  add(g.applyMatrix4(new T.Matrix4().compose(A.lerp(B,.5),q,V(w,v.length(),d))),color,parts.length);
 }
 function mesh(name,roughness,metalness=0){
  const g=mergeGeometries(parts);for(const q of parts)q.dispose();
  g.computeBoundingBox();
  const o=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness,metalness,side:T.DoubleSide}));
  o.name=name;o.castShadow=o.receiveShadow=true;return o;
 }
 return {add,rod,mesh};
}
function patch(a,b,c,d){
 const p=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...d],3)).setIndex([0,1,2,0,2,3]);p.computeVertexNormals();return p;
}
function occupy(scene,native){
 scene.updateMatrixWorld(true);const candidates=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===native||o.isInstancedMesh||!o.geometry||/(sky|cloud|mist|street shadows)/i.test(o.name))return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const a=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld),d=a.getSize(V());
  if(a.min.x> -90||a.max.x< -106||a.min.z>20||a.max.z< -21||a.max.y<.30||
     d.x>76||d.z>69)return;
  candidates.push([o,a]);
 });
 const ray=new T.Raycaster(V(0,6,0),V(0,-1,0),0,6.20);
 return (x,z,y)=>{
  ray.ray.origin.set(x,6,z);
  const p=candidates.filter(([,a])=>x>=a.min.x&&x<=a.max.x&&z>=a.min.z&&z<=a.max.z&&a.max.y>y+.14).map(([o])=>o);
  return ray.intersectObjects(p,false).find(h=>h.point.y>y+.14&&h.point.y<5.67)?.object.name??null;
 };
}
export function buildGuildArrivalCourtyards(scene,base,floorY){
 const terrain=base.getObjectByName('WIP_precinct_ground');
 if(!terrain?.isMesh)throw Error('The signed guild approach is required');
 const old=terrain.geometry,hit=occupy(scene,terrain),wood=stack(),limestone=stack(),cover=stack(),goods=stack(),roofed=[];
 let probes=0,occupiedRays=0,curvedPanels=0,stock=0;
 for(const [k,s] of courts.entries()){
  const {yaw}=s,c=Math.cos(yaw),sn=Math.sin(yaw);
  let anchor;
  const extra=Array.from({length:80},(_,i)=>[-102.0+(i%10)*1.07,s.side*(9.52+Math.floor(i/10)*1.34)]);
  const candidates=s.sites.concat(extra),rejected=new Map();
  plan:for(const scale of [1,.89,.79,.71])for(const [x,z] of candidates){
   const w=s.w*scale,l=s.l*scale;
   if(x+w*.58>-89.46||x-w*.58< -104.28)continue;
   const place=(a,b)=>[x+a*c+b*sn,z-a*sn+b*c];
   const checks=[];
   test:for(let i=0;i<=6;i++)for(let j=0;j<=5;j++){
    const [u,v]=place(L(-w*.5-.43,w*.5+.43,i/6),L(-l*.5-.28,l*.5+.28,j/5));
    const h=floorY(u,v);probes++;
    if(!Number.isFinite(h)||h<-.071||h>.29||Math.abs(v)<7.28){rejected.set('signed floor',(rejected.get('signed floor')??0)+1);break test;}
    occupiedRays++;
    const over=hit(u,v,h);
    if(over){rejected.set(over,(rejected.get(over)??0)+1);break test;}
    checks.push(h);
   }
   if(checks.length===42&&Math.max(...checks)-Math.min(...checks)<.16){
    anchor={x,z,y:Math.max(...checks),place,w,l};break plan;
   }
  }
  if(!anchor)throw Error('No available footprint for '+s.name+' '+JSON.stringify([...rejected.entries()].sort((a,b)=>b[1]-a[1]).slice(0,8)));
  const {x,z,y,place,w,l}=anchor,p=(a,h,b)=>{const [u,v]=place(a,b);return [u,y+h,v];};
  const box=(layer,a,h,b,u,v,g,col)=>layer.add(new T.BoxGeometry(u,v,g).rotateY(yaw).translate(...p(a,h,b)),col,stock);
  for(let j=0;j<7;j++)for(let i=0;i<8;i++){
   const u=L(-w*.55,w*.55,(i+.5)/8),v=L(-l*.59,l*.59,(j+.5)/7);
   const [a,b]=place(u,v),f=floorY(a,b);probes++;
   if(!Number.isFinite(f)||Math.abs(f-y)>.19)continue;
   const rise=f-y+.036+.013*H(i,j);
   box(limestone,u,rise,v,w*.137-.021,.104,l*.168-.018,
    ['#a19378','#b5a588','#b0a38b','#97896d'][(i+2*j+k)%4]);
  }
  const cap=(u,v)=>{
   // Different roof lines separate the two courts. The lighter cloth sail
   // drops toward the road; the joiners' roof carries a raised center seam.
   const slope=s.kind===0?.36*(1-v):.56*(1-Math.abs(v)**1.29);
   const sag=s.kind===0?.19*Math.cos(Math.PI*u*.5)*Math.cos(v*Math.PI*.57):0;
   return p(u*w*.575,2.78+slope+sag+.083*u*u,v*l*.62);
  };
  for(const u of [-1,1])for(const v of [-1,1]){
   const x0=u*w*.446,z0=v*l*.439;
   const [xx,zz]=place(x0,z0),f=floorY(xx,zz);probes++;
   if(!Number.isFinite(f))throw Error('Court post lost original floor');
   box(limestone,x0,f-y+.11,z0,.48,.33,.43,'#a08e74');
   const top=cap(x0/(w*.575),z0/(l*.62));top[1]-=.061;
   wood.rod(p(x0,f-y+.135,z0),top,.176,.179,'#645544');
   const braceA=cap((x0-u*.67)/(w*.575),z0/(l*.62)),braceB=cap(x0/(w*.575),(z0-v*.53)/(l*.62));
   braceA[1]-=.095;braceB[1]-=.095;
   wood.rod(p(x0,top[1]-y-.87,z0),braceA,.105,.121,'#705844');
   wood.rod(p(x0,top[1]-y-.74,z0),braceB,.109,.116,'#735a43');
  }
  for(const v of [-1,1])for(let x=1;x<=24;x++){
   const a=L(-1,1,(x-1)/24),b=L(-1,1,x/24);
   wood.rod(cap(a,v),cap(b,v),.088,.112,'#655141');
  }
  for(let i=0;i<27;i++)for(let j=0;j<13;j++){
   const a=L(-1,1,i/27),b=L(-1,1,(i+.987)/27),u=L(-1,1,j/13),v=L(-1,1,(j+.998)/13);
   const color=C(s.shade).lerp(C(s.shadow),.21*H(i+21,j+29)+.10*Math.abs(u));
   cover.add(patch(cap(a,u),cap(b,u),cap(b,v),cap(a,v)),color,i*73+j);curvedPanels++;
  }
  for(const u of [-1,-.5,0,.5,1])for(let v=1;v<=22;v++)
   wood.rod(cap(u,L(-1,1,(v-1)/22)),cap(u,L(-1,1,v/22)),.033,.042,s.shadow);
  const front=-s.side*l*.24,back=s.side*l*.27;
  for(const side of [-1,1]){
   const x=side*w*.246;
   box(wood,x,.56,back,w*.432,.108,l*.32,'#79684d');
   wood.rod(p(x-w*.169,.118,back),p(x-w*.169,.58,back),.092,.091,'#655645');
   wood.rod(p(x+w*.169,.118,back),p(x+w*.169,.58,back),.087,.087,'#705c46');
   if(k===0){
    for(let i=0;i<5;i++){
     const u=x+(i-2)*w*.071,v=back+(H(i,side+4)-.5)*.46,yy=.68+(i%2)*.08;
     const b=new T.CylinderGeometry(.105+i*.006,.106+i*.008,.41+.054*(i%3),18).rotateZ(Math.PI/2).rotateY(yaw+.12*(i%3)).translate(...p(u,yy,v));
     goods.add(b,['#b98761','#8f684b','#526a63','#8b5341','#9c883e'][i],stock++);
    }
   }else{
    for(let i=0;i<6;i++){
     const u=x+(i%3-1)*w*.104,v=back+(i>2?.38:-.34),h=.15+.084*H(side+i,45);
     box(goods,u,.619+h/2,v,.29+.12*(i%2),h,.34,
      ['#a08b65','#84704e','#69523e','#98724c'][i%4]);stock++;
    }
   }
  }
  const table=w*.53;
  box(wood,0,.682,front,table,.103,.49,'#7b644b');
  for(const u of [-table*.41,table*.41])wood.rod(p(u,.10,front),p(u,.69,front),.082,.084,'#6b5740');
  roofed.push({label:s.name,x,z,floor:y,width:w,depth:l,footprintProbes:42,roadReserve:+(Math.abs(z)-l*.62-w*.575*Math.abs(sn)).toFixed(2)});
 }
 const root=new T.Group();root.name='Main Street · two inhabited trading courts at the guild arrival';
 root.add(limestone.mesh('Fitted limestone courtyard flags',.94),wood.mesh('Hand-joined ribs and occupied market benches',.87),
  cover.mesh('Curved cloth and copperwashed market roofs',.78),goods.mesh('Cloth bolts and joinery stock',.88));
 scene.add(root);
 if(terrain.geometry!==old||roofed.length!==2||roofed.some(q=>q.roadReserve<=7.15))throw Error('A court altered the signed road approach');
 return {root,toggle(on){if(terrain.geometry!==old)throw Error('Original road geometry changed');root.visible=on;},
  receipt:{roofed,curvedPanels,stock,probes,occupiedRays,addedColliders:0,sourceFloorUnchanged:true,drawBatches:4}};
}
