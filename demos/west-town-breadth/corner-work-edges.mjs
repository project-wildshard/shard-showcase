import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';
const C=s=>new T.Color(s), R=n=>{const f=Math.sin(n*28.881+7.76)*39719.16;return f-Math.floor(f);};

function sailCorner(d,l,ground){
 const x=l.x0+.40,z=l.z0+.40;
 const anchors=[[x-.18,z-.17],[x+.51,z-.24],[x-.27,z+.69]].map(([a,b])=>[a,ground(a,b),b]);
 if(anchors.some(([,y])=>y==null))throw Error('Sailmaker corner is not grounded');
 const slate=C('#918b77'),cut=C('#ada086'),core=C('#716854');
 const poly=(r,p)=>[[-r,-.08],[-.08,-.08],[-.08,-r],[p,-r],[p,p-.127],[p-.127,p],[-r,p]];
 const solid=(m,pts,y,top,c,bevel)=>{
  const g=new T.ExtrudeGeometry(new T.Shape(pts.map(([u,v])=>new T.Vector2(x-u,v-z))),{depth:top-y,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1,curveSegments:1});
  g.rotateX(-Math.PI/2).translate(0,y,0);d.add(m,g,c,null,.023);
 };
 const y0=Math.min(0,...anchors.map(p=>p[1]))-.025;
 solid('limestone',poly(.94,.169),y0,.235,slate,.01);
 solid('limestone',poly(.96,.112),.232,3.92,core,0);
 let courses=0;
 for(let y=.26,j=0;y<3.82;j++){
  const h=.208+.14*R(49*j),top=Math.min(y+h,3.90),p=.120+.045*R(j*81),r=j%2?.89:.719;
  const q=poly(r,p);
  // Long and short keys alternate into opposite walls.
  for(const v of q)if(j%2&&v[0]<-.25)v[0]+=.21;
  for(const v of q)if(j%2===0&&v[1]<-.25)v[1]+=.17;
  solid('limestone',q,y,top,slate.clone().lerp(cut,.28+.57*R(j*73)).multiplyScalar(.91+.21*R(311*j)),.007);
  courses++;y=top+.015;
 }
 solid('limestone',poly(.79,.170),3.89,4.026,cut,.011);
 return {lot:19,projection:.181,courses,anchors,doorAxesChanged:false};
}

function southCross(d,ground){
 // Begin just inside the frontage setback and feather into the stock
 // court with support checks. Broad blocks at the wall break into worn
 // setts at the pedestrian edge, with a wheel strip along the bend.
 const x0=-73.65,x1=-59.72,z0=33.37,z1=36.18;
 const band=x=>34.31+.22*Math.sin((x+70)*.31)+.105*Math.sin((x+63)*.89);
 const b=C('#837665'),gray=C('#968875'),sharp=C('#a99a83'),joint=C('#6e665a');
 let count=0,samples=0,bed=0;
 const f=(x,z)=>{const y=ground(x,z);samples++;return y!=null&&y>-.067&&y<.17?y:null;};
 for(let x=x0,i=0;x<x1-.1;i++){
  const q=Math.min(x1,x+.38+.38*R(i*49)),at=(x+q)/2,
   gain=T.MathUtils.smoothstep(at,x0,x0+1.12)*(1-T.MathUtils.smoothstep(at,x1-1.2,x1));
  for(let z=z0,j=0;z<z1-.10;j++){
   const k=i*83+j*13,near=Math.abs(z-band(at))<.22, next=Math.min(z1,z+(near?.21:.32)+.21*R(k)),mid=(z+next)/2;
   const g=gain*T.MathUtils.smoothstep(mid,z0,z0+.77);
   const a=[[x,z],[q,z],[x,next],[q,next]],ys=a.map(([u,v])=>f(u,v));
   if(g>.18&&ys.every(y=>y!==null)&&Math.max(...ys)-Math.min(...ys)<.09){
    const steel=Math.exp(-Math.pow((mid-band(at))/.25,2));
    d.add('road',surf(a.flatMap(([u,v],n)=>[u,ys[n]+.006+.009*g,v]),[0,2,1,1,2,3]),joint.clone().lerp(b,.24+.25*steel),null,.009);bed++;
    const chip=chippedCorners(x+.011,q-.015,z+.012,next-.01,k);
    if(R(k+71)<g*.50+.43&&fitStoneToGround(d,chip,(u,v)=>{const y=f(u,v);return y==null?null:y+.006+.007*g;},.014+.012*g,gray.clone().lerp(sharp,.13+.18*R(k+41)).lerp(b,steel*.32).multiplyScalar(.86+.31*R(k+19)),k,'road'))count++;
   }
   z=next;
  }
  x=q;
 }
 if(count<78)throw Error('South Cross apron has insufficient support: '+count);
 return {lots:[36,37],bounds:[x0,x1,z0,z1],count,samples,bed,sourceGroundChanged:false};
}

export function fitCornerWorkEdges({scene,lots,floorY}){
 const d=drafter(),g=new T.Group();
 const sail=sailCorner(d,lots[18],floorY),apron=southCross(d,floorY);
 g.name='Work edges: Sailmaker folded corner and South Cross apron';
 const triangles=d.attach(g);scene.add(g);
 return {sail,apron,triangles,renderOnly:true};
}
