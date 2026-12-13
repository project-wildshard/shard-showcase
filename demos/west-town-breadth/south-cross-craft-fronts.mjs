import * as T from 'three';

const C=(hex,seed=0)=>new T.Color(hex).multiplyScalar(1+.092*Math.sin(seed*38.911));
const extent=new T.Box3(new T.Vector3(-77.8,-.13,28.8),new T.Vector3(-53.1,.24,36.22));
export const courtSupports={x:[-77.45,-56.01],z:[29.09,30.5,31.67,32.52,33.47,34.21,35.28,35.88]};

// The real cut, limestone arch and sill come from frontWall. Inside that
// envelope, each workshop has its own closed double leaf and ventilated head.
export function buildCraftEntrance({d,t,lot,doorPoly,radius,spring,prism}){
 if(![36,37].includes(lot)||radius!==.9||spring!==1.74||doorPoly.length!==35)throw Error('South Cross craft opening changed '+lot);
 const kiln=lot===37,base=kiln?'#695142':'#526155',brace=kiln?'#705f4e':'#675b48',metal=kiln?'#595a51':'#55584c';
 const B=(kind,x,y,z,w,h,depth,c,i)=>d.box(kind,w,h,depth,x,y,z,C(c,i),t);
 const part=(kind,p,z0,z1,c,i)=>d.add(kind,prism(p,z0,z1),C(c,i),t,.019);
 part('oak',doorPoly,-.542,-.490,kiln?'#382d26':'#333a32',1);
 for(let j=0;j<doorPoly.length;j++){
  const [u,y]=doorPoly[j],[v,Y]=doorPoly[(j+1)%doorPoly.length];
  const a=[u,y,-.300],b=[v,Y,-.300],c=[v,Y,-.501],e=[u,y,-.501];
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...e,...a,...c,...b,...a,...e,...c],3));
  g.computeVertexNormals();
  d.add('oak',g,C(kiln?'#4b392f':'#424336',j),t,.014);
 }
 const Y=x=>spring+Math.sqrt(Math.max(0,radius*radius-x*x));
 const deck=kiln?1.65:1.78;
 for(const side of [-1,1]){
  const l=side<0?-.846:.018,rr=side<0?-.018:.846,count=kiln?7:8;
  const W=rr-l;
  for(let j=0;j<count;j++){
   const a=l+j*W/count,b=l+(j+1)*W/count-.008;
   const h=Math.min(deck-.037,Y(Math.abs(a)>Math.abs(b)?a:b)-.053);
   part('oak',[[a,.105],[b,.103],[b,h],[a,h]],-.368,-.266+.006*Math.sin(j*92+side),base,32*j+side*7);
  }
  const u=(l+rr)*.5;
  for(const y of [.20,deck-.071])B('oak',u,y,-.226,W+.007,.109,.098,brace,side);
  B('oak',side*.036,(deck+.17)*.5,-.214,.097,deck-.135,.097,brace,side*13);
  if(kiln){
   // Broad split top/bottom panels with tapered diagonal ties.
   for(const [a,b] of [[.27,.80],[.83,1.43]]){
    d.bar('oak',[side*.103,a,-.202],[side*.751,b,-.201],.091,.073,C(brace,a+side),t);
   }
  }else{
   d.bar('oak',[side*.756,.253,-.204],[side*.106,deck-.185,-.204],.113,.078,C(brace,side),t);
  }
  for(const y of [kiln?.344:.406,kiln?1.266:1.413]){
   B('iron',side*.666,y,-.176,.375,.071,.051,metal,y+side);
   for(const x of [.51,.666,.799]){
    const pin=new T.CylinderGeometry(.019,.023,.023,8).rotateX(Math.PI/2).translate(x*side,y,-.140);
    d.add('iron',pin,C('#7d7460',x*3+side),t);
   }
  }
  const pendant=new T.TorusGeometry(.062,.016,7,14).translate(side*.170,kiln?.993:1.041,-.137);
  d.add('iron',pendant,C('#8b795a',side),t);
 }
 B('oak',0,deck,-.217,1.78,.115,.139,brace,1);
 if(kiln){
  let i=0;
  for(let y=deck+.138;y<2.60;y+=.132){
   const half=Math.sqrt(Math.max(0,radius*radius-Math.max(0,y-spring+.065)**2))-.088;
   if(half>.075)B('iron',0,y,-.318,2*half,.057,.088,metal,i++);
  }
  for(const x of [-.42,0,.42])B('oak',x,(deck+Y(x)-.095)*.5,-.270,.068,Y(x)-deck-.095,.105,brace,x);
 }else{
  for(let j=0;j<12;j++){
   const x=(j-5.5)*.136,h=Y(x)-deck-.096;
   B('oak',x,deck+h*.5+.027,-.305,.053,h,.111,brace,j);
  }
 }
 return {lot,doorRadius:radius,rebuiltLeaves:2,vent:kiln?'iron louvres':'timber grille',backingDepth:.49,originalSillAndRing:true,collisionChanged:false};
}

const shader=`
varying vec3 sc323World;
float sc323Hash(vec2 p){
 p=fract(p*vec2(.1039,.11369));p+=dot(p,p.yx+22.73);
 return fract((p.x+p.y)*p.x);
}
float sc323Noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(sc323Hash(i),sc323Hash(i+vec2(1,0)),f.x),
 mix(sc323Hash(i+vec2(0,1)),sc323Hash(i+vec2(1,1)),f.x),f.y);
}
vec3 sc323Stone(vec2 p,vec2 size,float seed,float fw){
 vec2 v=p/size;
 v+=vec2(sc323Noise(p*1.15+8.1)-.5,sc323Noise(p*.82+3.1)-.5)*vec2(.46,.17);
 float row=floor(v.y);
 v.x+=.49*mod(row,2.)+(sc323Hash(vec2(row,seed))-.5)*.83;
 vec2 cell=floor(v),f=(.5-abs(fract(v)-.5))*size;
 float rn=sc323Hash(cell+seed);
 float edge=min(min(f.x,f.y),.65*(f.x+f.y-.043*rn));
 edge+=(sc323Noise(p*11.71+seed)-.5)*.017*(1.-smoothstep(.023,.083,fw));
 float aa=min(.072,.23*fw);
 return vec3(smoothstep(.005-aa,.033+aa,edge),smoothstep(.013,.073,edge),rn);
}
`;
const paint=`
 float sc323Bump=0.;
 {
  vec2 p=sc323World.xz;
  vec3 dx=dFdx(sc323World),dy=dFdy(sc323World),n=cross(dx,dy);
  float fw=max(length(dx),length(dy));
  float slopeFacing=smoothstep(.58,.87,abs(n.y)/max(length(n),.00001));
  float pY=sc323World.y;
  float S=smoothstep(-77.8,-74.1,p.x)*(1.-smoothstep(-57.1,-53.1,p.x))
    *smoothstep(28.8,31.4,p.y)*(1.-smoothstep(36.13,36.22,p.y));
  float cover=slopeFacing*S*smoothstep(-.13,-.07,pY)*(1.-smoothstep(.175,.24,pY));
  if(cover>.00001){
   float t=sc323Noise(p*vec2(.35,.73)+8.11);
   float fine=sc323Noise(p*vec2(18.1,16.4)+2.41);
   float rift=sc323Noise(p*vec2(.53,1.3)+16.5);
   float edge=33.75+.16*sin(p.x*.48)+(t-.5)*.34;
   float court=smoothstep(edge-.73,edge+.97,p.y);
   float sill=smoothstep(35.18,36.05,p.y);
   float gully=1.-smoothstep(.08,.37,abs(p.y-edge-.12));
   float line1=1.-smoothstep(.13,.50,abs(p.y-31.91-.14*cos(p.x*.31)-.16*(rift-.5)));
   float wear=line1*(.23+.45*t+.31*rift)*(1.-court);
   vec3 setts=sc323Stone(vec2(p.x,p.y-.03),vec2(.525,.331),23.,fw);
   vec3 flags=sc323Stone(vec2(p.x,p.y-.19),vec2(.852,.481),71.,fw);
   vec3 channel=sc323Stone(vec2(p.x,p.y-edge),vec2(.553,.43),129.,fw);
   vec3 st=mix(mix(setts,flags,court),channel,gully*.69);
   float cloud=.40*st.z+.40*t+.20*rift;
   vec3 a=mix(vec3(.124,.124,.116),vec3(.274,.247,.202),cloud);
   vec3 b=mix(vec3(.161,.151,.127),vec3(.317,.283,.232),cloud);
   float grain=(fine-.5)*(1.-smoothstep(.03,.085,fw));
   vec3 stone=mix(a,b,court*.75)*(1.+.17*grain);
   stone=mix(stone,vec3(.276,.235,.186),wear*.44);
   vec3 joint=mix(vec3(.101,.094,.077),vec3(.168,.153,.124),t);
   joint=mix(joint,stone*.86,wear*.51);
   vec3 hue=mix(joint,stone,st.x);
   hue*=1.-.22*gully*(.42+.58*rift)-.13*sill;
   diffuseColor.rgb=mix(diffuseColor.rgb,hue,cover*.93);
   roughnessFactor=mix(roughnessFactor,clamp(.96-.19*wear-.09*gully+grain*.12,.66,1.),cover);
   sc323Bump=cover*(.007*st.y*(1.-wear*.57)-.003*gully+.0014*grain);
  }
 }
`;
const relief=`
 {
  vec2 grad323=vec2(dFdx(sc323Bump),dFdy(sc323Bump));
  vec3 A=dFdx(-vViewPosition),B=dFdy(-vViewPosition);
  vec3 U=cross(B,normal),V=cross(normal,A);
  float D=dot(A,U);
  if(abs(D)>1e-8&&dot(grad323,grad323)>1e-14)
    normal=normalize(abs(D)*normal-sign(D)*(U*grad323.x+V*grad323.y));
 }
`;
function boundMaterial(prior){
 const m=prior.clone();
 m.name=prior.name+' · South Cross joining setts';
 m.customProgramCacheKey=()=>prior.customProgramCacheKey()+'|south-cross-craft-court-v2';
 m.onBeforeCompile=(s,r)=>{
  prior.onBeforeCompile.call(prior,s,r);
  // Reuse a prior world-space varying on the multiply dressed native
  // road. Mobile WebGL has a fixed varying budget even for disjoint masks.
  const v=['wm310World','rwWorld'].find(id=>s.vertexShader.includes('varying vec3 '+id+';')&&s.fragmentShader.includes('varying vec3 '+id+';'));
  if(!v)s.vertexShader='varying vec3 sc323World;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n sc323World=(modelMatrix*vec4(transformed,1.)).xyz;');
  const source=v?shader.replace('varying vec3 sc323World;',''):shader;
  const layer=v?paint.replaceAll('sc323World',v):paint;
  s.fragmentShader=source+s.fragmentShader.replace('#include <metalnessmap_fragment>',layer+'\n#include <metalnessmap_fragment>').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+relief);
 };
 return m;
}
export function joinSouthCrossCraftCourt({scene,floorY}){
 const shared=new Map(),receivers=[],box=new T.Box3();
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||!o.geometry?.attributes?.position||!o.material?.isMeshStandardMaterial||o.material.transparent)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
  if(!box.intersectsBox(extent)||box.min.y<-.36||box.max.y>.28)return;
  if(!/ground|floor|pav(e|ing)|flagstone|sett|footway|apron|\broad\b/i.test(o.name)||/leaf|water|glass|grass/i.test(o.material.name??''))return;
  const m=o.material;
  if(!shared.has(m))shared.set(m,boundMaterial(m));
  o.material=shared.get(m);
  receivers.push([o.name,o.parent?.name]);
 });
 if(!receivers.some(a=>a[0]==='source_ground_plane_and_added_circulation'))throw Error('Missing original South Cross court ground');
 const levels=[];
 for(let x=courtSupports.x[0];x<courtSupports.x[1];x+=.69)for(const z of courtSupports.z){
  const y=floorY(x,z);if(y===null||y<-.13||y>.239)throw Error('Lost native craft court footing '+[x,z,y]);
  levels.push(y);
 }
 return {scope:[extent.min.toArray(),extent.max.toArray()],receivers,samples:levels.length,heightRange:[Math.min(...levels),Math.max(...levels)],materialOnly:true,collisionChanged:false};
}
