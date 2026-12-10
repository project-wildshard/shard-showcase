import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {fitStoneToGround,chippedCorners} from './market-aprons.mjs';

const L=T.MathUtils.lerp,S=T.MathUtils.smoothstep,C=s=>new T.Color(s);
const H=k=>{const q=Math.sin(k*42.389+5.7)*14359.91;return q-Math.floor(q);};
const clay=C('#817861'),moss=C('#626848'),silt=C('#6d6250'),slate=C('#968874'),sand=C('#a3987c');
const stations=63,sections=19;

// A low retained bank with an inset toe and diffuse trailing edge. It follows
// the existing drainage alignment on the far side of the protected cartway.
export function buildMoversYardEarthworks({root,floorY,roadDistance,eastPts,westPts}){
 const d=drafter();
 const get=(x,z)=>{
  const y=floorY(x,z);
  if(y===null||y<-.095||y>.15)throw Error('Missing Movers earthwork support '+[x,z,y]);
  return y;
 };
 const earth=(side,anchors)=>{
  const east=side>0,palette=east?slate:C('#8d7b61'),shoulder=east?clay:C('#887951');
  const curve=new T.CatmullRomCurve3(anchors.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');
  const front=east?[0,3,2,0,2,1]:[0,1,2,0,2,3];
  const colorSeed=east?0:173;
  let closest=Infinity,highest=-Infinity;
  const bed=(s,u,h)=>{
   const p=curve.getPointAt(s),v=curve.getTangentAt(s),w=side*(u+(east?.31:.125)*Math.sin(Math.PI*s)**2),x=p.x-v.z*w,z=p.z+v.x*w;
   const offset=roadDistance(x,z),y=get(x,z);
   if(offset<4.31)throw Error('Earthworks cross the protected approach '+[x,z,offset]);
   closest=Math.min(closest,offset);highest=Math.max(highest,h);
   return [x,y+h,z];
  };
  const taper=s=>S(s,0,.13)*(1-S(s,.88,1));
  const crown=s=>east?.49+.23*Math.sin(s*3.08)+.105*Math.sin(s*10.7):.39+.28*Math.sin(s*2.7)+.12*Math.sin(s*12.1);
  const P=[],K=[],I=[],shore=[],original=[];
  for(let j=0;j<=stations;j++)for(let i=0;i<=sections;i++){
   const s=j/stations,k=i/sections,wide=east?2.67+.55*Math.sin(s*4.8)+.35*Math.sin(s*12):2.25+.62*Math.sin(s*8.1)+.21*Math.cos(s*16.4);
   const u=.015+(wide-.015)*k;
   const rise=taper(s)*(1-S(k,.02,1))*(crown(s)-.075+.105*Math.sin(k*7.3+s*10.3));
   const p=bed(s,u,rise+.006);
   P.push(...p);shore.push(k,s);
   const green=S(k,.04,.54)*(.59+.24*Math.sin(s*19+k*8)+.13*H(j*37+i));
   const tint=shoulder.clone().lerp(moss,green).lerp(silt,.22*(1-k)*H(i+j*13));
   K.push(...tint.multiplyScalar(.93+.12*H(j*57+i)).toArray());
   if(j&&i){const n=j*(sections+1)+i,q=sections+1;if(east)I.push(n-q-1,n-q,n-1,n-1,n-q,n);else I.push(n-q-1,n-1,n-q,n-1,n,n-q);}
   if(i===sections&&j%9===0)original.push([p[0],get(p[0],p[2]),p[2]]);
  }
  const g=surf(P,I);
  g.setAttribute('color',new T.Float32BufferAttribute(K,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(shore,2));
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.98,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  m.customProgramCacheKey=()=> 'Movers graded toe v1';
  m.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 meUV; varying vec2 meXZ;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
    '#include <worldpos_vertex>\n meUV=uv; meXZ=(modelMatrix*vec4(transformed,1.)).xz;');
   s.fragmentShader=`varying vec2 meUV; varying vec2 meXZ;
     float meHash(vec2 p){p=fract(p*vec2(.1327,.1197));p+=dot(p,p.yx+23.13);return fract((p.x+p.y)*p.y);}
     float meNoise(vec2 p){
       vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
       return mix(mix(meHash(i),meHash(i+vec2(1.,0.)),f.x),mix(meHash(i+vec2(0.,1.)),meHash(i+1.),f.x),f.y);
     }
    `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     {
       float water=meNoise(meXZ*vec2(1.73,.49));
       float grain=meNoise(meXZ*23.0),fade=1.-smoothstep(.020,.095,max(length(dFdx(meXZ)),length(dFdy(meXZ))));
       diffuseColor.rgb*=.88+.24*water+.23*(grain-.5)*fade;
       diffuseColor.a*=smoothstep(0.,.075,meUV.y)*(1.-smoothstep(.94,1.,meUV.y))*(1.-smoothstep(.62,1.,meUV.x+.21*(water-.5)));
     }`);
  };
  const dirt=new T.Mesh(g,m);dirt.name=(east?'East':'West')+' Movers bank · graded fill';dirt.receiveShadow=true;root.add(dirt);
  // Mortared structure: recessed core, separated and staggered true-depth
  // ashlar, bedded cap profile, and a dark catch channel at the toe.
  function quad(kind,a,b,c,e,col,order=[0,1,2,0,2,3]){d.add(kind,surf([...a,...b,...c,...e],order),col,null,.044);}
  for(let j=0;j<stations;j++){
   const a=j/stations,b=(j+1)/stations;
   for(const [i,[u,v,ha,hb]] of (east?[[-.55,-.34,.009,.020],[-.34,-.19,.020,.048],[-.19,.048,.048,.065]]:[[-.37,-.18,.011,.035],[-.18,.045,.035,.071]]).entries()){
    quad('road',bed(a,u,ha),bed(b,u,ha),bed(b,v,hb),bed(a,v,hb),
     silt.clone().lerp(palette,i*.17+(east?0:.29)).multiplyScalar(.86+.16*H(j*5+i)),front);
   }
   const at=s=>taper(s)*(crown(s)+.043);
   quad('limestone',bed(a,-.148,-.02),bed(b,-.148,-.02),bed(b,-.148,at(b)),bed(a,-.148,at(a)),palette.clone().multiplyScalar(.74+.11*H(j)),front);
   quad('limestone',bed(a,-.162,at(a)),bed(b,-.162,at(b)),bed(b,.19,at(b)-.025),bed(a,.19,at(a)-.025),sand.clone().multiplyScalar(.85+.17*H(j*4)),front);
  }
  let blocks=0;
  for(let r=0;r<3;r++){
   for(let a=.027+r*.014,j=0;a<.969;j++){
    const k=r*1051+j*79+colorSeed,b=Math.min(.979,a+.035+.038*H(k));
    const t=(a+b)*.5;
    if(b-a<.011)break;
    const lip= -.165-.088*(1-r/3)+.025*H(k+4), col=palette.clone().lerp(sand,H(k+6)*.47).multiplyScalar(.81+.29*H(k+51));
    const h=(s,r)=>taper(s)*crown(s)*(r/3);
    const outline=[[a,-.189,0],[a+.005,lip,0],[b-.005,lip-.015*H(k+6),0],[b,-.185,0]];
    const pts=[];
    for(let layer=0;layer<3;layer++)for(const [s,u] of outline){
     const x=s+(t-s)*(layer===2?.11:0),y=h(x,r)+(layer===2?(h(x,r+1)-h(x,r))*.98:layer*.024)-.015;
     pts.push(bed(x,u+(layer===2?.027:0),y));
    }
    for(let i=0;i<3;i++){
     quad('limestone',pts[i],pts[i+1],pts[i+5],pts[i+4],col,front);
     quad('limestone',pts[i+4],pts[i+5],pts[i+9],pts[i+8],col,front);
     const a0=bed(outline[i][0],.13,h(outline[i][0],r+1)-.019),b0=bed(outline[i+1][0],.13,h(outline[i+1][0],r+1)-.019);
     quad('limestone',pts[i+8],pts[i+9],b0,a0,col,front);
    }
    blocks++;a=b+.004+H(k+7)*.003;
   }
  }
  return {length:curve.getLength(),blocks,highest,closestToCartway:closest,original};
 };
 const east=earth(1,eastPts),west=earth(-1,westPts);
 // The canopy already marks a loading destination. Fit its working surface
 // to the old ground, starting with a tight central setted bay and running
 // out to irregular single stones toward the existing road, not across it.
 let setts=0,skipped=0,minPad=Infinity;
 const zone=[-111.25,-102.1,-85.86,-81.62],contact=[];
 const [x0,x1,z0,z1]=zone;
 const padFloor=(x,z)=>{
  if(x<x0||z<z0||x>x1||z>z1)return null;
  const off=roadDistance(x,z);
  if(off<5.25)return null;
  minPad=Math.min(minPad,off);return get(x,z);
 };
 for(let z=z0+.01,row=0;z<z1-.14;row++){
  const k=8253+row*663,end=Math.min(z1,z+.315+.115*H(k)),v=((z+end)*.5-z0)/(z1-z0);
  const begin=x0+.18+.35*H(k+6),last=x1-.17-.88*Math.abs(v-.50)**.56-.37*H(k+44);
  for(let x=begin,j=0;x<last-.11;j++){
   const n=k+j*193,b=Math.min(last,x+.21+.36*H(n)+(j===0&&row%2?.10:0)),dep=(x-x0)/(x1-x0);
   if((dep<.65||H(n+105)>.12+(dep-.65)*1.50)&&
    fitStoneToGround(d,chippedCorners(x+.006,b-.009,z+.008,end-.009,n),padFloor,.022+.011*H(n+21),
     sand.clone().lerp(silt,.10+.42*H(n+3)+.13*dep).multiplyScalar(.89+.19*H(n+18)),n)){
    setts++;if(row%3===0&&j%3===0)contact.push([(x+b)*.5,get((x+b)*.5,(z+end)*.5),(z+end)*.5]);
   }else skipped++;
   x=b+.009;
  }
  z=end+.008;
 }
 const batches=d.attach(root);
 if(east.blocks<44||west.blocks<44||setts<110||Math.min(east.highest,west.highest)<.46)throw Error('Movers earthwork misses required coverage');
 return {east,westBank:west,
  west:{setts,skipped,zone,minPad,maxLift:.033,contact},batches,nativeFloorChanged:false,nativeCollisionChanged:false};
}
