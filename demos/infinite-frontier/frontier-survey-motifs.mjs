import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {tidalTimber,sailWeave} from './frontier-surface-craft.mjs';
const C=x=>new T.Color(x),V=(x,y,z)=>new T.Vector3(x,y,z),Pi=Math.PI;
const tones=['#687781','#ab784a','#4b5743','#6b605d'].map(C);
const copper=new T.MeshStandardMaterial({color:'#6b857b',roughness:.58,metalness:.62});
const metal=new T.MeshStandardMaterial({color:'#dfbd6a',roughness:.46,metalness:.76});
const wood=tidalTimber(new T.MeshStandardMaterial({color:'#755337',roughness:.9}));
const cloth=sailWeave(new T.MeshStandardMaterial({color:'#865a45',side:T.DoubleSide,roughness:.97}));
const rock=new T.MeshStandardMaterial({vertexColors:true,roughness:.96});
function stand(root,g,m,x,y,z){const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=true;q.receiveShadow=true;root.add(q);return q;}
function rod(root,a,b,w,m,taper=.98){
 const d=b.clone().sub(a),p=a.clone().addScaledVector(d,.5);
 const k=stand(root,new T.CylinderGeometry(w*taper,w,d.length(),8),m,...p.toArray());
 k.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return k;
}
function stone(root,s,x,y,z,r,h,seed,lean=0,tor=0){
 const p=[],c=[],tri=[],M=11,levels=[-.16,.09,.29,.55,.79,.94,1.0];
 for(let j=0;j<levels.length;j++)for(let i=0;i<M;i++){
  const a=i/M*2*Pi,level=levels[j],q=(.81+.25*hash(i,seed,7103))*(.93+.18*hash(i+j,seed,7109));
  const rr=r*q*[.85,1.06,1,.91,.81,.58,.28][j];
  p.push(Math.cos(a+tor*level)*rr+level*lean,h*level,r*.79*Math.sin(a+tor*level)*q*[.85,1.06,1,.91,.81,.58,.28][j]);
  c.push(...tones[s.kind].clone().multiplyScalar(.70+.35*hash(i,j+seed,77109)).toArray());
  if(j){const o=(j-1)*M,N=j*M,k=(i+1)%M;tri.push(o+i,N+i,o+k,o+k,N+i,N+k);}
 }
 for(let j=1;j<M-1;j++)tri.push((levels.length-1)*M,(levels.length-1)*M+j,(levels.length-1)*M+j+1);
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(tri);
 g.computeVertexNormals();return stand(root,g,rock,x,y,z);
}
function sailPanel(root,x,y,z,h,w){
 const pos=[],uv=[],idx=[];
 for(let j=0;j<=18;j++)for(let i=0;i<=10;i++){
  const u=i/10,v=j/18;
  pos.push(x+u*w*.82,y+h*(1.-v)-u*.71,z+.63*Math.sin(u*Pi)*Math.sin(v*1.63));uv.push(u,v);
  if(j&&i){const k=j*11+i;idx.push(k-12,k-1,k-11,k-1,k,k-11);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(idx);
 g.computeVertexNormals();return stand(root,g,cloth,0,0,0);
}
export function makeSurveyMotif(site,recorded=false){
 const root=new T.Group();root.position.set(site.x,0,site.z);root.name=site.name;
 const y=site.y,seed=site.x*7+site.z*17,a=site.angle;
 // The marker remains accessible on the central 3 m apron.
 const ground=(x,z)=>groundAtWalk(site.x+x,site.z+z);
 for(let j=0;j<8;j++){
  const w=j/8*2*Pi+a,rr=5.2+2.1*hash(seed,j,194401);
  const u=Math.cos(w)*rr,v=Math.sin(w)*rr;
  stone(root,site,u,ground(u,v)-.07,v,.6+.87*hash(seed,j,194407),.8+.61*hash(j,seed,1191),seed+j);
 }
 if(site.kind===0){
  // There are two higher glacial boulders, patterned by layer, around a broad path.
  for(const [x,z,r,h] of [[-5.4,-3.8,2.7,7.7],[5.7,-5.5,2.6,6.5],[-6.7,9,3.3,4.45]])stone(root,site,x,ground(x,z)-.5,z,r,h,seed+Math.floor(x*9),1.1*Math.sign(x),.18);
  const m=stand(root,new T.TorusGeometry(1.62,.085,9,60),metal,0,y+5.51,-6.2);m.rotation.y=a;
  rod(root,V(-5,ground(-5,-5)+6.02,-5),V(5,ground(5,-5)+5.5,-5),.11,copper);
 }else if(site.kind===1){
  // Lean canvas on a mast: distinguishable long before the landing.
  const h=ground(-3.4,-5.15);
  rod(root,V(-3.4,h-.07,-5.15),V(-2.35,h+14.0,-5.15),.24,wood,.59);
  sailPanel(root,-2.69,h+4.28,-5.15,7.12,8.1);
  rod(root,V(-2.43,h+11.23,-5.12),V(4.83,h+10.46,-5.12),.105,wood);
 }else if(site.kind===2){
  const posts=[[-4,-4],[4,-4],[4,4],[-4,4]];
  for(const [x,z] of posts)rod(root,V(x,ground(x,z)-.28,z),V(x,y+5.8,z),.17,wood,.86);
  for(let i=0;i<posts.length;i++){
   const A=posts[i],B=posts[(i+1)%4];
   rod(root,V(A[0],y+4.78,A[1]),V(B[0],y+4.78,B[1]),.125,wood);
  }
  const dial=stand(root,new T.TorusGeometry(2.99,.115,10,48),metal,0,y+5.33,0);dial.rotation.x=Pi/2;
  for(let j=0;j<8;j++){
   const r=j/8*tau(),u=Math.cos(r),v=Math.sin(r);
   rod(root,V(u*2.62,y+5.33,v*2.62),V(u*(j%2?1.74:1.03),y+5.33,v*(j%2?1.74:1.03)),.093,copper,.42);
  }
 }else{
  for(const [x,z,tilt,r,h] of [[-4.5,-7.3,3.41,2.34,12],[5.2,-8.7,-1.33,2.13,14.2],[-9.1,-2.2,2.71,2.0,8.15]])stone(root,site,x,ground(x,z)-.4,z,r,h,seed+Math.floor(x*9),tilt,.30);
  const m=stand(root,new T.TorusGeometry(2.76,.11,8,44),copper,.3,y+8.0,-8.0);m.rotation.y=.22;
 }
 const post=stand(root,new T.CylinderGeometry(.18,.23,2.4,12),wood,0,y+.83,0),ring=stand(root,new T.TorusGeometry(.25,.039,9,30),metal,0,y+2.16,0);
 ring.rotation.y=a;post.castShadow=true;
 const light=stand(root,new T.SphereGeometry(.096,9,7),new T.MeshBasicMaterial({color:recorded?'#fff1a1':'#8cb1ac'}),0,y+2.16,0);
 return {root,site,setRecorded(){light.material.color.set('#fff1a1');},dispose(){root.traverse(o=>{if(o.geometry)o.geometry.dispose();});light.material.dispose();}};
}
const tau=()=>2*Pi;
