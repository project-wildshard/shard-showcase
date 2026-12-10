import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';

const C=s=>new T.Color(s),r=k=>{const x=Math.cos(k*71.31+3.42)*43716.49;return x-Math.floor(x);};
const profile=(q)=>{
 const {u,w,b,y,cap}=q,k=w*.5;
 return [[u-k,b],[u+k,b],[u+k,y],
  ...Array.from({length:22},(_,i)=>{const a=(i+1)*Math.PI/22;return [u+k*Math.cos(a),y+cap*Math.sin(a)];})];
};
const rectangle=(u,b,w,h)=>[[u-w/2,b],[u+w/2,b],[u+w/2,b+h],[u-w/2,b+h]];
function maker(d,t){
 let seq=0;
 // Keep existing face and roof color sequences fixed; these added
 // elements use explicit independent shading seeds.
 const p=(m,poly,a,b,col,seed)=>d.add(m,prism(poly,a,b),col,t,.026,seed??312+seq++);
 const b=(m,u,y,z,w,h,dep,col)=>d.add(m,new T.BoxGeometry(w,h,dep).translate(u,y,z),col,t,.028,801+seq++);
 const plane=(m,verts,col)=>d.add(m,surf(verts.flat(),[0,1,2,0,2,3,0,2,1,0,3,2]),col,t,.025,919+seq++);
 const beam=(m,a,b,w,dep,col)=>{
  const p=new T.Vector3(...a),q=new T.Vector3(...b),v=q.clone().sub(p),mid=p.clone().lerp(q,.5);
  const g=new T.BoxGeometry(w,v.length(),dep).applyQuaternion(
   new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())).translate(...mid.toArray());
  d.add(m,g,col,t,.022,1101+seq++);
 };
 return {p,b,plane,beam};
}

export function fitSawyerDryingReturn({d,t,w,h,s,frontWall}){
 if(w<11.95||h<10.1)throw Error('Sawyer drying bays need the original return');
 const {p,b,plane,beam}=maker(d,t);
 const oak=C('#594a38'),light=C('#8d7655'),plank=C('#6f674d'),mortar=C('#827e6b'),shade=C('#3c392c');
 const bays=[
  {u:-w*.281,w:w*.307,b:1.08,top:2.58,open:true},
  {u:w*.277,w:w*.281,b:1.12,top:2.63,open:false}
 ];
 const cuts=bays.map(q=>rectangle(q.u,q.b,q.w,q.top-q.b));
 frontWall(d,w,h,t,s,{doors:true,back:true,serviceFace:{cuts}});
 for(const [i,q] of bays.entries()){
  const {u,w,b:lo,top,open}=q;
  p('oak',cuts[i],-.442,-.390,shade,i+119);
  // Deep dark reveal, independent plank shelf and actual overhead deck.
  // The stone plinth and the center door remain continuous.
  b('limestone',u,lo-.081,-.067,w+.326,.156,.486,mortar);
  b('oak',u,top+.097,.019,w+.297,.177,.327,oak);
  b('oak',u,lo+.134,.065,w+.11,.131,.422,light);
  for(const side of [-1,1]){
   b('oak',u+side*(w*.5+.064),(lo+top)/2,.029,.126,top-lo+.198,.245,oak);
   b('oak',u+side*(w*.5-.048),(lo+top)/2,-.154,.117,top-lo-.016,.193,plank);
   beam('oak',[u+side*(w*.5-.17),lo+.103,-.051],[u+side*(w*.5-.17),lo+.21,.242],.128,.110,oak);
  }
  for(let j=0;j<14;j++){
   const cx=u+(j-6.5)*w/14;
   b('oak',cx,lo+.142,.088,w/14-.009,.051,.375,plank.clone().multiplyScalar(.85+.24*r(i*37+j*113)));
  }
  if(open){
   // Boards sit below the sill line on two supported racks, not in the alley.
   for(let j=0;j<9;j++){
    const xx=u-w*.405+j*w*.101;
    const hi=.52+.27*r(j*23+9),root=lo+.201;
    const g=new T.BoxGeometry(.102,hi,.059).rotateZ(-.095+.055*r(j*91)).translate(xx,root+hi*.5,-.240+.087*r(j*23+11));
    d.add('oak',g,light.clone().multiplyScalar(.76+.26*r(j*187)),t,.018,j*379);
   }
   b('oak',u,lo+.51,-.177,w-.07,.115,.112,oak);
  }else{
   for(let j=0;j<19;j++){
    const x=u+(j-9)*w/19;
    b('oak',x,(lo+top)/2,-.159,w/19-.011,top-lo-.077,.099,plank.clone().lerp(oak,.12+.24*r(j*154)));
   }
   for(const y of [lo+.31,top-.31])b('iron',u,y,-.093,w*.875,.047,.043,C('#4c4d43'));
   b('oak',u,(lo+top)/2,-.091,.077,top-lo-.046,.083,light);
  }
  // A broad shaped swept hood carries rain out from the wooden lintel.
  const a=u-w/2-.163,bb=u+w/2+.163,back=top+.338,front=top+.139;
  plane('tile',[[a,front,.330],[bb,front,.330],[bb,back,-.034],[a,back,-.034]],C('#4d544b'));
  for(let j=0;j<10;j++){
   const x=a+(bb-a)*j/10,hi=a+(bb-a)*(j+.954)/10;
   plane('tile',[[x,front+.027,.334],[hi,front+.027,.334],[hi,back+.016,-.031],[x,back+.016,-.031]],
     C('#677168').multiplyScalar(.79+.29*r(j*23+i*119)));
  }
  beam('oak',[a,front-.011,.320],[bb,front-.011,.320],.074,.09,oak);
 }
 return {closedDryingBay:1,openTimberRack:1,originalDoor:true,originalUpperWindows:true,
  widestOpening:Math.max(...bays.map(x=>x.w)),maxEditedProjection:.367};
}

export function kilnDraftOpenings(w){
 return [
  {u:-w*.292,w:w*.206,b:1.05,y:1.694,cap:.212},
  {u:w*.290,w:w*.213,b:1.04,y:2.058,cap:.211}
 ];
}
export const kilnDraftCuts=w=>kilnDraftOpenings(w).map(profile);
export function fitKilnDraftReturn({d,t,w}){
 const {p,b,plane}=maker(d,t);
 const clay=C('#93674e'),darkClay=C('#735342'),ash=C('#a4937f'),iron=C('#555247'),coal=C('#3b3931');
 let courses=0,baffles=0;
 for(const [i,q] of kilnDraftOpenings(w).entries()){
  const {u,w,b:lo,y,cap}=q,a=w*.5;
  p('oak',profile(q),-.445,-.379,coal,i+40);
  // Splayed masonry throat with deeper, separated cast grille and backing.
  const edge=(r,angle,offset)=>[u+(r+offset)*Math.cos(angle),y+(cap+offset)*Math.sin(angle)];
  for(let j=0;j<23;j++){
   const low=(j+.047)*Math.PI/23,hi=(j+.953)*Math.PI/23,t=.185+.031*r(j*19+i*191);
   p('limestone',[edge(a,low,0),edge(a,low,t),edge(a,hi,t),edge(a,hi,0)],-.124,.121+.017*r(j*15),clay.clone().lerp(ash,.19+.29*r(j*182+i*53)),j*16);
   courses++;
  }
  const A=u-a,B=u+a;
  for(const [si,sign] of [[0,-1],[1,1]]){
   const x0=sign<0?A:B,outer=x0+sign*.445;
   for(let j=0;j<7;j++){
    const bottom=.071+j*(y-.075)/7,head=.071+(j+1)*(y-.075)/7-.013;
    const a=outer+(x0-outer)*(.02+.15*j/7),l=Math.min(x0,a),h=Math.max(x0,a);
    if(head>lo&&Math.abs(h-l)<.2)continue;
    p('limestone',[[l+.016,bottom+.009],[h-.013,bottom],[h,bottom+.064],[h-.012,head-.034],[h-.024,head],[l+.026,head],[l,head-.046],[l+.005,bottom+.038]],
      -.151,.131+.064*(1-j/7),clay.clone().lerp(darkClay,.14+.42*r(si*111+i*67+j*50)),j*22);
    courses++;
   }
  }
  for(let j=0;j<13;j++){
   const v=(j-6)*w/13,x=u+v,roof=y+cap*Math.sqrt(1-(v/a)**2);
   const hi=roof-.067,low=lo+.062;
   b('iron',x,(low+hi)/2,-.176,.047,hi-low,.115,iron.clone().multiplyScalar(.77+.19*r(j*77+i*93)));
   baffles++;
  }
  for(const pct of [.31,.75])b('iron',u,lo+pct*(y-lo),-.153,w-.087,.055,.081,iron);
  b('limestone',u,lo-.059,-.034,w+.329,.12,.413,ash);
  // Soot-dark stone throat seating, bored below each opening. Keep all
  // stones against the wall and put nothing in the original access strip.
  for(let j=0;j<3;j++){
   const bottom=.052+j*(lo-.151)/3,head=.053+(j+1)*(lo-.151)/3-.017;
   const x0=u-a-.171+j*.031,x1=u+a+.165-j*.030;
   p('limestone',[[x0+.03,bottom],[x1-.021,bottom],[x1,bottom+.074],[x1-.04,head],[x0+.037,head],[x0,bottom+.070]],
     -.098,.231-j*.021,ash.clone().lerp(darkClay,.29+.23*r(i*87+j*21)),j);
  }
  plane('limestone',[[u-a-.187,lo-.12,.018],[u+a+.187,lo-.12,.018],[u+a+.211,lo-.218,.245],[u-a-.211,lo-.218,.245]],ash.clone().multiplyScalar(.83));
 }
 return {draftArches:2,firedStoneUnits:courses,recessedGrilleBars:baffles,originalDoor:true,loadingBaysKept:true,maxEditedProjection:.245};
}

// Close the pale gap between the two working frontages on the original
// support mesh. No stepping lip, new plane, or changes to the collider.
const wash=`
varying vec3 sxcWorld;
float sxcHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float sxcNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(sxcHash(i),sxcHash(i+vec2(1,0)),f.x),mix(sxcHash(i+vec2(0,1)),sxcHash(i+1.),f.x),f.y);
}
float sxcRegion(vec2 p,vec4 b,float k){
 vec2 d=min(p-b.xy,b.zw-p);
 return smoothstep(0.,k,min(d.x,d.y));
}
`;
const groundColor=`
 vec2 p=sxcWorld.xz;
 float sawyer=sxcRegion(p,vec4(-78.31,46.96,-64.04,49.01),.24);
 float kiln=sxcRegion(p,vec4(-65.82,45.04,-51.88,47.98),.30);
 float draw=max(sawyer,kiln);
 if(draw>0.){
  vec2 q=p*vec2(2.28,3.41);
  // Irregular raked joints, rotation-free so the tread follows the alley.
  q.x+=.5*mod(floor(q.y),2.);
  q+=.087*(vec2(sxcNoise(p*5.71),sxcNoise(p*4.81+9.))-.5);
  vec2 f=fract(q),d=min(f,1.-f);
  float e=min(min(d.x,d.y),.59*(d.x+d.y));
  float pixels=max(length(dFdx(q)),length(dFdy(q)));
  float face=smoothstep(max(0.,.052-.22*pixels),.075+min(.16,.26*pixels),e);
  float mid=.63*sxcNoise(p*vec2(.89,.64))+.37*sxcNoise(p*2.87);
  float small=sxcNoise(p*27.)-.5;
  float cap=smoothstep(.051,.18,e);
  vec3 stone=mix(vec3(.167,.168,.141),vec3(.284,.270,.213),.58*sxcHash(floor(q))+.42*mid);
  vec3 joints=mix(vec3(.122,.119,.090),vec3(.181,.164,.123),mid);
  float wallZ=sawyer>kiln?47.07:45.07;
  float damp=(1.-smoothstep(.16,.52,abs(p.y-wallZ)))*(.45+.55*sxcNoise(p*5.2));
  vec3 c=mix(joints,stone*(.925+.14*cap+.12*small),face);
  c=mix(c,vec3(.129,.139,.101),damp*.27);
  diffuseColor.rgb=mix(diffuseColor.rgb,c,draw);
 }
`;
export function fitSouthCrossYardPaving(base){
 const source=base.getObjectByName('source_ground_plane_and_added_circulation');
 if(!source?.isMesh||!/^W0b sand(?:$| ·)/.test(source.material?.name??''))throw Error('South Cross original bedding mesh changed');
 const g=source.geometry,old=source.material,m=old.clone();
 m.name=old.name+' · South Cross yard beds';
 m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|south-cross-yard-beds/v1';
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile.call(old,s,r);
  s.vertexShader='varying vec3 sxcWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n sxcWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=wash+s.fragmentShader.replace('#include <alphamap_fragment>',
   '{\n'+groundColor+'\n}\n#include <alphamap_fragment>');
 };
 source.material=m;
 return {mesh:source.name,nativeMaterial:old.name,vertices:g.attributes.position.count,originalGeometry:true,collisionChanged:false,
  faceSidePaving:[[-78.31,-64.04,46.96,49.01],[-65.82,-51.88,45.04,47.98]]};
}
