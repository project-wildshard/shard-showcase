import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';

const supports={
 Stable_Lane_exact_12m:0,
 Stable_to_paddock_approach:0,
 Paddock_central_route:0,
 zone_paving_precise_footprint_and_Park_Gate_route_1:1,
 'CLIMB_|_southern_ground_extension_y_-60_to_-128':2,
};
const piers=['New_Stable_Gate_stone_pier','New_Stable_Gate_stone_pier001'];
const rand=k=>{const x=Math.sin(k*79.32+4.51)*19301.41;return x-Math.floor(x);};
const fragment=`
varying vec3 sgfWorld;
float sgfh(vec2 p){
 vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float sgfn(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(sgfh(i),sgfh(i+vec2(1,0)),f.x),mix(sgfh(i+vec2(0,1)),sgfh(i+1.),f.x),f.y);
}
vec3 sgfStone(vec2 p,float scale,out float raised){
 vec2 u=p*vec2(scale,scale*1.42);
 u.x+=.5*mod(floor(u.y),2.);
 u+=.085*vec2(sgfn(p*4.5+4.)-.5,sgfn(p*5.3)-.5);
 vec2 v=fract(u),d=min(v,1.-v);
 float edge=min(min(d.x,d.y),.62*(d.x+d.y));
 float aa=max(length(dFdx(u)),length(dFdy(u)));
 float face=smoothstep(max(0.,.049-aa*.19),.077+min(.22,aa*.2),edge);
 float broad=sgfn(p*vec2(.82,.38)),var=sgfh(floor(u)),grit=sgfn(p*25.);
 vec3 mortar=mix(vec3(.105,.100,.084),vec3(.185,.161,.114),broad);
 vec3 rock=mix(vec3(.153,.151,.132),vec3(.32,.289,.230),.72*var+.28*broad);
 raised=(.013*smoothstep(.045,.155,edge)+.0015*grit)*face*(1.-smoothstep(.27,.66,aa));
 return mix(mortar,rock*(.92+.16*grit),face);
}
`;
const texture=`
 vec2 p=sgfWorld.xz;
 float macro=sgfn(p*vec2(.36,.24)),fine=sgfn(p*3.9),bed=0.,coverage=0.;
 vec3 col=diffuseColor.rgb;
 #if SGF_KIND == 0
  float y=p.y,x=p.x+36.;
  // Stone at the gate, then a soft taper into packed stockyard soil.
  float gate=(1.-smoothstep(4.5,13.2,abs(y+60.)))*smoothstep(-84.,-68.,y);
  float shoulder=smoothstep(3.85,5.85,abs(x)+.6*(macro-.5));
  float ruts=1.-smoothstep(.18,.67,abs(abs(x)-1.46-.23*(macro-.5)));
  vec3 stones=sgfStone(p+vec2(.21,.0),1.86,bed);
  float packed=.66*macro+.34*fine;
  vec3 earth=mix(vec3(.148,.131,.102),vec3(.275,.244,.179),packed);
  earth=mix(earth,earth*.63,ruts*(1.-gate)*.31);
  col=mix(earth,stones,gate*(1.-.44*shoulder));
  bed*=gate;
  coverage=smoothstep(-101.,-86.,y)*(1.-smoothstep(-48.,-43.,y));
 #elif SGF_KIND == 1
  float n=sgfn(p*vec2(.72,.26)),road=p.x+95.+.22*(macro-.5);
  float gate=1.-smoothstep(3.5,13.5,p.y-60.);
  float r=abs(road);
  vec3 stone=sgfStone(p.yx,2.21,bed);
  vec3 gravel=mix(vec3(.180,.161,.112),vec3(.300,.257,.166),.66*n+.34*fine);
  vec3 ground=mix(vec3(.101,.126,.057),vec3(.248,.230,.119),n);
  float shoulder=smoothstep(3.64,6.28,r+1.34*(n-.5));
  col=mix(mix(gravel,stone,gate),ground,shoulder*(1.-gate*.53));
  bed*=gate;
  coverage=smoothstep(59.55,60.27,p.y)*(1.-smoothstep(92.,116.,p.y))*.96;
 #else
  // Broad fallow wedge with curved mowing patterns, not a uniform
  // apron of repeating grass noise.
  vec2 q=p-vec2(-114.4,86.7);
  float swale=1.-smoothstep(1.08,2.05,length(q*vec2(.077,.080))+.36*(macro-.5));
  float curve=-106.2-.018*q.y*q.y+.21*q.y;
  float verge=(1.-smoothstep(.8,2.8,abs(p.x-curve)+.55*(fine-.5)));
  float leaf=.62*macro+.26*fine+.12*sgfn(p*16.);
  float low=smoothstep(.42,.69,sgfn(vec2((p.x+q.y*q.y*.019)*.56,p.y*.34)));
  col=mix(vec3(.074,.098,.041),vec3(.171,.191,.099),.16+.76*leaf);
  col=mix(col,vec3(.219,.198,.112)*(.8+.3*fine),verge*.66+low*.18);
  coverage=swale*.89;
 #endif
 sgfRise=coverage*bed;
 diffuseColor.rgb=mix(diffuseColor.rgb,col,coverage);
`;
const normal=`
 {
  vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
  vec3 rx=cross(sy,normal),ry=cross(normal,sx);
  float det=dot(sx,rx);
  vec3 grad=sign(det)*(dFdx(sgfRise)*rx+dFdy(sgfRise)*ry);
  if(abs(det)>1e-9&&length(grad)>1e-11)normal=normalize(abs(det)*normal-grad);
 }
`;

export function fitSouthernGateFabric({scene,base,floorY}){
 const floors=new Map(),sourcePiers=new Map();
 base.traverse(o=>{
  if(!o.isMesh)return;
  for(const [names,found] of [[Object.keys(supports),floors],[piers,sourcePiers]]){
   if(!names.includes(o.name))continue;
   if(found.has(o.name))throw Error('Duplicated gate donor: '+o.name);
   found.set(o.name,o);
  }
 });
 if(floors.size!==5||sourcePiers.size!==2)throw Error('Southern gate source signature changed');
 const probes=[];
 for(const [cx,zs] of [[-36,[-72,-66,-60,-54,-46]],[-95,[57,60,64,68,75,82]]]){
  for(const z of zs)for(const dx of [-2.2,0,2.2]){
   const y=floorY(cx+dx,z);
   if(y===null||y<-.24||y>.31)throw Error('Original gate grade missing: '+[cx+dx,z,y]);
   probes.push([cx+dx,z,y]);
  }
 }
 const d=drafter(),gate=new T.Group();gate.name='Stable Gate: weather-cut limestone abutments';
 const pale=new T.Color('#a8997e'),stone=new T.Color('#80755f'),root=new T.Matrix4().makeTranslation(-36,0,-60);
 let blocks=0;const bounds=[];
 for(const [i,o] of [...sourcePiers.values()].sort((a,b)=>a.name.localeCompare(b.name)).entries()){
  const sign=i===0?-1:1;
  const b=new T.Box3().setFromObject(o);
  const edge=sign<0?b.max.x:b.min.x;
  if(Math.abs(edge-(-36+sign*6))>.002||
     Math.abs(b.min.z+61)>.002||Math.abs(b.max.y-6)>.002)throw Error('Stable opening envelope drift');
  let near=Infinity,far=0;
  const add=(poly,back,front,col,seed)=>{
   const outline=poly.map(([x,y])=>[sign*x,y]);
   const g=prism(sign<0?outline.reverse():outline,back,front);
   g.computeBoundingBox();
   const a=g.boundingBox;
   const spacing=Math.min(Math.abs(a.min.x),Math.abs(a.max.x));
   if(spacing<5.9999||a.max.y>6.01)throw Error('Stable pier narrows original mouth or intersects roof');
   near=Math.min(near,spacing);far=Math.max(far,Math.abs(a.min.z),Math.abs(a.max.z));
   d.add('limestone',g,col,root,.025,seed);
  };
  // Masonry bears directly on the surveyed original footprint. Lower
  // courses flare out away from the 12 m opening, never into it.
  const course=[
   [0,.26,1.98,1.157],[.26,.62,1.90,1.137],[.62,.94,1.79,1.106],
   [.94,1.23,1.72,1.061],[1.23,1.65,1.65,1.028],[1.65,2.12,1.61,1.018],
   [2.12,2.49,1.60,1.014],[2.49,2.90,1.59,1.010],[2.90,3.38,1.57,1.007],
   [3.38,3.71,1.56,1.005],[3.71,4.18,1.56,1.004],[4.18,4.57,1.57,1.009],
   [4.57,5.06,1.58,1.011],[5.06,5.48,1.62,1.038],[5.48,5.71,1.79,1.095],
   [5.71,6,1.87,1.129]
  ];
  const mortar=stone.clone().multiplyScalar(.72);
  add([[6.019,0],[7.522,0],[7.522,6],[6.019,6]],-.965,.965,mortar,18+i);
  for(const [row,[y,top,width,depth]] of course.entries()){
   // Two offset ashlar heads per course, with a deep shadow joint,
   // not stacked boxes with an identical seam on all four sides.
   const split=6+width*(.43+.20*rand(i*112+row*51));
   const part=[[6.0006,split-.008],[split+.008,6+width]];
   for(const [j,[a,b]] of part.entries()){
    const t=.024+.024*rand(i*7+row*16+j*17);
    const e=.004;
    add([[a+t,y+e],[b-t,y+e],[b,y+.083],[b-.011,top-.058],[b-t,top-e],
      [a+t,top-e],[a,top-.065],[a+.007,y+.060]],
     -depth*(.967+.031*rand(row*61+j*41+i)),depth*(.967+.031*rand(row*71+j*37+i)),
     stone.clone().lerp(pale,.32+.55*rand(i*57+row*16+j*38)),row*22+j);
    blocks++;
   }
  }
  o.visible=false;bounds.push({source:o.name,minimumDistanceFromCentre:near,depth:far});
 }
 d.attach(gate);scene.add(gate);
 const ground=[...floors].map(([name,o])=>{
  const old=o.material,m=old.clone(),kind=supports[name];
  m.name=old.name+' · Southern gate fabric';
  m.onBeforeCompile=(shader,renderer)=>{
   old.onBeforeCompile.call(old,shader,renderer);
   shader.vertexShader='varying vec3 sgfWorld;\n'+shader.vertexShader.replace('#include <worldpos_vertex>',
     '#include <worldpos_vertex>\n sgfWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
   shader.fragmentShader='#define SGF_KIND '+kind+'\n'+fragment+shader.fragmentShader.replace('#include <alphamap_fragment>',
    'float sgfRise=0.;\n{\n'+texture+'\n}\n#include <alphamap_fragment>').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normal);
  };
  m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|southern-gate-fabric/v1/'+kind;
  o.material=m;
  return {name,vertices:o.geometry.getAttribute('position').count,sourceMaterial:old.name};
 });
 return {ground,blocks,piers:bounds,routeProbes:probes,originalFloorGeometry:true,sourceCollisionChanged:false,gateRoofRetained:true};
}
