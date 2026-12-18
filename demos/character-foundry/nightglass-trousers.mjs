import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
export const AFTER_DARK='moon-cantor-after-dark-trousers';
const TAU=2*Math.PI,ss=T.MathUtils.smoothstep;
export function afterDarkRings(shin,L){
 return shin.map(([y,x,z,d,c])=>{
  const ankle=1-ss(y/L,-.395,-.138);
  return [y,x+(.006-.0031*ankle),z+(.006-.00275*ankle),d,c];
 });
}
function stitchRail(mesh,side,thread){
 // Two genuinely sewn bias rails use the animated panel's own
 // coordinates. The stitches cannot float when the knee bends.
 const src=mesh.geometry.attributes.position,normal=mesh.geometry.attributes.normal;
 const R=38,C=40;
 const specs=[];
 for(const rail of [-1,1])for(let row=3;row<37;row++){
  const v=row/R,theta=side*(1.49+.13*v+.15*Math.sin(Math.PI*v))+rail*.054;
  const c0=((theta/TAU+1)%1)*C;
  specs.push({r:row-.30,c:c0-.105});specs.push({r:row+.29,c:c0-.105});specs.push({r:row+.29,c:c0+.101});
  specs.push({r:row-.30,c:c0-.105});specs.push({r:row+.29,c:c0+.101});specs.push({r:row-.30,c:c0+.101});
 }
 const geometry=new T.BufferGeometry(),out=new T.BufferAttribute(new Float32Array(specs.length*3),3);
 geometry.setAttribute('position',out);
 const line=new T.Mesh(geometry,thread);line.name='After Dark / twin sewn bias seams';line.frustumCulled=false;mesh.add(line);
 const p=new T.Vector3(),n=new T.Vector3(),temp=new T.Vector3();
 return ()=>{
  specs.forEach(({r,c},i)=>{
   const ri=Math.floor(r),ci=Math.floor(c),rh=r-ri,ch=c-ci,k=ri*(C+1)+ci;
   const w=[(1-rh)*(1-ch),(1-rh)*ch,rh*(1-ch),rh*ch],ids=[k,k+1,k+C+1,k+C+2];
   p.set(0,0,0);n.set(0,0,0);for(let q=0;q<4;q++){p.addScaledVector(temp.fromBufferAttribute(src,ids[q]),w[q]);n.addScaledVector(temp.fromBufferAttribute(normal,ids[q]),w[q]);}
   p.addScaledVector(n.normalize(),.00086);out.setXYZ(i,p.x,p.y,p.z);
  });out.needsUpdate=true;geometry.computeVertexNormals();
 };
}
export function fitAfterDark({spine,b,L,legs,clothFrames},{surface,fit,strip}){
 const wool=finish(0x202a40,'wool'),pip=finish(0x192132,'velvet'),thread=new T.MeshStandardMaterial({color:0x77788a,roughness:.81,side:T.DoubleSide});
 const rise=(u,v,d=0)=>{
  const a=(u-.5)*TAU,s=Math.sin(a),c=Math.cos(a),f=Math.max(0,c),r=Math.max(0,-c);
  const y=(-.109+.168*v+.009*r*v)*L;
  const waist=ss(v,.30,1),x=(T.MathUtils.lerp(b.hip+.014,b.waist+.009,waist)+d)*s;
  const z=.014+(T.MathUtils.lerp((.101+.018*r+.006*f)*b.depth,.088*b.depth,waist)+d)*c;
  return[x,y,z];
 };
 surface(spine,wool,rise,93,32).name='After Dark / separate tailored rise';
 for(const [lo,hi] of [[.899,.98],[.040,.061]])surface(spine,pip,(u,v)=>rise(u,lo+(hi-lo)*v,.0011),93,7);
 const ids=Array.from({length:98},(_,i)=>rise(i/97,.945,.0018));
 strip(spine,thread,ids,.00064);
 for(const [k,l] of legs.entries()){
  const side=k?1:-1,top=fit(l.thigh,.007,.006),ankle=afterDarkRings(l.shin,L);
  const stitchMaterial=thread.clone(),update=fitTrouserLeg(wool,l,L,top,ankle);
  const leg=l.upper.children.at(-1);leg.name='After Dark / articulated taper';
  update();const stitch=stitchRail(leg,side,stitchMaterial);stitch();
  clothFrames.push((t,w)=>{update(t,w);stitch();});
 }
}
