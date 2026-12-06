import * as T from 'three';

// Existing wall finishes are preserved below the room-sized rendered
// plaster bands. Gates, masonry, shutters and landscape are excluded.
const body=/^W0b (lime|sand|clay|sage)(?:$| ·)/i;
const tag=(o,b)=>{for(let p=o;p&&p!==b;p=p.parent){const m=p.name.match(/LOT[^0-9]*([0-9]+)/i);if(m)return Number(m[1]);}return null;};
const coast={
 civic:{base:'#c5b392',dark:'#9c8d79',fade:'#ddd0b0',chip:'#a89a79'},
 north:{base:'#b8ab90',dark:'#887b66',fade:'#d6cfb5',chip:'#9e8e73'},
 south:{base:'#baa489',dark:'#8f7967',fade:'#d8c4a7',chip:'#a88e6c'},
 range:{base:'#a5b0a5',dark:'#797e70',fade:'#c3c6ae',chip:'#8c8e75'}
};
const words=s=>'vec3('+new T.Color(s).toArray().map(x=>x.toFixed(6)).join(',')+')';
const noise=`
float plasterHash(vec2 q){q=fract(q*vec2(.1031,.1127));q+=dot(q,q.yx+17.28);return fract((q.y+q.x)*q.x);}
float plasterNoise(vec2 a){
 vec2 i=floor(a),f=fract(a),u=f*f*(3.-2.*f);
 return mix(mix(plasterHash(i),plasterHash(i+vec2(1.,0.)),u.x),mix(plasterHash(i+vec2(0.,1.)),plasterHash(i+vec2(1.)),u.x),u.y);
}
`;
export function weatherDistrictPlaster({scene,base,lots}){
 const meshes=[],counts={civic:0,north:0,south:0,range:0};
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material)||!body.test(o.material.name))return;
  const id=tag(o,base),lot=lots[id-1];
  if(!lot||['zip','stable','gatehouse'].includes(lot.kind))return;
  if(o.geometry.attributes.position.count!==24&&o.geometry.attributes.position.count!==40&&o.geometry.attributes.position.count!==56)return;
  const key=lot.kind!=='house'?'civic':lot.x0>=-56&&lot.z0>0?'range':lot.z0>=0?'south':'north';
  const c=coast[key],prior=o.material,name=prior.name,material=prior.clone();
  const seed=(id*.181).toFixed(4),height=lot.h.toFixed(4);
  material.customProgramCacheKey=()=> 'w0b-plaster-districts-v1/'+id+'/'+prior.customProgramCacheKey();
  material.onBeforeCompile=(p,r)=>{
   prior.onBeforeCompile(p,r);
   p.vertexShader='varying vec3 vDistWall;\n'+p.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vDistWall=(modelMatrix*vec4(transformed,1.)).xyz;');
   p.fragmentShader='varying vec3 vDistWall;\n'+noise+p.fragmentShader.replace('#include <roughnessmap_fragment>',`
   {
    vec3 wall=vDistWall;
    vec3 dxp=dFdx(wall),dyp=dFdy(wall),normalP=abs(normalize(cross(dxp,dyp)));
    float blend=(1.-smoothstep(.18,.62,normalP.y))*smoothstep(2.65,5.11,wall.y+(plasterNoise(wall.xz*.72)-.5)*1.04);
    vec2 k=vec2(normalP.x>normalP.z?wall.z:wall.x,wall.y);
    float dp=max(length(dxp),length(dyp)),id=${seed};
    float slab=plasterNoise(vec2(k.x*.44,k.y*.67)+id);
    float layers=plasterNoise(k*.24+id)*.66+slab*.34;
    float rain=plasterNoise(vec2(k.x*4.1,k.y*.37)+vec2(21.6,id));
    float water=smoothstep(.555,.81,rain)*smoothstep(.40,.78,plasterNoise(k*.73+id))*(.62+.38*slab);
    float ledge=max(1.-smoothstep(0.,1.8,${height}-wall.y),.64*(1.-smoothstep(.0,.34,abs(fract((wall.y-3.24)/2.70)-.05))));
    float chalk=(plasterNoise(k*43.+id)-.5)*(.16*(1.-smoothstep(.017,.063,dp)));
    vec3 rgb=diffuseColor.rgb;
    vec3 stain=mix(${words(c.base)},${words(c.dark)},clamp(water*.85+ledge*.18,0.,.81));
    vec3 fresh=mix(stain,${words(c.fade)},.32*smoothstep(.31,.78,layers));
    vec3 face=mix(rgb,fresh,.22)*(.90+.13*layers+.075*rain+chalk*.69);
    float reveal=smoothstep(.635,.79,slab+ledge*.10)*smoothstep(.46,.79,plasterNoise(k*1.88+14.7));
    vec2 joints=k/vec2(.67,.27);joints.x+=.5*mod(floor(joints.y),2.);
    vec2 u=fract(joints);u=min(u,1.-u)*vec2(.67,.27);
    float bed=smoothstep(.010,.030+min(.018,dp*.3),min(u.x,u.y));
    vec3 undertone=${words(c.chip)}*(.68+.29*bed+.12*plasterHash(floor(joints)));
    face=mix(face,undertone,min(.22,reveal*.31));
    diffuseColor.rgb=mix(rgb,face,blend);
   }
   #include <roughnessmap_fragment>`);
  };
  material.name=name+' · regional limewash';o.material=material;counts[key]++;meshes.push({id,style:key,mesh:o.name,exactGeometry:true});
 });
 if(meshes.length<37||Object.values(counts).some(n=>n<5))throw Error('District plaster mesh scope incomplete '+JSON.stringify(counts));
 return {districts:counts,meshes,collidersChanged:false,addedMeshes:0,addedTriangles:0};
}
