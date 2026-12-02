import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {seed,trailZ,site} from './rock.mjs';

const point=(x,y,z)=>new T.Vector3(x,y,z);
function make(name){
 const batches={stem:[],leaf:[],petal:[],grain:[]};
 function add(key,g,color){
  const c=new T.Color(color),buf=[];g.deleteAttribute('uv');
  for(let i=0;i<g.attributes.position.count;i++)buf.push(c.r,c.g,c.b);
  g.setAttribute('color',new T.Float32BufferAttribute(buf,3));batches[key].push(g);
 }
 function branch(a,b,ra,rb,color){
  const v=b.clone().sub(a);
  const g=new T.CylinderGeometry(rb,ra,v.length(),5,1);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(point(0,1,0),v.normalize()));
  const p=a.clone().lerp(b,.5);g.translate(p.x,p.y,p.z);add('stem',g,color);
 }
 function blade(key,origin,tip,width,color){
  const dir=tip.clone().sub(origin);
  const across=point(-dir.z,.17*dir.x,dir.x).normalize().multiplyScalar(width);
  const p=[],row=[];
  for(let i=0;i<5;i++){
   const t=i/4,b=origin.clone().addScaledVector(dir,t);
   b.y+=dir.length()*.193*Math.sin(t*Math.PI);
   const w=.16+.84*Math.sin(Math.PI*t)**.72;
   for(let j=-1;j<=1;j++){
    const x=b.clone().addScaledVector(across,j*w);
    x.y-=Math.abs(j)*w*width*.48;p.push(x.x,x.y,x.z);
   }
   if(i)for(let j=0;j<2;j++){const a=(i-1)*3+j;row.push(a,a+1,a+3,a+1,a+4,a+3);}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setIndex(row);g.computeVertexNormals();add(key,g,color);
 }
 function petal(x,y,z,width,height,yaw,lean,color){
  const g=new T.SphereGeometry(1,6,4).scale(width,height,width*.47).rotateZ(lean).rotateY(yaw).translate(x,y,z);
  add('petal',g,color);
 }
 function finish(){
  const root=new T.Group();root.name=name;
  for(const [key,gs] of Object.entries(batches)){
   if(!gs.length)continue;
   const v=mergeVertices(mergeGeometries(gs),1e-6);gs.forEach(g=>g.dispose());
   const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:key==='petal'?.72:.93,side:T.DoubleSide});
   const mesh=new T.Mesh(v,mat);mesh.name=key;mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
  }
  return root;
 }
 return {branch,blade,petal,finish};
}

export function windGorse(){
 const m=make('WSC-PROP-148 · Windward gorse');
 const greens=['#304326','#526139','#6a7141','#718349','#354e34'];
 for(let j=0;j<17;j++){
  const a=j*2.39996,r=.23+seed(j*71)*.25;
  const foot=point((seed(j*7)-.5)*.22,0,(seed(j*11)-.5)*.22);
  const k=point(Math.cos(a)*r*.65+.09,.24+seed(j*3)*.25,Math.sin(a)*r*.60);
  const p=point(Math.cos(a)*r+.23,.45+seed(j*81)*.35,Math.sin(a)*r);
  m.branch(foot,k,.018,.013,j%3?'#62543a':'#514938');
  m.branch(k,p,.013,.005,'#675d3e');
  for(let n=0;n<4;n++){
   const stem=foot.clone().lerp(k,.28+n*.15),q=a+.87*(n%2?1:-1);
   const end=stem.clone().add(point(Math.cos(q)*.124+.031,.125,Math.sin(q)*.127));
   m.branch(stem,end,.0048,.0018,'#717b49');
   for(let c=0;c<3;c++){
    const u=stem.clone().lerp(end,.25+c*.29),rad=q+(c%2?1:-1)*1.1;
    m.blade('leaf',u,u.clone().add(point(Math.cos(rad)*.078,.059,Math.sin(rad)*.078)),.011,greens[(n+j+c)%greens.length]);
   }
  }
  for(let n=0;n<9;n++){
   const s=k.clone().lerp(p,.095+n*.099),q=a+n*1.79;
   const b=s.clone().add(point(Math.cos(q)*.10+.033,.11,Math.sin(q)*.10));
   m.branch(s,b,.003,.0017,'#566039');
   for(let c=0;c<3;c++){
    const root=s.clone().lerp(b,.24+c*.32),rad=q+(c%2?1:-1)*.87;
    m.blade('leaf',root,root.clone().add(point(Math.cos(rad)*.118+.016,.056,Math.sin(rad)*.118)),.015,greens[(n+j+c)%greens.length]);
   }
   if((j+n)%3===0&&n>=3){
    m.petal(b.x,b.y,b.z,.027,.034,q,.19,n%2?'#e9a91f':'#d59020');
    m.petal(b.x+.016,b.y+.018,b.z-.011,.025,.021,q+1.81,.52,'#f9bd39');
    m.petal(b.x-.013,b.y+.005,b.z+.009,.017,.028,q-1.81,-.61,'#f5c24c');
   }
  }
 }
 return m.finish();
}

export function windGrass(){
 const m=make('WSC-PROP-149 · Copperhead fescue');
 for(let n=0;n<28;n++){
  const a=n*2.39996,r=.096+.09*seed(n*96),x=r*Math.cos(a),z=r*Math.sin(a);
  const b=point(x,0,z),t=point(x+.14+.17*Math.cos(a),.24+.29*seed(n*42),z+.18*Math.sin(a));
  m.blade('leaf',b,t,.013+n%4*.003,['#8b894b','#675c36','#5e703b','#aa9657'][n%4]);
 }
 for(let n=0;n<13;n++){
  const a=n*2.39996,x=.10*Math.cos(a),z=.10*Math.sin(a),h=.50+seed(n*33)*.36;
  const p=point(x+.05,h*.61,z),q=point(x+.15+.06*Math.cos(a),h,z+.077*Math.sin(a));
  m.branch(point(x,0,z),p,.0047,.0036,'#847140');
  m.branch(p,q,.0036,.0021,'#ad8d51');
  const base=p.clone().lerp(q,.51);
  for(let j=0;j<6;j++){
   const v=base.clone().lerp(q,j*.166),w=(6-j)*.004,sign=j%2?1:-1;
   for(let k=0;k<2;k++)m.blade('grain',v,v.clone().add(point(.028+sign*w,.030+k*.012,sign*(.018+w*.54))),.007,['#ac7145','#c79254','#e6bd76'][(j+k+n)%3]);
  }
 }
 return m.finish();
}

export const posePlan=[
 [-11.6,1,3.18,1.16],[-10.1,-1,2.95,.93],[-8.0,1,2.61,1.05],[-6.5,1,3.07,.83],[-4.1,-1,2.83,1.13],[-2.6,1,3.47,.89],
 [-14.7,1,2.94,1.19],[-12.5,-1,3.27,1.07],[-8.5,-1,2.65,.72],[-7.3,-1,2.25,.86],[-7.3,1,3.37,.55],
 [-5.6,1,3.40,.93],[-4.1,1,2.81,1.02],[-2.6,-1,2.71,.68],[-.79,1,2.82,.89]
];
// Check actual rendered top triangles under each foot, and keep the complete bounds outside the trail.
export function dressShelf({scene,shelf,enabled=true}){
 const V=point,ray=new T.Raycaster(),down=V(0,-1,0),rayFrom=V(0,0,0);
 const ground=(x,z)=>{ray.set(rayFrom.set(x,23,z),down);ray.far=14;return ray.intersectObject(shelf.children[0],false)[0]?.point.y??null};
 const sets=enabled?[windGorse(),windGrass()]:[],group=new T.Group(),placements=[];
 const footspace=(p)=>Math.abs(p.z-trailZ(p.x))-site.footHalf;
 for(const [i,[x,side,offset,k]] of (enabled?posePlan:[]).entries()){
  const z=trailZ(x)+side*offset,y=ground(x,z);if(y===null)throw Error('Unsupported placement '+i);
  const o=sets[+(i>=6)].clone(true);
  o.position.set(x,y-.011,z);o.scale.setScalar(k);o.rotation.y=(seed(i*123)-.5)*.57;
  group.add(o);o.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(o,true);
  let gap=Infinity;for(let c=0;c<=32;c++){
   const x=T.MathUtils.lerp(b.min.x,b.max.x,c/32),z=T.MathUtils.clamp(trailZ(x),b.min.z,b.max.z);
   gap=Math.min(gap,footspace({x,z}));
  }
  placements.push({asset:i<6?'gorse':'fescue',x,z,y,gap:+gap.toFixed(5)});
 }
 scene.add(group);scene.updateMatrixWorld(true);
 const treadSupports=[],clearance=[];
 for(let i=0;i<=80;i++){
  const x=-18+i*.235,z=trailZ(x);
  for(const o of [-1,-.5,0,.5,1])treadSupports.push(ground(x,z+o));
  for(const h of [.12,.43,.82]){
   const y=ground(x,z);ray.set(V(x,y+h,z-1.14),V(0,0,1));ray.far=2.28;
   clearance.push(ray.intersectObject(group,true).length);
  }
 }
 return {placements,treadSupports,clearanceChecks:clearance.length,clearanceHits:clearance.reduce((a,b)=>a+b,0)};
}
