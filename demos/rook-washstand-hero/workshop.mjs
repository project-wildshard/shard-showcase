import * as T from 'three';
import {linkedWallBands,shopLink} from './shop-link.mjs';
import {addBenchUse,benchShift,quenchRest} from './repair-bench.mjs';
import {buildForgeVault} from './forge-vault.mjs';
import {pumpAtHearth} from './bellows.mjs';
import {tagAshlar,quarryMaterial} from './quarried-stone.mjs';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const V=(x,y,z)=>new T.Vector3(x,y,z);
const rand=i=>{const x=Math.sin(i*743.243+.73)*61933.263;return x-Math.floor(x)};
const shade=(name,color,roughness,metalness=0)=>new T.MeshStandardMaterial({name,color,roughness,metalness,vertexColors:true});
const wood=shade('Rook bay: hand-cut oak',0x745039,.87),stone=shade('Rook bay: soot-darkened rubble',0x82776b,.92),
 iron=shade('Rook bay: black iron',0x555455,.56,.68),bronze=shade('Rook bay: used copper',0x9e6841,.53,.71),
 plaster=shade('Rook bay: lime coat',0x827761,.95),ash=shade('Rook bay: coal and ash',0x302621,.89);
const fire=new T.MeshStandardMaterial({name:'Banked coals',color:0xb0441c,emissive:0xe9480c,emissiveIntensity:.77,roughness:.8,vertexColors:true});
const closed=(s,points)=>{points.forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x,y));return s.closePath()};
const oct=(w,h,q=.07)=>[[-w*.5+q,-h*.5],[w*.5-q,-h*.5],[w*.5,-h*.5+q],[w*.5,h*.5-q],[w*.5-q,h*.5],[-w*.5+q,h*.5],[-w*.5,h*.5-q],[-w*.5,-h*.5+q]];
function buildBox(w,h,d,x,y,z,bevel=.01){
 const s=closed(new T.Shape(),oct(w,h,bevel*1.24));
 return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,steps:1})
 .translate(x,y,z-d*.5);
}
const roomNoise=`
varying vec3 vRoom;
float roomHash(vec3 p){
 p=fract(p*vec3(.1031,.0973,.1013));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);
}
float roomNoise(vec3 p){
 vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
 vec2 v0=mix(vec2(roomHash(i),roomHash(i+vec3(0,1,0))),vec2(roomHash(i+vec3(1,0,0)),roomHash(i+vec3(1,1,0))),u.x);
 vec2 v1=mix(vec2(roomHash(i+vec3(0,0,1)),roomHash(i+vec3(0,1,1))),vec2(roomHash(i+vec3(1,0,1)),roomHash(i+vec3(1,1,1))),u.x);
 return mix(mix(v0.x,v0.y,u.y),mix(v1.x,v1.y,u.y),u.z);
}
vec3 roomRelief(vec3 p,vec3 n,float h){
 vec3 x=dFdx(p),y=dFdy(p),a=cross(y,n),b=cross(n,x);
 float d=dot(x,a);return normalize(abs(d)*n-sign(d)*(dFdx(h)*a+dFdy(h)*b));
}
`;
function dressing(mat,kind){
 const finish={
  wood:`
   float c=roomNoise(p*vec3(33.,31.,2.4)+3.);
   float grain=roomNoise(p*vec3(103.,131.,3.6)+c*.26);
   diffuseColor.rgb*=mix(vec3(.54,.45,.39),vec3(1.22,1.07,.88),.42*c+.58*grain);
   h=(grain-.5)*.00086+(c-.5)*.0013;
  `,
  stone:`
   float c=roomNoise(p*vec3(18.,43.,22.)+3.);
   float fine=roomNoise(p*130.);
   float ashFall=smoothstep(.18,.74,p.y-1.38)*exp(-pow((p.x-.66)/.49,2.));
   float working=smoothstep(.44,.76,roomNoise(p*5.0)+.17*ashFall);
   float rake=roomNoise(vec3(p.x*64.,(p.y+.14*p.x)*135.,p.z*36.));
   diffuseColor.rgb*=mix(vec3(1.08,1.11,1.03),vec3(.29,.32,.34),.56*ashFall+.25*working)*(.74+.23*c+.15*fine);
   h=(c-.5)*.0031+(fine-.5)*.00051+(rake-.5)*.00042;
  `,
  plaster:`
   float cloud=roomNoise(p*vec3(7.,6.,7.)+5.);
   float fine=roomNoise(p*73.);
   float grit=roomNoise(p*151.);
   float dirt=smoothstep(.47,.72,cloud)*.72+.29*smoothstep(1.11,1.64,-p.z);
   diffuseColor.rgb*=mix(vec3(.94,.97,1.),vec3(.39,.42,.39),dirt)*(.82+.19*fine+.10*grit);
   h=(fine-.5)*.0022+(grit-.5)*.00080;
  `,
  iron:`
   float v=roomNoise(p*vec3(19.,29.,33.)),w=roomNoise(p*83.);
   float scale=smoothstep(.43,.73,.67*v+.33*w);
   diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.58,.65,.71),vec3(.106,.081,.064),scale*.66)*(.79+.23*w);
   h=(v-.5)*.0017+(w-.5)*.00066;
  `
 }[kind];
 mat.customProgramCacheKey=()=> 'rook-workshop-patina-a-'+kind;
 mat.onBeforeCompile=(s)=>{
  s.vertexShader='varying vec3 vRoom;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vRoom=position;');
  s.fragmentShader=roomNoise+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=vRoom;float h=0.;${finish}
   h*=1.-smoothstep(.002,.013,max(length(dFdx(p)),length(dFdy(p))));
  `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   normal=roomRelief(-vViewPosition,normal,h);
  `);
 };
}
for(const [m,k] of [[wood,'wood'],[stone,'stone'],[plaster,'plaster'],[iron,'iron']])dressing(m,k);
function chimney(x,z){
 const rings=[[.352,.223,1.795],[.352,.223,1.833],[.322,.215,1.891],[.184,.139,2.051],[.122,.109,2.121],[.109,.096,2.187],[.107,.094,2.216]];
 const p=[],i=[];
 for(const [w,d,y] of rings){
  for(const [a,b] of oct(w*2,d*2,.044))p.push(a+x,y,b+z);
 }
 for(let j=0;j<rings.length-1;j++)for(let n=0;n<8;n++){
  const a=j*8+n,b=j*8+(n+1)%8;
  i.push(a,a+8,b,b,a+8,b+8);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setIndex(i);g.computeVertexNormals();return g;
}
function groups(quarried=false){
 const mats=new Map();
 return {
  seal(){
   const g=new T.Group();
   for(const [mat,bin] of mats){
    const joined=mergeGeometries(bin); if(!joined)throw Error('Rook bay material merge mismatch');
    for (const b of bin)b.dispose();
    const o=new T.Mesh(joined,quarried&&mat===stone?quarryMaterial(mat,'forge-cut'):mat);o.name=mat.name;o.receiveShadow=true;
    // Opaque solid rear and two room sides. Ceiling and the wall already occlude the bay.
    o.castShadow=false;g.add(o);
   }
   return g;
  },
  add(a,m,k=0){
   const geom=a.index?a.toNonIndexed():a;
   if(geom!==a)a.dispose();
   const rgb=[],p=geom.attributes.position;
   for(let j=0;j<p.count;j++){
    const y=p.getY(j),x=p.getX(j),z=p.getZ(j);
    const t=.86+.15*rand(k)+.065*Math.sin(x*13.+y*9.+z*4.+k)+.028*rand(Math.ceil((x*39+y*23+z*67)*11));
    const value=Math.max(.3,t*(m===stone?(.72+.22*Math.min(1,(Math.abs(x)+.35))):1.));
    rgb.push(value,value,value);
   }
   if(!geom.hasAttribute('uv'))geom.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.count*2),2));
   geom.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
   if(quarried&&m===stone)tagAshlar(geom,k,2);
   if(!mats.has(m))mats.set(m,[]);mats.get(m).push(geom);
  }
 };
}
export function buildWorkshop(withBellows=false,openRoom=false,linked=false,quarried=false,vault=false,bench=false){
 vault=vault&&openRoom;
 bench=bench&&vault;
 const q=groups(quarried);
 let workingDepth=false;
 const add=(g,m,k)=>{
   if(openRoom&&workingDepth){g.translate(0,-.16,-.65);}
   q.add(g,m,k);
 };
 const b=(m,x,y,z,w,h,d,j=0,e=.012)=>add(buildBox(w,h,d,x,y,z,e),m,j);
 const hoop=(m,x,y,z,r,d,angle=0)=>add(new T.TorusGeometry(r,d,6,16).rotateY(angle).translate(x,y,z),m,54+x);
 const cyl=(m,x,y,z,ra,rb,h,rx=0,rz=0,j=0)=>add(new T.CylinderGeometry(ra,rb,h,12).rotateX(rx).rotateZ(rz).translate(x,y,z),m,j);
 const tube=(m,pts,r,j)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),13,r,6,false),m,j);

 // Actual occluding depth: front frame is still at z=.12, rear wall at -2.08.
 // Timber and plaster liners close the cut from all visible oblique angles.
 if(openRoom){
   // Real depth past the street threshold: oak joinery, flank walls, floored
   // workroom and end masonry. The visible route outside stays the same.
   b(ash,0,1.32,-3.321,2.22,2.53,.16,18,.008);
   for(const x of [-1.063,1.063]){
     if(linked&&x>0){
       for(const [a,c,lo,hi] of linkedWallBands(0,-3.28,.11,2.61))
         b(plaster,x,(lo+hi)/2,(a+c)/2,.105,hi-lo,c-a,14+x);
       for(const [a,c,lo,hi] of linkedWallBands(0,-3.26,.058,.638))
         b(stone,x,(lo+hi)/2,(a+c)/2,.135,hi-lo,c-a,31+x,.006);
       const {near,far,head}=shopLink;
       b(wood,x-.039,head+.048,(near+far)/2,.198,.094,near-far,59,.012);
       for(const z of [near+.036,far-.036])b(wood,x-.033,1.08,z,.138,1.95,.101,83,.014);
     }else{
       b(plaster,x,1.36,-1.64,.105,2.50,3.28,14+x);
       b(stone,x, .348,-1.63,.135,.58,3.26,31+x);
     }
     for(const z of linked&&x>0?[-.42,-3.035]:[-.42,-1.48,-2.58]){
       b(wood,x-(x>0?.102:-.102),1.319,z,.129,2.49,.147,59+z,.016);
     }
     b(wood,x-(x>0?.08:-.08),2.492,-1.585,.11,.13,3.26,20+x);
   }
   for(let j=0;j<7;j++){
     const z=-.189-j*.469;
     b(wood,0,2.548,z,2.17,.132,.122,55+j);
     for(const x of [-.83,.83]){
       tube(wood,[[x,2.43,z],[x*.75,2.54,z]],.044,69+j);
     }
   }
   for(let j=0;j<8;j++){
     const z=.061-j*.417;
     for(let i=0;i<4;i++){
       const x=(i-1.5)*.506,t=j*19+i,r=rand(t+4);
       b(stone,x+(r-.5)*.045,.095,z+(rand(t+9)-.5)*.040,.476,.08,.388,t,.018);
     }
   }
   b(stone,0,.083,.239,2.14,.11,.22,88,.023);
   for(let row=0;row<8;row++){
     const widths=row%2?[.27,.44,.31,.47,.39,.30]:[.42,.40,.44,.49,.43];
     let x=-1.09;
     for(const [j,w] of widths.entries()){
       const k=100+row*9+j;
       b(stone,x+w/2,.24+row*.295+(rand(k)-.5)*.025,-3.195+(rand(k+72)-.5)*.025,w-.018,.269,.18,k,.023+rand(k)*.023);
       x+=w;
     }
   }
   // Low permanent side barriers read as working fixtures while preserving
   // the existing non-walkable exterior proof (no implied player doorway).
   for(const x of [-.955,.955])b(wood,x,.48,-.27,.163,.76,.21,43+x);
   b(wood,0,.765,-.266,1.91,.071,.071,97,.009);
   b(wood,0,.227,-.275,1.85,.058,.058,98,.008);
   for(const x of [-.85,-.56,-.28,0,.29,.56,.84]){
     b(iron,x,.495,-.266,.018,.52,.024,60+x,.003);
   }
   // Low stave quench tub reads as a distinct circular work object.
   const [tx,tz]=bench?quenchRest:[-.29,-1.04];
   cyl(ash,tx,.178,tz,.196,.190,.047,0,0,70);
   for(let j=0;j<18;j++){
     const a=j*2*Math.PI/18;
     const geo=buildBox(.062,.358+(rand(j+9)-.5)*.026,.034,0,0,0,.007)
         .rotateY(a).translate(tx+.198*Math.sin(a),.34,tz+.198*Math.cos(a));
     add(geo,wood,j+77);
   }
   for(const y of [.234,.453]){
     add(new T.TorusGeometry(.215,.015,6,30).rotateX(Math.PI/2).translate(tx,y,tz),iron,82+y);
   }
   cyl(iron,tx,.451,tz,.182,.177,.009,0,0,87);
 }else{
 for(const x of [-1.07,1.07]){
  b(plaster,x,1.68,-1.28,.106,1.84,1.80,10+x);
  for(const y of [1.12,2.43])b(wood,x+(x>0?-.069:.069),y,-1.25,.105,.11,1.76,y);
 }
 b(wood,0,2.625,-1.22,2.16,.13,1.80,3);
 b(wood,0,.986,-1.25,2.16,.109,1.79,2);
 b(ash,0,1.67,-2.15,2.19,1.90,.12,23);
 for(let row=0;row<6;row++){
  const widths=row%2?[.22,.41,.37,.52,.36,.28]:[.39,.43,.48,.47,.39];
  let x=-1.08;
  for(let j=0;j<widths.length;j++){
   const w=widths[j],r=row*17+j;
   b(stone,x+w*.5,1.05+row*.26+(rand(r)-.5)*.018,-2.051+(rand(r+36)-.5)*.022,w-.012,.239,.102,r,.025+rand(r)*.015);
   x+=w;
  }
 }
 for(const x of [-.75,-.25,.25,.75]) b(wood,x,2.548,-1.21,.109,.115,1.75,15+x,.009);
 }
 workingDepth=openRoom;
 // On the right, a soot-dark rivet forge with a bank of coal below eye height.
 const X=.62,Z=-1.71;
 b(stone,X,1.145,Z,.78,.29,.59,51,.017);
 b(iron,X,1.317,Z,.76,.065,.582,52,.013);
 for(const s of [-1,1])b(iron,X+s*.353,1.383,Z,.075,.085,.570,53+s);
 for(const z of [Z-.257,Z+.257])b(iron,X,1.382,z,.627,.068,.058,z);
 if(!vault){
 add(chimney(X,Z-.076),iron,83);
 cyl(iron,X,2.32,Z-.076,.086,.111,.242);
 for(const [z,s] of [[Z+.145,1],[Z-.295,-1]])b(iron,X,1.818,z,.625,.042,.023,s,.006);
 for(const x of [X-.269,X-.15,X+.15,X+.269])cyl(bronze,x,1.820,Z+.162,.009,.011,.014,Math.PI*.5,0,x);
 }
 // The near side is visible on the oblique approach; keep tools inside the opening.
 b(wood,.992,1.815,-1.132,.079,.083,1.13,28,.014);
 for(const [j,z] of [-.75,-.93,-1.27,-1.48].entries()){
  const hx=.929-.008*(j%2), yy=1.78;
  const loops=[.048,.055,.079,.061];
  hoop(j%3?iron:bronze,hx,yy-.068,z,loops[j],.010,Math.PI*.5);
  tube(iron,[[hx,yy+.05,z],[hx-.029,yy+.025,z],[hx-.036,yy-.035,z+.015],[hx-.017,yy-.075,z+.023]],.008,62+j);
 }
 for(const z of [-1.60,-1.83]){
  b(wood,-.976,1.71,z,.058,.34,.074,84+z,.011);
  cyl(iron,-.934,1.825,z,.019,.021,.066,Math.PI*.5,Math.PI*.5);
 }
 for(let i=0;i<32;i++){
  const a=i*2.39996,rr=Math.sqrt(rand(23+i));
  const x=X+Math.cos(a)*rr*.25,z=Z+Math.sin(a)*rr*.199,y=1.381+rand(i+63)*.041;
  const g=new T.DodecahedronGeometry(.022+rand(i+18)*.017).scale(1.22,.69,.96).rotateY(i*.66).translate(x,y,z);
  add(g,(i%7===4||i%11===1)?fire:ash,i);
 }
 const glow = new T.PointLight('#ff8b41',1.19,1.09,2);
 glow.position.set(X-.038,1.446-(openRoom?.16:0),Z+.02-(openRoom?.65:0));
 // Left drift bench and anvil. Forged tools are hung in silhouette against stone.
 const bx=bench?benchShift.dx:0,bz=bench?benchShift.dz:0;
 b(wood,-.50+bx,1.28,-1.55+bz,1.08,.106,.39,6,.014);
 if(!bench)for(const x of [-.94,-.16]) b(wood,x,1.12,-1.57,.07,.42,.30,x);
 const a=closed(new T.Shape(),[[-.31,.08],[-.29,.13],[.07,.13],[.30,.102],[.46,.071],[.29,.049],[.13,.042],[.02,-.02],[.052,-.105],[-.16,-.105],[-.139,-.018],[-.249,.034],[-.31,.042]]);
 add(new T.ExtrudeGeometry(a,{depth:.104,bevelEnabled:true,bevelSegments:2,bevelThickness:.011,bevelSize:.015}).translate(-.48+bx,1.459,-1.56+bz),iron,61);
 b(wood,-.54+bx,1.336,-1.512+bz,.23,.087,.217,63);
 b(wood,-.45,1.885,-1.961,1.14,.071,.065,25);
 for(let i=0;i<4;i++){
  const x=-.94+i*.247,sy=1.85+.025*Math.sin(i*1.9);
  const drop=.30+.07*rand(i+6),bend=(i-1.5)*.017,z=-1.919+.013*(i%2);
  const pp=[[x+bend,sy-drop,z+.009],[x,sy-.15,z],[x+.015,sy-.067,z],[x,sy,z]];
  if(i===0||i===2){
   tube(iron,pp,.013,65+i);tube(iron,pp.map(([j,y,z],k)=>[j+(k===0?.085:k===1?.03:-.011),y-.008,z+.018]),.012,75+i);
   cyl(bronze,x+.012,sy-.14,z+.022,.017,.017,.025,Math.PI*.5);
  }else{
   tube(wood,pp,.017,68+i);b(iron,x+.019,sy-.052,z+.017,.137,.06,.072,i,.01);
  }
 }
 // Rolled brass and shallow tin parts dish, not a copied shelf kit.
 const rims=[[.022,.014],[.077,.018],[.085,.034],[.081,.043],[.072,.042],[.069,.029],[.021,.022]];
 add(new T.LatheGeometry(rims.map(([r,y])=>new T.Vector2(r,y)),20).translate(-.875,1.34,-1.467),bronze,55);
 for(let j=0;j<3;j++)cyl(iron,.03+.067*j,1.349,-1.511+(j%2)*.047,.023,.024,.023,.29,0,91+j);
 workingDepth=false;
 const nearBench=bench?addBenchUse({add,b,cyl,tube,m:{wood,iron,bronze,ash}}):null;
 if(openRoom){
   if(!bench)b(wood,-.51,.583,-2.185,.961,.744,.073,24,.014);
   if(!bench)for(const x of [-.91,-.111])b(wood,x,.568,-2.16,.105,.83,.31,x,.015);
   b(stone,X,.604,Z-.65,.714,.775,.521,57,.023);
 }
 const root=q.seal();root.name='Non-walkable Rook work bay';root.add(glow);
 if(nearBench)root.userData.nearBench=nearBench;
 const oven=vault?buildForgeVault():null;
 if(oven){root.add(oven);root.userData.vault=oven.userData.vault;}
 if(withBellows){
  // Keep the shared static test material untouched when the optional bay is off.
  const liveCoal=fire.clone();
  const embers=root.children.find(o=>o.material===fire);
  embers.material=liveCoal;
  const bellows=pumpAtHearth({glow,heatMaterial:liveCoal});
  if(openRoom)bellows.root.position.add(V(0,-.16,-.65));
  root.add(bellows.root);
  root.userData.bellows=openRoom?{
    ...bellows.proof,
    swept:{...bellows.proof.swept,
      minY:bellows.proof.swept.minY-.16,maxY:bellows.proof.swept.maxY-.16,
      minZ:bellows.proof.swept.minZ-.65,maxZ:bellows.proof.swept.maxZ-.65}
  }:bellows.proof;
  root.userData.animateBellows=oven?t=>{bellows.move(t);oven.userData.move(t);}:bellows.move;
 }
 if(oven&&!withBellows)root.userData.animateBellows=oven.userData.move;
 const box=new T.Box3().setFromObject(root,true);
 if(openRoom)root.userData.openRoom={style:'threshold',bounds:[box.min.toArray(),box.max.toArray()],streetOnly:true};
 if(box.min.x< (openRoom?-1.19:-1.16)||box.max.x>(openRoom?1.19:1.16)||box.max.y>2.72||box.max.z>(openRoom?.39:-.30)||box.min.z<(openRoom?-3.45:-2.25))throw Error('Rook workshop exceeds its interior envelope: '+ JSON.stringify([box.min.toArray(),box.max.toArray()]));
 return root;
}
