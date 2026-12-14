import * as T from 'three';
import {ovalSignedRadius} from './north-course-ground.mjs';
const W=(x,y,z)=>new T.Vector3(x,y,z),L=T.MathUtils.lerp,S=T.MathUtils.smoothstep;
const h=(i,j)=>{const t=Math.sin(i*87.311+j*121.744+27.8)*43758.545;return t-Math.floor(t);};
const ranges=[
 [[-78,-190],[-111,-193],[-128,-188],[-147,-191]],
 [[-149,-180],[-165,-179],[-178,-182],[-193,-180]],
 [[-96,-204],[-123,-209],[-151,-215],[-164,-207]],
 [[-149,-164],[-170,-159],[-194,-174],[-212,-178]],
];
const reserved=[[-97.2,-170,8.3,5.9],[-140.7,-207.05,11,5.8],[-190.8,-193.45,8.2,5.5]];
const colors=['#5d713c','#6c7941','#8a864b','#8b914d','#b9a967','#b1af61','#3e5736','#50653b'].map(c=>new T.Color(c));
const plantMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91});
function insideZone(x,z){
 return !reserved.some(([px,pz,a,b])=>Math.abs(px-x)<a&&Math.abs(pz-z)<b)&&ovalSignedRadius(x,z)<-9.2;
}
const vertexStock='varying vec3 meadowPoint;\n';
function turf(old){
 const m=old.clone();m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|north-swept-meadow-v1';
 const normal='#include <normal_fragment_maps>';
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  s.vertexShader=vertexStock+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmeadowPoint=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=vertexStock+`
  float nsmH(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float nsmN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(nsmH(i),nsmH(i+vec2(1,0)),f.x),mix(nsmH(i+vec2(0,1)),nsmH(i+1.),f.x),f.y);}
  `+s.fragmentShader.replace(normal,normal+`
  {
   vec2 mp=meadowPoint.xz;
   float n=nsmN(mp*.113),f=nsmN(mp*.49+18.71),t=nsmN(mp*12.65);
   float r=length(vec2(mp.x-clamp(mp.x,-182.,-62.),mp.y+186.))-38.;
   float scope=(1.-smoothstep(-9.,-6.1,r));
   float warp=sin(mp.x*.195+mp.y*.265+n*2.86)*.5+.5;
   float cleft=smoothstep(.21,.76,n*.73+.27*warp);
   vec3 wet=mix(vec3(.042,.077,.027),vec3(.113,.155,.057),n);
   vec3 straw=mix(vec3(.094,.099,.045),vec3(.227,.214,.112),f);
   vec3 meadow=mix(wet,straw,cleft*.78+.12*f);
   float react=1.-smoothstep(.026,.14,max(length(dFdx(mp)),length(dFdy(mp))));
   meadow*=.78+.22*f+.19*n+.123*t*react;
   diffuseColor.rgb=mix(diffuseColor.rgb,meadow,scope*.93);
   roughnessFactor=mix(roughnessFactor,.89+.088*t,scope);
  }`);
 };
 return m;
}
export function buildSweptNorthMeadow(scene,base,floorY){
 const track=base.getObjectByName('479m_oval_actual_geometry'),soil=base.getObjectByName('WIP_precinct_ground'),
  commons=scene.getObjectByName('North Oval · track marshals’ field commons and planted infield');
 if(!track?.isMesh||!soil?.isMesh||!commons?.isGroup||!soil.material?.isMeshStandardMaterial)throw Error('Original North Oval turf plus secure infield works required');
 const signed=track.geometry,originalGround=soil.geometry,old=soil.material,mat=turf(old);
 scene.updateMatrixWorld(true);
 const group=new T.Group();group.name='North Oval · wind-combed meadow seedheads in four broad natural drifts';
 const bank=commons.getObjectByName('Three broad graded windbreak banks');
 const down=new T.Vector3(0,-1,0),ray=new T.Raycaster(W(0,3.4,0),down,0,3.75);
 let grounded=0,rejected=0,groups=0,bladeCount=0,minDist=Infinity;
 for(let s=0;s<ranges.length;s++){
  const spline=new T.CatmullRomCurve3(ranges[s].map(([a,b])=>W(a,0,b)));
  const xyz=[],rgb=[],indices=[];
  function point(pos,c){const i=xyz.length/3;xyz.push(...pos.toArray());rgb.push(...c.toArray());return i;}
  function triangle(a,b,c){indices.push(a,b,c);}
  for(let j=0;j<461;j++){
   const i=j+719*s,t=.035+.93*h(i,87),p=spline.getPoint(t),tangent=spline.getTangent(t),n=W(-tangent.z,0,tangent.x),off=(h(i,91)-h(i,9))*(s===2?6.5:5.2);
   p.addScaledVector(n,off);
   if(h(i,97)>.3+.69*Math.sin(t*Math.PI)**.4||!insideZone(p.x,p.z)){rejected++;continue;}
   if(Math.abs(off)>2.1&&h(i,4)<.28){rejected++;continue;}
   const g=floorY(p.x,p.z);if(g==null||!Number.isFinite(g)||g<-.10||g>.23){rejected++;continue;}
   ray.ray.origin.set(p.x,3.4,p.z);
   const land=ray.intersectObject(bank,false)[0]?.point?.y;
   if(Number.isFinite(land)&&land-g>.085){rejected++;continue;}
   p.y=g-.006;grounded++;minDist=Math.min(minDist,-ovalSignedRadius(p.x,p.z));
   const type=h(i,21),tint=colors[s===2?6+(i%2):i%colors.length];
   for(let k=0;k<4+(i%3);k++){
    const facing=h(i,k+116)*6.2832,d=W(Math.cos(facing),0,Math.sin(facing)),a=W(-d.z,0,d.x);
    const size=L(.17,.62,h(i,k+32)**1.95)*(type>.86?1.33:.87),w=L(.013,.036,h(i,k+89));
    const seat=p.clone().addScaledVector(d,.16*h(i,k+39));
    const mid=seat.clone().add(W(.049,size*.50,-.036)).addScaledVector(d,size*.09);
    const top=seat.clone().add(W(.14,size,-.11)).addScaledVector(d,size*.26);
    const c0=tint.clone().multiplyScalar(.59+.19*h(i,k+19)),c1=tint.clone().multiplyScalar(.83+.25*h(k,i+98));
    const baseA=point(seat.clone().addScaledVector(a,w),c0),baseB=point(seat.clone().addScaledVector(a,-w),c0);
    const midA=point(mid.clone().addScaledVector(a,w*.68),c1),midB=point(mid.clone().addScaledVector(a,-w*.68),c1);
    const tip=point(top,tint.clone().multiplyScalar(1.12));
    triangle(baseA,baseB,midB);triangle(baseA,midB,midA);triangle(midA,midB,tip);bladeCount++;
    if(type>.80&&k<2){
     const c=new T.Color(type>.975?'#d6c6a3':'#a7945c').multiplyScalar(.81+.13*h(i,k+26));
     for(let l=0;l<3;l++){
      const fl=top.clone().lerp(mid,.1+l*.075),sm=.021-(l*.003),sign=l%2?1:-1;
      triangle(point(fl,c),point(fl.clone().addScaledVector(a,sm*sign).add(W(.003,-sm,0)),c),point(fl.clone().addScaledVector(a,sm*sign*.81).add(W(.002,sm,0)),c));
     }
    }
   }
  }
  if(!indices.length)continue;
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3))
   .setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(indices);
  geo.computeVertexNormals();geo.computeBoundingSphere();
  const mesh=new T.Mesh(geo,plantMat);mesh.receiveShadow=true;mesh.name='Meadow swale '+(s+1);group.add(mesh);groups++;
 }
 if(grounded<690||groups<3||minDist<9.19)throw Error('Insufficient genuine cleared infield for long meadow bands '+grounded);
 scene.add(group);
 function toggle(on){
  if(track.geometry!==signed||soil.geometry!==originalGround)throw Error('Original course or ground changed');
  group.visible=!!on;soil.material=on?mat:old;
 }
 toggle(true);
 return {toggle,root:group,receipt:{drifts:groups,rootedTufts:grounded,excludedSites:rejected,handedBlades:bladeCount,
  minSignedBoundaryClearance:+minDist.toFixed(2),preservedNativeCourseMeters:479,addedDraws:groups,addedColliders:0}};
}
