import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';

const V=(x,y,z)=>new T.Vector3(x,y,z);
const C=x=>new T.Color(x);
const {lerp}=T.MathUtils;
const r=n=>{const x=Math.sin(n*31.81+2.91)*36988.171;return x-Math.floor(x);};
const round=x=>+x.toFixed(3);
const levels=[[-51,23,6.7,5.6],[-26,31.5,10.2,8.1],[9,28.2,5.3,5.4],[32,35.5,7.6,6.2]];

// The waterkeepers' ledges follow the irregular cliff. Every arch and brace
// takes its bearing from the rendered rock, not a fixed plane in front of it.
export function buildCliffCistern({scene}){
 const rock=scene.getObjectByName('Stratified rock and vegetated cap');
 if(!rock)throw Error('Cliff rock must exist before cistern works');
 rock.updateWorldMatrix(true,false);
 const near=new T.Raycaster(),dir=V(1,0,0),d=drafter(),anchors=[];
 const rockTone=C('#8e7d68'),archTone=C('#b09a79'),dark=C('#505449'),wet=C('#475957'),oak=C('#69482e');
 const hit=(y,z)=>{
  near.set(V(50,y,z),dir);const h=near.intersectObject(rock,false)[0];
  if(!h)throw Error('No rock bearing at '+[y,z]);
  return h.point.x;
 };
 const apertures=[];
 const root=new T.Group();root.name='Shardbreak Cistern · galleries and waterkeepers’ ledges';scene.add(root);
 const lightMaterial=new T.MeshStandardMaterial({color:'#ffb767',emissive:'#ff8d32',emissiveIntensity:1.6});
 const lampGeo=new T.SphereGeometry(.16,10,8);
 for(const [k,[z,y,width,rise]] of levels.entries()){
  const half=width/2, samples=[];
  for(let j=0;j<=8;j++)samples.push(hit(y,z+lerp(-half-1,half+1,j/8)));
  const front=Math.min(...samples)-2.80;
  for(let j=0;j<12;j++){
   const e=z+lerp(-half-1.65,half+1.65,j/11),back=hit(y,e)+.38;
   const depth=back-front;
   d.box('limestone',depth,.51,.88,front+depth/2,y-.21+.033*r(j+k*15),e,rockTone.clone().multiplyScalar(.89+.19*r(j*2+k)));
   if(j%3===0||j===11){
    const toe=hit(y-2.85,e)+.31;
    d.bar('limestone',[front+.46,y-.40,e],[toe,y-2.85,e],.6,.71,archTone);
    anchors.push([round(toe),round(y-2.85),round(e)]);
    d.box('iron',.12,.91,.12,front+.29,y+.52,e,dark);
   }
  }
  d.bar('iron',[front+.29,y+.97,z-half-1.65],[front+.29,y+.97,z+half+1.65],.085,.097,dark);
  d.bar('iron',[front+.29,y+.54,z-half-1.65],[front+.29,y+.54,z+half+1.65],.06,.073,dark);
  // Arch ring has a shallow outside face and individually keyed stone blocks.
  const face=front+1.05,spring=y+(k===1?2.66:1.88);
  let limit=0;
  for(let iz=0;iz<=5;iz++)for(let iy=0;iy<=7;iy++){
   const dz=lerp(-half,half,iz/5),ty=lerp(y,spring+.66*rise,iy/7);
   limit=Math.max(limit,hit(ty,z+dz));
  }
  const recess=limit+1.48;
  apertures.push([z,y,half,spring,.66*rise,recess+.04]);
  for(const sign of [-1,1]){
   const edge=z+sign*half;
   for(let j=0;j<4;j++)d.box('limestone',1.35,.49,.68,face,spring-.25-j*.51,edge,archTone.clone().multiplyScalar(.86+.19*r(k*8+j+sign*29)));
   const lamp=new T.Mesh(lampGeo,lightMaterial);lamp.position.set(face-.81,y+1.75,edge+sign*.48);root.add(lamp);
   d.box('iron',.26,.16,.46,face-.78,y+1.49,edge+sign*.48,dark);
  }
  for(let j=0;j<23;j++){
   const a0=Math.PI*(j+.042)/23,a1=Math.PI*(j+.958)/23;
   const ps=[];
   for(const back of [false,true]){
    for(const [a,o] of [[a0,0],[a1,0],[a1,.52],[a0,.52]]){
     const zy=spring+(rise*.66+o)*Math.sin(a),zz=z+(half+o)*Math.cos(a);
     const x=back?(o?hit(zy,zz)+.31:recess):Math.min(face-.53,hit(zy,zz)-.14);
     ps.push(x,zy,zz);
    }
   }
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(ps,3)).setIndex([0,1,2,0,2,3,4,6,5,4,7,6,0,4,5,0,5,1,3,2,6,3,6,7,0,3,7,0,7,4,1,5,6,1,6,2]);
   const ix=g.index.array;for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+1]]=[ix[i+1],ix[i]];g.computeVertexNormals();d.add('limestone',g,archTone.clone().multiplyScalar(j===11?1.12:.85+.23*r(j+k*37)),null,.065,j+k*29);
  }
  const tunnel=new T.Shape();tunnel.moveTo(z-half,y);tunnel.lineTo(z+half,y);
  tunnel.lineTo(z+half,spring);
  for(let j=0;j<=30;j++){const a=j/30*Math.PI;tunnel.lineTo(z+half*Math.cos(a),spring+.66*rise*Math.sin(a));}
  tunnel.closePath();
  // Dark inset masonry, not a claimed playable hole cut into the land.
  const b=new T.Mesh(new T.ShapeGeometry(tunnel),new T.MeshStandardMaterial({color:'#292923',roughness:1,side:T.DoubleSide}));
  b.geometry.rotateY(-Math.PI/2);b.position.x=recess;root.add(b);
  for(let j=1;j<8;j++){
   if(k===1&&j>=3&&j<=5)continue;
   const ez=z+lerp(-half*.88,half*.88,j/8),inside=(ez-z)/half,ey=spring+.66*rise*Math.sqrt(1-inside*inside)-.17;
   d.bar('oak',[face+.53,y+.23,ez],[face+.53,ey,ez],.11,.14,oak);
  }
  d.bar('oak',[face+.49,y+1.12,z-half+.16],[face+.49,y+1.12,z+half-.16],.21,.14,oak);
  // Braced continuation into the face and drainless abutment under each wall.
  for(const sy of [y+1.5,spring+.66*rise-.2]){
   const back=hit(sy,z)+.5;
   d.bar('limestone',[face+.38,sy,z],[back,sy,z],.57,.73,wet);
   anchors.push([round(back),round(sy),round(z)]);
  }
 }
 // Spillways: thin water over the true rock profile, with carved head races
 // and weathered stone beside it. No separate transparent sheets to sort.
 const streams=[];
 for(const [k,z0] of [-38.1,20.9].entries()){
  const hi=k===0?32.4:36.9,lo=.24,cells=64,verts=[],uv=[],indices=[],wetEdges=[];
  const center=y=>z0+.31*Math.sin(y*.45)+.21*Math.sin(y*.87+k);
  for(let j=0;j<=cells;j++){
   const u=j/cells,y=lerp(hi,lo,u),z=center(y),wx=lerp(.65,1.04,u);
   for(let i=0;i<=6;i++){
    const v=i/6,zz=z+wx*(v-.5),x=hit(y,zz)-.105-.15*Math.sin(Math.PI*v);
    verts.push(x,y,zz);uv.push(v,y*.27);
    if(i&&j){const a=j*7+i,b=a-7;indices.push(a-1,b-1,a,b-1,b,a);}
   }
   if(j%8===0)wetEdges.push([hit(y,z),y,z]);
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3))
   .setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(indices);
  g.computeVertexNormals();
  const m=new T.MeshStandardMaterial({color:'#85a799',roughness:.31,metalness:.14,side:T.DoubleSide});
  m.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec2 field;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfield = uv;');
   shader.fragmentShader='varying vec2 field;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float v=field.x,u=field.y;
    float rain=.45+.28*cos(v*45.+u*.49)+.15*sin(v*79.-u*2.);
    float fres=smoothstep(.08,.42,abs(v-.50));
    diffuseColor.rgb*=.58+.49*rain+.46*fres;
   `);
  };
  m.customProgramCacheKey=()=> 'wildshard-shardbreak-spillways-v1';
  const strip=new T.Mesh(g,m);strip.name='Cliff spillway '+(k+1);root.add(strip);
  for(let j=1;j<wetEdges.length;j++){
   const a=wetEdges[j-1],b=wetEdges[j];
   for(const side of [-1,1]){
    const v=[a[0]+.22,a[1],a[2]+side*.78],w=[b[0]+.24,b[1],b[2]+side*.82];
    d.bar('limestone',v,w,.36,.61,wet.clone().multiplyScalar(.78+r(j+k*11)*.23));
   }
  }
  const x0=hit(hi,z0),x1=x0-1.72;
  d.box('limestone',1.88,.25,1.41,(x0+x1)/2,hi-.24,z0,archTone);
  for(const side of [-1,1])d.box('limestone',1.88,.46,.24,(x0+x1)/2,hi-.06,z0+.59*side,archTone);
  streams.push({z: z0,drop:round(hi-lo),samples:g.attributes.position.count});
 }
 const original=rock.material,m=original.clone();
 m.customProgramCacheKey=()=> 'shardbreak-cut-galleries-v1';
 const holes=apertures.map(([z,y,half,spring,rise,back])=>`{
  vec3 p=basinCliffP;
  float across=abs(p.z-(${z.toFixed(4)}))/${half.toFixed(4)};
  float cap=${spring.toFixed(4)}+${rise.toFixed(4)}*sqrt(max(0.,1.-across*across));
  if(across<.995&&p.x<${back.toFixed(4)}&&p.y>${y.toFixed(4)}-.040&&p.y<cap)discard;
 }`).join('\n');
 m.onBeforeCompile=(shader,renderer)=>{
  original.onBeforeCompile(shader,renderer);
  shader.fragmentShader=shader.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n'+holes);
  shader.fragmentShader=shader.fragmentShader.replace('float veins=smoothstep(.047,.15,abs(fract(layer*.70+.11*co)-.51));',
   'float veins=smoothstep(.046,.24,abs(fract((layer+.38*bcN(q*.74))*.36+.28*co)-.51));');
  shader.fragmentShader=shader.fragmentShader.replace('diffuseColor.rgb*=.74+.31*co+.16*rock+.12*grain+.16*veins;',
   'diffuseColor.rgb*=.66+.19*co+.18*rock+.24*grain+.09*veins; diffuseColor.rgb*=mix(vec3(.89,.96,1.08),vec3(1.07,1.01,.91),bcN(q*.17));');
 };
 rock.material=m;
 d.attach(root);for(const mesh of root.children)mesh.castShadow=false;
 return {galleries:levels.length,piers:anchors.length,anchors,streams,meshes:root.children.length,apertures,sceneOnly:true};
}
