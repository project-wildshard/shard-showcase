import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const C=x=>new T.Color(x), V=(x,y,z)=>new T.Vector3(x,y,z);
const noise=k=>{const n=Math.sin(k*57.94+7.2)*47191.7;return n-Math.floor(n);};
const tint=(v,k)=>C(v).multiplyScalar(.80+.29*noise(k));
const parts=[
 {lot:14,name:'North Alley cloth collection',side:'south',x:-105.5,z:-35.57,w:2.18,depth:1.09,h:3.48,seed:129,roof:'#63706b',stone:'#8b8373'},
 {lot:23,name:'North Alley basket dispatch',side:'north',x:-84,z:-32.43,w:2.36,depth:1.02,h:3.42,seed:492,roof:'#71604b',stone:'#8a8271'},
 {lot:30,name:'South Alley return at the cloth loft',side:'north',x:-102.42,z:36.025,w:2.05,depth:.88,h:3.12,seed:761,roof:'#59645c',stone:'#918874'},
];
const quad=[0,1,2,0,2,3,0,2,1,0,3,2];

function buildEdge(d,p,floorY,coveredByShop=false){
 const north=p.side==='north',t=new T.Matrix4().makeRotationY(north?Math.PI:0).setPosition(p.x,0,p.z);
 const F=(u,v)=>V(u,0,v).applyMatrix4(t);
 const y=(u,v)=>{const q=F(u,v),h=floorY(q.x,q.z);if(h===null||h<-.15||h>.27)throw Error('Missing street support: '+JSON.stringify([p.lot,q.toArray(),h]));return h;};
 const oak=C('#5a4938'), iron=C('#4c564d');
 const {w,h,depth}=p;
 const P=(m,points,a,b,color,k)=>d.add(m,prism(points,a,b),color,t,.016,p.seed+k);
 const Q=(m,points,color,k)=>d.add(m,surf(points.flat(),quad),color,t,.019,p.seed+k);
 const B=(a,b,w,h,c=oak)=>d.bar('oak',a,b,w,h,c,t);
 const H=(u,v)=>h-.57*Math.sign(v)*Math.abs(v/depth)**1.22+.11*(1-(u/w)**2);
 // Lean-to handover roof. The front bows slightly out and the side cheeks
 // taper back into the wall. No street posts or playable openings are added.
 const L=(u,v)=>v*(1-.14*(u/w)**2);
 const roofPt=(u,v,o=0)=>[u,H(u,v)+o,L(u,v)];
 if(coveredByShop)d.reserveShadingSeeds(38);
 if(p.lot!==30&&!coveredByShop)for(let i=0;i<17;i++){
  const a=-w+.004+2*w*i/17,b=a+2*w/17-.014;
  for(let j=0;j<6;j++){
   const rear=p.lot===30?.43:.88,u=-rear+j*(depth+rear+.025)/6,v=u+(depth+rear+.025)/6+.028;
   const lap=.024+.024*noise(p.seed+i*19+j*37);
   Q('tile',[roofPt(a,u,lap),roofPt(b,u,lap),roofPt(b,v,.008),roofPt(a,v,.008)],tint(p.roof,p.seed+i*13+j*89),i+j*34);
  }
  B(roofPt(a,p.lot===30?-.43:-.88,-.095),roofPt(a,depth+.025,-.094),.071,.088);
  const c=roofPt(a,depth,-.117),e=roofPt(b,depth,-.117);
  B(c,e,.123,.073);
 }
 if(p.lot!==30&&!coveredByShop)for(const u of [-w+.23,w-.23]){
  B([u,h-.61,p.lot===30?-.43:-.88],[u,h-.34,depth*.62],.118,.123);
  B([u,h-.96,p.lot===30?-.43:-.88],[u,h-.43,depth*.69],.132,.124);
  const s=Math.sign(u),a=u+.10*s,b=u-.095*s;
  P('limestone',[[Math.min(a,b),h-1.10],[Math.max(a,b),h-1.08],[Math.max(a,b),h-.91],[Math.min(a,b),h-.93]],p.lot===30?-.43:-.88,-.21,C(p.stone),101+u);
 }
 // Broken, beveled heel blocks protect the jamb ends. Traces of the old
 // working strip floor are laid as irregular low slabs beside each jamb.
 const support=[];let slabs=0;
 for(const s of [-1,1]){
  for(let j=0;j<3;j++){
   const x=s*(w-.34),k=p.seed+s*71+j,py=y(x,.19),a=.42-j*.076,b=.25-j*.058;
   P('limestone',[[x-a,py+j*.196],[x+a,py+j*.196+.017],[x+a-.066,py+(j+1)*.196-.014],[x-a+.041,py+(j+1)*.196-.008]],p.lot===30?-.43:-.88,b,tint(p.stone,k),j*144+s);
   support.push([F(x,.19).x,py,F(x,.19).z]);
  }
  for(let j=0;j<4;j++){
   const a=s*(w-.54+j*.267),b=a+s*.239+(j%2)*.031,k=p.seed+s*53+j*121;
   const A=Math.min(a,b),B=Math.max(a,b);
   const points=[[A,.09],[B,.067],[B-(j%2)*.067,.50+noise(k)*.135],[A+.043,.535+noise(k+16)*.18]];
   const ring=points.map(([i,z])=>[i,y(i,z)+.027,z]);
   Q('road',ring,tint(j%3===0?'#777567':p.stone,k),k);
   slabs++;
  }
 }
 if(p.lot!==30){
 const lampX=north?-w+.47:w-.48;
 const a=V(lampX,h-.73,.13);
 P('iron',[[lampX-.068,h-.78],[lampX+.072,h-.78],[lampX+.068,h-.70],[lampX-.055,h-.70]],-.29,.21,iron,26);
 const cage=new T.CylinderGeometry(.103,.078,.222,6).translate(a.x,a.y-.147,.187);
 d.add('tile',cage,C('#c0965b'),t,.013,931+p.seed);
 d.add('iron',new T.ConeGeometry(.13,.121,6).translate(a.x,a.y-.013,.187),iron,t,.014,632+p.seed);
 }
 return {lot:p.lot,name:p.name,side:p.side,roofWidth:p.lot===30||coveredByShop?0:2*w,projection:p.lot===30||coveredByShop?.25:depth+.03,lowestOverhead:p.lot===30||coveredByShop?null:h-.57-.19,stonePavingSlabs:slabs,support,...(coveredByShop?{replacedByShopShelter:true}:{})};
}
export function rebuildAlleyWorkEdges({scene,lots,floorY,wheelwrightWorks=false}){
 const d=drafter(),g=new T.Group();g.name='North and South Alley handover roofs and fitted heel stones';
 for(const p of parts){
  const l=lots[p.lot-1];
  if(!l||p.x-p.w<l.x0||p.x+p.w>l.x1||Math.abs(p.z-(p.side==='north'?l.z0:l.z1))>.46)throw Error('Alley source face changed: '+p.lot);
 }
 const edges=parts.map(p=>buildEdge(d,p,floorY,wheelwrightWorks&&p.lot===14));
 const meshes=d.attach(g);scene.add(g);
 return {edges,triangles:Object.values(meshes).reduce((a,b)=>a+b,0),streetPosts:0,collisionUnchanged:true};
}

// Two visually different street fabrics: North replaces a regular modern
// interlock pattern; South keeps the masonry and follows the rinse channel.
const alleyGLSL=`
varying vec3 aweStreet;
float aweHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1137,.1379));
 q+=dot(q,q.zyx+23.7);return fract((q.x+q.y)*q.z);
}
float aweNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(aweHash(i),aweHash(i+vec2(1.,0.)),f.x),
  mix(aweHash(i+vec2(0.,1.)),aweHash(i+1.),f.x),f.y);
}
`;
const laneShader=`
  float aweRelief=0.;
  float aweShine=0.;
  {
  vec2 aweP=aweStreet.xz;
  float aweX=aweP.x,aweZ=aweP.y;
  float aweBroad=aweNoise(aweP*vec2(.42,.85)),aweGrit=aweNoise(aweP*vec2(15.,22.));
  float aweMid=aweNoise(aweP*vec2(2.05,3.1)+vec2(7.,1.));
  float aweN=smoothstep(-116.,-113.5,aweX)*(1.-smoothstep(-55.5,-51.,aweX))*
   smoothstep(-36.,-35.6,aweZ)*(1.-smoothstep(-32.3,-32.,aweZ));
  float aweS=smoothstep(-110.,-106.,aweX)*(1.-smoothstep(-98.9,-95.6,aweX))*
   smoothstep(32.05,32.9,aweZ)*(1.-smoothstep(35.8,36.,aweZ));
 #if ALLEY_NORTH == 1
  vec2 v=vec2(aweX*1.87,aweZ*2.48)+vec2(.19*aweBroad,.18*aweMid);
  float row=floor(v.y);
  v.x+=mod(row,2.)*.5+.33*(aweHash(vec2(row,2.3))-.5);
  vec2 m=abs(fract(v)-.5);float edge=min(.5-max(m.x,m.y),(.89-m.x-m.y)*.66);
  float aa=clamp(length(fwidth(v))*.49,.006,.103);
  float mortar=smoothstep(.042-aa,.075+aa,edge);
  float stone=aweHash(floor(v)+6.81);
  float worn=1.-smoothstep(.26,.92,abs(aweZ+34.08+.13*sin(aweX*.4)));
  float skirt=1.-smoothstep(.22,.71,abs(abs(aweZ+34.)-1.47));
  vec3 sand=mix(vec3(.149,.131,.106),vec3(.230,.211,.165),aweBroad);
  vec3 block=mix(vec3(.230,.230,.201),vec3(.395,.370,.302),stone*.56+aweBroad*.34+aweMid*.10);
  vec3 cobble=mix(sand,block,mortar)*(.89+.19*aweGrit);
  cobble=mix(cobble,cobble*vec3(.74,.78,.73),skirt*.63+worn*.19);
  diffuseColor.rgb=mix(diffuseColor.rgb,cobble,aweN*.98);
  aweRelief=aweN*(.0056*smoothstep(.031,.125,edge)+.00055*aweGrit);
  aweShine=worn*aweN*.12;
 #else
  float run=aweZ-(33.63+.12*sin(aweX*.47)+.19*(aweBroad-.5));
  float gutter=(1.-smoothstep(.09,.49,abs(run)))*aweS;
  float soaked=aweS*smoothstep(.15,.8,aweBroad*.69+aweMid*.31);
  vec3 original=diffuseColor.rgb;
  diffuseColor.rgb=mix(original,original*mix(vec3(.69,.75,.71),vec3(.98,.965,.887),aweMid),
   soaked*.58+gutter*.36);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.63,.73,.71),gutter*.37);
  aweShine=.22*gutter+.055*soaked;
 #endif
  }
`;
const alleyNormal=`
 vec3 aweDx=dFdx(-vViewPosition),aweDy=dFdy(-vViewPosition);
 vec3 aweU=cross(aweDy,normal),aweV=cross(normal,aweDx);
 float aweDet=dot(aweDx,aweU);
 vec3 aweGradient=sign(aweDet)*(dFdx(aweRelief)*aweU+dFdy(aweRelief)*aweV);
 if(abs(aweDet)>1e-8&&length(aweGradient)>1e-10)normal=normalize(abs(aweDet)*normal-aweGradient);
`;
export function fitAlleyStreetFabric({base,scene}){
 const donors=new Set(['R02_source_north_back_alley_west','R02_source_north_back_alley_east','source_ground_plane_and_added_circulation_2']);
 const picked=[];
 base.traverse(o=>{if(o.isMesh&&donors.has(o.name))picked.push([o,o.name!=='source_ground_plane_and_added_circulation_2']);});
 if(picked.length!==3)throw Error('Expected three original alley floor donors');
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.material?.isMeshStandardMaterial||!/^Rebuilt block road$/.test(o.name))return;
  const b=new T.Box3().setFromObject(o,true);
  if(b.max.y>.19||b.min.y<-.17)return;
  if(b.max.x< -110||b.min.x> -95.6||b.max.z<32.05||b.min.z>36.)return;
  picked.push([o,false]);
 });
 const materials=new Map();
 for(const [o,north] of picked){
  const prior=o.material;if(!prior?.isMeshStandardMaterial)throw Error('Unexpected alley floor material '+o.name);
  if(!materials.has(prior))materials.set(prior,new Map());
  const variants=materials.get(prior),flag=Number(north);
  if(!variants.has(flag)){
   const m=prior.clone();
   m.customProgramCacheKey=()=>prior.customProgramCacheKey()+'|alley-work-edges-v1/'+flag;
   m.onBeforeCompile=(s,r)=>{
    prior.onBeforeCompile.call(prior,s,r);
    s.vertexShader='varying vec3 aweStreet;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
      '#include <worldpos_vertex>\n aweStreet=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader='#define ALLEY_NORTH '+flag+'\n'+alleyGLSL+'\n'+s.fragmentShader
     .replace('#include <alphamap_fragment>',laneShader+'\n#include <alphamap_fragment>')
     .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor-=min(max(roughnessFactor-.43,0.),aweShine);')
     .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+alleyNormal);
   };
   variants.set(flag,m);
  }
  o.material=variants.get(flag);
 }
 return {northDonors:picked.filter(x=>x[1]).map(([o])=>o.name),southGroundSlots:picked.filter(x=>!x[1]).length,visibleAreaCount:2,materialOnly:true};
}
