import * as T from 'three';
import {clip} from './world.mjs';
export const SAIL_SPEED=52,STORM_SPEED=120;
export function sailStep(s,input,seconds,surface){
 const dt=clip(seconds,0,.065),c=Math.cos(s.yaw),v=Math.sin(s.yaw);
 const f=+input.forward- +input.back,a=+input.right- +input.left,n=Math.hypot(f,a)||1;
 const throttle=input.fast?STORM_SPEED:SAIL_SPEED, dx=(v*f+c*a)*throttle*dt/n,dz=(c*f-v*a)*throttle*dt/n;
 const x0=s.x+dx,z0=s.z+dz;
 const land=surface(s.x,s.z),ahead=surface(x0,z0);
 const altitude=input.descend?Math.max(land+2,s.y-36*dt):
  input.climb?Math.min(1000,s.y+58*dt):Math.min(Math.max(s.y,Math.max(land,ahead)+12),s.y+36*dt);
 if(ahead+2>altitude)return {...s,y:Math.max(altitude,land+2),vy:0};
 return {...s,x:x0,z:z0,y:Math.max(altitude,ahead+2),vy:0};
}
export function makeSurveySail(){
 const r=new T.Group();r.name='Player’s visible survey sail';
 const P=[],C=[],idx=[],w=22,h=14;
 const q=(x,z)=>{
  const tension=Math.sin((z+1)*Math.PI*.5);
  return [x*(.77+.175*tension),-.65+.27*Math.abs(x)**1.7+.113*tension,-.86-.63*z-.14*Math.abs(x)**1.35];
 };
 for(let k=0;k<=h;k++)for(let i=0;i<=w;i++){
  const x=2*i/w-1,z=2*k/h-1,p=q(x,z);
  P.push(...p);
  const bands=Math.abs(x)>.89||Math.abs(z)>.87||Math.abs(x)<.071;
  const col=new T.Color(bands?'#a77e48':i%5===0?'#526c61':'#38695f')
   .multiplyScalar(.88+.12*Math.sin((i+3)*.53+k*.47));
  C.push(...col.toArray());
  if(i&&k){const j=k*(w+1)+i,a=j-w-1;idx.push(a-1,j-1,a,a,j-1,j);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(idx);
 g.computeVertexNormals();
 const textile=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide});
 r.add(new T.Mesh(g,textile));
 const metal=new T.MeshStandardMaterial({color:'#8a6e4a',roughness:.57,metalness:.4});
 for(const k of [-1,0,1]){
  const p=Array.from({length:24},(_,i)=>new T.Vector3(...q(k,2*i/23-1)));
  const path=new T.CatmullRomCurve3(p);
  r.add(new T.Mesh(new T.TubeGeometry(path,24,k===0?.018:.012,7,false),metal));
 }
 r.visible=false;return r;
}
