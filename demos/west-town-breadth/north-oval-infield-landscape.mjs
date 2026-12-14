import * as T from 'three';
import {ovalSignedRadius} from './north-course-ground.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),L=T.MathUtils.lerp,S=T.MathUtils.smoothstep,TWOPI=Math.PI*2;
const k=(a,b)=>{const p=Math.sin(a*72.135+b*137.751+7.112)*43331.17;return p-Math.floor(p);};
const ground=['#666952','#75825a','#8e8960','#a49b68','#727755','#7e8d62'].map(C);
const masonry=['#8a8876','#89806a','#aa9e85','#756e5c','#988970'].map(C);
const oak=['#56473a','#66513d','#7d694e','#847156'].map(C);
const tile=[['#42594e','#566b5b','#637561','#697868'],['#82654f','#896750','#94765d','#7d6453']].map(a=>a.map(C));
const leaves=['#496047','#58714a','#677f51','#87925c','#8f9b67'].map(C);
const forms=[
 {key:17,start:[-77.4,-176.3],end:[-113.99,-183.1],width:5.3,crest:2.25,leaves:8},
 {key:34,start:[-114.75,-196.8],end:[-155.04,-196.7],width:6.2,crest:2.55,leaves:10},
 {key:92,start:[-144.9,-176.3],end:[-184.79,-184.62],width:6.1,crest:2.22,leaves:11}
];
const hubs=[
 {key:29,name:'Starter’s open keeper shed',x:-97.2,z:-170.0,width:8.88,depth:4.83,dir:1,roofHeight:2.86,shape:0},
 {key:53,name:'Rider’s shaded gallery',x:-140.7,z:-207.05,width:15.1,depth:5.71,dir:-1,roofHeight:3.32,shape:1},
 {key:87,name:'The circuit marshals’ loft',x:-190.8,z:-193.45,width:9.3,depth:4.75,dir:1,roofHeight:3.68,shape:0}
];
function geometry(outName){
 const p=[],c=[],n=[];
 return {v(q,t){const i=p.length/3;p.push(q.x,q.y,q.z);c.push(...t.toArray());return i;},
  tri(...i){n.push(...i);},
  quad(a,b,c,d,t){const p=[a,b,c,d].map(q=>this.v(q,t));this.tri(p[0],p[1],p[2],p[0],p[2],p[3]);},
  stamp(g,t){
   const a=g.attributes.position,i=p.length/3;
   for(let j=0;j<a.count;j++)this.v(V(a.getX(j),a.getY(j),a.getZ(j)),t.clone().multiplyScalar(.89+.17*k(j,64)));
   for(const f of g.index?.array??Array.from({length:a.count},(_,j)=>j))n.push(i+f);
   g.dispose();
  },
  mesh(roughness,metalness=0){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(n);
   g.computeVertexNormals();g.computeBoundingSphere();const q=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness,metalness}));
   q.name=outName;q.receiveShadow=true;return q;
  }};
}
const up=V(0,1,0);
function bar(out,a,b,w,d,t){
 const p=b.clone().sub(a),l=p.length();if(l<.017)return;
 out.stamp(new T.BoxGeometry(1,1,1).applyMatrix4(new T.Matrix4().compose(a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(up,p.normalize()),V(w,l,d))),t);
}
function turfSurface(bank,t,u){
 const [x,z]=bank.start,[a,b]=bank.end,dx=a-x,dz=b-z,l=Math.hypot(dx,dz);
 const wrap=(.49+.50*Math.sin(Math.PI*t)**.51)*(1+.11*Math.sin(7.41*t+bank.key)),
  f=u*bank.width*wrap+1.35*Math.sin(t*Math.PI)*(Math.cos(t*7.43+bank.key)*.8+.23*Math.sin(t*3.2));
 const h=bank.crest*Math.sin(Math.PI*t)**1.02*(1-Math.abs(u)**1.73)**1.55*(.72+.17*Math.cos(t*19.5+u*2.8)+.16*Math.sin(t*8.6+bank.key));
 return V(x+dx*t-dz/l*f,h,z+dz*t+dx/l*f);
}
function leafCloud(){
 const o=geometry('Individual infield leaflets');
 for(let j=0;j<158;j++){
  const y=1-2*(j+.52)/158,a=j*2.399963+k(j,96),h=Math.sqrt(1-y*y),
   span=(.66+.38*k(j,27))*(.83+.15*Math.sin(a*5.1+y*3.28)),
   p=V(Math.cos(a)*h*span,y*span,Math.sin(a)*h*span),d=V(Math.cos(a),.58*(k(j,43)-.5),Math.sin(a)).normalize(),
   s=V(-d.z,.36,d.x).normalize(),width=.15+.18*k(j,76),
   tint=leaves[j%leaves.length].clone().multiplyScalar(.83+.24*k(j,18)+.079*y);
  const ring=[[-1,0],[-.51,-.68],[.18,-.91],[1,0],[.33,.68],[-.63,.60]].map(([x,z])=>
   o.v(p.clone().addScaledVector(d,x*width).addScaledVector(s,z*width*.51),tint));
  const n=o.v(p.clone().add(V(0,width*.19,0)),tint.clone().multiplyScalar(1.11));
  for(let j=0;j<6;j++)o.tri(ring[j],ring[(j+1)%6],n);
 }
 return o.mesh(.91).geometry;
}
export function buildNorthOvalInfieldLandscape(scene,base,floorY){
 const track=base.getObjectByName('479m_oval_actual_geometry');
 if(!track?.isMesh)throw Error('Expected the signed 479 m oval');
 const oval=track.geometry;
 scene.updateMatrixWorld(true);
 const groundRay=new T.Raycaster(V(0,4,0),V(0,-1,0),0,4.29),barriers=[];
 scene.traverseVisible(m=>{
  if(!m.isMesh||m.isInstancedMesh||m===track||!/(course|marsh|ring|jump|track|lane|hall|wall|fence|bench|landing)/i.test(m.name+' '+m.parent?.name))return;
  const bb=new T.Box3().setFromObject(m);
  if(bb.max.x< -207||bb.min.x> -71||bb.max.z<-213||bb.min.z>-162||bb.min.y>3.92||bb.max.y<.044||bb.max.x-bb.min.x>105)return;
  barriers.push([m,bb]);
 });
 let probe=0;
 function seat(x,z){
  if(ovalSignedRadius(x,z)>-12)return null;
  const y=floorY(x,z);if(!Number.isFinite(y)||y<-.19||y>.2)return null;
  const list=barriers.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([m])=>m);
  groundRay.ray.origin.set(x,4,z);probe++;
  return groundRay.intersectObjects(list,false).some(p=>p.point.y>y+.045)?null:y;
 }
 const root=new T.Group();root.name='North Oval · track marshals’ field commons and planted infield';
 const terrain=geometry('Three broad graded windbreak banks'),rock=geometry('Dressed field stairs and squared plinth stones'),
  wood=geometry('Live-edge maple beams, open-fronted benches and braces'),roof=geometry('Low tile roofs with three different silhouettes'),tree=geometry('Curved hardwood canopy stems');
 const seatsReport=[],foliage=[];
 let edgeTiles=0,shinglePieces=0,backrests=0,treeSeats=0;
 for(const B of forms){
  const points=[],ok={},n=65,w=17;
  for(let j=0;j<=n;j++)for(let i=0;i<=w;i++){
   const t=j/n,u=2*i/w-1,q=turfSurface(B,t,u),y=seat(q.x,q.z),id=j*(w+1)+i;
   ok[id]=y!==null;
   const tone=ground[Math.min(5,Math.floor((k(i+B.key,j)*.53+(1-Math.abs(u))*.46)*6))].clone().multiplyScalar(.92+.14*k(j,i+B.key));
   const grit=.012+.024*k(j,i),edge=Math.abs(u)>.85 ?-.016:q.y-grit;
   points.push(terrain.v(V(q.x,(y??0)+edge,q.z),tone));
   if(i&&j){
    const a=id,b=a-1,c=a-w-1,d=c-1;
    if([a,b,c,d].every(t=>ok[t]))terrain.tri(points[d],points[b],points[c],points[c],points[b],points[a]);
   }
  }
  const planted=[];
  for(let i=0;i<250&&planted.length<B.leaves;i++){
   const id=B.key*133+i,t=.04+.92*k(id,21),u=-.55+1.16*k(id,51),p=turfSurface(B,t,u),y=seat(p.x,p.z);
   if(y===null||p.y<.39||planted.some(a=>Math.hypot(a[0]-p.x,a[1]-p.z)<2.75))continue;
   if(hubs.some(b=>Math.abs(p.x-b.x)<b.width*.53+1.65&&Math.abs(p.z-b.z)<b.depth*.64+2.15))continue;
   const h=2.78+3.15*k(id,11),rad=.10+.024*h,shift=.91*(k(id,18)-.51),q=V(p.x,y+p.y-.22,p.z),a=q.clone().add(V(shift*.38,.43*h,.18)),b=q.clone().add(V(shift,h*.75,.31));
   bar(tree,q,a,rad*1.28,rad,oak[id%4]);bar(tree,a,b,rad*.79,rad*.73,oak[id%4]);
   for(let s=0;s<7;s++){
    const d=s*2.399963+TWOPI*k(id,43),r=s===0?.1:.50+.43*k(s,id),tip=b.clone().add(V(Math.cos(d)*r*h*.41,.13*h+.27*h*k(id,s+39),Math.sin(d)*r*h*.40));
    bar(tree,a.clone().lerp(b,.56),tip,rad*.46,rad*.38,oak[(id+s)%4]);
    const scale=h*(s===0?.26:.21+.08*k(s,id+51));
    foliage.push([tip,scale*(.82+.25*k(id,s)),scale*.68,scale,d]);
   }
   planted.push([p.x,p.z]);treeSeats++;
  }
  if(planted.length<B.leaves-2)throw Error('Infield ridge lacks safe tree seats '+B.key);
  seatsReport.push({bankKey:B.key,height:B.crest,originalFloorPockets:planted.length});
 }
 const align=[];
 for(const P of hubs){
  const alternatives=[[P.x,P.z],[P.x-3.3,P.z+2.2],[P.x+2.3,P.z-3.0],[P.x-4.9,P.z+4.25]];
  let location=null;
  for(const [x,z] of alternatives){
   const fs=[];
   for(let i=0;i<9;i++)for(let j=0;j<5;j++){
    const xx=x+(i/8-.5)*(P.width+.82),zz=z+(j/4-.5)*(P.depth+.72),q=seat(xx,zz);
    if(q!==null&&forms.every(B=>{for(let s=0;s<=28;s++){const p=turfSurface(B,s/28,0);if(Math.hypot(p.x-xx,p.z-zz)<3.3)return false;}return true;}))fs.push(q);
   }
   if(fs.length===45&&Math.max(...fs)-Math.min(...fs)<.22){location={x,z,y:Math.max(...fs),fs:fs.length};break;}
  }
  if(!location)throw Error('No bounded original infield ground for '+P.name);
  const {x,z,y}=location,H=P.roofHeight,w=P.width,d=P.depth,sg=P.dir,F=(u,h,v0)=>V(x+u,y+h,z+v0*sg);
  for(let i=0;i<17;i++)for(let j=0;j<8;j++){
   const x0=(i/17-.5)*w,x1=((i+.99)/17-.5)*w,z0=(j/8-.5)*d,z1=((j+.98)/8-.5)*d;
   rock.quad(F(x0,.18,z0),F(x1,.18,z0),F(x1,.18,z1),F(x0,.18,z1),masonry[(i+j+P.key)%5]);edgeTiles++;
   if(i===0||i===16||j===0||j===7)
    rock.stamp(new T.BoxGeometry(w/17-.012,.17,d/8-.025).translate(x+(x0+x1)*.5,y+.089,z+(z0+z1)*.5*sg),masonry[(i+j+P.key+2)%5]);
  }
  for(const a of [-1,1])for(const i of [-1,0,1]){
   const u=i*w*.45,s=a*d*.455;
   rock.stamp(new T.BoxGeometry(.43,.31,.47).translate(x+u,y+.22,z+s*sg),masonry[(i+P.key)%5]);
   bar(wood,F(u,.33,s),F(u,H-.06,s),.191,.23,oak[(i+P.key)%4]);
   bar(wood,F(u,H-.96,s),F(u+(i===-1?.69:-.64),H-.11,s),.091,.118,oak[(i+P.key+1)%4]);
  }
  const uRoof=(x,z,extra=0)=>F(x*(w*.53+.32),H+.64*(1-Math.abs(z)**1.35)+.19*Math.abs(x)**4.4+extra,z*(d*.5+.68));
  for(const a of [-1,1]){
   for(let i=0;i<24;i++)for(let j=0;j<4;j++){
    const x0=2*i/24-1,x1=2*(i+1.035)/24-1,z0=a*j/4,z1=a*(j+1.06)/4;
    const col=tile[P.shape][(i+j+P.key)%4].clone().multiplyScalar(.82+.24*k(i,j+P.key));
    roof.quad(uRoof(x0,z0,.045),uRoof(x1,z0,.045),uRoof(x1,z1,.07),uRoof(x0,z1,.07),col);shinglePieces++;
   }
   bar(wood,uRoof(-1,a,-.067),uRoof(1,a,-.067),.125,.169,oak[0]);
   for(let i=-3;i<4;i++)bar(wood,uRoof(i/3,.08,-.15),uRoof(i/3,a,-.072),.106,.120,oak[(i+P.key+4)%4]);
  }
  bar(roof,uRoof(-1,0,.103),uRoof(1,0,.103),.132,.173,tile[P.shape][0]);
  for(let i=0;i<4;i++){
   const z0=-d*.403+.42+i*.667;
   for(let j=0;j<8;j++){
    const y0=.31+i*.225,u0=L(-w*.42,w*.42,j/8),u1=L(-w*.42,w*.42,(j+.98)/8);
    wood.quad(F(u0,y0,z0),F(u1,y0,z0),F(u1,y0,z0+.49),F(u0,y0,z0+.49),oak[(i+j)%4]);
    bar(wood,F(u0,y0,z0+.41),F(u1,y0,z0+.41),.13,.12,oak[2]);
    if(i===3){bar(wood,F(u0,y0-.04,z0),F(u0,y0+.46,z0-.14),.12,.13,oak[0]);backrests++;}
   }
  }
  align.push({name:P.name,center:[x,y,z],sourceFootingSamples:location.fs,width:w,roofM:pRoof(H)});
 }
 function pRoof(h){return +(h+.83).toFixed(2);}
 for(const q of [terrain.mesh(.98),rock.mesh(.91),wood.mesh(.87),roof.mesh(.91,.16),tree.mesh(.95)])root.add(q);
 const g=leafCloud(),mesh=new T.InstancedMesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide}),foliage.length);
 const o=new T.Object3D();mesh.name='Layered crown sprays visible above the low infield banks';
 for(const [i,[p,x,y,z,a]] of foliage.entries()){
  o.position.copy(p);o.rotation.set(.180*Math.sin(a),a,.14*Math.cos(a));o.scale.set(x,y,z);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);
 }
 mesh.computeBoundingSphere();mesh.receiveShadow=true;root.add(mesh);scene.add(root);
 const toggle=on=>{if(track.geometry!==oval)throw Error('Original race surface or heading changed');root.visible=!!on;};toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,originalRaceTrackUnchanged:true,originalCourseCuesUnchanged:true,
  spectators:align,sculptedBanks:seatsReport,originalFloorProbes:probe,turfTrees:treeSeats,
  shinglePieces,edgeTiles,seatBacks:backrests,unchangedOvalMeters:479,minCourseBoundaryClearance:12,
  renderBatches:root.children.length,collidersAdded:0}};
}
