import * as T from 'three';

const P=[-212,216],envelope=[-224.45,0.005,203.55,-199.55,3.5,228.45];
const header=`
 float bowlStoneHash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1131,.1497,.1318));q+=dot(q,q.yzx+33.57);return fract((q.x+q.y)*q.z);
 }
 float bowlStoneNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(bowlStoneHash(i),bowlStoneHash(i+vec2(1,0)),f.x),mix(bowlStoneHash(i+vec2(0,1)),bowlStoneHash(i+1.),f.x),f.y);
 }
`;
function finish(source,kind){
 const m=source.clone();
 m.customProgramCacheKey=()=>source.customProgramCacheKey()+'|hover-riding-bowl-v1/'+kind;
 m.onBeforeCompile=(s,r)=>{
  source.onBeforeCompile(s,r);
  const field=`
  {
   vec3 q=-vViewPosition;
   vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,q),dot(viewMatrix[1].xyz,q),dot(viewMatrix[2].xyz,q));
   vec2 p=w.xz-vec2(-212.,216.);
   float radius=length(p),circ=atan(p.y,p.x)/6.283185307+.5;
   float dg=max(length(dFdx(p)),length(dFdy(p)));
   float fine=1.-smoothstep(.024,.125,dg);
  `;
  const code={
   outer:`
    float row=floor(w.y/.312);
    vec2 tile=vec2(circ*96.+.5*mod(row,2.),w.y/.312);
    vec2 f=abs(fract(tile)-.5);f=.5-f;
    float mortar=1.-smoothstep(.028,.089+dg*.17,min(f.x*1.1,f.y));
    float a=bowlStoneHash(vec2(mod(floor(tile.x),96.),row)),b=bowlStoneNoise(w.xz*.28+w.y*.74);
    float damp=1.-smoothstep(.07,.90,w.y);
    vec3 stone=mix(vec3(.232,.193,.137),vec3(.433,.344,.236),a*.71+b*.19);
    stone=mix(stone,stone*.56,mortar*.81)*(1.-damp*(.21+.11*b));
    stone*=.89+.20*b+.089*bowlStoneNoise(vec2(circ*430.,w.y*35.))*fine;
    diffuseColor.rgb=mix(diffuseColor.rgb,stone,.98);
    roughnessFactor=.80+.14*b;
   `,
   rim:`
    float a=bowlStoneHash(vec2(floor(circ*72.),8.)),b=bowlStoneNoise(w.xz*4.47);
    float joint=1.-smoothstep(.007,.049+dg*.13,min(fract(circ*72.),1.-fract(circ*72.)));
    vec3 stone=mix(vec3(.299,.227,.139),vec3(.498,.413,.287),a*.67+b*.25);
    diffuseColor.rgb=mix(diffuseColor.rgb,stone*(1.-.34*joint)*(.86+.23*b),.96);
    roughnessFactor=.88+.09*b;
   `,
   track:`
    float f=circ*192.,a=bowlStoneHash(vec2(floor(f),13.));
    float d=floor(w.y/.72),u=abs(fract(f)-.5);
    float seam=smoothstep(.438,.493,u);
    float lines=(bowlStoneNoise(vec2(f*13.,radius*.57+w.y*.21))-.48)*fine;
    float worn=1.-smoothstep(.01,.32,abs(radius-10.27-.095*sin(circ*44.)));
    vec3 pine=mix(vec3(.199,.153,.095),vec3(.414,.324,.211),a*.78+.11*bowlStoneHash(vec2(floor(f),d)));
    pine*=.88+.13*lines+.18*bowlStoneNoise(p*.7);pine=mix(pine,pine*.58,seam*.8);
    pine=mix(pine,pine*vec3(1.14,1.10,1.06),worn*.48);
    diffuseColor.rgb=mix(diffuseColor.rgb,pine,.95);
    roughnessFactor=.70+.14*a;
   `,
   floor:`
    float grain=bowlStoneNoise(p*12.5)*(fine*.10)+bowlStoneNoise(p*.46)*.14;
    float discolor=bowlStoneNoise(p*.99+.03);
    vec3 sand=mix(vec3(.239,.209,.155),vec3(.393,.355,.266),.18+grain+.52*discolor);
    float line=1.-smoothstep(.027,.075+dg*.15,abs(radius-3.52));
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(sand,sand*1.25,line*.66),.91);
    roughnessFactor=.83+.09*discolor;
   `,
   apron:`
    float reach=smoothstep(12.42,12.78,radius)*(1.-smoothstep(16.85,18.31,radius));
    if(reach>.001){
     float ring=floor((radius-12.17)/.58);
     float ringMid=12.17+(ring+.5)*.58;
     float count=floor((ringMid*.71+2.19)*9.);
     vec2 tile=vec2(circ*count+.5*mod(ring,2.),(radius-12.17)/.58);
     vec2 f=abs(fract(tile)-.5);
     float mortar=smoothstep(.409,.478+dg*.09,max(f.x,f.y));
     float tone=bowlStoneHash(vec2(mod(floor(tile.x),count),ring)),grain=bowlStoneNoise(p*12.1);
     float trim=smoothstep(.033,.048,abs(radius-12.68));
     vec3 slab=mix(vec3(.231,.196,.142),vec3(.421,.345,.242),.19+.74*tone);
     slab*=.91+.19*grain-mortar*.24;
     slab=mix(slab,slab*.54,1.-trim);
     diffuseColor.rgb=mix(diffuseColor.rgb,slab,reach*.94);
     roughnessFactor=mix(roughnessFactor,.87,reach);
    }
   `
  }[kind];
  s.fragmentShader=header+s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>\n${field}\n${code}\n}`);
 };
 return m;
}

export function buildHoverStoneRidingBowl(base){
 const r=base.getObjectByName('HOVER_|_24m_bowl_lip_centered_on_source');
 const apron=base.getObjectByName('zone_paving_precise_footprint_and_Park_Gate_route');
 if(!r?.isGroup||!apron?.isMesh)throw Error('Expected the original 24-meter circular riding bowl and yard paving');
 const p=new T.Box3().setFromObject(r,true);
 if([...p.min.toArray(),...p.max.toArray()].some((v,i)=>Math.abs(v-envelope[i])>.027))throw Error('Native bowl bounds do not match the signed course');
 const meshes=r.children.filter(m=>m.isMesh);
 if(meshes.length!==4||apron.geometry.boundingSphere===undefined)throw Error('Original bowl requires its 4 visible materials');
 const modes={'HOVER orange':'track','HOVER lightorange':'rim','HOVER darkorange':'outer','HOVER floor':'floor'};
 const rows=meshes.map(o=>{
  const k=modes[o.material.name.split(' · ')[0]];if(!k||!o.material.isMeshStandardMaterial)throw Error('Unexpected native bowl material '+o.material.name);
  return {o,g:o.geometry,source:o.material,now:finish(o.material,k)};
 });
 rows.push({o:apron,g:apron.geometry,source:apron.material,now:finish(apron.material,'apron')});
 const toggle=on=>{for(const x of rows){if(x.g!==x.o.geometry)throw Error('Bowl floor geometry must stay original');x.o.material=on?x.now:x.source;}};
 toggle(true);
 return {toggle,receipt:{nativeBowlDiameter:24,nativeLipHeight:3.5,originalCentre:P,bowlMaterialSlots:meshes.length,apronFinishUsesExistingYard:true,
  originalCollisionShapePreserved:true,originalRailsUntouched:true,addedColliders:0,materialEvidenceOnly:true}};
}
