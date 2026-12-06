import * as T from 'three';

export const laneHouses={
 10:{faces:'s',tone:'#bcb091',wood:'#544839',stone:'#817d6b',style:0},
 11:{faces:'se',tone:'#adbaae',wood:'#52453b',stone:'#81877c',style:1},
 29:{faces:'n',tone:'#ccb298',wood:'#665347',stone:'#9e8372',style:1},
 31:{faces:'ne',tone:'#a9b7af',wood:'#4a5249',stone:'#899488',style:0},
 40:{faces:'ne',tone:'#c8b18d',wood:'#69513b',stone:'#8e7b60',style:0}
};
const body=/^W0b (lime|sand|clay|sage)(?:$| ·)/i;
const tag=(o,b)=>{for(let p=o;p&&p!==b;p=p.parent){const m=p.name.match(/LOT[^0-9]*([0-9]+)/i);if(m)return Number(m[1]);}return null;};
const rgb=s=>'vec3('+new T.Color(s).toArray().map(x=>x.toFixed(6)).join(',')+')';
const f=x=>x.toFixed(5);
const noise=`
float nwHash(vec2 q){q=fract(q*vec2(.1133,.1249));q+=dot(q,q.yx+27.28);return fract((q.y+q.x)*q.x);}
float nwN(vec2 a){vec2 i=floor(a),h=fract(a),u=h*h*(3.-2.*h);
return mix(mix(nwHash(i),nwHash(i+vec2(1,0)),u.x),mix(nwHash(i+vec2(0,1)),nwHash(i+vec2(1)),u.x),u.y);}
`;
// Keep the authored windows, door surrounds, walkways and silhouette.
// Replace only broad wall-face colors with wide, weathered framing bays.
export function refitPerimeterHouses({base,lots}){
 const changes=[];
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material)||!body.test(o.material.name))return;
  const id=tag(o,base),config=laneHouses[id],l=lots[id-1];if(!config||!l||l.kind!=='house')return;
  if(![24,40,56].includes(o.geometry.attributes.position.count))return;
  const prior=o.material,material=prior.clone(),seed=f(id*.172);
  const face={n:`(1.-smoothstep(.12,.56,abs(p.z- ${f(l.z0+.4)})))*n.z`,
    s:`(1.-smoothstep(.12,.56,abs(p.z- ${f(l.z1-.4)})))*n.z`,
    e:`(1.-smoothstep(.12,.56,abs(p.x- ${f(l.x1-.4)})))*n.x`};
  const enable=[...config.faces].map(x=>face[x]).join('+');
  material.name=prior.name+' · measured lane walls';material.customProgramCacheKey=()=> 'perimeter-houses-w43-'+id+'-'+prior.customProgramCacheKey();
  material.onBeforeCompile=(s,r)=>{
   prior.onBeforeCompile(s,r);
   s.vertexShader='varying vec3 vLaneHouse;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vLaneHouse=(modelMatrix*vec4(transformed,1.)).xyz;');
   s.fragmentShader='varying vec3 vLaneHouse;\n'+noise+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
    {
      vec3 p=vLaneHouse,du=dFdx(p),dv=dFdy(p);
      vec3 n=abs(normalize(cross(du,dv)));
      float mask=clamp(${enable},0.,1.)*(1.-smoothstep(.18,.48,n.y));
      float h=p.y,seed=${seed};
      float px=n.z>n.x?p.x- ${f(l.x0+.45)}:p.z- ${f(l.z0+.43)};
      vec2 q=vec2(px,h);float aa=max(.015,min(.095,max(length(du),length(dv))*.81));
      float uneven=nwN(q*vec2(.54,.77)+seed);
      float rain=nwN(vec2(px*3.1,h*.59)+seed);
      float small=(nwN(q*21.4+seed)-.5)*(1.-smoothstep(.040,.11,aa));
      vec3 stone=${rgb(config.stone)}*(.78+.37*uneven+.14*small);
      float bandBottom=3.02+.095*uneven, bandTop=${f(Math.min(l.h-.55,8.85))};
      float upper=smoothstep(2.76,bandBottom+.14,h)*(1.-smoothstep(bandTop-.16,bandTop+.23,h));
      float low=(1.-smoothstep(1.09,1.25,h));
      float j=floor((h+.012*uneven)/.255);
      float z=fract((px+.018*rain)/.677+.52*mod(j,2.));
      float y=fract((h+.012*uneven)/.255);
      float bed=smoothstep(.009,.026+aa*.57,min(min(z,1.-z)*.677,min(y,1.-y)*.255));
      float stoneVar=nwHash(vec2(floor(px/.677+.52*mod(j,2.)),j)+seed);
      stone*=.58+.32*bed+.14*stoneVar;
      vec3 lime=${rgb(config.tone)}*(.76+.29*uneven+.095*rain+.11*small);
      float pitch=${config.style===0?'2.33':'2.68'};
      float cell=floor(px/pitch),frac=fract(px/pitch);
      float post=min(frac,1.-frac)*pitch;
      float b1=abs(h-3.18),b2=abs(h-5.87);
      float tallPost=1.-smoothstep(.087,.108+aa,post);
      float sill=1.-smoothstep(.078,.104+aa,min(b1,b2));
      float diag=inversesqrt(2.4)*abs(mod(cell,2.)<1.?frac*pitch-(h-3.19)*.60:(1.-frac)*pitch-(h-3.19)*.60);
      float brace=(1.-smoothstep(.061,.08+aa,diag))*smoothstep(3.26,3.42,h)*(1.-smoothstep(5.64,5.81,h));
      float timber=max(tallPost,max(sill,brace*${config.style===0?'1.0':'.85'}));
      float rim=max(1.-smoothstep(.09,.18+aa,post),max(1.-smoothstep(.085,.14+aa,min(b1,b2)),(1.-smoothstep(.068,.133+aa,diag))*step(3.3,h)*(1.-step(5.76,h))));
      float grow=nwN(q*vec2(11.8,.68)+seed)*.49+nwN(q*vec2(45.7,2.05)+seed)*.51;
      vec3 oak=${rgb(config.wood)}*(.71+.32*grow+.15*small+.13*smoothstep(.07,.13,post));
      vec3 dressed=mix(diffuseColor.rgb,lime,.55*upper);
      dressed*=1.-.16*rim*upper*(1.-timber);
      dressed=mix(dressed,oak,timber*upper*.89);
      dressed=mix(dressed,stone,low*.68);
      diffuseColor.rgb=mix(diffuseColor.rgb,dressed,mask);
    }
    #include <roughnessmap_fragment>`);
  };
  o.material=material;changes.push({id,faces:config.faces,node:o.name,sourceMaterial:prior.name,exactGeometry:true});
 });
 const unique=[...new Set(changes.map(x=>x.id))].sort((a,b)=>a-b);
 if(unique.join(',')!=='10,11,29,31,40')throw Error('Perimeter lane source houses mismatch '+unique);
 return {changes,unique,newGeometry:false,collidersChanged:false};
}
