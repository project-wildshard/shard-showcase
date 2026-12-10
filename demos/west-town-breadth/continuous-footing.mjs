import * as T from 'three';

const shapes=[
 {name:'West Gate north gravel verge',family:0,side:-1,start:-164.0,end:-132.15,width:4.30,seed:9.3},
 {name:'West Gate south gravel verge',family:0,side:1,start:-163.4,end:-132.15,width:4.65,seed:23.7},
 {name:'South Cross west damp paving',family:1,side:-1,start:46.00,end:59.25,width:2.04,seed:43.2},
 {name:'South Cross east damp paving',family:1,side:1,start:46.00,end:59.25,width:2.04,seed:71.5},
];
const mix=T.MathUtils.lerp;
function plan(p,t,u){
 const along=mix(p.start,p.end,t);
 if(p.family===0){
  const inner=2.46+.34*Math.sin(t*6.4+p.seed)+.19*Math.cos(t*13.2);
  const spread=p.width*(.91+.15*Math.sin(t*9.1+p.seed));
  return [along,p.side*(inner+u*spread)];
 }
 const inner=.31+.08*Math.sin(t*10.9+p.seed),spread=p.width*(.86+.18*Math.sin(t*6.4+p.seed));
 return [-62.02+p.side*(inner+u*spread),along];
}
function material(p){
 const m=new T.MeshStandardMaterial({roughness:.94,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 m.customProgramCacheKey=()=>`wildshard-continuous-footing-v1-${p.family}-${p.seed}`;
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 w216world; varying vec2 w216cross;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n w216world=(modelMatrix*vec4(transformed,1.)).xyz; w216cross=uv;');
  s.fragmentShader=`varying vec3 w216world; varying vec2 w216cross;
float w216hash(vec2 a){a=fract(a*vec2(.1033,.1171));a+=dot(a,a.yx+21.73);return fract(a.x*a.y);}
float w216noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(w216hash(i),w216hash(i+vec2(1,0)),f.x),mix(w216hash(i+vec2(0,1)),w216hash(i+1.),f.x),f.y);
}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{
 vec2 P=w216world.xz+vec2(${p.seed.toFixed(2)},0.);
 float across=w216cross.x, along=w216cross.y;
 float low=w216noise(P*vec2(.39,.71));
 float grain=w216noise(P*28.);
 float flecks=w216noise(P*7.2);
 float a=smoothstep(.0,.12,along)*(1.-smoothstep(.87,1.,along));
 float aa=max(length(dFdx(P)),length(dFdy(P)));
 float crisp=1.-smoothstep(.016,.10,aa);
 ${p.family===0?`
 float meadow=smoothstep(.48,.96,across+.24*(low-.5));
 vec3 earth=mix(vec3(.172,.130,.087),vec3(.318,.256,.156),low);
 vec3 scrub=mix(vec3(.112,.141,.063),vec3(.173,.192,.094),low);
 float gravel=smoothstep(.57,.84,flecks)*smoothstep(.43,.71,grain)*crisp;
 earth=mix(earth,vec3(.39,.342,.258),gravel*.55);
 diffuseColor.rgb=mix(earth,scrub,meadow)*(.88+.24*grain*crisp+.17*flecks);
 diffuseColor.a*=a*smoothstep(0.,.18,across)*(1.-smoothstep(.80,1.,across+.09*(low-.5)))*.96;
 `:`
 // Preserve the source paver profile and grout. This is a translucent
 // wash from the wall edges, not a second competing set of masonry joints.
 float drift=w216noise(P*vec2(2.6,.58));
 float runoff=smoothstep(.26,.72,.66*drift+.34*low);
 float patches=smoothstep(.28,.79,across+.22*(low-.5));
 vec3 wet=mix(vec3(.058,.074,.048),vec3(.122,.117,.080),.65*low+.35*flecks);
 diffuseColor.rgb=wet*(.88+.24*grain*crisp);
 diffuseColor.a*=a*smoothstep(0.,.28,across)*(1.-smoothstep(.84,1.,across))*(.23+.28*patches*runoff);
 `}
}
`);
 };
 return m;
}

export function fitContinuousFooting({scene,floorY}){
 const root=new T.Group();root.name='Continuous weathered ground at West Gate and South Cross';
 const sections=[];
 for(const p of shapes){
  const n=p.family===0?76:42,m=13,dz=p.family===0?.048:.072;
  const sample=(i,j)=>{
   const t=i/n,u=j/m,[x,z]=plan(p,t,u),y=floorY(x,z);
   return {x,y,z,u,t};
  };
  const cells=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>sample(i,j)));
  const used=[],pos=[],uv=[];
  let rejected=0,minimumSide=Infinity;
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const q=[cells[i][j],cells[i+1][j],cells[i+1][j+1],cells[i][j+1]],h=q.map(v=>v.y);
   if(h.some(y=>y===null||y<-.108||y>.210)||Math.max(...h)-Math.min(...h)>.082){rejected++;continue;}
   for(const k of ([0,1,2,0,2,3])){
    const {x,y,z,t,u}=q[k];pos.push(x,y+dz,z);uv.push(u,t);
    minimumSide=Math.min(minimumSide,p.family===0?Math.abs(z):Math.abs(x+62.02));
   }
   if(i%6===3&&j%4===2)used.push([q[0].x,q[0].y,q[0].z]);
  }
  if(pos.length/18<n*m*.53||used.length<8)throw Error('Missing surveyed shoulder '+p.name);
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3))
   .setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.computeVertexNormals();
  const mesh=new T.Mesh(g,material(p));mesh.name=p.name;mesh.receiveShadow=true;mesh.renderOrder=6;root.add(mesh);
  sections.push({name:p.name,family:p.family,side:p.side,length:p.end-p.start,sourceSamples:used,cells:pos.length/18,rejected,maximumVisualLift:dz,minimumSide});
 }
 scene.add(root);
 return {sections,sourceFloorUnchanged:true,sourceCollisionUnchanged:true,addedBlockingShapes:false};
}
