import * as T from 'three';
import {applyRunoffShader} from './wash-runoff.mjs';
import {seatShade} from './court-daylight.mjs';

const limits=[-10.65,3.38,-5.48,-3.120];
const choose=n=>{const t=Math.sin(n*63.269+2.18)*43323.631;return t-Math.floor(t)};
const mix=(a,b,t)=>a+(b-a)*t;
const palettes=[
 '#6f726a','#686c68','#6e6b62','#818175','#7c7b70',
 '#676963','#686761','#737166','#7c7467','#777d76','#666c68',
].map(c=>new T.Color(c));
function clip(poly,px,pz,qx,qz){
 const a=qx-px,b=qz-pz,d=(qx*qx+qz*qz-px*px-pz*pz)*.5;
 const out=[];
 for(let i=0;i<poly.length;i++){
  const s=poly[i],t=poly[(i+1)%poly.length];
  const ds=a*s[0]+b*s[1]-d,dt=a*t[0]+b*t[1]-d;
  if(ds<=0)out.push(s);
  if((ds>0)!==(dt>0)){
   const f=ds/(ds-dt);
   out.push([mix(s[0],t[0],f),mix(s[1],t[1],f)]);
  }
 }
 return out;
}
export function courtStoneGeometry(){
 const [x0,x1,z0,z1]=limits;
 const sx=.364,sz=.256,centers=[];
 const nx=Math.ceil((x1-x0)/sx),nz=Math.ceil((z1-z0)/sz);
 for(let j=-1;j<=nz;j++)for(let i=-1;i<=nx;i++){
  const k=(j+2)*(nx+3)+i+2;
  const ox=(choose(k*29+27)-.5)*.53,oz=(choose(k*53+7)-.5)*.56;
  centers.push([x0+(i+.37+ox+.175*((j+2)%2))*sx,z0+(j+.5+oz)*sz,k]);
 }
 const vertices=[],colors=[],index=[];
 let stones=0,edgeStones=0;
 for(const [px,pz,k] of centers){
  let poly=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
  for(const [qx,qz,q] of centers){
   if(q===k||(px-qx)**2+(pz-qz)**2>.80)continue;
   poly=clip(poly,px,pz,qx,qz);
   if(poly.length<3)break;
  }
  if(poly.length<3)continue;
  const area=poly.reduce((s,[x,z],i)=>s+x*poly[(i+1)%poly.length][1]-z*poly[(i+1)%poly.length][0],0)*.5;
  if(area<.008)continue;
  const touching=poly.some(([x,z])=>Math.min(x-x0,x1-x,z-z0,z1-z)<.00004);
  // Mitred stone corners have finite widths. Faces crown, then roll over
  // real sloped edges into a recessed lime bed.
  let ax=0,az=0;
  for(const [x,z] of poly){ax+=x;az+=z;}
  ax/=poly.length;az/=poly.length;
  const outline=poly.flatMap(([x,z],j)=>{
   const last=poly[(j+poly.length-1)%poly.length],next=poly[(j+1)%poly.length];
   const snip=.09+.12*choose(k*11+j);
   return [[mix(x,last[0],snip),mix(z,last[1],snip)],[mix(x,next[0],snip*.79),mix(z,next[1],snip*.79)]];
  });
  const wall=(-4.43-az),underPath=Math.max(0,1-Math.abs(az+3.7)*1.32);
  const base=palettes[Math.floor(choose(k*71+49)*palettes.length)];
  const camber=.068+.003*choose(k*37+16)+.006*underPath;
  const sX=(choose(k*19+8)-.5)*.032,sZ=(choose(k*71+11)-.5)*.039;
  const start=vertices.length/3;
  for(let ring=0;ring<3;ring++)for(const [j,[x,z]] of outline.entries()){
   const edge=Math.hypot(x-ax,z-az);const inset=[.0037,.0067,.016+.011*choose(k*67+j)][ring];
   const w=Math.min(.44,inset/edge);
   const h=[.0595,.0639,camber][ring]+(ring===2?(x-ax)*sX+(z-az)*sZ:0);
   vertices.push(mix(x,ax,w),h,mix(z,az,w));
   const wear=(.84+.20*choose(k*29+17))*(1-.10*Math.max(0,wall));const v=[.61,.78,1][ring]*wear;
   colors.push(base.r*v,base.g*v,base.b*v);
  }
  const N=outline.length,center=vertices.length/3;
  vertices.push(ax,camber+.0018,az);
  colors.push(base.r,base.g,base.b);
  for(let j=0;j<N;j++){
   const i=(j+1)%N;
   index.push(center,start+2*N+i,start+2*N+j);
   for(let r=0;r<2;r++){
    const p=start+r*N+j,q=start+r*N+i,u=p+N,v=q+N;
    index.push(u,q,p,u,v,q);
   }
  }
  stones++;if(touching)edgeStones++;
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.setIndex(index);g.computeVertexNormals();g.computeBoundingBox();
 return {g,stones,edgeStones};
}
const grit=`
varying vec3 rookFlag;
float flake(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float granular(vec3 p){
 vec3 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec4 a=vec4(flake(q),flake(q+vec3(1,0,0)),flake(q+vec3(0,1,0)),flake(q+vec3(1,1,0)));
 vec4 b=vec4(flake(q+vec3(0,0,1)),flake(q+vec3(1,0,1)),flake(q+vec3(0,1,1)),flake(q+vec3(1,1,1)));
 vec4 c=mix(a,b,f.z);return mix(mix(c.x,c.y,f.x),mix(c.z,c.w,f.x),f.y);
}
vec3 flagRefine(vec3 p,vec3 n,float h){
 vec3 x=dFdx(p),y=dFdy(p),a=cross(y,n),b=cross(n,x);
 float t=dot(x,a);return normalize(abs(t)*n-sign(t)*(dFdx(h)*a+dFdy(h)*b));
}
`;
function materialBed(bed=false,court=false,clearForecourt=false,spillClock=null){
 const m=new T.MeshStandardMaterial({name:bed?'Rook grit-filled joints':'Rook cut flagstone faces and bevels',
 color:bed?'#625e53':'#ffffff',vertexColors:!bed,roughness:.88});
 m.customProgramCacheKey=()=> (bed?'rook-flag-bed/1':'rook-flag-face/1')+(court?'/stone-seat':'')+(clearForecourt?'/north-storage':'')+(spillClock?'/wash-rill':'');
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 rookFlag;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n rookFlag=(modelMatrix*vec4(position,1.)).xyz;');
  const contact=clearForecourt?seatShade.split('\n').filter(line=>!line.includes('vec2(2.34,-4.51)')&&!line.includes('vec2(3.04,-4.88)')).join('\n'):seatShade;
  s.fragmentShader=grit+(court?contact:'')+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=rookFlag;
   float layer=granular(vec3((p.x+.37*p.z)*23.,(p.y+.22*p.x)*51.,p.z*24.));
   float salt=granular(p*180.), pits=granular(p*102.);
   float travel=smoothstep(.36,.68,granular(vec3(p.x*1.82,p.y,p.z*3.97)));
   float mineral=smoothstep(.73,.94,pits)*clamp(.61+.52*layer,0.,1.);
   diffuseColor.rgb*=mix(vec3(.70,.73,.72),vec3(1.21,1.18,1.07),layer)*(.80+.2*salt+.15*pits)*(.76+.24*travel);
   diffuseColor.rgb+=vec3(.038,.035,.027)*mineral;
   float h=(layer-.5)*.00188+(pits-.5)*.0015+(salt-.5)*.00045;
   h*=1.-smoothstep(.002,.018,max(length(dFdx(p)),length(dFdy(p))));
  `).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal=flagRefine(-vViewPosition,normal,h);');
  if(court)s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
   float seat=stoneContact(rookFlag);
   reflectedLight.indirectDiffuse*=1.-.62*seat;
   reflectedLight.indirectSpecular*=1.-.49*seat;
   reflectedLight.directDiffuse*=1.-.075*seat;
  `);
  if(spillClock)applyRunoffShader(s,spillClock);
 };
 return m;
}
export function installCourtStone(scene,court=false,clearForecourt=false,spillClock=null){
 const parsed=courtStoneGeometry(),[x0,x1,z0,z1]=limits;
 const root=new T.Group();
 root.name='South washstand paving apron';
 const bed=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),materialBed(true,court,clearForecourt,spillClock));
 bed.rotation.x=-Math.PI/2;bed.position.set((x0+x1)/2,.0611,(z0+z1)/2);bed.receiveShadow=true;
 const stones=new T.Mesh(parsed.g,materialBed(false,court,clearForecourt,spillClock));
 stones.receiveShadow=true;root.add(bed,stones);scene.add(root);
 const bounds=parsed.g.boundingBox;
 return {stones:parsed.stones,edgeStones:parsed.edgeStones,draws:2,
  triangles:parsed.g.index.count/3+2,visualOnly:true,limits,bounds:[bounds.min.toArray(),bounds.max.toArray()]};
}

export function dryDrainCourse(tieRoad=false,spillClock=null){
 const mat=new T.MeshStandardMaterial({name:'Hand-laid gutter headers of the Rook court',color:'#ffffff',roughness:.91});
 mat.customProgramCacheKey=()=> (tieRoad?'rook-flag-drain/road-1':'rook-flag-drain/1')+(spillClock?'/wash-rill':'');
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 rookFlag;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n rookFlag=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=grit+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=rookFlag;float z=-p.z;
   float r=z<2.35?0.:z<2.65?1.:z<3.02?2.:3.;
   float w=r==2.?2.72:r==3.?3.76:3.61;
   float x=p.x*w+(r==1.?.47:r==2.?.23:0.);
   x+=.13*(granular(vec3(p.x*4.3,r*4.5,1.3))-.5);
   float id=floor(x),u=fract(x);
   float bend=(granular(vec3(p.x*22.7,7.2,z*22.))*2.-1.)*.012;
   float xx=min(u,1.-u);
   float rowEdge=min(min(abs(z-2.04),abs(z-2.35)),min(min(abs(z-2.65),abs(z-3.02)),abs(z-3.12)));
   float face=smoothstep(.005,.045,xx+bend)*smoothstep(.002,.019,rowEdge+bend*.32);
   float rock=flake(vec3(id,r,22.7));
   float scale=granular(vec3(p.x*36.,4.13,z*42.)),mica=granular(vec3(p.x*134.,32.,z*149.));
   vec3 tint=mix(vec3(.133,.126,.108),vec3(.212,.210,.183),rock);
   tint=mix(tint,vec3(.111,.124,.118),.42*step(.78,rock));
   tint*=r==2.?.77:r==3.?1.08:1.;
   vec3 mortar=vec3(.074,.065,.051)*(.74+.25*scale+.18*mica);
   float finish=(.75+.27*scale+.16*mica);
   diffuseColor.rgb*=mix(mortar,tint*finish,face);
   ${tieRoad?`float cf=(p.x-9.96)/3.1;
     float soil=(.48+.52*granular(vec3(p.x*6.7,z*12.5,19.4)))*exp(-cf*cf);
     float wash=1.-smoothstep(2.08,2.38,z);
     float retained=soil*(.31*wash+.13*(1.-face));
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.85,.86,.68)+vec3(.029,.025,.006),retained);
   `:''}
   float h=.0032*face+(scale-.5)*.0011+(mica-.5)*.00026;
   h*=1.-smoothstep(.003,.014,max(length(dFdx(p)),length(dFdy(p))));
  `).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal=flagRefine(-vViewPosition,normal,h);');
  if(spillClock)applyRunoffShader(s,spillClock);
 };
 return mat;
}
