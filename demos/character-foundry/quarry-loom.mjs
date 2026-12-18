import * as T from 'three';
import {finish,anchorWeave} from './garment-finish.mjs';

export const QUARRY_LOOM='ember-smith-pants-quarry-loom';
const TAU=2*Math.PI,{smoothstep:sm,lerp}=T.MathUtils;
const line=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
export function quarryLoomTwill(tucked=false){
 const m=finish(0x403d38,'wool');m.userData.quarryLoom=true;m.userData.quarryLoomTucked=tucked;return m;
}
export function apronCut(side,u,v,L){
 const s=2*u-1,flow=Math.sin(Math.PI*v),round=Math.sqrt(Math.max(0,1-s*s));
 const width=(side<0?.070:.057)*(.80+.18*sm(v,.04,.31)-.24*v+.12*flow);
 const x=side*(.075+.016*v)+s*width;
 const hem=side<0?.359:.289;
 const y=(.027-v*(hem+.015*s*side+.021*round)-.003*flow)*L;
 return [x,y,.011*round*flow+.006*s*flow];
}

// A light two-piece wrap is driven by the actual fitted trouser
// shell. Front and back are sampled independently, keeping volume
// low without intersecting the lifted thigh in either stride direction.
export function fitQuarryLoom({pelvis,b,L,contact,clothFrames},{surface}){
 const face=finish(0x385b59,'linen'),smalt=finish(0x465951,'wool'),lining=finish(0x2c3d3e,'linen');
 const braid=finish(0x74644d,'hide'),dyed=finish(0x74877e,'linen'),cord=finish(0xa6906e,'linen');
 const copper=finish(0x7c6450,'bronze'),layers=[];
 const P=48,Y=44,reachX=.235,lo=-.407*L,hi=.071*L;
 const field=[new Float32Array(P*Y),new Float32Array(P*Y)],p=new T.Vector3(),q=new T.Vector3();
 const origin=.015, worldFrom=contact.parent;
 const clamp=(n,a,z)=>Math.max(a,Math.min(z,n));
 const cellX=x=>clamp((x/reachX+1)*.5*(P-1),0,P-1.00001),cellY=y=>clamp((y-lo)/(hi-lo)*(Y-1),0,Y-1.00001);
 const query=(x,y,back=false)=>{
  const u=cellX(x),v=cellY(y),a=Math.floor(u),c=Math.floor(v),m=field[back?1:0],i=c*P+a;
  return lerp(lerp(m[i],m[i+1],u-a),lerp(m[i+P],m[i+P+1],u-a),v-c);
 };
 let time=0,walk=false;
 const foldPanel=(side,u,v,reverse=false,h=0)=>{
  const [x,y,cut]=apronCut(side,u,v,L),flap=v*v;
  const sway=(walk?.0060:.0015)*Math.sin(time+2.2*v+.41*side)*flap;
  const pleat=.0029*Math.sin(19*u+4*v)*Math.sin(Math.PI*v)*(.70+.30*flap);
  if(reverse){
   const xx=x*.55+side*.017*v,yb=(.023-.197*v+.019*(u-.5)*v)*L;
   return [xx+sway*.70,yb,origin-Math.max(.067+.032*sm(v,0,.26),query(xx+sway*.70,yb,true))-(.0015+.0065*sm(v,0,.22))-cut*.4-pleat-h];
  }
  const xx=x+sway;
  return [xx,y,origin+Math.max(.073+.030*sm(v,0,.23)-.038*sm(v,.38,1),query(xx,y,false))+.0014+.0071*sm(v,0,.24)+cut+pleat+h];
 };
 const dynamic=(name,mat,f,c,r)=>{
  const mesh=surface(pelvis,mat,f,c,r);mesh.name='Quarry Loom / '+name;mesh.frustumCulled=false;
  anchorWeave(mesh,Float32Array.from(mesh.geometry.attributes.position.array));layers.push({mesh,f,c,r});
 };
 for(const s of [-1,1]){
  dynamic('draped front apron '+s,s<0?face:smalt,(u,v)=>foldPanel(s,u,v),29,31);
  dynamic('thin fabric backing '+s,lining,(u,v)=>foldPanel(s,1-u,v,false,-.0016),24,28);
  dynamic('turned apron hem '+s,dyed,(u,v)=>foldPanel(s,u,.966+.034*v,false,.0011),31,6);
  dynamic('sewn outer selvedge '+s,lining,(u,v)=>foldPanel(s,.976+.024*u,.05+.925*v,false,.0012),6,28);
 }
 // Narrow strips at the back do not wrap the entire hip. The central
 // split stays clear of the seat and suggests the apron is actually tied.
 dynamic('short rear free sash',smalt,(u,v)=>foldPanel(1,u,v,true),16,22);
 dynamic('short rear sash sewn edge',dyed,(u,v)=>foldPanel(1,u,.955+.045*v,true,.0015),18,6);
 const waist=(u,v,d=0)=>{
  const t=(u-.5)*TAU,s=Math.sin(t),c=Math.cos(t),y=(-.002+.034*v+.005*Math.max(0,-c))*L;
  const back=c<0,x=(b.waist+.014+d)*s;
  const envelope=query(x,y,back),radius=lerp(.071,.104,Math.abs(c))*b.depth+.002;
  const z=origin+Math.sign(c)*((Math.max(radius,envelope/Math.max(.53,Math.abs(c)))+.003+d)*Math.abs(c));
  return [x,y,z];
 };
 dynamic('layered leather keeper belt',braid,waist,68,10);
 dynamic('turned belt edge',lining,(u,v)=>waist(u,.05+.15*v,.0012),68,5);
 const knot=(c,v)=>{
  const spineU=.776,ang=(spineU-.5)*TAU,[root,y,z]=waist(spineU,.60,.003);
  const f=1-Math.abs(c*2-1);
  return [root+(c-.5)*(.021+.009*v)+v*.017,y-.083*v+.007*Math.sin(TAU*c)*v,z+(.004+.004*f)*Math.sin(ang)+.013*v];
 };
 dynamic('side return tie',cord,knot,11,15);
 dynamic('creased leather knot cap',copper,(u,v)=>{
  const [x,y,z]=waist(.766+.022*u,.40+.22*v,.003);
  return [x,y+.0022*Math.sin(TAU*v),z+.0025*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
 },14,8);
 const attr=contact.geometry.attributes.position;
 clothFrames.push((phase,moving)=>{
  time=phase;walk=moving;
  for(const f of field)f.fill(0);
  // Source and panels share the same pelvis frame. Use the mesh's
  // current articulation data, and preserve sampling across limb gaps.
  if(worldFrom!==pelvis){worldFrom.updateWorldMatrix(true,false);pelvis.updateWorldMatrix(true,false);}
  for(let i=0;i<attr.count;i++){
   p.fromBufferAttribute(attr,i);
   if(worldFrom!==pelvis){q.copy(p);worldFrom.localToWorld(q);pelvis.worldToLocal(q);p.copy(q);}
   if(p.y<lo||p.y>hi||Math.abs(p.x)>reachX)continue;
   const f=field[p.z<origin?1:0],a=cellX(p.x),b=cellY(p.y),h=Math.abs(p.z-origin);
   for(let j=Math.max(0,Math.floor(b)-3);j<=Math.min(Y-1,b+3.7);j++)for(let k=Math.max(0,Math.floor(a)-3);k<=Math.min(P-1,a+3.7);k++){
    const candidate=h-.0031*Math.abs(k-a)-.0043*Math.abs(j-b);
    if(candidate>f[j*P+k])f[j*P+k]=candidate;
   }
  }
  for(const {mesh,f,c,r} of layers){
   const a=mesh.geometry.attributes.position;
   for(let j=0;j<=r;j++)for(let i=0;i<=c;i++)a.setXYZ(j*(c+1)+i,...f(i/c,j/r));
   a.needsUpdate=true;mesh.geometry.computeVertexNormals();
  }
 });
}
