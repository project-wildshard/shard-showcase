// Original procedural visual for one Executioner. Uses the existing bind
// skeleton and spar timings, never the old visible geometry.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const color=(hex)=>new T.Color(hex);
const materials={
 tempered:[0x484f54,0x969a96,.74,.38],
 iron:[0x424749,0x9d9b92,.66,.39], edge:[0x777b7c,0xc8c5b6,.71,.33], casing:[0x293033,0x65625f,.62,.56],
 ivory:[0xb79c71,0xffefd5,.22,.41], throat:[0x1c1a19,0x45403a,.25,.77],
 saddle:[0x44291b,0xb17e50,.05,.78], thread:[0x74553c,0xc49c71,.01,.94],
 wool:[0x222321,0x5a544a,.01,.91], selvedge:[0x282522,0x6a5a4a,.01,.91],
 breech:[0x262422,0x686058,.016,.92],
 cloth:[0x4c1f18,0xa85a3a,.03,.91], lining:[0x342522,0x714b39,.02,.92], boot:[0x211914,0x654a3c,.07,.84], belt:[0x30211d,0x815638,.11,.77],
 charcoal:[0x2b2926,0x70675d,.48,.55], flesh:[0x633b2d,0xb98467,.0,.78], nails:[0x8b5e50,0xb98a78,.01,.63], brass:[0x6c3d1f,0xcda15f,.69,.43], soot:[0x090909,0x1c1a19,.03,.90],
};
const noise=(x,y,z)=>.5+.5*Math.sin(67*x+48*y+83*z+6*Math.cos(29*y-34*z));

export function buildFurnaceExecutioner(scene,{batch=false}={}){
 const joints=new Map();
 const meshes=[];
 scene.traverse(o=>{if(o.isMesh)meshes.push(o);else joints.set(o.name,o);});
 const needed=['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR'];
 if(needed.some(x=>!joints.has(x)))throw Error('Furnace Executioner bind skeleton incomplete');
 for(const o of meshes)o.visible=false;
 scene.updateMatrixWorld(true);
 const mats=Object.fromEntries(Object.entries(materials).map(([id,[a,b,metalness,roughness]])=>{
  const material=new T.MeshStandardMaterial({vertexColors:true,metalness,roughness,side:T.DoubleSide});
  if(['iron','edge','casing','ivory','cloth','lining','saddle','wool','selvedge','breech','tempered'].includes(id)){
   material.customProgramCacheKey=()=>`executioner-surface:${id}`;
   material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec3 forgeRest; attribute float forgeWear; varying vec3 vFoundryRest; varying float vForgeWear;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFoundryRest=forgeRest;vForgeWear=forgeWear;');
    shader.fragmentShader=`
     varying vec3 vFoundryRest; varying float vForgeWear;
     float forgeHash(vec3 p) {
      p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33);
      return fract((p.x+p.y)*p.z);
     }
     float forgeNoise(vec3 p) {
      vec3 i=floor(p), f=fract(p);f=f*f*(3.-2.*f);
      vec4 a=vec4(forgeHash(i),forgeHash(i+vec3(1,0,0)),forgeHash(i+vec3(0,1,0)),forgeHash(i+vec3(1,1,0)));
      vec4 b=vec4(forgeHash(i+vec3(0,0,1)),forgeHash(i+vec3(1,0,1)),forgeHash(i+vec3(0,1,1)),forgeHash(i+vec3(1,1,1)));
      vec4 q=mix(a,b,f.z);return mix(mix(q.x,q.y,f.x),mix(q.z,q.w,f.x),f.y);
     }
    `+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
     vec3 p=vFoundryRest;
     float broad=forgeNoise(p*19.), mottles=forgeNoise(p*67.);
     float cutoff=1.-smoothstep(.27,.82,length(fwidth(p))*117.);
     float detail=mix(.5,forgeNoise(p*187.),cutoff);
     ${id==='ivory'?`
      float oxide=smoothstep(.55,.80,.66*broad+.34*mottles);
      float grit=smoothstep(.63,.87,detail);
      float mottledRim=clamp(vForgeWear,0.,1.)*smoothstep(.45,.79,.52*mottles+.48*detail);
      float warp=.0036*sin(57.*p.y)+.003*(broad-.5);
      float seam=abs(p.x-(.030-.49*(p.y-1.801)+warp));
      float fault=(1.-smoothstep(.0018,.0094,seam))*smoothstep(1.811,1.845,p.y)*
       (1.-smoothstep(1.889,1.918,p.y));
      diffuseColor.rgb*=mix(1.,.32,oxide*.59+grit*.12+mottledRim*.21);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.154,.121,.092),.44*fault);
      roughnessFactor=clamp(roughnessFactor+oxide*.30+mottledRim*.20+.18*fault,0.,1.);\n      float surfaceHeight=.0010*mottles-.00034*oxide;
     `:id==='saddle'?`
      float polish=clamp(vForgeWear,0.,1.)*(.56+.44*broad);
      float pore=mix(.5,forgeNoise(p*vec3(370.,291.,337.)),cutoff);
      float crease=forgeNoise(p*vec3(29.,16.,53.));
      diffuseColor.rgb*=.59+.52*crease+.16*pore+.20*polish;
      roughnessFactor=clamp(roughnessFactor+.13*pore-.21*polish,.48,.96);
      float surfaceHeight=.00065*mottles+.00037*pore;
     `:['cloth','lining','wool','selvedge','breech'].includes(id)?`
      float lean=.5+.5*sin(548.*(p.y+.36*p.x)+5.*broad);
      float crossThread=.5+.5*sin(560.*(p.x-.36*p.y)+4.*mottles);
      float nap=mix(.5,.56*lean+.44*crossThread,cutoff);
      float worn=clamp(vForgeWear,0.,1.)*.31+.17*forgeNoise(p*vec3(19.,53.,13.));
      float soot=smoothstep(.44,.82,forgeNoise(p*15.)*.72+mottles*.28);
      float dye=forgeNoise(vec3(29.*p.x+9.*p.y,11.*p.y,24.*p.z));
      float wearRidge=.36*clamp(vForgeWear,0.,1.)+.08*mottles;
      diffuseColor.rgb*=.81+.23*dye+.11*mottles+.135*nap+wearRidge*.16;
      diffuseColor.rgb=mix(diffuseColor.rgb,
       vec3(${id==='wool'||id==='selvedge'||id==='breech'?'.135,.111,.085':'.32,.19,.105'}),worn*.41);
      diffuseColor.rgb*=1.-.18*soot;
      roughnessFactor=clamp(roughnessFactor+.071*nap-.055*worn,0.,1.);\n      float surfaceHeight=.00045*mottles+.00031*cutoff*lean+.00017*cutoff*crossThread;
      ${id==='cloth'||id==='lining'?`
       // Give old rust-red wool a dark weft and broad, irregular dye
       // loss. Tiny threads fade with distance instead of shimmering.
       float field=forgeNoise(p*vec3(33.,7.,27.));
       float wane=forgeNoise(vec3(47.*p.x+13.*p.z,13.*p.y,27.*p.z));
       float stained=smoothstep(.35,.69,field*.69+.31*wane);
       float weaveA=.5+.5*sin(391.*(p.y+.33*p.x)+1.7*mottles);
       float weaveB=.5+.5*sin(413.*(p.x-.41*p.y+.16*p.z)+2.3*broad);
       float yarn=mix(.5,mix(weaveA,weaveB,smoothstep(.30,.71,weaveA)),cutoff);
       float raw=smoothstep(.33,.79,1.-stained)*(.52+.48*yarn);
       diffuseColor.rgb*=.73+.15*wane+.20*yarn;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.226,.095,.041),raw*.41);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.017,.012),stained*.33);
       roughnessFactor=clamp(roughnessFactor+.045*stained+.034*yarn,.71,.995);
       surfaceHeight+=.00058*cutoff*(yarn-.5)+.00078*(field-.5);
      `:""}

     `:`
      float draw=smoothstep(.62,.89,forgeNoise(p*vec3(159.,12.,131.)));
      float lip=clamp(vForgeWear,0.,1.)*(.61+.39*mottles);
      float gritMask=smoothstep(.57,.82,mottles)*cutoff;
      float scale=smoothstep(.48,.82,.68*broad+.32*mottles);
      // Deliberate directional scuffing sits over slow hammer facets;
      // keep polished bands glassy and coarse scale rough rather than
      // putting the same uniform fine noise on every bit of hardware.
      float peen=forgeNoise(p*vec3(80.,64.,83.));
      float strokes=forgeNoise(p*vec3(142.,23.,119.));
      float rubbed=smoothstep(.47,.78,.72*draw+.28*strokes);
      float soot=smoothstep(.56,.82,scale*.79+mottles*.21);
      float grain=forgeNoise(vec3(60.*p.x+19.*p.y,19.*p.y,51.*p.z-9.*p.x));
      float rubbedArea=smoothstep(.40,.75,.62*rubbed+.38*grain);
      float burnish=lip*(.69+.31*forgeNoise(p*vec3(22.,36.,17.)));
      diffuseColor.rgb*=.88+.21*broad+.085*detail+.22*rubbedArea;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.072,.054,.046),soot*.19);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.414,.414,.39),burnish*.39);
      roughnessFactor=clamp(roughnessFactor+.156*scale-.141*rubbedArea-.14*burnish,.235,.75);
      float scratch=.00033*cutoff*forgeNoise(vec3(205.*p.x+28.*p.y,14.*p.y,193.*p.z));
      float surfaceHeight=.00049*mottles+.00018*detail+.00036*peen-.00031*scale-.00021*gritMask+scratch;
      ${id==='tempered'?`
       // Blue-black oxide collects in the interior of the worked
       // cap; a polished rim and flashes of bronze survive along the edge.
       float patina=clamp((.49+.39*broad-.24*lip)*(1.-.23*peen),0.,1.);
       float edgeWave=smoothstep(.24,.72,lip+.13*mottles);
       float straw=smoothstep(.43,.78,.68*mottles+.32*draw)*(1.-.73*edgeWave);
       vec3 coat=mix(vec3(.093,.123,.163),vec3(.187,.130,.086),straw);
       // Broad struck facets under black scale, distinct from the
       // worn bright edges. The texture remains in the joint frame.
       float lamination=forgeNoise(p*vec3(24.,36.,27.));
       float face=smoothstep(.33,.69,lamination)*(.63+.37*strokes);
       float shadowScale=smoothstep(.51,.83,.69*lamination+.31*peen)*(1.-.74*edgeWave);
       diffuseColor.rgb=mix(diffuseColor.rgb,coat,.43*patina);
       diffuseColor.rgb*=.75+.37*face;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.051,.058,.066),.32*shadowScale);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.43,.405),edgeWave*.35);
       roughnessFactor=clamp(roughnessFactor+.14*shadowScale-.076*edgeWave-.064*face,.23,.74);
       surfaceHeight=.83*surfaceHeight+.00115*(lamination-.5)+.00020*(peen-.5);
      `:""}
     `}
    `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
     vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
     vec3 dx=cross(py,normal),dy=cross(normal,px);
     float dh=dot(px,dx);
     vec3 relief=sign(dh)*(dFdx(surfaceHeight)*dx+dFdy(surfaceHeight)*dy)/max(1e-9,abs(dh));
     normal=normalize(normal-relief*min(.63,.32/max(.00001,length(relief))));
    `);
   };
  }
  return [id,{material,a:color(a),b:color(b)}];
 }));
 const fire=new T.MeshStandardMaterial({color:0x28110a,emissive:0xff6325,emissiveIntensity:.08,roughness:.77});
 const ember=new T.MeshStandardMaterial({color:0x5b1c0e,emissive:0xffae64,emissiveIntensity:.05,roughness:.69});
 // Oxide breaks up the area light inside the leaves. It must read as
 // heated blackened steel, not three flat orange polygons.
 for(const mat of [fire,ember]){
  mat.customProgramCacheKey=()=> 'executioner-clinker-incandescence';
  mat.onBeforeCompile=shader=>{
   shader.vertexShader='attribute float forgeWear; varying vec3 vClinkerRest; varying float vClinkerEdge;\n'+
    shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvClinkerRest=position; vClinkerEdge=forgeWear;');
   shader.fragmentShader='varying vec3 vClinkerRest; varying float vClinkerEdge;\n'+
    shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     vec3 p=vClinkerRest;
     float slab=sin(78.*p.y+33.*p.z+2.1*sin(32.*p.z-16.*p.x));
     float pits=.5+.5*sin(82.*p.z+39.*p.x+2.8*sin(91.*p.y-21.*p.z));
     float flow=smoothstep(-.53,.48,.71*slab+.68*pits-.4);
     float flake=smoothstep(.54,.93,pits) * (.5+.5*sin(160.*p.x+77.*p.z-30.*p.y));
     float edge=1.-clamp(vClinkerEdge,0.,1.);
     float heat=(.13+.66*flow+.21*flake)*mix(.38,1.,edge);
     totalEmissiveRadiance*=vec3(heat,heat*(.44+.56*flow),heat*(.30+.70*flow));
    `);
  };
 }
 const reliefFire=fire.clone();
 reliefFire.onBeforeCompile=fire.onBeforeCompile;
 reliefFire.customProgramCacheKey=fire.customProgramCacheKey;
 const groups=new Map(), shutters=[], reliefLeaves=[],grips=[], rigid=[];
 const crestBraces=[], braceAxis=new T.Vector3(0,1,0), braceSpan=new T.Vector3();
 const crownLift=new T.Vector3(), crownBasis=new T.Matrix3(), crownParent=new T.Matrix3();
 let coveredSleeve=null;
 // Render-only pivots leave the original mixer, contacts and gameplay
 // sockets on the existing skeleton. No additive writes to animated bones.
 const pressure=new Map();
 for(const bone of ['head','neck','chest','upperL','upperR','foreL','foreR']){
  const part=new T.Group();part.name='Pressure visual pivot '+bone;
  joints.get(bone).add(part);pressure.set(bone,part);
 }
 const vertex=new T.Vector3(), paint=new T.Color();
 const bind=(bone,o,pivot)=>{
  scene.add(o);
  (pressure.get(bone)??joints.get(bone)).attach(o);
  if(pivot)groups.set(pivot,o);
  return o;
 };
 const add=(name,bone,g,finish,hinge)=>{
  const swatch=mats[finish], mat=swatch?.material??(finish==='ember'?ember:fire);
  if(swatch){
   if(!g.hasAttribute('forgeWear'))g.setAttribute('forgeWear',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count),1));
   const p=g.attributes.position,n=g.attributes.normal, data=new Float32Array(p.count*3);
   for(let i=0;i<p.count;i++){
    vertex.fromBufferAttribute(p,i);
    const coarse=.5+.5*Math.sin(22*vertex.x+13*vertex.y+17*vertex.z);
    const struck=Math.max(0,n.getZ(i))*Math.max(0,n.getY(i)+.29);
    const strength=['cloth','lining','wool','selvedge','breech'].includes(finish)?.16:.25;
    const contrast=T.MathUtils.clamp(.22+coarse*.21+strength*noise(vertex.x,vertex.y,vertex.z)+.31*struck,0,1);
    paint.copy(swatch.a).lerp(swatch.b,contrast).toArray(data,i*3);
   }
   g.setAttribute('color',new T.BufferAttribute(data,3));
  }
  const o=new T.Mesh(g,mat);o.name=name;o.castShadow=true;o.receiveShadow=true;
  if(hinge){const p=groups.get(hinge);g.translate(-p.userData.p[0],-p.userData.p[1],-p.userData.p[2]);p.add(o);}
  else bind(bone,o);
  if(swatch){
   g.setAttribute('forgeRest',g.attributes.position.clone());
   rigid.push(o);
  }
  return o;
 };
 const surfaceGrid=(fn,n=20,m=12)=>{
  const p=[],ind=[],wear=[];
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const u=i/n,v=j/m;
   p.push(...fn(u,v));
   wear.push(Math.exp(-Math.min(u,1-u,v,1-v)*22.)*(.70+.30*Math.sin(u*19.7+v*58.3)));
  }
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ind.push(a,a+1,a+n+2,a,a+n+2,a+n+1);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('forgeWear',new T.Float32BufferAttribute(wear,1));g.setIndex(ind);g.computeVertexNormals();
  return g;
 };
 const surf=(name,bone,finish,fn,n=20,m=12,hinge)=>add(name,bone,surfaceGrid(fn,n,m),finish,hinge);
 // Cross-section rows: height, x, center z, half width, half depth.
 const rails=(name,bone,finish,rows,a=-Math.PI,b=Math.PI,n=21,hinge)=>{
  const g=surf(name,bone,finish,(u,v)=>{
   const f=Math.min(rows.length-1.00001,v*(rows.length-1)),i=Math.floor(f),t=f-i;
   const y=T.MathUtils.lerp(rows[i][0],rows[i+1][0],t);
   const tangent=(lo,hi)=>lo*hi>0?2*lo*hi/(lo+hi):0;
   const shape=k=>{
    const p0=rows[Math.max(0,i-1)][k],p1=rows[i][k],p2=rows[i+1][k],p3=rows[Math.min(rows.length-1,i+2)][k];
    const v0=tangent(p1-p0,p2-p1),v1=tangent(p2-p1,p3-p2);
    const h00=(2*t-3)*t*t+1,h10=((t-2)*t+1)*t,h01=(3-2*t)*t*t,h11=(t-1)*t*t;
    return h00*p1+h10*v0+h01*p2+h11*v1;
   };
   const [x,z,rx,rz]=[1,2,3,4].map(shape);
   const q=T.MathUtils.lerp(a,b,u),sh=Math.sin(q),ch=Math.cos(q);
   return [x+rx*sh,y,z+rz*ch];
  },n,4*(rows.length-1),hinge);
  return g;
 };
 const tube=(name,bone,finish,pts,r=.009,hinge)=>{
  const curve=new T.CatmullRomCurve3(pts.map(x=>new T.Vector3(...x)));
  return add(name,bone,new T.TubeGeometry(curve,Math.max(8,pts.length*4),r,5,false),finish,hinge);
 };
 const sphere=(name,bone,finish,where,scale)=>{
  const g=new T.SphereGeometry(1,14,9).scale(...scale).translate(...where);
  return add(name,bone,g,finish);
 };
 // Tall soot-wrapped head with a single large ivory downward slash. Dark
 // sidewalls on the face make the opening a physical recess, not a decal.
 // The approved target has a draped hood and a narrow pale brow, not a
 // full white hockey mask. Cut the dark planes into it before adding steel.
 const shroud=(u,v)=>{
  const a=.65+u*(Math.PI*2-1.30),side=Math.sin(a),depth=Math.cos(a);
  const back=Math.max(0,-depth);
  const cap=T.MathUtils.smoothstep(v,.56-.10*back,1);
  const dome=Math.sqrt(Math.max(.000018,1-cap*cap));
  const w=(.153+.024*Math.sin(Math.PI*v))*(.91+.09*v)*dome;
  const d=(.145-.021*back+.009*Math.sin(Math.PI*v))*dome;
  const lift=Math.sin(Math.PI*v)**1.61;
  // Pull gathers down from the crown to the heavier shoulder drape.
  // The two wide folds carry the silhouette; the smaller fold ends
  // before it meets the crown rather than making a second peak.
  const fold=(.019*Math.sin(3.6*a+2.2*v)+.0065*Math.sin(7.1*a-2.0*v))*lift;
  const front=Math.max(0,depth),drop=(1-v)**2;
  // The rear crown follows the skull rather than carrying a long
  // rectangular roof. Keep the front opening and its fitted lining.
  const wearSlope=.037*back*T.MathUtils.smoothstep(v,.39,.91)*(1-cap*.76);
  const bias=(.007*Math.sin(2.8*a+.7)+.0035*Math.sin(6.9*a))*lift*back;
  return [(w+fold)*side-.017*v*v,
   1.473+.469*v+.022*front*lift-.037*drop*side+.016*side*lift-wearSlope+bias,
   -.033-.052*v*v+(d+fold*.65)*depth+.029*front*drop];
 };
 surf('Tailored swept furnace hood','head','wool',shroud,55,34);
 // A separate turned facing brings the front of the cowl up and over
 // the enamel. Its round opening hugs the mask; the rest hangs at the jaw.
 const cowlFacing=(u,v)=>{
  const a=(2*u-1)*2.04,k=Math.abs(a),c=Math.cos(a),t=Math.sin(a);
  const flap=Math.max(0,k-.96), lobe=.0075*Math.sin(4.2*a-2.9*v)*v;
  const x=t*(.103+.044*v+.023*flap)+lobe-.009*v;
  const y=1.764+(.178+.017*v)*c-.051*flap+.016*Math.sin(a)*v;
  const z=.150+.034*Math.max(0,c)-(.145+.020*flap)*v-.017*flap+
    .010*Math.sin(3.1*a+1.9*v)*Math.sin(Math.PI*v);
  return [x,y,z];
 };
 surf('Continuous rolled face of the cowl','head','wool',cowlFacing,55,18);
 // Lap the bridge into both pieces so its tangent and light follow
 // the rounded silhouette rather than form a sharp detached ridge.
 surf('Bias-cut bridge across the crown of the cowl','head','wool',(u,v)=>{
  const q=2*u-1,front=cowlFacing(.5+.257*q,.962);
  const back=shroud(.50-.298*q,.977-.027*q*q);
  const breadth=Math.sin(Math.PI*v);
  const grain=.006*(1-.42*q*q)*breadth;
  // End high in the actual cap instead of wrapping another swollen
  // strip around its back. Seam and wool take one line in side view.
  return [T.MathUtils.lerp(front[0],back[0],v)+.009*q*breadth,
   T.MathUtils.lerp(front[1],back[1],v)+grain,
   T.MathUtils.lerp(front[2],back[2],v)-.002*breadth];
 },42,24);
 // The front roll and the rear fold sit over a thin wool lining.
 // Without it a high rear angle sees through the overlapped cut seam.
 sphere('Close inner wool lining behind the crown folds','head','wool',[-.011,1.866,-.042],[.114,.056,.097]);
 surf('Inturned face opening','head','soot',(u,v)=>{
  const [x,y,z]=cowlFacing(u,0);return [x*.96,y-.009*v,z-.027*v];
 },45,5);
 // The finished edge is dyed cloth, not a bright metallic outline.
 tube('Roll in the hood opening','head','selvedge',Array.from({length:36},(_,j)=>cowlFacing(j/35,.025)),.006);
 for(const u of [.32,.53,.70])tube('Long thread seam following the cowl fold','head','selvedge',Array.from({length:13},(_,j)=>shroud(u+.035*Math.sin(j/6),.14+.74*j/12)),.0026);
 // The mask is a single shallow swept casting: a pale bridge over
 // continuous black vision slit, off-centre scar and a long hollow jaw.
 // The bore behind the overhang is geometry, not painted stripes.
 // Two shaped hood panels descend to the collar instead of drawing a
 // tight helmet ring. The crown stays with the head while their lower
 // points follow the torso, so a look turn can twist the cloth naturally.
 const drops=[];
 const foldCols=26,foldRows=25;
 const collar=pressure.get('chest');
 for(const flank of [-1,1]){
  const fold=(u,v)=>{
   // Sew the entire upper cross-section back into the existing hood
   // facing. The former single horizontal start left its far end as
   // a detached ribbon beside the chin in a front three-quarter view.
   const top=cowlFacing(flank<0?.097+.069*u:.903-.069*u,.18+.73*u);
   const pleat=.020*Math.exp(-((u-.34-.071*v)**2)/.046)-
      .012*Math.exp(-((u-.67+.051*v)**2)/.035);
   const width=Math.sin(Math.PI*u), reach=Math.sin(Math.PI*v)**.8;
   const fall=[
    flank*(.161+.024*flank+(.055-.010*flank)*u),
    1.514+.031*flank+.024*u+.017*u*u,
    .103-.099*u+.017*Math.sin(Math.PI*u),
   ];
   const ease=v*v*(3-2*v);
   return [
    T.MathUtils.lerp(top[0],fall[0],ease)+flank*(.014*reach+pleat*reach),
    T.MathUtils.lerp(top[1]-.004,fall[1],v)+.010*width*reach,
    T.MathUtils.lerp(top[2]-.006,fall[2],ease)+.026*width*reach+pleat*reach,
   ];
  };
  const cloth=surf('Hanging shaped cowl panel '+flank,'head','wool',fold,foldCols,foldRows);
  cloth.frustumCulled=false;
  cloth.updateWorldMatrix(true,false);collar.updateWorldMatrix(true,false);
  const restToCollar=new T.Matrix4().copy(collar.matrixWorld).invert().multiply(cloth.matrixWorld);
  drops.push({cloth,restToCollar,last:new Float64Array(16).fill(NaN),rest:cloth.geometry.attributes.position.array.slice()});
 }
 const collarToPanel=new T.Matrix4(),basePoint=new T.Vector3(),wornPoint=new T.Vector3();
 function deformCowl(){
  collar.updateWorldMatrix(true,false);
  for(const d of drops){
   const {cloth,rest,restToCollar}=d;cloth.updateWorldMatrix(true,false);
   collarToPanel.copy(cloth.matrixWorld).invert().multiply(collar.matrixWorld).multiply(restToCollar);
   const m=collarToPanel.elements;
   if(m.every((n,j)=>Math.abs(n-d.last[j])<1e-6))continue;
   d.last.set(m);
   const positions=cloth.geometry.attributes.position;
   for(let row=0;row<=foldRows;row++){
    const drop=T.MathUtils.smoothstep(row/foldRows,.28,.97)*.91;
    for(let i=0;i<=foldCols;i++){
     const k=row*(foldCols+1)+i;
     basePoint.fromArray(rest,3*k);
     wornPoint.copy(basePoint).applyMatrix4(collarToPanel);
     basePoint.lerp(wornPoint,drop);
     positions.setXYZ(k,basePoint.x,basePoint.y,basePoint.z);
    }
   }
   positions.needsUpdate=true;cloth.geometry.computeVertexNormals();
  }
 }
 const visorLine=q=>1.806-.026*q*q-.018*q+.010*Math.cos(q*2.8);
 const crown=(u,v)=>{
  const q=2*u-1;
  const dome=Math.sqrt(Math.max(0,1-q*q));
  const scarCenter=.28-.56*v+.024*Math.sin(18*v);
  const scar=.013*Math.exp(-((q-scarCenter)**2)/.0027)*Math.sin(Math.PI*v)**.54;
  const bevel=Math.sin(Math.PI*v)**.65;
  const chip=.020*Math.exp(-((q-.66)**2)/.034)*(1-v)**4;
  return [q*(.108-.027*v)-.005*v,visorLine(q)+.103*v-.009*v*Math.abs(q)+chip,
    .136+.057*dome-.039*v*v+.009*bevel-scar-.39*chip];
 };
 surf('One-piece ash enamel visor with a split score','head','ivory',crown,50,24);
 surf('Forged edge turned back under enamel','head','iron',(u,v)=>{
  const [x,y,z]=crown(u,0); return [x*(1-.06*v),y-.004*v,z-.020*v];
 },36,5);
 const jaw=(u,v)=>{
  const q=2*u-1,k=Math.abs(q), chinEase=T.MathUtils.smoothstep(v,.42,1);
  const sill=1.806+(visorLine(q)-1.806)*(1-.74*T.MathUtils.smoothstep(v,.035,.63));
  const keel=Math.max(0,1-Math.abs(q+.11)/.89);
  const collar=T.MathUtils.smoothstep(v,.60,1);
  return [q*(.106-.050*chinEase)-.015*v,sill-.036-.143*v+.012*collar*k,
   .124+.032*(1-k**1.4)+.030*keel-.032*v+.012*Math.sin(Math.PI*v)*k];

 };
 surf('Full depth inside the visor slit','head','soot',(u,v)=>{
  const [x,y,z]=crown(u,0),[a,b,c]=jaw(u,0);
  return [T.MathUtils.lerp(x,a,v),T.MathUtils.lerp(y,b,v),Math.min(z,c)-.021*Math.sin(Math.PI*v)];
 },36,8);
 // Hammer a single tapered black-iron chin with three narrow true
 // vents. Draw the cuts toward the keel instead of stacking round bands
 // across the face. The uninterrupted cheek planes pick up a hard rim.
 const opening=(v,intake)=>{
  const center=.5+[-.271,-.140,.040][intake]*(1-.42*v)+.045*v;
  const lo=[.30,.235,.192][intake],hi=[.781,.852,.755][intake];
  const f=T.MathUtils.clamp((v-lo)/(hi-lo),0,1);
  const w=[.025,.032,.026][intake]*Math.sin(Math.PI*f)**.62;
  return [center-w,center+w,lo,hi];
 };
 for(let i=0;i<4;i++){
  surf('Blackened cheek and jaw shell','head',i===1?'casing':'charcoal',(u,v)=>{
   const a=i?opening(v,i-1)[1]:0,b=i<3?opening(v,i)[0]:1;
   return jaw(T.MathUtils.lerp(a,b,u),v);
  },38,42);
 }
 for(const side of [-1,1])surf('Folded side wall of the chin shell','head','casing',(u,v)=>{
  const [x,y,z]=jaw(side<0?0:1,v);
  return [x+side*.019*u,y+.013*u,z-.046*u];
 },11,19);
 for(let i=0;i<3;i++){
  const vent=(u,v)=>{
   const [,,lo,hi]=opening(.5,i);
   const h=T.MathUtils.lerp(lo,hi,v);
   const [a,b]=opening(h,i);
   return jaw(T.MathUtils.lerp(a,b,u),h);
  };
  surf('Deep dark swept intake window','head','soot',(u,v)=>{
   const [x,y,z]=vent(u,v);
   return [x,y,z-.025];
  },28,22);
  for(const edge of [0,1])surf('Rolled cut in the tapered respirator','head',
   edge?'charcoal':'casing',(v,d)=>{
    const [x,y,z]=vent(edge,v);
    return [x+(edge?-1:1)*.0012*d*Math.sin(Math.PI*v),y,z-.024*d];
   },38,8);
 }
 for(const side of [-1,1])surf('Drawn cheek reinforcement','head','charcoal',(u,v)=>{
  const q=side<0?.07-.055*u:.93+.055*u;
  const [x,y,z]=jaw(q,.11+.86*v);
  const width=Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
  return [x+side*.010*u,y-.007*u,z+.008*width-.005*u*u];
 },13,21);
 rails('Mail hood leather backing','neck','throat',[[1.50,0,0,.155,.108],[1.59,-.005,0,.132,.125],[1.667,-.009,-.005,.122,.114]]);
 // One indexed surface per metal, not a draw per link. Thin blackened
 // links over the leather make the longer flexible throat read as mail.
 {
  const links=[], normals=[];
  const ring=new T.TorusGeometry(.0080,.00165,4,9);
  for(let band=0;band<9;band++){
   const y=1.508+band*.0168;
   const reach=.154-band*.00385;
   for(let j=0;j<18;j++){
    const a=(j-8.5+(band%2)*.5)*.146;
    const g=ring.clone();
    g.rotateX((band%2?-1:1)*.57);
    g.rotateY(a);
    g.translate(Math.sin(a)*reach,y,.124*Math.cos(a)+.017+.005*Math.sin(11*a));
    (j%6===band%6?normals:links).push(g);
   }
  }
  if(links.length)add('Woven mail throat: dark interlinked steel','neck',mergeGeometries(links),'casing');
  if(normals.length)add('Woven mail throat: polished links','neck',mergeGeometries(normals),'edge');
  for(const g of [...links,...normals,ring])g.dispose();
 }
 // The wool undercoat is patterned as a fitted single garment with
 // diagonally compressed batting channels, where it emerges around
 // the cuirass. Its seam direction converges toward the loaded hip.
 const undercoat=(u,v)=>{
  const a=u*Math.PI*2, front=Math.cos(a), side=Math.sin(a);
  const y=1.01+.592*v, shoulder=Math.exp(-((v-.75)**2)/.047);
  const hip=.147+.079*shoulder-.022*Math.exp(-((v-.97)**2)/.031);
  const thick=.117+.034*shoulder-.026*Math.pow(v,3.2);
  const bias=a+.34*(1-v)+.08*Math.sin(3*a);
  const line1=.5+.5*Math.cos(13*bias+v*34);
  const line2=.5+.5*Math.cos(13*bias-v*32);
  const diamond=Math.pow(line1*line2,.7);
  const squeeze=.014*Math.sin(a*2.2+v*7.)*Math.sin(Math.PI*v);
  const quilt=(.002+.013*diamond)*Math.sin(Math.PI*.86*v);
  return [(hip+quilt+squeeze)*side+.007*(1-v),y,-.021+(thick+quilt)*front];
 };
 surf('Bias-quilted fitted undercoat','chest','lining',undercoat,65,49);
 const breadth=v=>.138+.105*Math.sin(Math.PI*.74*v);
 const keel=(u,v)=>{
  const q=2*u-1,k=Math.abs(q);
  const cut=.097*Math.exp(-((q+.14)**2)/.120)*v**5;
  const upperCut=(.049+(q<0?.030:0))*k**4*v**3;
  const rib=.083*Math.sin(v*2.08)*(1-.78*k**2);
  const crown=.052*(1-k**1.4);
  // The forming line picks up one reflection along the offset ridge
  // while the far plane falls into the rough body of the casting.
  const spine=(.021+.009*v)*Math.exp(-((q-.26+.36*v)**2)/.024)*(1-.56*k);
  const flare=.028*Math.exp(-((q+.50-.12*v)**2)/.062)*(1-v);
  return [q*breadth(v)-.015*(1-v),1.137+.434*v+.025*k*(1-v)-upperCut-cut+flare,
   .089+rib+crown+spine-.019*(v-.44)**2+.012*Math.sin(3.9*q)*v];
 };
 const flankVent=(u,i)=>{
  const x=(u-.752)/.133;
  const wide=1-T.MathUtils.smoothstep(Math.abs(x),.57,1.0);
  // Offset the punch along the forming line rather than rounding it
  // into a row of three matching eyes. The outer corners rise more
  // on the top plate where the breast curves into the shoulder.
  const slant=Math.max(-1,Math.min(1,x))*(.021+.006*i);
  const cam=Math.exp(-((x-.42)**2)/.30)*.009;
  const mid=.354+i*.168+slant+cam;
  return [mid-.043*wide,mid+.048*wide,wide];
 };
 const bodyBands=[];
 for(let i=0;i<4;i++)bodyBands.push(surfaceGrid((u,t)=>{
  const a=i?flankVent(u,i-1)[1]:0,b=i<3?flankVent(u,i)[0]:1;
  return keel(u,T.MathUtils.lerp(a,b,t));
 },76,10));
 add('Drawn and dished chest casting','chest',mergeGeometries(bodyBands),'iron');
 for(const g of bodyBands)g.dispose();
 for(const v of [.01,.998])surf('Turned rim of the chest casting','chest','casing',(u,d)=>{
  const [x,y,z]=keel(u,v);
  return [x*(1-.034*d),y+(v<.5?.014:-.016)*d,z-.030*d];
 },37,5);
 const rimCurve=(v)=>Array.from({length:27},(_,i)=>keel(i/26,v));
 tube('Rolled neckline under the mail','chest','edge',rimCurve(.995),.0048);
 tube('Burnished low arc across the breast','chest','edge',rimCurve(.022),.0037);
 // The breastplate buckles open with the shoulder at full pressure.
 // Three leaf-shaped ribs pivot away from a recessed dark flank channel.
 // The fixed center and the saddle harness do not move.
 for(let i=0;i<3;i++){
  const lower=.285+i*.168;
  const anchor=keel(.62,lower+.126);
  anchor[2]+=.018;
  const hinge=new T.Group(),name='Flank relief leaf '+i;
  hinge.name=name;hinge.position.fromArray(anchor);hinge.userData.p=anchor;
  bind('chest',hinge,name);
  const reveal=(u,v,depth=0)=>{
   const t=.619+.266*u,[a,b]=flankVent(t,i);
   const [x,y,z]=keel(t,T.MathUtils.lerp(a,b,v));
   return [x,y,z-depth];
  };
  const shell=(u,v)=>{
   const t=.603+.303*u,[a,b,vent]=flankVent(t,i);
   const turnEdge=.006+.014*T.MathUtils.smoothstep(u,0,.16);
   const lower=a-.016-.011*vent,upper=b+turnEdge+.007*vent;
   const [x,y,z]=keel(t,T.MathUtils.lerp(lower,upper,v));
   const ridge=.004*Math.max(0,1-Math.abs(v-.66)*2.5)*Math.sin(Math.PI*u);
   // Keep the closed leaves flush to the main steel. At the hinge a
   // drawn facet rolls into the frame, not an isolated ornament.
   return [x,y,z+.0044+.0031*u+ridge];
  };
  surf('Curved outer flank rib '+i,'chest','iron',shell,33,14,name);
  surf('Turned edge of the flank rib '+i,'chest','casing',(u,v)=>{
   const [x,y,z]=shell(u,.03);
   return [x-.006*v*u,y+.005*v,z-.011*v];
  },29,6,name);
  tube('Low burnish on the rib edge '+i,'chest','charcoal',
   Array.from({length:17},(_,j)=>shell(j/16,.05)),.0019,name);
  const heel=shell(.09,.68);
  sphere('Peened hinge cap beside the chest leaf '+i,'chest','casing',
   [heel[0]-.007,heel[1]+.002,heel[2]-.003],[.0052,.0038,.0032]);
  tube('Folded crease along the chest leaf '+i,'chest','edge',
   Array.from({length:19},(_,j)=>shell(.065+.86*j/18,.91)),.00145,name);
  for(const edge of [0,1])surf('Cut thickness inside the breast '+i,'chest','charcoal',(u,v)=>{
   const [x,y,z]=reveal(u,edge);
   return [x,y+(edge?-1:1)*.0045*v,z-.024*v];
  },30,7);
  surf('Dark bed behind the relief leaf '+i,'chest','soot',(u,v)=>reveal(u,v,.026),30,9);
  const emberbed=surf('Furnace scale inside the relief cavity '+i,'chest','fire',(u,v)=>
   reveal(.06+.88*u,.095+.81*v,.022),30,8);
  emberbed.visible=false;emberbed.material=reliefFire;
  const axis=new T.Vector3(-.33,.925,.19).normalize();
  reliefLeaves.push({hinge,q:hinge.quaternion.clone(),i,axis,reveal:emberbed,
   rest:hinge.position.clone()});
 }
 const belly=(u,v)=>{
  const q=2*u-1, t=Math.cos(q*1.16);
  const point=Math.exp(-((q+.29)**2)/.079);
  return [q*(.167+.006*v),1.051+.109*v+.072*point*v-.008*q,
   .024+(.139+.020*Math.sin(Math.PI*v*.84))*t+.012*point*v];
 };
 surf('Peaked floating belly gusset','chest','casing',belly,34,17);
 tube('Turned leather gap above the gusset','chest','iron',Array.from({length:26},(_,j)=>belly(j/25,.974)),.0037);
 // The iron curls under each arm; the cloth-side closure remains low
 // profile, leaving the covered sleeve's clearance field untouched.
 for(const side of [-1,1]){
  const covered=side<0,travel=covered?.061:.131;
  const flank=(u,v)=>{
   const a=side*(.84+u*.98);
   const x=((covered?.149:.163)+travel*v)*Math.sin(a);
   const z=((covered?.128:.141)+(covered?.049:.073)*Math.sin(v*1.9))*Math.cos(a);
   return [x,1.172+(covered?.352:.383)*v+.048*Math.sin(Math.PI*u)*v,z-.014*v];
  };
  surf('Folded underarm plastron','chest','casing',flank,20,14);
  tube('Rolled return at the underarm','chest','edge',Array.from({length:10},(_,j)=>flank(.09,.18+.57*j/9)),.0042);
 }
 for(let i=0;i<3;i++){
  const y=1.063+.044*i,w=.15+.011*i;
  const lame=(u,v)=>{
   const a=(2*u-1)*1.31,k=Math.cos(a);
   return [w*Math.sin(a)+.006*i,
    y+.054*v+.038*(1-k)-.008*Math.sin(2*a)*v,
    .017+(.137+.009*i)*k+.008*Math.sin(Math.PI*v)*k];
  };
  surf('Floating lower lame '+i,'chest',i===0?'casing':'iron',lame,23,11);
  tube('Hem on the floating lame '+i,'chest','edge',Array.from({length:15},(_,j)=>lame(j/14,.07)),.0025);
 }
 // The back is armored too. A shaped steel shell carries the
 // hinge-side load down into the saddle belt and meets the underarm
 // returns; the other edge disappears under the moving wool.
 const backPlate=(u,v)=>{
  const q=2*u-1, k=Math.abs(q), rib=Math.sin(Math.PI*v);
  const shoulder=Math.exp(-((v-.72)**2)/.065);
  const spine=Math.exp(-((q-.12*v)**2)/.062);
  const width=.151+.058*shoulder+.016*v;
  const outer=.022*shoulder*k*k;
  const notch=.072*Math.exp(-((q+.09)**2)/.16)*v**5;
  return [width*q+.013*v+.012*spine*rib,
   1.09+.508*v-.024*k*(1-v)-notch,
   -.035-(.133+.042*shoulder+.019*spine*rib)*Math.sqrt(1-.59*k*k)+outer];
 };
 surf('Dished rear cuirass with a raised load spine','chest','iron',backPlate,41,29);
 for(const u of [0,1])surf('Forged sides of the rear cuirass','chest','casing',(v,t)=>{
  const [x,y,z]=backPlate(u,v);return [x+(u===0?1:-1)*.012*t,y+.005*t,z+.026*t];
 },28,5);
 for(const v of [.018,.978])tube('Turned upper and lower backplate rims','chest','edge',
   Array.from({length:21},(_,i)=>backPlate(.035+.93*i/20,v)),.0039);
 for(const u of [.20,.79]){
  const a=Array.from({length:16},(_,i)=>{
   const v=.15+.73*i/15;
   const [x,y,z]=backPlate(u+.05*Math.sin(Math.PI*v),v);
   return [x,y,z-.003];
  });
  tube('Peened rear load rail','chest','iron',a,.0081);
  for(const j of [1,6,12]){
   const [x,y,z]=a[j];sphere('Rear plate steel rivet','chest','charcoal',[x,y,z-.008],[.0062,.0066,.0047]);
  }
 }
 const rearWeb=(u,v)=>{
  const t=Math.sin(Math.PI*v),x=.157-.207*v-.009*t;
  const a=v*.93+.027;
  const uu=T.MathUtils.clamp(.5+(x+.056*(u-.5))/.394,.02,.98);
  const [px,y,z]=backPlate(uu,.91-.86*a);
  return [px,y,z-.011-.004*t];
 };
 surf('Rear return of the cross harness','chest','saddle',rearWeb,17,25);
 for(const u of [.04,.96])tube('Leather rear harness cut edge','chest','belt',
   Array.from({length:19},(_,i)=>rearWeb(u,i/18)),.0022);
 // A real saddle harness clears the breastplate, rather than a
 // second cape lying across it. Two cut leather edges and an adjustable
 // keeper establish its thickness; the upper end is buried under wool.
 const strap=(u,v)=>{
  const q=2*u-1,width=.024+.006*Math.sin(Math.PI*v)+.007*v*v;
  const x=-.174+.294*v+width*q;
  const y=1.568-.478*v+.024*q+.031*v*v;
  let lo=0,hi=1;
  for(let j=0;j<16;j++){
   const t=(lo+hi)*.5,k=T.MathUtils.clamp(((x+.015*(1-t))/breadth(t)+1)*.5,0,1);
   if(keel(k,t)[1]>y)hi=t;else lo=t;
  }
  const t=(lo+hi)*.5,k=T.MathUtils.clamp(((x+.015*(1-t))/breadth(t)+1)*.5,0,1);
  return [x,y,keel(k,t)[2]+.012+.009*(1-q*q)+.005*Math.sin(3.2*Math.PI*v)*Math.sin(Math.PI*v)];
 };
 const raised=(u,v,d)=>{const q=strap(u,v);q[2]+=d;return q;};
 surf('Russet leather cross harness','chest','saddle',strap,33,28);
 for(const u of [0,1])surf('Cut hide thickness','chest','belt',(v,d)=>raised(u,v,-.009*d),28,4);
 const sewing=[];
 for(const u of [.11,.89])for(let j=0;j<20;j++){
  const f=.15+.77*j/20;
  sewing.push(new T.TubeGeometry(new T.LineCurve3(
   new T.Vector3(...raised(u,f,.0014)),new T.Vector3(...raised(u+.032,f+.018,.0014))),2,.00087,4,false));
 }
 const seams=mergeGeometries(sewing);for(const g of sewing)g.dispose();
 add('Inset lockstitch on the breast harness','chest',seams,'thread');
 const keeper=(u,v)=>raised(-.09+1.18*u,.668+.060*v,.0055+.005*Math.sin(Math.PI*u));
 surf('Keeper sleeve on the diagonal harness','chest','belt',keeper,13,7);
 const strapBuckle=[[.07,.588],[.93,.588],[.96,.652],[.04,.652],[.07,.588]];
 tube('Rounded iron ring on the chest harness','chest','edge',strapBuckle.map(([u,v])=>raised(u,v,.0078)),.0031);
 tube('Pin through the chest keeper','chest','charcoal',[[.53,.587],[.53,.655]].map(([u,v])=>raised(u,v,.012)),.0022);
 rails('Wide saddler belt','pelvis','saddle',[[.983,0,0,.174,.14],[1.019,0,0,.182,.152],[1.089,0,.002,.16,.148]]);
 const ring=Array.from({length:26},(_,j)=>{
  const a=2*Math.PI*j/25;return [-.056+.037*Math.cos(a),1.043+.026*Math.sin(a),.167+.003*Math.cos(a)];
 });
 tube('Open brass waist buckle','pelvis','brass',ring,.0052);
 tube('Tongue inside the waist buckle','pelvis','iron',[[-.086,1.043,.167],[-.060,1.041,.171],[-.025,1.043,.167]],.0024);
 // A single wool shoulder cape with a diagonal cut. Its pinned inner
 // edge sits beside the cowl; taut rays broaden into folds over the
 // sleeve. The front stays short near the forearm and lengthens behind
 // it so the opposite sides of the body read very differently.
 const mantle=(u,v)=>{
  const a=-.43+4.39*u,side=Math.max(0,Math.sin(a));
  const back=Math.max(0,-Math.cos(a)),front=Math.max(0,Math.cos(a));
  const reach=Math.sin(Math.PI*.5*v),spread=T.MathUtils.smoothstep(v,.10,.83);
  const top=Math.exp(-((u-.395-.074*v)**2)/.011);
  const valley=Math.exp(-((u-.52-.067*v)**2)/.011);
  const tail=Math.exp(-((u-.66-.10*v)**2)/.024);
  const secondary=Math.exp(-((u-.23+.043*v)**2)/.0055);
  const inset=Math.exp(-((u-.29+.063*v)**2)/.0053);
  const pleats=(.062*top-.059*valley+.042*tail+.041*secondary-.030*inset)*Math.sin(Math.PI*.88*v);
  const sleeve=.091*Math.exp(-((a-1.66)**2)/.47)*
      T.MathUtils.smoothstep(v,.047,.235)*(1-T.MathUtils.smoothstep(v,.62,.98));
  const radius=.119*(1-v)+(.163+.087*side+.053*back)*reach+pleats+sleeve;
  // A cut wool yoke, not a smooth one-piece shoulder pad. A weighted
  // front corner gathers from the pin, the outer edge drops over
  // the sleeve, and the collar ends at a visibly ripped bias edge.
  const corner=Math.exp(-((u-.172)**2)/.0085);
  const notch=Math.exp(-((u-.285)**2)/.0029);
  const outer=Math.exp(-((u-.451)**2)/.020);
  const hem=(.125+.167*side+.308*back+.155*corner-.043*notch+.022*outer)*(v**1.46);
  const worn=(.012*Math.sin(16*u+.4)+.009*Math.sin(33*u)+.006*Math.sin(57*u)+.003*Math.sin(104*u+1.2))*v**5;
  const foldPress=.017*corner*front*(.32+.68*Math.sin(Math.PI*v));
  return [-.047-radius*Math.sin(a)-.018*back*spread-.019*outer*spread,
   1.659-.033*Math.sin(a)-hem+worn-.021*top*spread,
   radius*Math.cos(a)-.065*back*v+.040*front*spread-.016*inset*front*spread+foldPress];
 };
 // The waist fly is fed through a leather keeper. The width is
 // pinched at attachment and opens into folds before hanging against
 // the hip and leg; two shallow notches break the sheet-like hem.
 const rearTail=(u,v)=>{
  const q=2*u-1,fall=v**1.18,spread=T.MathUtils.smoothstep(v,0,.52);
  const bias=T.MathUtils.smoothstep(v,.10,.82);
  const pleat1=Math.exp(-((u-.29-.089*v)**2)/.012);
  const valley=Math.exp(-((u-.46-.051*v)**2)/.013);
  const pleat2=Math.exp(-((u-.71+.038*v)**2)/.019);
  const cut1=Math.exp(-((u-.55)**2)/.009);
  const cut2=Math.exp(-((u-.90)**2)/.007);
  const longest=Math.exp(-((u-.34)**2)/.089);
  const hitch=.103*v+.065*v*v;
  const ragged=(.009*Math.sin(16*u)+.0033*Math.sin(61*u))*v**6;
  const length=.339+.231*longest-.042*cut1-.027*cut2;
  const width=.047+.056*spread-.021*v*v;
  const pivot=-.129+.088*v+.044*v*v;
  const depth=.016*pleat1-.026*valley+.023*pleat2;
  return [pivot+q*width+.027*bias*valley,1.058-length*fall+ragged,
   -.148-hitch+.026*q*spread-depth*bias-.063*T.MathUtils.smoothstep(v,.19,.88)];
 };
 const mantleParts=[surf('Crimson tapered rear waist fly','pelvis','cloth',rearTail,25,24),
  tube('Rolled rear fly binding','pelvis','selvedge',Array.from({length:27},(_,j)=>rearTail(j/26,.986)),.0024),
  surf('Crimson mourning mantle','chest','cloth',mantle,43,31),
  tube('Weathered black wool binding','chest','selvedge',Array.from({length:27},(_,i)=>mantle(i/26,.987)),.0030)];
 const keeperLeft=rearTail(.09,.039),keeperCenter=rearTail(.48,.042),keeperRight=rearTail(.91,.045);
 const drawKeeper=(p,d)=>[p[0],p[1]+d,p[2]-.012];
 tube('Waxed leather keeper over rear waist cloth','pelvis','belt',
  [drawKeeper(keeperLeft,.014),drawKeeper(keeperCenter,.006),drawKeeper(keeperRight,.009)],.0072);
 sphere('Hidden keeper latch on the rear belt','pelvis','saddle',drawKeeper(keeperLeft,.012),[.009,.013,.005]);
 const mantleAnchor=mantle(.21,.118);mantleAnchor[2]+=.016;
 sphere('Blackened pin at the shoulder overlap','chest','belt',mantleAnchor,[.023,.013,.009]);
 const pinFace=mantleAnchor.map((x,k)=>k===2?x+.006:x);
 sphere('Flattened shoulder fastening','chest','brass',pinFace,[.017,.010,.005]);
 for(const a of [.21,.40,.59]){
  mantleParts.push(tube('Gathered spine seam','chest','belt',Array.from({length:8},(_,i)=>mantle(a+.027*(i/7)**1.6,.17+.63*i/7).map((v,k)=>v+(k===2?-.004:0))),.0034));
 }
 // Pin the yoke, moving binding, seams, and wool from the same field.
 for(const o of mantleParts){
  const src=o.geometry.attributes.position, delta=new Float32Array(src.count*3);
  for(let i=0;i<src.count;i++){
   const x=src.getX(i), y=src.getY(i), z=src.getZ(i);
   if(o.parent===joints.get('pelvis')){
    // The waist keeper holds forever. Only the lower fly can trail;
    // do not apply the shoulder-height wind field to its attachment.
    const free=T.MathUtils.smoothstep(1.057-y,.069,.516);
    const side=.054+.022*Math.sin(12*x+5*z);
    delta.set([-side*free,.059*free,-.108*free],i*3);
   }else{
    const w=T.MathUtils.smoothstep(1.47-y,0,.47)*T.MathUtils.smoothstep(.093-z,0,.36);
    delta.set([(-.10+.12*Math.sin(8*x))*w,.155*w,-.196*w],i*3);
   }
  }
  o.geometry.morphAttributes.position=[new T.Float32BufferAttribute(delta,3)];
  o.geometry.morphTargetsRelative=true;o.updateMorphTargets();
 }
 // During the authored fall the loose cloth may reach the floor before
 // the rig settles. Resolve only those fabric vertices into the thin
 // contact band; every pose and gameplay attachment stays untouched.
 const drapes=mantleParts.map(o=>({
  o,rest:o.geometry.attributes.position.array.slice(),pressed:false,last:null,
 }));
 const downMatrix=new T.Matrix3(), correction=new T.Vector3();
 const settleCloth=(down)=>{
  if(down)scene.updateWorldMatrix(true,true);
  for(const d of drapes){
   const p=d.o.geometry.attributes.position;
   if(!down){
    if(d.pressed){p.array.set(d.rest);p.needsUpdate=true;d.o.geometry.computeVertexNormals();}
    d.pressed=false;d.last=null;
    continue;
   }
   const m=d.o.matrixWorld.elements;
   if(d.last&&m.every((value,i)=>value===d.last[i]))continue;
   if(!d.last)d.last=new Float64Array(16);
   d.last.set(m);
   downMatrix.setFromMatrix4(d.o.matrixWorld).invert();
   let changed=false;
   for(let i=0;i<p.count;i++){
    const x=d.rest[i*3],y=d.rest[i*3+1],z=d.rest[i*3+2];
    const h=m[1]*x+m[5]*y+m[9]*z+m[13];
    if(h<.048){
     const f=Math.min(.21,Math.max(0,.012-h));
     const gather=f*.13*Math.sin(x*31+z*13);
     const crest=.004*Math.pow(1-T.MathUtils.smoothstep(h,.006,.048),2);
     correction.set(gather,f+crest,-gather*.72).applyMatrix3(downMatrix);
     p.setXYZ(i,x+correction.x,y+correction.y,z+correction.z); changed=true;
    }else if(d.pressed)p.setXYZ(i,x,y,z);
   }
   if(changed||d.pressed){p.needsUpdate=true;d.o.geometry.computeVertexNormals();}
   d.pressed=changed;
  }
 };
 // Only the visible red shoulder drape takes this clearance deformation.
 // The sleeve's own attached transform supplies its live pose; solve in
 // that local space, then send the small correction back to the cape.
 const sample=new T.Vector3(),raise=new T.Vector3(),startDrape=new T.Vector3(),movedDrape=new T.Vector3();
 const forearmClearance=bind('foreR',new T.Group());
 const sleeveRows=[
  [1.217,-.371,.007,.061,.057],[1.273,-.355,.008,.063,.068],
  [1.380,-.285,.005,.058,.062],[1.480,-.249,.006,.066,.068],[1.580,-.234,.004,.053,.060],
 ];
 const cuffRows=[
  [1.011,-.441,.060,.043,.061],[1.065,-.431,.045,.053,.073],
  [1.147,-.393,.036,.069,.087],[1.238,-.363,.026,.082,.087],[1.315,-.346,.010,.061,.068],
 ];
 const sleeveRefs=[
  {rows:sleeveRows,inv:new T.Matrix4(),to:new T.Matrix4(),from:new T.Matrix3(),pad:.028,bias:0},
  {rows:cuffRows,inv:new T.Matrix4(),to:new T.Matrix4(),from:new T.Matrix3(),pad:.011,bias:.16},
 ];
 const drapeMatrix=new Float64Array(32);
 function clearSleeve(active){
  if(!coveredSleeve)return;
  if(active){
   scene.updateWorldMatrix(true,true);
   sleeveRefs[0].inv.copy(coveredSleeve.matrixWorld).invert();
   sleeveRefs[1].inv.copy(forearmClearance.matrixWorld).invert();
  }
  for(const d of drapes){
   if(d.o.parent!==pressure.get('chest'))continue;
   const geometry=d.o.geometry,p=geometry.attributes.position;
   if(!active){
    if(d.sleeveMoved){p.array.set(d.rest);p.needsUpdate=true;geometry.computeVertexNormals();}
    d.sleeveMoved=false;d.sleeveMatrix=null;
    continue;
   }
   for(const ref of sleeveRefs){
    ref.to=new T.Matrix4().multiplyMatrices(ref.inv,d.o.matrixWorld);
    ref.from=new T.Matrix3().setFromMatrix4(ref.to).invert();
   }
   drapeMatrix.set(sleeveRefs[0].to.elements);
   drapeMatrix.set(sleeveRefs[1].to.elements,16);
   const m=drapeMatrix, drag=d.o.morphTargetInfluences[0];
   if(d.sleeveMatrix&&drag===d.sleeveDrag&&m.every((v,i)=>Math.abs(v-d.sleeveMatrix[i])<1e-6))continue;
   if(!d.sleeveMatrix)d.sleeveMatrix=new Float64Array(32);
   d.sleeveMatrix.set(m);d.sleeveDrag=drag;
   const morph=geometry.morphAttributes.position[0].array;
   let moved=false;
   for(let i=0;i<p.count;i++){
    const j=3*i,x=d.rest[j],y=d.rest[j+1],z=d.rest[j+2];
    movedDrape.set(0,0,0);
    if(x<-.08&&y>1.22&&z>-.33){
     startDrape.set(x+drag*morph[j],y+drag*morph[j+1],z+drag*morph[j+2]);
     for(const {rows,to,from,pad,bias} of sleeveRefs){
      sample.copy(startDrape).add(movedDrape).applyMatrix4(to);
      if(sample.y<rows[0][0]-.021||sample.y>rows.at(-1)[0]+.019)continue;
      let k=0;
      while(k<rows.length-2&&sample.y>rows[k+1][0])k++;
      const a=rows[k],b=rows[k+1];
      const t=T.MathUtils.clamp((sample.y-a[0])/(b[0]-a[0]),0,1);
      const cx=T.MathUtils.lerp(a[1],b[1],t),cz=T.MathUtils.lerp(a[2],b[2],t);
      const rx=T.MathUtils.lerp(a[3],b[3],t)+pad,rz=T.MathUtils.lerp(a[4],b[4],t)+pad;
      const dx=sample.x-cx,dz=sample.z-cz;
      const r=Math.hypot(dx/rx,dz/rz);
      if(r>=1.07)continue;
      const d2=Math.max(.09,r),lift=Math.min(.074,(1.07-d2)*Math.max(rx,rz));
      raise.set(r<.09?-lift:lift*dx/(d2*rx),lift*bias,r<.09?0:lift*dz/(d2*rz)).applyMatrix3(from);
      movedDrape.add(raise);
     }
    }
    if(movedDrape.lengthSq()>1e-9){
     p.setXYZ(i,x+movedDrape.x,y+movedDrape.y,z+movedDrape.z);moved=true;
    }else if(d.sleeveMoved)p.setXYZ(i,x,y,z);
   }
   if(moved||d.sleeveMoved){p.needsUpdate=true;geometry.computeVertexNormals();}
   d.sleeveMoved=moved;
  }
 }
 // A single swept front apron with a staggered side return. Its hem is
 // cut on the bias; the trailing apex belongs to the same draped surface.
 const frontApron=(u,v)=>{
  const q=2*u-1;
  const sweep=-.049-.018*v-.041*v*v;
  const width=.112-.022*v+.033*Math.sin(Math.PI*v*.82);
  const foldA=Math.exp(-((u-.39-.10*v)**2)/.019);
  const foldB=Math.exp(-((u-.71+.055*v)**2)/.009);
  const foldC=Math.exp(-((u-.84+.064*v)**2)/.009);
  const fold=v*(.051*foldA-.026*foldB+.020*foldC+.012*Math.sin(13.1*u+1.6*v));
  const taper=Math.exp(-((u-.27)**2)/.062);
  const hem=(.445+.159*taper+.026*(1-u)+.012*Math.sin(24*u)*v**3)*v;
  return [sweep+width*q,1.039-hem+.012*q,
   .156+(.085-.026*q)*Math.pow(v,.89)+fold+.012*Math.sin(Math.PI*v)*q];
 };
 const sideTuck=(u,v)=>{
  const q=2*u-1;
  return [.017+.137*u-.027*v,1.027-(.285+.145*(1-u))*v,
   .147+(.093+.035*(1-u))*v**.86+.030*Math.sin(q*2.4+1.6*v)*v];
 };
 const apronPanels=[surf('Oxblood single cut front apron','apron','cloth',frontApron,35,29),
  surf('Short turned waist fold','apron','lining',sideTuck,20,19),
  surf('Turned edge of the apron','apron','throat',(u,v)=>{
   const [x,y,z]=frontApron(u,1);
   return [x,y+.009*v,z-.008*v];
  },32,4)];
 for(const u of [.024,.973])apronPanels.push(tube('Hand sewn apron edge','apron','belt',
  Array.from({length:21},(_,i)=>frontApron(u,.11+.87*i/20)),.0018));
 // Approximate the actual fitted thigh and knee envelopes in their live
 // bone frames. This allows a hanging apron instead of pre-bending its
 // entire top half forward to clear a pose that only happens mid-stride.
 const contactLegs=[];
 for(const [kind,profile] of [
  ['thigh',[[.522,.170,.019,.076,.100],[.66,.158,.010,.086,.104],[.81,.139,.019,.112,.127],[.96,.118,.003,.116,.136],[1.038,.116,-.004,.111,.125]]],
  ['shin',[[.425,.176,.016,.101,.114],[.490,.173,.035,.107,.134],[.553,.168,.025,.108,.150],[.614,.167,.018,.077,.112]]],
 ])for(const [side,sign] of [['L',1],['R',-1]]){
  const anchor=bind(kind+side,new T.Group());
  contactLegs.push({anchor,profile,sign,local:new T.Matrix4(),reverse:new T.Matrix3()});
 }
 const apronRest=apronPanels.map(o=>({o,rest:o.geometry.attributes.position.array.slice(),moved:false}));
 const apronInv=new T.Matrix4(), apronPoint=new T.Vector3(), probe=new T.Vector3(), shove=new T.Vector3();
 const dressSnapshot=new Float64Array(80);let previousWake=-1, previousSettle=null;
 function settleApron(wake,settled){
  scene.updateWorldMatrix(true,true);
  const current=[apronPanels[0].matrixWorld.elements,...contactLegs.map(leg=>leg.anchor.matrixWorld.elements)];
  if(wake===previousWake&&settled===previousSettle&&current.every((mat,i)=>mat.every((n,j)=>Math.abs(n-dressSnapshot[16*i+j])<1e-6)))return;
  previousWake=wake;previousSettle=settled;
  for(let i=0;i<current.length;i++)dressSnapshot.set(current[i],i*16);
  for(const a of apronRest){
   const attr=a.o.geometry.attributes.position,m=a.o.matrixWorld.elements;
   for(const leg of contactLegs){
    leg.local.copy(leg.anchor.matrixWorld).invert().multiply(a.o.matrixWorld);
    leg.reverse.setFromMatrix4(leg.local).invert();
   }
   apronInv.copy(a.o.matrixWorld).invert();
   let moved=false;
   for(let i=0;i<attr.count;i++){
    const j=3*i,x=a.rest[j],y=a.rest[j+1],z=a.rest[j+2];
    const free=T.MathUtils.smoothstep(1.04-y,.075,.54);
    apronPoint.set(x+.025*free*free*wake,y+.032*free*free*wake,z+.038*free*free*wake);
    for(const {profile,local,reverse,sign} of contactLegs){
     probe.copy(apronPoint).applyMatrix4(local);
     if(probe.y<profile[0][0]||probe.y>profile[profile.length-1][0])continue;
     let k=0;
     while(k<profile.length-2&&probe.y>profile[k+1][0])k++;
     const l=profile[k],r=profile[k+1],t=(probe.y-l[0])/(r[0]-l[0]);
     const cx=sign*T.MathUtils.lerp(l[1],r[1],t),cz=T.MathUtils.lerp(l[2],r[2],t);
     const dx=Math.abs(probe.x-cx)/(T.MathUtils.lerp(l[3],r[3],t)+.045);
     if(dx>=1.08||probe.z<cz-.057)continue;
     const reach=T.MathUtils.lerp(l[4],r[4],t)*Math.sqrt(Math.max(0,1-(dx/1.08)**2));
     const bound=.016+cz+reach;
     if(probe.z>=bound)continue;
     const carry=T.MathUtils.smoothstep(probe.y,profile[0][0],profile[0][0]+.04)*
      (1-T.MathUtils.smoothstep(probe.y,profile[profile.length-1][0]-.06,profile[profile.length-1][0]));
     shove.set(0,0,carry*Math.min(.17,bound-probe.z)*(1-T.MathUtils.smoothstep(dx,.82,1.08)));
     apronPoint.add(shove.applyMatrix3(reverse));
    }
    if(settled){
     const floor=m[1]*apronPoint.x+m[5]*apronPoint.y+m[9]*apronPoint.z+m[13];
     if(floor<.009){
      shove.copy(apronPoint).applyMatrix4(a.o.matrixWorld);
      shove.y=.009;
      apronPoint.copy(shove.applyMatrix4(apronInv));
     }
    }
    if(Math.abs(apronPoint.x-x)+Math.abs(apronPoint.y-y)+Math.abs(apronPoint.z-z)>.00003)moved=true;
    attr.setXYZ(i,apronPoint.x,apronPoint.y,apronPoint.z);
   }
   if(moved||a.moved){attr.needsUpdate=true;a.o.geometry.computeVertexNormals();}
   a.moved=moved;
  }
 }
 // The body stays lean. The armored arm gets one purposeful divergence:
 // hooked furnace shoulder, live dark apertures, and a hinged shell.
 for(const s of [-1,1]){
  const side=s>0?'L':'R';
  const sweep=(rows)=>rows.map(([y,x,z,rx,rz])=>[y,s*x,z,rx,rz]);
  const limb=(n,b,f,rows,a,b1)=>rails(n,b+side,f,sweep(rows),a,b1);
  const sleeve=[[1.217,.371,.007,.065,.060],[1.273,.355,.008,.067,.068],[1.38,.320,.005,.085,.077],[1.48,.284,.006,.098,.084],[1.58,.269,.004,.078,.074]];
  const sleeved=limb('Made-up coat sleeve through the elbow','upper','throat',s>0?sleeve:sleeve.map(([y,x,z,a,b],i)=>
   [y,x-(i>1?.035:0),z,a*(i>1?.67:.93),b*(i>1?.80:1)]));
  if(s<0)coveredSleeve=sleeved;
  // A shaped leather and steel arm rather than two uniform pipes.
  // The elbow cup fades to thin sidewalls over a continuous sleeve;
  // the bracer is a tapered plate with a peaked outer ridge.
  limb('Kept leather around the elbow flex','fore','belt',[[1.087,.415,.041,.045,.057],[1.174,.390,.023,.064,.075],[1.241,.366,.019,.076,.079],[1.313,.350,.008,.060,.061]]);
  const elbow=(u,v)=>{
   const q=2*u-1,a=q*1.22,c=Math.cos(a);
   const bump=Math.sin(Math.PI*v);
   return [s*(.362-.018*v)+(.064+.020*bump)*Math.sin(a),
    1.205+.115*v+.020*q*q-.010*q*v,
    .022+(.069+.030*bump)*c-.013*v*v];
  };
  surf('Drawn elbow cup above the wrapped hinge','fore'+side,'casing',elbow,28,16);
  if(s>0)limb('Upper sleeve brass closing band','upper','belt',[[1.290,.355,.009,.073,.069],[1.322,.347,.006,.078,.073],[1.340,.339,.006,.072,.074]],-2.75,2.75);
  const bracer=(u,v)=>{
   const q=2*u-1,a=q*(s>0?1.78:1.46),c=Math.cos(a);
   const high=Math.sin(Math.PI*v);
   const crease=Math.exp(-((q-.20*s+.19*v)**2)/.049);
   const width=.046+.021*v+.013*high;
   return [s*(.437-.078*v+.008*high)+width*Math.sin(a)+s*.005*crease*high,
    1.061+.193*v+.026*Math.abs(q)**2*(v-.26)-.009*q*v,
    .056-.028*v+(.058+.033*high)*c+(s>0?.023:.014)*crease*high];
  };
  surf('Asymmetric drawn wrist plate','fore'+side,'iron',bracer,38,23);
  for(const edge of [.04,.958])surf('Folded thickness of the wrist plate','fore'+side,'casing',(v,u)=>{
   const [x,y,z]=bracer(edge,v);
   return [x+(edge<.5?.012:-.012)*u,y+.004*u,z-.018*u];
  },22,5);
  tube('Iron wrist edge worn in use','fore'+side,'edge',Array.from({length:20},(_,i)=>bracer(.02+.96*i/19,.028)),.0031);
  limb('Layered leather wraps at the wrist','fore','belt',[[1.024,.439,.054,.041,.048],[1.054,.431,.049,.049,.066],[1.084,.426,.047,.049,.061],[1.097,.417,.048,.045,.056]]);
  // Separate articulated fingers on the existing wrist socket. The hot
  // gauntlet snaps open during its tell, then closes as the valve falls.
  const hand='hand'+side, hx=s*.444;
  if(s<0){
   // The exposed hand makes the red arm read distinctly against the
   // refractory left gauntlet. Long curved digits, not metal rectangles.
   // Sculpt the wrist and palm as a continuous contour. The digits
   // taper across each joint instead of looking like floating rods.
   rails('Continuous soot stained hand and wrist',hand,'flesh',[
    [.976,hx-.001,.075,.041,.020],[.995,hx,.067,.047,.025],
    [1.016,hx+.002,.066,.045,.027],[1.035,hx+.004,.060,.038,.026],
    [1.055,hx+.005,.055,.031,.025],[1.074,hx+.005,.052,.026,.022],
   ],-Math.PI,Math.PI,29);
   const capsule=(name,points,radius,flatten)=>{
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const frames=curve.computeFrenetFrames(20,false);
    const center=new T.Vector3(),q=new T.Vector3();
    return surf(name,hand,'flesh',(u,v)=>{
     const i=Math.round(20*v),j=2*Math.PI*u;
     const round=Math.sqrt(Math.max(.0002,1-T.MathUtils.smoothstep(v,.83,1)**2));
     const joint=.11*Math.exp(-((v-.29)**2)/.007)+.09*Math.exp(-((v-.58)**2)/.014);
     const r=radius*(1-.42*v+joint)*round;
     curve.getPointAt(v,center);
     q.copy(center).addScaledVector(frames.normals[i],Math.cos(j)*r)
       .addScaledVector(frames.binormals[i],Math.sin(j)*r*flatten);
     return q.toArray();
    },16,20);
   };
   for(let d=0;d<4;d++){
    const spread=[.019,.007,-.011,-.021][d],reach=[.071,.091,.085,.069][d];
    const x=hx+.0225*(d-1.5),y=.985-.009*Math.abs(d-1.18),z=.072+.002*d;
    const fold=[.036,.032,.036,.040][d];
    const finger=[[x,y+.013,z],[x+spread*.39,y-.031,z+.006],
     [x+spread*.84,y-reach*.70,z+.017],[x+spread,y-reach,z+fold]];
    capsule('Tapered individual lead digit '+d,finger,.0116-d*.00052,.87);
    sphere('Soft natural nail edge',hand,'nails',[finger[3][0],finger[3][1]+.008,finger[3][2]+.002],[.0049,.0065,.0026]);
   }
   capsule('Folded thenar and lead thumb',[[hx+.026,1.036,.067],[hx+.048,1.022,.061],
    [hx+.065,1.003,.078],[hx+.075,.990,.098]],.0164,.86);
  }else{
  rails('Tapered leather furnace gauntlet palm',hand,'belt',[
   [.971,hx-.005,.066,.040,.026],[.989,hx,.068,.048,.030],
   [1.008,hx+.001,.068,.050,.033],[1.027,hx+.003,.063,.043,.035],
   [1.050,hx+.001,.055,.035,.029],[1.068,hx-.001,.052,.031,.025],
  ],-Math.PI,Math.PI,27);
  const knuckles=(u,v)=>{
   const q=2*u-1,arch=(1-q*q)*Math.sin(Math.PI*.86*v);
   const offset=.003*Math.sin(7.8*q)*(1-v);
   return [hx+.050*q+.008*q*v,1.046-.057*v-.013*q*q+offset,
    .092+.025*arch+.012*(1-q*q)*v];
  };
  surf('Tapered iron back of the gauntlet',hand,'tempered',knuckles,28,14);
  tube('Waxed copper edge below the knuckles',hand,'brass',Array.from({length:15},(_,i)=>knuckles(i/14,.94)),.0025);
  for(const u of [.17,.83]){
   const [x,y,z]=knuckles(u,.39);
   sphere('Low retaining pin in the gauntlet',hand,'charcoal',[x,y,z+.001],[.0042,.0034,.0025]);
  }
  for(let digit=0;digit<4;digit++){
   const x=hx+s*(digit-1.5)*.022,y=.991-.006*Math.abs(digit-1.23),z=.084-.004*(digit%3);
   const name='Gauntlet digit '+side+digit, hinge=new T.Group();
   hinge.name=name;hinge.position.set(x,y,z);hinge.userData.p=hinge.position.toArray();
   bind(hand,hinge,name);
   const q=hinge.quaternion.clone(), arc=.051-.006*Math.abs(digit-1);
   tube('Bent leather glove finger',hand,'belt',[[x,y+.010,z],[x+s*.002,y-.022,z+.006],[x+s*.002,y-arc,z-.007],[x-s*.001,y-.030,z-.031]],.0118-digit*.00047,name);
   const nail=(u,v)=>{
    const g=2*u-1;
    return [x+.0120*g,y-.006-.025*v-.006*g*g,z+.015+.0036*Math.sin(Math.PI*v)*(1-g*g)];
   };
   surf('Forged finger articulation cap',hand,s>0?'iron':'edge',nail,9,6,name);
   if(s>0){const spread=(digit-1.5)*.12;grips.push({hinge,q,axis:new T.Vector3(1,spread,spread*.57).normalize(),reach:.49+.074*(3-digit)});}
  }
  tube('Two-piece wrapped thumb',hand,'saddle',[[hx-s*.037,1.028,.065],[hx-s*.065,1.001,.075],[hx-s*.060,.978,.064],[hx-s*.038,.971,.055]],.016);
  }
  // Fitted breeches, with an angled rear seam and fabric gathering
  // over the knee. Keep the original padded collision envelope.
  const trouser=(u,v)=>{
   const a=-Math.PI+2*Math.PI*u,k=s*Math.sin(a),z=Math.cos(a);
   const y=.527+.485*v;
   const bulk=T.MathUtils.smoothstep(v,.14,.78),back=Math.max(0,-z);
   const pleat=(.007*Math.cos(5.7*a+8.7*v)+.003*Math.cos(10.2*a-11.2*v))*
    Math.sin(Math.PI*v)**.8*back;
   const pinches=.009*Math.sin(51.*v+5.*a)*Math.exp(-((v-.205)**2)/.029);
   const crease=pleat+pinches;
   return [s*(.172-.053*v)+(.060+.041*bulk+crease)*k,
    y+.004*Math.cos(4.1*a)*Math.sin(Math.PI*v),
    .022-.022*bulk+(.073+.041*bulk+.72*crease)*z];
  };
  surf('Cut and pleated greatcoat breeches','thigh'+side,'breech',trouser,44,32);
  const seam=(u,v)=>{
   const [x,y,z]=trouser(u+.065*v,v);
   return [x+.0015*s,y,z-.002];
  };
  for(const a of [.08,.87])tube('Lapped rear trouser seam','thigh'+side,'selvedge',
   Array.from({length:15},(_,j)=>seam(a,.09+.83*j/14)),.0027);
  for(const a of [.097,.887]){
   const t=[];
   for(let j=0;j<18;j++){
    const v=.13+.74*j/18;
    t.push(new T.TubeGeometry(new T.LineCurve3(
     new T.Vector3(...seam(a,v)),new T.Vector3(...seam(a+.008,v+.015))),2,.00103,4,false));
   }
   add('Waxed thread in the rear trouser seam','thigh'+side,mergeGeometries(t),'selvedge');
   for(const g of t)g.dispose();
  }
  if(s>0){
   // A single cuisse made from three nested courses. The profiles sweep
   // outside over the thigh and meet the knee, leaving an inner leather
   // return for the fitted apron. Each course has actual turned thickness.
   for(let row=0;row<3;row++){
    const fall=.934-.095*row,waist=.102-.009*row, x0=.116+.018*row;
    const course=(u,v)=>{
     const a=-.76+2.36*u,c=Math.cos(a),q=Math.sin(a);
     const rise=Math.sin(Math.PI*v);
     const shoulder=.018*Math.exp(-((u-.72)**2)/.069);
     return [x0+(waist+.012*rise+.012*v)*q+.012*v+shoulder*v,
      fall-.110*v-.018*q+.020*(1-c)*v-.010*Math.sin(5.1*u)*v,
      .021+(.095-.005*row+.020*rise+.012*v)*c-.013*q*v];
    };
    surf('Drawn and overlapping cuisse course '+row,'thighL',row%2?'casing':'iron',course,34,17);
    surf('Dark inward return at the cuisse rim '+row,'thighL','casing',(u,v)=>{
     const [x,y,z]=course(u,1);
     return [x-.012*v,y+.009*v,z-.015*v];
    },28,5);
    tube('Hammer-polished cuisse hem '+row,'thighL','edge',
     Array.from({length:20},(_,i)=>course(.04+.92*i/19,.991)),.0034);
    for(const u of [.14,.76]){
     const q=course(u,.25);q[2]+=.002;
     sphere('Field rivet in cuisse course','thighL','casing',q,[.0057,.0057,.0041]);
    }
   }
  }else{
   limb('Leather buckled thigh coat','thigh','belt',[[.65,.167,.011,.065,.084],[.77,.148,.020,.090,.104],[.926,.122,.026,.108,.110]],-.90,1.20);
   limb('Tapered steel facing behind the cloth','thigh','casing',[[.64,.168,.018,.066,.088],[.72,.155,.027,.082,.103],[.883,.136,.038,.093,.109],[.921,.109,.020,.069,.091]],-.91,.88);
  }
  // An ankle-to-calf cut and rear seam give the greave a real soft
  // support. Keep the toe and sole on their existing animated joints.
  const gaiter=(u,v)=>{
   const a=(2*u-1)*Math.PI,back=Math.max(0,-Math.cos(a));
   const y=.076+.471*v, swell=Math.sin(Math.PI*v)**1.45;
   const fold=.0063*back*Math.sin(42.*v+4.1*a)*
    (Math.exp(-((v-.16)**2)/.034)+.38*Math.exp(-((v-.69)**2)/.059));
   const calf=.064+.018*swell+.006*back*swell;
   const tendon=.058+.025*swell+.012*v;
   return [s*(.206-.039*v)+Math.sin(a)*(calf+fold),y+.004*swell*Math.sin(a),
    -.008+.030*v*v+Math.cos(a)*(tendon+fold)];
  };
  surf('Fitted wool calf under the forged greave','shin'+side,'breech',gaiter,40,31);
  const leatherStrip=(u,v)=>{
   const a=.039+.056*u+.018*v,[x,y,z]=gaiter(a,.041+.91*v),bulge=.0048*Math.sin(Math.PI*u);
   return [x-s*bulge,y,z-.0058-bulge];
  };
  surf('Waxed rear calf seam reinforcement','shin'+side,'saddle',leatherStrip,11,24);
  for(const u of [.115,.885])tube('Waxed outer stitch on the calf seam','shin'+side,'thread',
   Array.from({length:18},(_,j)=>leatherStrip(u,.08+.84*j/17)),.00146);
  for(const [h,x,r,depth] of [[.235,.198,.070,.076],[.421,.179,.092,.094]]){
   limb('Visible leather greave retaining belt','shin','belt',[[h-.019,x,0,r,depth],[h+.010,x,0,r+.005,depth+.005],[h+.021,x,0,r,depth]],1.01,5.27);
   sphere('Hammered belt runner', 'shin'+side,'brass',[s*(x+r*.54),h,-depth*.91],[.016,.020,.005]);
  }
  const forgedShin=(u,v)=>{
   const q=2*u-1,a=1.62*q,k=Math.cos(a),rise=Math.sin(Math.PI*v*.79);
   const lean=.204-.028*v+.009*Math.sin(Math.PI*v);
   const r=.059+.039*rise;
   const wing=(.049-.030*v)*(1-k);
   const center=Math.exp(-((q-.11*s+.045*v)**2)/.032);
   const returned=.018*Math.pow(Math.abs(q),2.6)*rise;
   return [s*lean+r*Math.sin(a),.149+.342*v+wing+.006*Math.sin(q*6.4),
    .006+(.064+.050*rise)*k+.036*center*rise-returned];
  };
  surf('Single drawn shin plate with swept sidewalls','shin'+side,'iron',forgedShin,34,27);
  for(const u of [0,1])surf('Greave side rolled into leather','shin'+side,'casing',(v,t)=>{
   const [x,y,z]=forgedShin(u,v);
   return [x+(u<.5?1:-1)*.013*t,y+.008*t,z-.022*t];
  },24,5);
  if(s>0)tube('Hand-drawn raised greave ridge','shinL','iron',
   Array.from({length:22},(_,j)=>forgedShin(.55,.13+.78*j/21)),.0039);
  tube('Worn greave ankle edge','shin'+side,'edge',Array.from({length:18},(_,j)=>forgedShin(j/17,.015)),.0034);
  // A low, oval kneecup with an outer tongue rather than a
  // bulbous dome. The surrounding hem drops into the top of the greave.
  const cop=(u,v)=>{
   const q=2*u-1,a=q*1.43;
   const bell=Math.pow(Math.sin(Math.PI*v),.79);
   const offset=Math.exp(-((q-.36*s)**2)/.19);
   const peak=Math.exp(-((q+.085*s)**2)/.17)*bell;
   return [s*.169+(.073+.020*bell+.024*offset*bell)*Math.sin(a),
    .463+.135*v+.030*q*q*(v-.65)+.009*s*q-.011*offset*(1-v),
    .030+(.091+.017*bell+.018*peak)*Math.cos(a)-.012*v];
  };
  surf('Rounded kneecup with swept flange','shin'+side,'iron',cop,31,23);
  for(const v of [.008,.994])surf('Recessed turned kneecup flange','shin'+side,'casing',(u,t)=>{
   const [x,y,z]=cop(u,v);
   return [x-.011*t*(2*u-1),y+(v<.5?.007:-.009)*t,z-.015*t];
  },27,5);
  tube('Burnished kneecup edge','shin'+side,'edge',Array.from({length:19},(_,i)=>cop(i/18,.034)),.0026);
  // Shaped shoemaker's last: wide toe box, compression at the waist,
  // and a separate heel block. The lowest sole height stays unchanged.
  const last=(u,y,cx,cz,wx,wz)=>{
   const a=(2*u-1)*Math.PI,c=Math.cos(a),h=Math.sin(a);
   const toe=Math.max(0,c),rear=Math.max(0,-c);
   const yaw=.010*toe-.006*rear;
   return [s*(cx+yaw)+(h===0?0:Math.sign(h)*Math.pow(Math.abs(h),.78))*wx*(.82+.39*toe+.11*rear),
    y,cz+(c===0?0:Math.sign(c)*Math.pow(Math.abs(c),.72))*wz*(.97-.05*rear)];
  };
  const soleRows=[[.014,.205,.058,.076,.153],[.020,.205,.060,.081,.155],[.039,.205,.060,.084,.155],[.046,.205,.062,.079,.153]];
  const upperRows=[[.040,.205,.062,.077,.149],[.059,.205,.061,.079,.146],[.087,.202,.050,.075,.137],
   [.108,.202,.015,.063,.096],[.134,.205,-.007,.055,.071]];
  const shoe=(name,finish,rows)=>surf(name,'foot'+side,finish,(u,v)=>{
   const t=v*(rows.length-1),i=Math.min(rows.length-2,Math.floor(t)),f=t-i;
   const row=rows[i].map((x,j)=>T.MathUtils.lerp(x,rows[i+1][j],f));
   return last(u,...row);
  },43,24);
  shoe('Low resoled work boot welt','belt',soleRows);
  shoe('Latched leather shoe upper','boot',upperRows);
  limb('Wrapped heel counter','foot','saddle',[[.046,.205,-.022,.056,.078],[.077,.206,-.025,.065,.080],[.139,.205,-.010,.058,.073]],1.14,5.13);
  const toe=(u,v)=>{
   const q=2*u-1,a=1.35*q,c=Math.cos(a);
   const swell=(1-q*q)*Math.sin(Math.PI*v*.85);
   return [s*(.216-.009*v)+.074*Math.sin(a)*(1-.07*v),
    .051+.045*v+.007*swell-.007*q*q*v,
    .068+(.151-.049*v)*Math.pow(c,.65)-.004*v*v];
  };
  surf('Brushed low-profile toe thimble','foot'+side,'casing',toe,27,13);
  tube('Fine edge of the steel toe thimble','foot'+side,'iron',Array.from({length:17},(_,j)=>toe(j/16,.045)),.0018);
  for(let n=0;n<3;n++){
   const z=.072+n*.022,y=.135-n*.013;
   tube('Recessed waxed tie on the boot tongue','foot'+side,'selvedge',[
    [s*.205-.022,y-.004,z],[s*.205,y+.004,z+.004],[s*.205+.024,y-.004,z+.012]],.00215);
  }
 }
 // The foundry's clinker trap: a closed, swept pauldron that peels into
 // three leaves. Set the silhouettes with the leaves themselves, not glow.
 // The shell projects as a broken, swept crest rather than a round
 // ball. A hollow V cuts down across the top; the outer rim turns over
 // into black forged thickness. The three moving leaves retain their
 // own pivots and do not depend on the fixed hood for timing.
 // Fit the mechanism in a real shoulder envelope, with the same
 // hinge span and dark notch. Bend the plate into the arm rather than
 // leaving a large air gap between the casting and the sleeve.
 const fitValve=(x,y,z)=>[
  .265+(x-.265)*.865-.014*T.MathUtils.smoothstep(y,1.46,1.72),
  y, -.027+(z+.027)*.923,
 ];
 const shell=(u,v)=>{
  const a=-1.57+3.14*u,c=Math.cos(a),t=Math.sin(a);
  const roll=Math.sqrt(Math.max(.065,1-Math.pow(.972*v,2.35)));
  const tail=Math.exp(-((u-.24)**2)/.038);
  const lip=Math.pow(v,3.4);
  const split=Math.exp(-((u-.56+.11*v)**2)/.011)*lip;
  const prongA=Math.exp(-((u-.233)**2)/.009)*lip;
  const prongB=Math.exp(-((u-.781)**2)/.014)*lip;
  const crest=.049*tail*lip-.101*split+.009*lip+.031*prongA+.018*prongB;
  const x=.259+.194*roll*c-.034*v+.033*tail*lip-.023*split+.014*prongB;
  const y=1.415+.262*v+.046*c+.018*t*Math.sin(Math.PI*v)+crest;
  const z=-.051+.185*roll*t-.023*v*v-.019*prongA+.017*prongB+.014*split;
  return fitValve(x,y,z);
 };
 surf('Domed iron shoulder hood','upperL','casing',shell,44,24);
 surf('Hand-drawn outer heat shield', 'upperL','tempered',(u,v)=>{
  const [x,y,z]=shell(u,.51+.49*v);
  const rim=Math.sin(Math.PI*u)**.6;
  return [x+.008+.008*rim,y+.007*v,z+.010*(2*u-1)];
 },42,18);
 surf('Cast thickness inside the split shoulder rim','upperL','charcoal',(u,v)=>{
  const [x,y,z]=shell(u,1);
  return [x-(.018+.025*Math.sin(Math.PI*u))*v,y-.038*v,z+.012*v];
 },40,8);
 for(const v of [0,1])surf('Hemmed shoulder closure','upperL','casing',(u,t)=>{
  const [x,y,z]=shell(u,v);return [T.MathUtils.lerp(x,.241,t),y-(v>.5?1:-1)*.026*t,T.MathUtils.lerp(z,-.049,t*.92)];
 },34,5);
 for(const u of [0,1])tube('Rolled shoulder return','upperL','edge',Array.from({length:11},(_,j)=>shell(u,j/10)),.005);
 for(const [lo,hi] of [[.07,.35],[.71,.95]])tube('Interrupted highlights on the forged crest','upperL','iron',
  Array.from({length:19},(_,j)=>shell(lo+(hi-lo)*j/18,.997)),.0048);
 const housing=(u,v)=>{
  const a=-1.46+2.89*u;
  const swell=Math.sin(Math.PI*v)**.76;
  return fitValve(.304+.048*v+(.104+.038*swell-.012*v)*Math.cos(a),
   1.692-.290*v+.027*Math.cos(a)-.012*Math.sin(3*a)*v,
   -.016+(.128+.018*swell-.017*v)*Math.sin(a));
 };
 surf('Curved cast foundation beneath the furnace leaves','upperL','tempered',housing,38,25);
 for(const u of [.055,.94])tube('Wrapped load ribs on the furnace foundation','upperL','charcoal',
  Array.from({length:15},(_,j)=>housing(u,.075+.85*j/14)),.0068);
 for(let i=0;i<3;i++){
  const x=.300+i*.017,y=1.655-i*.083,z=.021;
  const hinge=new T.Group();
  hinge.position.set(...fitValve(x-.041,y-.009,z-.056));hinge.userData.p=hinge.position.toArray();
  const name='Furnace louver '+i;hinge.name=name;bind('upperL',hinge,name);const q=hinge.quaternion.clone();
  const line=(u,v)=>{
   const a=-1.36+2.65*u,c=Math.cos(a),t=Math.sin(a);
   const keel=Math.exp(-((u-.69)**2)/.031);
   const sweep=Math.pow(v,.78),tail=Math.max(0,(u-.60)/.40);
   const broken=Math.exp(-((u-.42-.09*i)**2)/.012)*sweep;
   return fitValve(x+(.150+.035*sweep-.014*i)*c+.019*keel*sweep+.010*tail,
    y-.090*v-.049*Math.abs(t)**1.6+.025*c-.049*keel*v+.048*tail*v+.027*broken,
    z+(.143-.008*i+.027*v)*t+.028*keel*v+.011*tail);
  };
  surf('Black sunken gasket','upperL','soot',(u,v)=>{
   const [px,py,pz]=line(u,v);
   return [px-.030,py-.039,pz-.017];
  },28,8);
  surf('Recessed live furnace slit','upperL',i===1?'ember':'fire',(u,v)=>{
   const [px,py,pz]=line(.15+.76*u,.21+.67*v);
   return [px-.027,py-.039,pz-.015];
  },24,5);
  surf('Overlapping rolled iron shutter','upperL','tempered',line,38,13,name);
  if(i===0){
   // The top leaf is one cleft, folded plate. Its two long tines
   // overlap the back of the casing at rest, then break the shoulder
   // outline as the catch lifts. They are not static spikes on the hood.
   for(const [start,end,reach] of [[.095,.375,.191],[.514,.830,.143]]){
    const tine=(u,v,d=0)=>{
     const taper=.5+(u-.5)*(1-.88*v*v);
     const q=T.MathUtils.lerp(start,end,taper);
     const [px,py,pz]=line(q,.46+.13*Math.sin(Math.PI*u));
     const ridge=Math.max(0,1-Math.abs(2*u-1))*.016*Math.sin(Math.PI*(.18+.71*v));
     return [px-.034*v*v+ridge-d*(.020-.012*v),
      py+reach*v+.023*Math.sin(Math.PI*v)-.024*v**5+.008*u*v,
      pz-(.111+.016*u)*v*v*v+.032*(u-.5)*v+d*.014];
    };
    surf('Swept tine on the opening crest','upperL','tempered',
     (u,v)=>tine(u,v),19,18,name);
    surf('Black forged underside of the crest','upperL','charcoal',
     (u,v)=>tine(1-u,v,1),19,18,name);
    for(const u of [0,1])surf('Folded rim of the split tine','upperL','iron',
     (v,d)=>tine(u,v,d),17,4,name);
    surf('Flattened crown end','upperL','casing',(u,d)=>tine(u,1,d),13,4,name);
   }
  }
  surf('Turned underside of shoulder seam','upperL','casing',(u,v)=>{
   const [px,py,pz]=line(u,1);
   return [px-.018*v,py+.017*v,pz-.013*v];
  },33,5,name);
  for(const u of [.018,.983])surf('Turned corner of the rolled shutter','upperL','casing',(v,d)=>{
   const [px,py,pz]=line(u,v);
   return [px-.014*d,py+.005*d,pz+(u<.5?.018:-.018)*d];
  },16,5,name);
  tube('Burnished shutter cut','upperL','edge',Array.from({length:17},(_,j)=>line(j/16,1)),.0056,name);
  // Swept inward steel seals nest beneath each closed leaf instead
  // of bulking up the shoulder. The undersides come into silhouette
  // as the shells open; the three pieces should look individually
  // articulated rather than like an emissive blob.
  const lip=(u,v)=>{
   const rise=Math.sin(Math.PI*u)**1.05;
   const [px,py,pz]=line(.17+.69*u,.87+.13*v);
   return [px-(.019+.034*v)*rise,py+(.005+.061*rise)*v,
    pz+.016*v*(2*u-1)+.012*rise*v];
  };
  surf('Nested split cast rib '+i,'upperL','casing',lip,26,8,name);
  tube('Turned edge of split cast rib '+i,'upperL','iron',
   Array.from({length:18},(_,j)=>lip(j/17,.97)),.0042,name);
  // Upper leaf climbs and sweeps toward the rear, the outer two peel
  // on separate paths, exaggerating the exposed aperture only during
  // the original Bellows window. All hinges return to the same bind.
  const axis=new T.Vector3(-.16+i*.11,-.52+i*.32,1).normalize();
  // Each suspended leaf rides its own short guide. Moving their
  // centers apart makes two dark breaks legible even with effects off.
  const spread=[
   [.078,.224,-.018],[.029,.002,.020],[.013,-.038,.010],
  ][i];
  const parentInverse=new T.Matrix3().setFromMatrix4(hinge.parent.matrixWorld).invert();
  const extension=new T.Vector3(...spread).applyMatrix3(parentInverse);
  shutters.push({hinge,q,axis,index:i,reach:[1.52,1.09,.72][i],
   rest:hinge.position.clone(),extension});
  if(i===0){
   // Two exposed slide rods carry the heavy crest at full pressure.
   // They connect the actual moving casting to load ears on the fixed
   // hood, so the taller crown is not a detached piece of geometry.
   const alloy=new T.MeshStandardMaterial({color:0x414148,metalness:.79,roughness:.48});
   const pressureTube=new T.CylinderGeometry(.010,.016,1,10);
   hinge.updateWorldMatrix(true,false);
   for(const [seat,landing] of [[.24,.31],[.74,.69]]){
    const [sx,sy,sz]=shell(seat,.70);
    const base=hinge.parent.worldToLocal(new T.Vector3(sx-.009,sy-.008,sz));
    const [tx,ty,tz]=line(landing,.27);
    const cap=hinge.worldToLocal(new T.Vector3(tx-.006,ty-.004,tz));
    const socket=new T.Mesh(new T.SphereGeometry(.020,10,7),alloy);
    socket.name='Fixed shoulder hinge ear';socket.scale.set(1,1.24,.87);
    socket.position.copy(base);socket.castShadow=true;hinge.parent.add(socket);
    const clevis=new T.Mesh(new T.SphereGeometry(.015,10,7),alloy);
    clevis.name='Pivot ear sunk into the moving crown';clevis.position.copy(cap);
    clevis.castShadow=true;hinge.add(clevis);
    const rod=new T.Mesh(pressureTube,alloy);
    rod.name='Telescoping crest carrier';rod.visible=false;rod.castShadow=true;hinge.parent.add(rod);
    crestBraces.push({rod,base,cap,hinge});
   }
  }
 }
 tube('Rear copper return','upperL','brass',[[.222,1.571,-.088],[.253,1.648,-.162],[.337,1.633,-.176],[.408,1.537,-.147]].map(p=>fitValve(...p)),.014);
 const spill=new T.PointLight(0xff793a,0,1.23,2);
 spill.position.set(...fitValve(.503,1.61,.115));
 bind('upperL',spill);
 const rot=new T.Quaternion();
 // Hot scale from the real relief valves, not a projectile or a screen
 // overlay. Its age follows the attack timer, so reset cannot leave ghosts.
 const sparks=new T.BufferGeometry(), count=24, sparkPositions=new Float32Array(count*3), sparkAges=new Float32Array(count);
 const sparkPosition=new T.BufferAttribute(sparkPositions,3).setUsage(T.DynamicDrawUsage);
 const sparkAge=new T.BufferAttribute(sparkAges,1).setUsage(T.DynamicDrawUsage);
 sparks.setAttribute('position',sparkPosition);sparks.setAttribute('spriteAge',sparkAge);
 const sparkMat=new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:`attribute float spriteAge; varying float vAge;
   void main(){vAge=spriteAge; vec4 mv=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*mv;gl_PointSize=clamp((2.14-spriteAge)*8./-mv.z,1.,4.3);}`,
  fragmentShader:`varying float vAge;
   void main(){
    float dotness=1.-smoothstep(.11,.50,distance(gl_PointCoord,vec2(.5)));
    float fade=max(0.,1.-vAge)*smoothstep(0.,.11,vAge);
    gl_FragColor=vec4(mix(vec3(1.,.68,.31),vec3(.9,.17,.015),vAge),dotness*fade*.81);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,
 });
 const exhaust=new T.Points(sparks,sparkMat);exhaust.name='Released furnace scale';exhaust.frustumCulled=false;exhaust.visible=false;
 bind('upperL',exhaust);
 // Wisps come from joints in the physical hood before it lets go.
 // This is a secondary visual warning, never a replacement for the
 // mechanical silhouette, gameplay ring, or original attack clock.
 const vapor=new T.BufferGeometry(), puffCount=18;
 const vaporXYZ=new Float32Array(puffCount*3), vaporState=new Float32Array(puffCount*2);
 const vaporPoints=new T.BufferAttribute(vaporXYZ,3).setUsage(T.DynamicDrawUsage);
 const vaporAge=new T.BufferAttribute(vaporState,2).setUsage(T.DynamicDrawUsage);
 vapor.setAttribute('position',vaporPoints);vapor.setAttribute('puffState',vaporAge);
 const vaporMat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{pixelHeight:{value:700}},
  vertexShader:`attribute vec2 puffState; uniform float pixelHeight;
   varying vec2 vPuff;
   void main(){
    vPuff=puffState;vec4 mv=modelViewMatrix*vec4(position,1.);
    float radius=mix(.071,.264,puffState.x);
    gl_PointSize=clamp(radius*pixelHeight*projectionMatrix[1][1]/max(1e-3,-mv.z),1.,48.);
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`varying vec2 vPuff;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float billow(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);
   }
   void main(){
    vec2 q=gl_PointCoord-.5;
    vec2 p=q*4.7+vPuff.y*10.+vec2(-.43,1.10)*vPuff.x;
    vec2 warp=vec2(billow(p),billow(p+vec2(5.4,6.7)))-.5;
    float shape=1.-smoothstep(.10,.50,length(q+warp*.18));
    float layers=.44+.46*billow(p*1.47)+.10*billow(p*2.69);
    float a=smoothstep(0.,.13,vPuff.x)*(1.-smoothstep(.23,1.,vPuff.x));
    vec3 coal=mix(vec3(.33,.37,.40),vec3(.65,.62,.54),vPuff.y);
    gl_FragColor=vec4(coal,shape*layers*a*.151);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,
 });
 const vapourVeil=new T.Points(vapor,vaporMat);
 vapourVeil.name='Three seams breathing furnace steam';vapourVeil.frustumCulled=false;vapourVeil.visible=false;
 const drawSize=new T.Vector2();
 vapourVeil.onBeforeRender=renderer=>{renderer.getDrawingBufferSize(drawSize);vaporMat.uniforms.pixelHeight.value=drawSize.y;};
 bind('upperL',vapourVeil);
 // Batch rigid geometry with the same material and immediate joint.
 // The drape, collision envelopes, and driven joints remain separate.
 // Metal uses the original rest coordinate even after the local matrices
 // are baked, so the wear pattern does not slide over the finished plate.
 let batched=0, removed=0;
 if(batch){
  const variable=new Set([coveredSleeve,...mantleParts,...apronPanels,...drops.map(o=>o.cloth)]);
  const groupsByParent=new Map(),attrs=['position','normal','color','forgeWear','forgeRest'];
  for(const o of rigid){
   const g=o.geometry;
   if(variable.has(o)||Object.keys(g.morphAttributes).length||!g.index||!attrs.every(a=>g.hasAttribute(a)))continue;
   if(o.parent.matrixWorld.determinant()<0)continue;
   const by=groupsByParent.get(o.parent)??new Map();
   groupsByParent.set(o.parent,by);
   const gset=by.get(o.material)??[];gset.push(o);by.set(o.material,gset);
  }
  for(const [parent,by] of groupsByParent)for(const [mat,parts] of by){
   if(parts.length<2)continue;
   const copies=parts.map(o=>{
    const g=o.geometry.clone();
    for(const x of Object.keys(g.attributes))if(!attrs.includes(x))g.deleteAttribute(x);
    o.updateMatrix();g.applyMatrix4(o.matrix);
    return g;
   });
   const merged=mergeGeometries(copies,false);
   for(const copy of copies)copy.dispose();
   if(!merged)continue;
   // Preserve named source surfaces for review and for ray queries.
   const batch=new T.Mesh(merged,mat);batch.name='Furnace rigid joint batch';
   batch.castShadow=true;batch.receiveShadow=true;
   batch.userData.sourceParts=parts.map(o=>o.uuid);parent.add(batch);
   for(const o of parts)o.visible=false;
   batched++;removed+=parts.length-1;
  }
 }
 return {drawGroups:{original:rigid.length,removed,batches:batched},
  update(open,heat,settled,float=0,phase=0){
   const compress=settled?0:T.MathUtils.smoothstep(phase,.17,.86)*(1-T.MathUtils.smoothstep(phase,.89,1.17));
   const press=settled?0:T.MathUtils.smoothstep(phase,.93,1.19)*(1-T.MathUtils.smoothstep(phase,1.31,1.69));
   // Present the firing shoulder to the opponent early, recoil on release,
   // then let the head reacquire before the chest settles. The display
   // pivots are separate from the original gameplay and attachment bones.
   const present=settled?0:T.MathUtils.smoothstep(phase,.27,.72)*(1-T.MathUtils.smoothstep(phase,1.12,1.49));
   const returnDrag=settled?0:T.MathUtils.smoothstep(phase,1.19,1.36)*(1-T.MathUtils.smoothstep(phase,1.39,1.82));
   const h=pressure.get('head'),n=pressure.get('neck'),c=pressure.get('chest');
   h.rotation.set(.143*compress-.21*press+.064*returnDrag,-.098*present+.09*returnDrag,-.075*compress+.061*press);
   h.position.z=-.018*compress+.022*press;
   n.rotation.set(-.018*present,.055*present,-.032*compress+.045*press);
   c.rotation.set(.081*compress-.144*press+.038*returnDrag,.275*present-.095*press,-.065*compress+.093*press);
   c.position.set(-.025*compress+.009*press,0,-.026*compress+.038*press);
   const left=pressure.get('upperL'),right=pressure.get('upperR');
   left.rotation.set(-.072*present+.088*press,-.19*present+.074*press,.164*compress-.14*press+.077*returnDrag);
   right.rotation.set(.048*present,-.031*press,-.063*compress+.085*press);
   pressure.get('foreL').rotation.set(.095*compress-.152*press,.069*present,-.047*press);
   pressure.get('foreR').rotation.x=-.077*compress+.052*press;
   const fingers=settled?0:Math.min(1,open*1.24);
   for(const {hinge,q,axis,reach} of grips){
    hinge.quaternion.copy(q).multiply(rot.setFromAxisAngle(axis,-fingers*reach));
   }
   let live=false;
   for(let k=0;k<count;k++){
    const e=(phase-.84-(k*29%count)*.015)/(.36+(k*19%17)*.012);
    sparkAges[k]=e;
    const u=Math.max(0,Math.min(1,e)), side=Math.sin(6.7*k), rise=.09+.19*(.5+.5*Math.sin(9.2*k));
    sparkPositions[k*3]=.437+.024*Math.sin(k*2.1)+u*(.09+.21*Math.abs(side));
    sparkPositions[k*3+1]=1.563-.022*(k%3)+u*rise-u*u*.15;
    sparkPositions[k*3+2]=.038+.17*u*side+.035*Math.sin(k*11.3);
    live=live||(e>0&&e<1);
   }
   exhaust.visible=!settled&&live;
   sparkPosition.needsUpdate=exhaust.visible;
   sparkAge.needsUpdate=exhaust.visible;
   let airing=false;
   for(let j=0;j<puffCount;j++){
    const lane=j%3,run=Math.floor(j/3),curl=.5+.5*Math.sin(23.41*j);
    const begin=.49+.059*lane+.066*run;
    const a=(phase-begin)/(.67+.14*curl);
    const age=Math.max(0,Math.min(1,a));
    airing=airing||(a>0&&a<1);
    const shift=Math.sin(3.8*age+11.2*j);
    vaporXYZ[j*3]=.454+.021*lane+age*(.084+curl*.076)+shift*.025*age;
    vaporXYZ[j*3+1]=1.589-.095*lane+age*(.427+.104*curl);
    vaporXYZ[j*3+2]=.004+lane*.025+age*(-.128+.197*curl)+shift*.026*age;
    vaporState[j*2]=age;vaporState[j*2+1]=curl;
   }
   vapourVeil.visible=!settled&&airing;
   vaporPoints.needsUpdate=vapourVeil.visible;
   vaporAge.needsUpdate=vapourVeil.visible;
   for(const o of mantleParts)o.morphTargetInfluences[0]=settled?0:Math.min(1,.74*open+.33*float);
   if(settled){clearSleeve(false);settleCloth(true);}
   else{settleCloth(false);clearSleeve(true);}
   settleApron(settled?0:Math.min(1,open+.18*float),settled);
   deformCowl();
   for(const {hinge,q,axis,index,reach,rest,extension} of shutters){
    const unfold=settled?0:Math.pow(Math.max(0,Math.min(1,open)),.82+index*.52);
    hinge.quaternion.copy(q).multiply(rot.setFromAxisAngle(axis,-reach*unfold));
    if(index===0&&unfold>0){
     // Art-directed lift in the character's frame, not along the
     // arm as the attack rolls the shoulder forward. The brace ends
     // still follow the actual hinge, with no dependency on the viewer.
     scene.updateWorldMatrix(true,false);
     hinge.parent.updateWorldMatrix(true,false);
     crownBasis.setFromMatrix4(scene.matrixWorld);
     crownParent.setFromMatrix4(hinge.parent.matrixWorld).invert();
     crownLift.set(.097,.244,-.019).applyMatrix3(crownBasis).applyMatrix3(crownParent);
     hinge.position.copy(rest).addScaledVector(crownLift,unfold*unfold);
    }else hinge.position.copy(rest).addScaledVector(extension,unfold*unfold);
   }
   for(const {rod,base,cap,hinge} of crestBraces){
    braceSpan.copy(cap).applyQuaternion(hinge.quaternion).add(hinge.position).sub(base);
    const length=braceSpan.length();
    rod.visible=!settled&&open>.20;
    if(!rod.visible)continue;
    rod.position.copy(base).addScaledVector(braceSpan,.5);
    rod.scale.y=length;
    rod.quaternion.setFromUnitVectors(braceAxis,braceSpan.multiplyScalar(1/length));
   }

   let chestCharge=0;
   for(const f of reliefLeaves){
    // The three chest vanes catch the rising visual pressure in order.
    // The live Bellows timing and the original shoulder drive are untouched.
    const rise=T.MathUtils.smoothstep(phase,.37+.087*f.i,.635+.091*f.i);
    const handoff=1-T.MathUtils.smoothstep(phase,.89,1.18);
    const stage=.67*rise*handoff;
    const w=settled?0:Math.max(stage,Math.pow(Math.max(0,Math.min(1,open)),.96+.24*f.i));
    chestCharge=Math.max(chestCharge,w);
    f.hinge.quaternion.copy(f.q).multiply(rot.setFromAxisAngle(f.axis,-.78*w));
    f.hinge.position.copy(f.rest);
    f.hinge.position.x+=.022*w;
    f.hinge.position.z+=.029*w;
    f.reveal.visible=w>.37;
   }
   reliefFire.emissiveIntensity=settled?0:.094+.93*chestCharge+.55*heat;
   fire.emissiveIntensity=settled?.015:.075+1.09*heat;
   ember.emissiveIntensity=settled?.01:.03+1.72*heat;
   spill.intensity=settled?0:heat*1.35;
  },
 };
}
