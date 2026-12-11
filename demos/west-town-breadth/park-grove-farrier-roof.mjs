import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {drafter,surf,prism} from './rebuilt-block.mjs';
const V=(...x)=>new T.Vector3(...x),C=x=>new T.Color(x);
const R=n=>{const a=Math.sin(n*49.719+.434)*47835.733;return a-Math.floor(a);};
const tau=Math.PI*2;
const layouts=[
 {name:'East entry garden',xy:[[-82.3,69.6,4.7,1.12],[-85.28,72.35,3.25,.78]],bank:[-83.36,70.96,3.17,2.09],salt:31},
 {name:'Range-side rest garden',xy:[[-83.7,90.25,5.25,1.24],[-79.7,88.25,3.77,.87],[-82.05,92.35,3.56,.87]],bank:[-82.4,89.45,4.48,2.90],salt:89},
];
export const parkGroveRenewalBeds=new Set(layouts.map(x=>x.name));
const leaves=['#667149','#788251','#606d47','#8d8851','#87955c','#556647'].map(C);
const leafMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide});
const woodMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.91});

export function buildParkGrove({scene,floorY}){
 const root=new T.Group();root.name='Park roadside grove with layered canopy and bank';
 const blades=[],shades=[],wood=[],bed=[],bedColors=[],proof=[];
 const tap=(x,z)=>{
  if(x<-88.87||Math.hypot(x+86,z-79.47)<3.55)return null;
  const y=floorY(x,z);return y!==null&&y>=-.07&&y<=.22?y:null;
 };
 const triangle=(p,c,...v)=>{for(const x of v){p[0].push(...x.toArray());p[1].push(c.r,c.g,c.b);}};
 const leaf=(P,len,width,heading,lean,c)=>{
  const d=V(Math.cos(heading)*len,lean*len,Math.sin(heading)*len);
  const w=V(-Math.sin(heading)*width,width*.16,Math.cos(heading)*width);
  const a=P.clone().sub(d),b=P.clone().add(w),e=P.clone().add(d),f=P.clone().sub(w),m=P.clone().add(V(0,width*.31,0));
  triangle([blades,shades],c,a,b,m,b,e,m);
  triangle([blades,shades],c.clone().multiplyScalar(.87),e,f,m,f,a,m);
 };
 const branch=(a,b,r,s,k)=>{
  const dir=b.clone().sub(a),g=new T.CylinderGeometry(s,r,dir.length()+.012,8);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize())).translate(...a.clone().lerp(b,.5).toArray());
  const h=g.toNonIndexed();g.dispose();const c=C('#595044').lerp(C('#89765d'),R(k)*.52),buf=[];
  for(let j=0;j<h.attributes.position.count;j++){const t=c.clone().multiplyScalar(.83+.29*R(k+Math.floor(j/6)*33));buf.push(...t.toArray());}
  h.setAttribute('color',new T.Float32BufferAttribute(buf,3));wood.push(h);
 };
 for(const p of layouts){
  const [cx,cz,rx,rz]=p.bank;
  const e=(x,z)=>Math.sqrt(((x-cx)/rx)**2+((z-cz)/rz)**2);
  const raise=(x,z)=>{const r=e(x,z);return r<1?.30*(1-r*r)**1.19*(.88+.12*Math.cos(x*2.1+z*.48)):0;};
  const N=29,M=21;let cells=0,shrubs=0;
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){
   const coord=(a,b)=>[cx+rx*(2*a/N-1),cz+rz*(2*b/M-1)];
   const q=[coord(i,j),coord(i+1,j),coord(i,j+1),coord(i+1,j+1)];
   if(q.some(pt=>e(...pt)>.995))continue;
   const v=q.map(([x,z])=>{const y=tap(x,z);return y===null?null:V(x,y+.013+raise(x,z),z);});
   if(v.includes(null))continue;
   const c=C('#635d42').lerp(C('#7c7750'),.23+R(p.salt+i*41+j*323)*.46);
   triangle([bed,bedColors],c,v[0],v[2],v[1],v[1],v[2],v[3]);cells++;
  }
  for(let j=0;j<146;j++){
   const k=p.salt*17+j*97,a=R(k)*tau,r=Math.sqrt(R(k+13))*.97,
    x=cx+rx*Math.cos(a)*r,z=cz+rz*Math.sin(a)*r,Y=tap(x,z);
   if(Y===null)continue;
   const y=Y+raise(x,z),density=.55+.30*Math.sin(x*1.6+z*.78);if(R(k+15)>density)continue;
   const h=.14+.42*R(k+7),c=leaves[(j+p.salt)%leaves.length];
   for(let n=0;n<8;n++){
    const t=k+53*n,A=n*2.39996,rad=.05+.17*R(t+77);
    leaf(V(x+Math.cos(A)*rad,y+h*(.32+.55*R(t+5)),z+Math.sin(A)*rad),.093+.078*R(t+13),.034+.033*R(t+2),A,.48,c.clone().multiplyScalar(.85+.26*R(t+87)));
   }
   shrubs++;
  }
  const trees=[];
  for(const [i,[x,z,h,w]] of p.xy.entries()){
   const gy=tap(x,z);if(gy===null)throw Error('Unsupported grove tree '+[x,z]);
   const seed=p.salt*739+i*337,base=V(x,gy+raise(x,z),z),mid=base.clone().add(V(.12*w,h*.44,-.18*w)),top=base.clone().add(V(-.24*w,h*.81,.12*w));
   branch(base,mid,.129*w,.088*w,seed);branch(mid,top,.087*w,.031*w,seed+1);
   let sprays=0;
   for(let j=0;j<13;j++){
    const k=seed+j*191,A=j*2.39996+.50*R(k),wide=w*(.55+1.22*R(k+17)),
     q=base.clone().add(V(Math.cos(A)*wide,h*(.48+.40*R(k+82)),Math.sin(A)*wide));
    const stem=mid.clone().lerp(top,.12+.45*R(k+32));
    const elbow=stem.clone().lerp(q,.62).add(V(.11*w,-.11*w,.13*w));
    branch(stem,elbow,.034*w,.024*w,k);branch(elbow,q,.023*w,.009*w,k+1);
    for(let b=0;b<3;b++){
     const B=A+.71*(b-1)+.66*R(k+b*11),rad=w*(.23+.39*R(k+b*17+43));
     const P=q.clone().add(V(Math.cos(B)*rad,w*(.16+.25*R(k+b*29)),Math.sin(B)*rad));
     branch(elbow,P,.013*w,.006*w,k+b*337);
     for(let m=0;m<23;m++){
      const u=k+b*391+m*61,phi=m*2.39996+R(u),r=Math.sqrt(R(u+13))*w*(.32+.38*R(k+b*123));
      const d=V(Math.cos(phi)*r,(R(u+43)-.43)*w*.81,Math.sin(phi)*r);
      const c=leaves[(j+m+i)%leaves.length].clone().multiplyScalar(.79+.27*R(u+21)+.15*Math.max(0,d.y));
      leaf(P.clone().add(d),w*(.091+.101*R(u+51)),w*(.035+.044*R(u+73)),phi,(R(u+5)-.5)*1.50,c);
     }
     sprays++;
    }
   }
   trees.push({x,z,nativeGround:gy,height:h,sprays,offsetFromGate:Math.abs(x+95)});
  }
  if(cells<260||shrubs<50)throw Error('Grove bank has poor original support '+[p.name,cells,shrubs]);
  proof.push({bed:p.name,cells,shrubs,trees});
 }
 const geo=(a,c)=>new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(a,3)).setAttribute('color',new T.Float32BufferAttribute(c,3));
 const add=(g,m,name,casts)=>{if(!g)throw Error(name);g.computeVertexNormals();const o=new T.Mesh(g,m);o.name=name;o.castShadow=casts;o.receiveShadow=true;root.add(o);};
 const branchGeo=mergeGeometries(wood);wood.forEach(x=>x.dispose());
 add(branchGeo,woodMat,'Tapered tree branches',true);add(geo(blades,shades),leafMat,'Layered canopy sprays and understory',true);
 add(geo(bed,bedColors),new T.MeshStandardMaterial({vertexColors:true,roughness:.98}),'Tapering planted shoulders',false);
 scene.add(root);
 return {proof,triangles:root.children.reduce((n,o)=>n+o.geometry.attributes.position.count/3,0),nativeGroundUnchanged:true};
}

export function fitFarrierWeatherRoof({scene,lots,floorY}){
 const l=lots[17];if(l.x1!==-42||l.z1!==-48.5)throw Error('Farrier envelope drifted');
 const x=l.x1-.40,z=l.z1-.40,d=drafter(),g=new T.Group();
 g.name='Farrier south-east folded clay weather roof and timber bearing brackets';
 const oak=C('#574637'),bright=C('#7c654b'),clay=C('#756456'),shadow=C('#4c4137');
 const sides=[{side:'east',origin:[x,0,-53.75],yaw:Math.PI/2,lo:-4.85,hi:2.98,posts:[-4.36,-3.11,.83,2.56]},
  {side:'south',origin:[-47,0,z],yaw:0,lo:-3.87,hi:4.6,posts:[-3.48,-1.63,1.95,4.21]}];
 const H=(u,v)=>4.181-.390*(v/1.13)**1.25+.022*Math.cos(u*1.6);
 const spans=[];
 for(const p of sides){
  const m=new T.Matrix4().makeRotationY(p.yaw).setPosition(...p.origin);
  const skin=(ps,rev,c,mode='tile')=>d.add(mode,surf(ps.flat(),rev?[0,2,1,0,3,2]:[0,1,2,0,2,3]),c,m,.02);
  const N=Math.ceil((p.hi-p.lo)/.225);
  for(let j=0;j<N;j++){
   const a=T.MathUtils.lerp(p.lo,p.hi,j/N),b=T.MathUtils.lerp(p.lo,p.hi,(j+1)/N),U=(a+b)/2,t=j*331+p.yaw;
   for(let i=0;i<5;i++){
    const v=i*.222,w=(i+1)*.222+.023;
    const y=H(a,v),Y=H(b,w),P=[[a,y,v],[U,y+.048,v],[U,Y+.048,w],[a,H(a,w),w]];
    const Q=[[U,y+.048,v],[b,H(b,v),v],[b,Y,w],[U,Y+.048,w]];
    const c=clay.clone().lerp(C('#9a7963'),.12+.44*R(t+i*217)).multiplyScalar(.88+.24*R(t+4));
    skin(P,true,c);skin(Q,true,c);
   }
  }
  const soffit=[[p.lo,H(p.lo,.02)-.092,.02],[p.hi,H(p.hi,.02)-.092,.02],[p.hi,H(p.hi,1.105)-.092,1.105],[p.lo,H(p.lo,1.105)-.092,1.105]];
  skin(soffit,false,shadow,'oak');
  for(let j=0;j<11;j++){
   const a=T.MathUtils.lerp(p.lo,p.hi,j/11),b=T.MathUtils.lerp(p.lo,p.hi,(j+1)/11);
   d.bar('oak',[a,H(a,1.12)-.093,1.124],[b,H(b,1.12)-.093,1.124],.128,.159,oak,m);
  }
  for(const [i,u] of p.posts.entries()){
   d.box('oak',.132,.810,.186,u,3.647,.045,bright,m);
   d.bar('oak',[u,3.271,.117],[u,H(u,.98)-.168,.980],.139,.159,oak,m);
   d.add('limestone',prism([[u-.125,3.16],[u+.122,3.159],[u+.151,3.321],[u-.151,3.334]],-.027,.164),C('#897e6d'),m,.019);
  }
  const seats=p.posts.map(u=>{const v=V(u,0,1.05).applyMatrix4(m);return [v.x,floorY(v.x,v.z),v.z];});
  if(seats.some(([,v])=>v===null||v<-.08||v>.24))throw Error('Farrier weather roof support changed '+[p.side,JSON.stringify(seats)]);
  spans.push({wall:p.side,width:p.hi-p.lo,projection:1.19,tileColumns:N,brackets:p.posts.length,ground:seats});
 }
 // The corner is a continuous hipped collector, not two intersecting eaves.
 const c=C('#756458'),points=[];
 const n=7;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const point=(u,v)=>[x+1.125*u/n,4.163-.383*Math.max(u,v)/n + .009*Math.sin((u+v)*2.3),z+1.125*v/n];
  const p=[point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1)];
  d.add('tile',surf(p.flat(),[0,2,1,0,3,2]),c.clone().multiplyScalar(.92+.16*R(i*67+j*31)),null,.021);
  points.push(...p);
 }
 d.bar('oak',[x+1.125,3.68,z],[x+1.125,3.68,z+1.125],.125,.143,oak,null);
 d.bar('oak',[x,3.68,z+1.125],[x+1.125,3.68,z+1.125],.125,.143,oak,null);
 const batches=d.attach(g);scene.add(g);
 return {lot:18,spans,cornerTiles:points.length/4,batches,minimumHeight:3.15,newGroundPosts:0};
}
