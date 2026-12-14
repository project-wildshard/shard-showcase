import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const V=(...p)=>new T.Vector3(...p),C=h=>new T.Color(h);
const {lerp:L,smoothstep:S,clamp}=T.MathUtils;
const R=i=>{const v=Math.sin(i*43.171+3.09)*45192.97;return v-Math.floor(v);};
const nap=x=>{const p=Math.floor(x),f=x-p;return L(R(p+582),R(p+583),f*f*(3-2*f));};
const fb=x=>.55*nap(x)+.28*nap(x*2.09-11)+.17*nap(x*4.23+114);
const rgb=(a,b,x)=>C(a).lerp(C(b),x);
const ridge=(z,c,w)=>Math.exp(-(((z-c)/w)**2));
const round=x=>+x.toFixed(4);

// The backdrop is real terrain. Cross sections run from the foot over
// deeply cut shelves to the back of the plateau, not a camera billboard.
function escarpment(scene){
 const root=new T.Group();root.name='Market basin: terraced Shardbreak escarpment';
 const n=267,m=78,verts=[],tones=[],indices=[];
 const outline=z=>{
  const majors=17*ridge(z,-71,23)+27*ridge(z,-21,28)+33*ridge(z,27,24)+22*ridge(z,81,24);
  const rift=5*ridge(z,8,8)+6*ridge(z,-49,7)+4*ridge(z,61,9);
  const taper=S(z,-165,-105)*(1-S(z,118,163));
  return 1.26+taper*(25+majors-rift+10*fb(z*.105)+1.8*Math.sin(z*.43));
 };
 function face(z,t){
  const H=outline(z), foot=98+8*Math.sin(z*.026)+6.7*fb(z*.14)-6.6*ridge(z,13,12);
  const strata=.42*Math.sin(z*.089)+.43*Math.cos(z*.172);
  const heel=16*(1-S(t,0,.56));
  const shoulder=8*S(t,.60,.86)+16*S(t,.85,1);
  const fissure=8.3*fb((z+2.5*Math.sin(t*4))* .23)*Math.sin(Math.PI*t)**.53;
  const shelves=(2.7*Math.sin((H*t+strata)*.56)+.92*Math.sin((H*t+strata)*1.81))*S(t,.08,.24)*(1-S(t,.83,1));
  const x=foot+18-heel+shoulder-fissure+shelves*.60;
  return [x,-6+t*H,z];
 }
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const t=j/m,z=L(-166,165,i/n),p=face(z,t);
  verts.push(...p);
  const blend=clamp(.18+.49*fb(z*.17+t*5)+.16*Math.sin((p[1]+z*.07)*.77),0,1);
  const tone=rgb('#655b51','#b6a38b',blend);
  if(t<.39)tone.lerp(C('#5c6653'),.26*(1-S(t,.10,.41)));
  if(t>.86)tone.lerp(C('#5d6550'),Math.min(.61,(t-.86)*3.4+.16*fb(z*.35)));
  tones.push(...tone.toArray());
  if(i&&j){const k=verts.length/3-1,a=k-n-1;indices.push(a-1,a,k-1,a,k,k-1);}
 }
 // Close the lit terraces across a humped rock-and-grass shelf.
 const capStart=verts.length/3;
 for(let j=0;j<=18;j++)for(let i=0;i<=n;i++){
  const u=j/18,z=L(-166,165,i/n),h=outline(z)-6,p=face(z,1);
  const x=p[0]+u*(41+10*fb(z*.029)),y=h+Math.sin(Math.PI*u)*(.95+4.4*fb(z*.11))-u*u*.26*h;
  verts.push(x,y,z);
  tones.push(...rgb('#56624a','#777d5b',.35+.62*fb(z*.24+u*12)).toArray());
  if(i&&j){const k=verts.length/3-1,a=k-n-1;indices.push(a-1,a,k-1,a,k,k-1);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3))
  .setAttribute('color',new T.Float32BufferAttribute(tones,3)).setIndex(indices);
 g.computeVertexNormals();g.computeBoundingBox();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide});
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 basinCliffP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n basinCliffP = position;');
  s.fragmentShader=`varying vec3 basinCliffP;
float bcHash(vec2 p){ vec3 q=fract(p.xyx*vec3(.1031,.11369,.0973));q+=dot(q,q.yzx+28.3);return fract((q.x+q.y)*q.z);}
float bcN(vec2 p){vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);return mix(mix(bcHash(i),bcHash(i+vec2(1,0)),f.x),mix(bcHash(i+vec2(0,1)),bcHash(i+1.),f.x),f.y);}
`+s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
{
 vec3 p=basinCliffP;vec2 q=vec2(p.z+.24*p.x,p.y);
 float co=bcN(q*vec2(.22,.44)), rock=bcN(q*vec2(1.45,2.7));
 float layer=p.y+.2*sin(p.z*.37)+.29*cos(p.z*.07)+.3*bcN(q*.5);
 float veins=smoothstep(.047,.15,abs(fract(layer*.70+.11*co)-.51));
 float grain=bcN(q*7.8);
 diffuseColor.rgb*=.74+.31*co+.16*rock+.12*grain+.16*veins;
}
`);
 };
 mat.customProgramCacheKey=()=> 'wildshard-shardbreak-stone-basin-v1';
 const mesh=new T.Mesh(g,mat);mesh.name='Stratified rock and vegetated cap';root.add(mesh);scene.add(root);
 return {bounds:[g.boundingBox.min.toArray().map(round),g.boundingBox.max.toArray().map(round)],rockVertices:capStart,
  vertices:verts.length/3,triangles:indices.length/3,sceneScale:true};
}

const spans=[
 {name:'Gate arrival',x:[-118.1,-112.4],edge:[-7.04,6.02],mount:[6.25,5.93],rise:2.84,cloth:'#763c2c',band:'#cfab6b',layout:'gate'},
 {name:'Guild street',x:[-86.7,-82.1],edge:[-6.02,6.02],mount:[5.54,5.43],rise:2.38,cloth:'#ad633a',band:'#e2bb76',layout:'street'},
 {name:'Market mouth',x:[-70.1,-61.9],edge:[-6.04,6.04],mount:[6.17,6.49],rise:2.80,cloth:'#376c62',band:'#d0aa65',layout:'market'},
];
function arches(scene,splitMarketCloth){
 const root=new T.Group();root.name='Market basin: three cantilevered guild spans';scene.add(root);
 const metal=C('#4c5146'),bright=C('#b18a53'),dark=C('#3d372b'),oak=C('#613c2d');
 const d=drafter(),anchors=[];let lanterns=0,clothPanels=0;
 const split=splitMarketCloth?{draft:drafter(),root:new T.Group()}:null;
 if(split){split.root.name='Original paired market mouth cloth';root.add(split.root);}
 const glow=new T.Group(),glowGeo=new T.SphereGeometry(.158,10,8);
 const glowMat=new T.MeshBasicMaterial({color:'#ffc17f',toneMapped:false});
 glow.name='Warm glass lanterns';root.add(glow);
 const frame=(q,t)=>L(...q.mount,t)+q.rise*Math.sin(t*Math.PI)**.81;
 for(const [zone,q] of spans.entries()){
  for(const [j,x] of q.x.entries()){
   const rail=[];
   for(let i=0;i<=36;i++){
    const t=i/36,z=L(...q.edge,t),y=frame(q,t);
    rail.push(V(x,y,z));
    if(i){
     const a=rail[i-1].toArray(),b=rail[i].toArray();
     d.bar('oak',a,b,.237,.276,oak);
     d.bar('iron',[a[0],a[1]+.139,a[2]],[b[0],b[1]+.139,b[2]],.044,.171,metal);
    }
   }
   for(const side of [-1,1]){
    const z=q.edge[side<0?0:1],y=q.mount[side<0?0:1];
    d.box('limestone',.62,1.124,.64,x,y-.25,z+side*.174,C('#9c856c'));
    d.bar('oak',[x,y-.64,z+side*.48],[x,y+.69,z-side*1.51],.238,.267,dark);
    anchors.push({zone:q.name,x,y,z});
   }
   for(const [i,t] of [.12,.29,.50,.72,.88].entries()){
    const z=L(...q.edge,t),len=i===2?.95:.53+.26*R(i+zone*10),y=frame(q,t)-len;
    d.bar('iron',[x,frame(q,t)-.11,z],[x,y+.19,z],.035,.043,metal);
    d.add('iron',new T.CylinderGeometry(.205,.105,.12,10).translate(x,y+.145,z),bright,null,.041,110+i);
    const bulb=new T.Mesh(glowGeo,glowMat);bulb.scale.set(1,1.42,1);bulb.position.set(x,y-.015,z);glow.add(bulb);
    d.add('iron',new T.CylinderGeometry(.139,.167,.063,10).translate(x,y-.25,z),metal,null,.028,210+i);
    lanterns++;
   }
  }
  const fields=q.layout==='market'?[[.04,.31],[.69,.96]]:q.layout==='street'?[[.12,.42],[.55,.86]]:[[.06,.24],[.33,.67],[.76,.94]];
  for(const [i,[z0,z1]] of fields.entries()){
   const P=[],I=[[],[]];
   for(let j=0;j<=32;j++) for(let k=0;k<=44;k++){
    const u=k/44,v=j/32,w=L(z0,z1,u),z=L(...q.edge,w);
    const curl=(1-Math.abs(u-.5)*2)**1.7;
    const x=L(...q.x,v)+(.32*Math.sin(u*Math.PI)*Math.sin(v*Math.PI*2+zone))*.91;
    const drop=(.48+.40*curl)*Math.sin(Math.PI*v)**1.3+.09*Math.sin(u*19+v*4)*Math.sin(v*Math.PI);
    const y=frame(q,w)-.104-drop;
    P.push(x,y,z);
    if(k&&j){
     const a=P.length/3-1,b=a-45,t=(u<.071||u>.93||v<.051||v>.956||Math.abs(u-.5)*3.2+Math.abs(v-.5)*3.7<.28)?1:0;
     I[t].push(b-1,b,a-1,b,a,a-1);
    }
   }
   const n=P.length/3;
   for(let mode=0;mode<2;mode++){
    const s=I[mode],inds=[];
    for(let j=0;j<s.length;j+=3)inds.push(s[j],s[j+1],s[j+2],s[j]+n,s[j+2]+n,s[j+1]+n);
    (split&&q.layout==='market'?split.draft:d).add('linen',surf([...P,...P],inds),C(mode?q.band:q.cloth),null,.021,671+mode+i);
   }
   clothPanels++;
  }
 }
 const batches=d.attach(root);
 if(split)split.draft.attach(split.root);
 scene.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(root,true);
 if(b.min.y<4.6)throw Error('Guild spans enter the walking clearance');
 return {spans:spans.map(({name,x,edge})=>({name,x,width:edge[1]-edge[0]})),anchors,lanterns,clothPanels,overheadMin:round(b.min.y),batches,toggleOriginalMouthCloth:split?show=>{split.root.visible=!!show;}:null};
}

function crown(scene,base){
 const jewel=base.getObjectByName('22m_obelisk_source_landmark_3');
 if(!jewel)throw Error('Obelisk crown needs its original lens');
 scene.updateMatrixWorld(true);
 const origin=new T.Box3().setFromObject(jewel,true);
 if(Math.abs(origin.max.y-22)>.006)throw Error('Obelisk lens datum moved');
 const root=new T.Group(),d=drafter(),x=-34,y=22.5;
 root.name='Market basin: bronze Beacon Dial';
 const bronze=C('#7a5940'),gold=C('#be9560'),green=C('#4b766b');
 // The city sees the pinion edge-on from the north and broadside from
 // the road. The cut-out remains open around the original shard lens.
 for(const [i,t] of [-.20,0,.20].entries()){
  const radial=i===1?.195:.066,radius=i===1?3.12:3.23;
  const g=new T.TorusGeometry(radius,radial,10,78).rotateY(Math.PI/2).translate(x+t,y,0);
  d.add('iron',g,i===2?gold:i===1?bronze:green,null,.043,112+i);
 }
 for(let i=0;i<28;i++){
  const k=i/28*Math.PI*2,dy=Math.sin(k),z=Math.cos(k);
  const a=[x-.21,y+dy*3.10,z*3.10],b=[x-.21,y+dy*3.33,z*3.33];
  d.bar('iron',a,b,.061,.083,i%7?green:gold);
 }
 for(const sign of [-1,1]){
  const on=(r,k)=>[x+sign*.55,y+r*Math.sin(k),r*Math.cos(k)];
  for(const a of [.36,1.56,2.76,3.98,5.18]){
   const p=on(3.09,a),end=on(2.47,a+.22);
   d.bar('iron',p,end,.085,.145,brightMetal());
  }
  for(const z of [-1,1]){
   const points=[[x+sign*.39,19.81,.36*z],[x+sign*.53,19.43,.91*z],[x+sign*.58,19.41,1.92*z],[x+sign*.32,20.49,2.54*z]];
   for(let i=1;i<points.length;i++)d.bar('iron',points[i-1],points[i],.182,.28,bronze);
  }
 }
 d.attach(root);scene.add(root);scene.updateMatrixWorld(true);
 return {anchor:jewel.name,center:[x,y,0],ringDiameter:6.46,originalLensVisible:jewel.visible};
 function brightMetal(){return C('#ab8c5d');}
}

export function buildMarketBasin({scene,base,sun,renderer,splitMarketCloth=false}){
 const geography=escarpment(scene),street=arches(scene,splitMarketCloth),landmark=crown(scene,base);
 const hemi=scene.children.find(o=>o.isHemisphereLight),sky=scene.getObjectByName('West Town high haze and broken cloud');
 if(!hemi||!sky||!scene.fog)throw Error('Expected original town lights and sky');
 hemi.color.set('#b4cce0');hemi.groundColor.set('#8a7460');hemi.intensity=.90;
 scene.environmentIntensity=.29;
 sun.color.set('#ffdda9');sun.intensity=3.07;renderer.toneMappingExposure=.99;
 sun.shadow.normalBias=.037;sun.shadow.bias=-.00018;
 scene.fog.color.set('#b7b9b0');scene.fog.near=102;scene.fog.far=407;
 sky.material.uniforms.warm.value=C('#d2caba');sky.material.uniforms.cool.value=C('#4f789c');sky.material.uniforms.white.value=C('#fff5dc');
 const sunOffset=[-43,31,35];
 return {geography,street,landmark,sunOffset,fog:[102,407],originalRoutesChanged:false,look:'late sun and stratified river-basin stone',renderOnly:true};
}
