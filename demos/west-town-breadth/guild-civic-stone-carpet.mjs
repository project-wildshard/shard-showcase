import * as T from 'three';
const bounds={x:[-80.3,-9.8],z:[-13,13],y:[-.14,.24]};
const V=(...x)=>new T.Vector3(...x);
const donors=new Set(['ZIP_|_Main_Street_measured_section','source_ground_plane_and_added_circulation',
 'source_ground_plane_and_added_circulation_2','Fitted civic paving and four-sided stone plinth']);
const header=`
 varying vec3 guildStreetStone;
 float gsCell(vec2 p){
  vec3 a=fract(p.xyx*vec3(.1331,.1023,.09421));a+=dot(a,a.yzx+31.42);return fract((a.x+a.y)*a.z);
 }
 float gsDust(vec2 p){
  vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(gsCell(q),gsCell(q+vec2(1,0)),f.x),mix(gsCell(q+vec2(0,1)),gsCell(q+vec2(1,1)),f.x),f.y);
 }
 vec3 gsMortar(vec2 p,vec2 tile,float seed,float aa){
  vec2 warp=vec2(gsDust(p*.74+seed)-.5,gsDust(p*.99-seed)-.5);
  vec2 uv=p/tile+warp*vec2(.33,.22);
  float row=floor(uv.y);
  uv.x=uv.x/(.83+.34*gsCell(vec2(row+3.,seed-5.)))+.5*mod(row,2.)+.59*gsCell(vec2(row,seed));
  uv.y+=.077*(gsDust(p*vec2(2.6,1.7)+seed)-.50);
  vec2 uv0=floor(uv),f=fract(uv),b=min(f,1.-f)*tile;
  float join=min(min(b.x,b.y),(b.x+b.y)*.72-.017*gsCell(uv0+seed));
  join+=.010*(gsDust(p*vec2(11.,9.)+seed)-.52);
  float bevel=smoothstep(.006-aa,.026+aa,join);
  return vec3(bevel,smoothstep(.015,.078,join),gsCell(uv0+seed));
 }
 vec3 gsRing(vec2 offset,float radius,float aa){
  float dist=length(offset);
  float rad=(dist-radius)/.32+1.5,idx=floor(rad);
  float turns=atan(offset.y,offset.x)/6.2831853+.5;
  // Each row divides the entire circle; angle 0 and 1 meet on the same joint.
  float count=max(20.,floor(6.2831853*(radius+(idx-1.)*.32)/.50+.5));
  float u=turns*count+.5*mod(idx,2.);
  float qx=min(fract(u),1.-fract(u))*.48;
  float qy=min(fract(rad),1.-fract(rad))*.32;
  float k=min(qx,qy)+.017*(gsDust(offset*8.)-.5);
  float key=gsCell(vec2(mod(floor(u),count),idx+floor(radius*7.)));
  return vec3(smoothstep(.008-aa,.026+aa,k),smoothstep(.014,.064,k),key);
 }
`;
const paint=`
 float guildStoneHeight=0.;
 {
  vec3 p=guildStreetStone;
  vec2 v=p.xz;
  vec3 a=dFdx(p),b=dFdy(p),n=cross(b,a);
  float groundFace=smoothstep(.67,.91,abs(n.y)/max(length(n),1e-7));
  float detail=max(length(dFdx(v)),length(dFdy(v)));
  float xMask=smoothstep(-80.3,-74.5,p.x)*(1.-smoothstep(-16.,-9.8,p.x));
  float square=smoothstep(-59.5,-52.,p.x)*(1.-smoothstep(-25.3,-17.0,p.x));
  float away=abs(p.z-.33);
  float zMask=1.-smoothstep(4.73+5.05*square,6.28+6.71*square,away);
  float yMask=smoothstep(-.14,-.073,p.y)*(1.-smoothstep(.159,.24,p.y));
  float field=xMask*zMask*yMask*groundFace;
  if(field>.001){
   float aa=clamp(detail*.59,.001,.044);
   float r=gsDust(v*vec2(.41,1.27)+9.2),crust=gsDust(v*.89);
   float grain=(gsDust(v*23.2)-.49)*(1.-smoothstep(.021,.086,detail));
   float path=p.z-.32*sin((p.x+76.)*.16)-.21*(r-.5);
   float center=1.-smoothstep(1.54,2.99,abs(path));
   float drain=(1.-smoothstep(.073,.223,abs(abs(path)-3.54-.25*(r-.5))))*(1.-square*.61);
   // Fixed stone pitch outside the radial courses. A changing X scale
   // against absolute world coordinates shears the courses at the curb.
   vec3 joints=gsMortar(vec2(p.x+34.0,path),vec2(.69,.45),23.,aa);
   vec2 centerR=v-vec2(-34.0,.0);
   float distanceR=length(centerR);
   float radius=distanceR<6.54?4.79:7.58;
   float band=abs(distanceR-radius);
   float ring=(band<=.481&&square>=.5)?1.:0.;
   // A distinct border seam, not two superimposed mortar grids.
   joints=mix(joints,gsRing(centerR,radius,aa),ring);
   joints.x*=smoothstep(.014-aa,.035+aa,abs(band-.481));
   joints.y*=smoothstep(.019-aa,.058+aa,abs(band-.481));
   float wet=pow(drain,.93)*(.32+.57*r);
   float color=joints.z*.57+.27*r+.16*crust;
   vec3 talc=mix(vec3(.159,.156,.133),vec3(.393,.328,.250),color);
   vec3 sweep=mix(vec3(.226,.208,.168),vec3(.356,.316,.249),r*.68+.25*crust);
   vec3 stone=mix(talc,sweep,center*.39);
   vec3 sand=mix(vec3(.116,.091,.063),stone*.77,center*.55+.24*r);
   vec3 rock=mix(sand,stone,joints.x);
   rock*=.91+.14*joints.y+.18*grain;
   rock=mix(rock,rock*vec3(1.07,1.00,.86),ring*.53);
   rock=mix(rock,rock*vec3(.59,.67,.67),wet*.81);
   diffuseColor.rgb=mix(diffuseColor.rgb,rock,field*.93);
   roughnessFactor=mix(roughnessFactor,.89-.27*wet+.09*grain,field);
   guildStoneHeight=field*(.0095*joints.y+.0016*grain-.0041*wet)*(1.-smoothstep(.017,.062,detail));
  }
 }
`;
const norm=`#include <normal_fragment_maps>
 {
  vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition);
  vec3 c=cross(b,normal),d=cross(normal,a);
  float j=dot(a,c);
  if(abs(j)>1e-7)normal=normalize(abs(j)*normal-sign(j)*(c*dFdx(guildStoneHeight)+d*dFdy(guildStoneHeight)));
 }
`;
export function dressGuildCivicStoneCarpet(scene,floorY){
 if(typeof floorY!=='function')throw Error('Expected signed Civic approach floor');
 scene.updateMatrixWorld(true);
 const box=new T.Box3(V(bounds.x[0],bounds.y[0],bounds.z[0]),V(bounds.x[1],bounds.y[1],bounds.z[1]));
 const b=new T.Box3(),rows=[],cache=new Map();
 scene.traverseVisible(o=>{
  const m=o.material;
  if(!o.isMesh||o.isInstancedMesh||!m?.isMeshStandardMaterial||m.transparent||m.depthWrite===false)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
  if(!b.intersectsBox(box)||b.min.y<-.36||b.max.y>.284)return;
  if(!donors.has(o.name)&&!/floor|ground|paving|sett|street|flagstone|apron|footway/i.test(o.name+' '+m.name))return;
  if(/grass|water|leaf|gloss|glass|ivy|moss/i.test(m.name))return;
  if(!cache.has(m)){
   const finish=m.clone();
   finish.customProgramCacheKey=()=>m.customProgramCacheKey()+'|guild-civic-stone-carpet-v3';
   finish.onBeforeCompile=(s,r)=>{
    m.onBeforeCompile(s,r);
    s.vertexShader='varying vec3 guildStreetStone;\n'+s.vertexShader.replace('#include <begin_vertex>',
     '#include <begin_vertex>\nguildStreetStone=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=header+s.fragmentShader.replace('#include <metalnessmap_fragment>',
     paint+'\n#include <metalnessmap_fragment>').replace('#include <normal_fragment_maps>',norm);
   };
   cache.set(m,finish);
  }
  rows.push([o,m,cache.get(m),o.geometry]);
 });
 if(rows.length<4)throw Error('Not enough signed Guild/Civic floor batches');
 let groundSamples=0;
 for(let x=-79;x<=-11;x+=1.65)for(const z of [-2.55,-.75,.37,1.29,3.2]){
  if(Math.hypot(x+34,z)<3.62)continue;
  const y=floorY(x,z);
  if(!Number.isFinite(y)||y<-.14||y>.36)throw Error('Guild stone lane misses original footing '+[x,z,y]);
  groundSamples++;
 }
 function toggle(on){
  for(const [o,old,current,g] of rows){
   if(o.geometry!==g)throw Error('Civic transition needs signed original floor geometry');
   o.material=on?current:old;
  }
 }
 toggle(true);
 return {toggle,receipt:{scope:bounds,groundSamples,materialBatches:rows.length,radialSettsAroundBeacon:true,
  oldMeshesStay:true,collisionChanged:false}};
}
