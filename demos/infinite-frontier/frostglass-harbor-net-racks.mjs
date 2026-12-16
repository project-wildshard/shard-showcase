import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),c=s=>new T.Color(s),origin=coldwaterStep(400);
const wood=c('#765845'),aged=c('#54443a'),net=c('#6d6746'),salts=c('#a59069'),clay=c('#b15b41'),cork=c('#af8350');
const sites=[[347,-18.9,3.8,.10],[370,-24.2,5.4,-.22],[399,-22.1,4.7,.19],[429,-22.8,4.5,-.13]];
const rand=(a,b)=>{const u=Math.sin(a*97.153+b*31.914)*42813.754;return u-Math.floor(u);};
function place(m,o,angle){
 const a=coldwaterStep(m),b=coldwaterStep(m+.32),p=coldwaterStep(m-.32);
 const forward=V(b.x-p.x,0,b.z-p.z).normalize(),across=V(forward.z,0,-forward.x);
 const u=forward.clone().multiplyScalar(Math.cos(angle)).addScaledVector(across,Math.sin(angle)),v=V(u.z,0,-u.x);
 const x=a.x+across.x*o,z=a.z+across.z*o;
 return {p:V(x-origin.x,groundAtWalk(x,z),z-origin.z),u,v};
}
export function harborNetRacksNear(x,z){return Math.hypot(x-origin.x,z-origin.z)<570;}
export function buildHarborNetRacks(){
 const root=new T.Group(),P=[],C=[];
 root.position.set(origin.x,0,origin.z);
 let frames=0,floats=0,meshLength=0;
 function tri(a,b,d,t){for(const p of [a,b,d]){P.push(...p.toArray());C.push(t.r,t.g,t.b);}}
 function quad(a,b,c,d,t){tri(a,b,c,t);tri(a,c,d,t);}
 function rod(a,b,r,t,n=6){
  const target=b.clone().sub(a),ell=target.length();if(ell<.002)return;
  const d=target.clone().multiplyScalar(1/ell);
  const s=d.clone().cross(Math.abs(d.y)>.86?V(1,0,0):V(0,1,0)).normalize();
  const z=d.clone().cross(s);
  const at=(p,rad)=>p.clone().addScaledVector(s,Math.cos(rad)*r).addScaledVector(z,Math.sin(rad)*r);
  for(let i=0;i<n;i++){const A=i*2*Math.PI/n,B=(i+1)*2*Math.PI/n;quad(at(a,A),at(a,B),at(b,B),at(b,A),t);}
 }
 function buoy(o,size,tint,seed){
  const r=size*.46,h=size*.82;
  const at=(a,b)=>o.clone().add(V(Math.cos(a)*Math.sin(b)*r,Math.cos(b)*h,Math.sin(a)*Math.sin(b)*r));
  for(let j=0;j<6;j++)for(let i=0;i<9;i++){
   const a=i*2*Math.PI/9,b=(i+1)*2*Math.PI/9,s=j*Math.PI/6,t=(j+1)*Math.PI/6;
   const paint=tint.clone().multiplyScalar(.86+.20*rand(i+seed,j));
   quad(at(a,s),at(b,s),at(b,t),at(a,t),paint);
  }
  rod(o.clone().add(V(0,h*.66,0)),o.clone().add(V(0,h*1.21,0)),size*.15,clay,5);
  floats++;
 }
 for(let k=0;k<sites.length;k++){
  const [d,w,width,ang]=sites[k],S=place(d,w,ang);
  if(S.p.y<WATER+.39)continue;
  const datum=S.p.y+.08;
  const p=(u,y,v)=>V(S.p.x+S.u.x*u+S.v.x*v,y,S.p.z+S.u.z*u+S.v.z*v);
  const terrain=(q)=>groundAtWalk(q.x+origin.x,q.z+origin.z);
  const pillarY=2.72+k*.11;
  for(const side of [-1,1]){
   const x=side*width*.50,base=p(x,datum,.13),brace=p(x,datum,1.46);
   rod(p(x,terrain(base)-.13,.13),p(x,datum+pillarY,.13),.121,wood,7);
   rod(p(x,terrain(brace)-.13,1.46),p(x,datum+pillarY-.31,.13),.076,aged,6);
   rod(p(x,datum+pillarY-.46,.13),p(x-side*.69,datum+pillarY,.13),.072,aged,6);
   rod(p(x,datum+pillarY+.05,.07),p(x,datum+pillarY-.10,.07),.128,salts,8);
  }
  rod(p(-width*.62,datum+pillarY,.13),p(width*.62,datum+pillarY,.13),.105,wood,7);
  const cx=24+(k%2)*4,cy=13;
  function point(i,j){
   const uu=(i+(j%2)*.5)/cx,tt=j/cy,up=1-tt,span=width*(.82+.09*Math.sin(tt*2.4));
   const x=(uu-.50)*span+.07*Math.sin(3*tt+k);
   const y=datum+pillarY-.095-tt*(1.96+.28*Math.cos((uu-.5)*3.9))-.19*tt*uu;
   const z=.14+(1-up*up)*(.41+.26*Math.sin(uu*3.14+k*.7))+.05*Math.sin(uu*17.+tt*4.2)*tt;
   return p(x,y,z);
  }
  for(let j=0;j<cy;j++)for(let i=0;i<=cx;i++){
   const t=net.clone().lerp(salts,.37+.30*rand(i,j+k));
   for(const off of (j%2?[0,1]:[-1,0])){
    const v=i+off;if(v<0||v>cx)continue;
    const a=point(i,j),b=point(v,j+1);
    rod(a,b,.012+.005*rand(i+j,k),t,4);meshLength+=a.distanceTo(b);
   }
  }
  for(const edge of [0,cx])for(let j=0;j<cy;j++)
   rod(point(edge,j),point(edge,j+1),.029,salts,7);
  for(let i=2;i<cx;i+=4)buoy(point(i,cy),.147+.037*rand(i,k),i%3===0?clay:cork,i+k);
  frames++;
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3));
 g.computeVertexNormals();g.computeBoundingSphere();const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
 const mesh=new T.Mesh(g,mat);mesh.receiveShadow=true;mesh.castShadow=false;root.add(mesh);
 return {root,receipt:{frames,floats,ropeMetres:Math.round(meshLength),draws:1,terrainAnchored:true},dispose(){g.dispose();mat.dispose();}};
}
