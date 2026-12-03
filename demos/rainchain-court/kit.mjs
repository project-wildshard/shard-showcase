import * as T from 'three';
import {stone} from './stone.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),cache=new Map();
const geo=(k,mk)=>{if(!cache.has(k))cache.set(k,mk());return cache.get(k);};
const m=(color,roughness,metalness=0,extra={})=>new T.MeshPhysicalMaterial({color,roughness,metalness,...extra});
const green=m(0x4b796d,.53,.42), copper=m(0x9b613e,.34,.75), brite=m(0xcc9361,.33,.75), iron=m(0x293636,.5,.53), water=m(0x729599,.17,.29,{clearcoat:.95,clearcoatRoughness:.11}), drop=m(0xcbebed,.18,.23,{clearcoat:1,emissive:0x274d52,emissiveIntensity:.45});
const dark=m(0x3a4037,.84), moss=m(0x535b32,.93);
function o(g,geom,mat,n,x=0,y=0,z=0){const a=new T.Mesh(geom,mat);a.name=n;a.position.set(x,y,z);g.add(a);a.castShadow=true;a.receiveShadow=true;return a;}
const b=(g,w,h,d,mat,n,x,y,z)=>o(g,geo("b/"+[w,h,d],()=>new T.BoxGeometry(w,h,d)),mat,n,x,y,z);
const ring=(g,r,t,mat,n,x,y,z,nr=36)=>o(g,geo("r/"+[r,t,nr],()=>new T.TorusGeometry(r,t,7,nr)),mat,n,x,y,z);
const tube=(g,points,r,mat,n)=>o(g,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>V(...p))),24,r,7,false),mat,n);
function lathe(g,p,mat,n,x,y,z,segments=32,petal=0){
 const key='l/'+JSON.stringify([p,segments,petal]);
 if(cache.has(key))return o(g,cache.get(key),mat,n,x,y,z);
 const geom=new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),segments);
 if(petal){const ar=geom.attributes.position;for(let i=0;i<ar.count;i++){const a=Math.atan2(ar.getZ(i),ar.getX(i)),r=Math.hypot(ar.getX(i),ar.getZ(i));ar.setY(i,ar.getY(i)+Math.cos(a*6)*petal*Math.pow(Math.min(r/.15,1),3));}geom.computeVertexNormals();}
 cache.set(key,geom);return o(g,geom,mat,n,x,y,z);
}
export function chain(height){
 const g=new T.Group();g.name='Copper rain cup chain';
 const n=10, stemX=0, stemZ=0, bottom=.29, interval=(height-bottom-.15)/(n-1);
 const armY=height+.062;
 const flange=b(g,.148,.225,.036,iron,'Wall flange on rear',0,armY-.041,-.370);
 b(g,.18,.102,.43,copper,'Swept copper feed tray',0,armY+.095,-.196).rotation.x=.10;
 for(const x of [-.101,.101]){const a=b(g,.022,.054,.42,brite,'Turned up gutter lip',x,armY+.129,-.191);a.rotation.x=.10;}
 tube(g,[[0,armY-.1,-.378],[0,armY-.146,-.30],[0,armY-.10,-.174],[0,armY-.016,0]],.015,iron,'Forged hooked gutter brace');
 for(const y of [armY-.11,armY+.021])o(g,new T.SphereGeometry(.016,8,6),brite,'Bracket rivet',0,y,-.37).scale.z=.6;
 for(let i=0;i<n;i++){
  const y=bottom+i*interval, r=1+(i%3-1)*.066, z=stemZ+(i%2?.014:-.013);
  const pts=[[.027,0],[.039,.005],[.058,.017],[.082,.035],[.117,.068],[.134,.103],[.14,.116],[.137,.12],[.131,.113],[.124,.094],[.108,.064],[.075,.036],[.052,.02],[.025,.014]].map(([u,v])=>[u*r,v]);
  const cup=lathe(g,pts,i%3===1?copper:green,'Spun rain bell '+String(i+1).padStart(2,'0'),stemX,y,z,42,.012);cup.rotation.y=i*.29;
  lathe(g,[[.032,0],[.043,.005],[.05,.012],[.048,.016],[.034,.016]],brite,'Copper drain collar',0,y-.006,z,24);
  const eye=ring(g,.040,.007,iron,'Forged link',0,y+.166,z,16);eye.scale.y=1.35;eye.rotation.y=i*Math.PI/2;
  if(i>0){const wrap=ring(g,.047,.005,copper,'Wire join',0,y-.035,z,16);wrap.scale.y=1.35;wrap.rotation.y=(i+1)*Math.PI/2;}
 }
 // Each droplet has a unique animated node. Scale keyframes hide wrap resets.
 const track=[],nodes=[],duration=3;
 for(let i=0;i<n;i++){
  const upper=bottom+i*interval, lower=i?upper-interval+.123:.132;
  const a=o(g,geo("droplet",()=>new T.SphereGeometry(.019,12,9)),drop,'Rain_'+i,0,upper-.019,0);a.castShadow=false;nodes.push(a);
  const ph=(i*.173)%1,times=[],pos=[],sca=[];
  for(let j=0;j<=90;j++){
   const t=j/30,f=(t+ph)%1,far=(f<.67?f/.67:0),fade=f<.67?Math.min(1,f*75,(.67-f)*70):.0001;
   times.push(t);pos.push(Math.sin(f*5+i)*.012,T.MathUtils.lerp(upper-.027,lower,far*far),.006*Math.cos(f*9+i));sca.push(Math.max(.0001,fade),Math.max(.0001,fade)*(1+far*1.65),Math.max(.0001,fade));
  }
  track.push(new T.VectorKeyframeTrack(a.name+'.position',times,pos),new T.VectorKeyframeTrack(a.name+'.scale',times,sca));
 }
 return {g,nodes,clip:new T.AnimationClip('Runoff | 3 s loop',duration,track)};
}
export function basin(){
 const g=new T.Group();g.name='Sandstone catch and lead leaf grill';
 const limestone=m(0xc2ae8b,.84,0,{map:stone(73)});
 const p=[[0,.003],[.437,.003],[.455,.022],[.458,.046],[.435,.072],[.416,.133],[.403,.15],[.357,.151],[.331,.128],[.292,.071],[.21,.049],[0,.049]];
 const a=lathe(g,p,limestone,'Rounded octagonal catchstone',0,0,0,8);a.rotation.y=Math.PI/8;
 lathe(g,[[0,.101],[.280,.101],[.288,.099],[.288,.095],[0,.095]],water,'Recessed standing water',0,0,0,48);
 const frame=ring(g,.313,.013,iron,'Forged opening rim',0,.122,0,40);frame.rotation.x=-Math.PI/2;
 for(let i=-3;i<=3;i++){const x=i*.072,z=Math.sqrt(.307*.307-x*x);b(g,.019,.017,2*z,iron,'Leaf grate slat',x,.135,0);}
 const outlet=b(g,.23,.027,.109,dark,'Back outlet to the wall',0,.037,-.413);
 for(let i=0;i<12;i++){
  const ang=i*.47,rad=.296+i%3*.007;
  const x=rad*Math.cos(ang),z=rad*Math.sin(ang);
  const blob=o(g,geo("moss",()=>new T.SphereGeometry(.014,7,5)),moss,'Moss in wet rim',x,.115,z);blob.scale.set(1.35,.44,.75);
 }
 for(const x of [-.27,.27])o(g,new T.SphereGeometry(.021,10,7),brite,'Bronze lift stud',x,.151,0).scale.y=.54;
 return g;
}
