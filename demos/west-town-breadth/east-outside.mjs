import {rebuildEastTransition} from './east-transitions.mjs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {map,groundY,terrain,verge} from '../east-gate-verge/terrain.mjs';
const CUT=-3;
const toWorld=(x,z)=>[-z,x];

// Keep only the part east of the verified West donor limit. Strip every
// new vertex on the other side mathematically, not with alpha/clipping.
// This does not duplicate W0a's standalone gate or import a game map.
function crop(obj,lift){
 const g=obj.geometry,p=g.attributes.position,c=g.attributes.color,normal=g.attributes.normal;
 const idx=g.index;
 const positions=[],colors=[],normals=[],indices=[],keys=new Map();
 const read=i=>({key:'p'+i,p:new T.Vector3().fromBufferAttribute(p,i),c:new T.Vector3().fromBufferAttribute(c,i),n:new T.Vector3().fromBufferAttribute(normal,i)});
 const cross=(a,b)=>{
  const d=(CUT-a.p.z)/(b.p.z-a.p.z);
  const pp=a.p.clone().lerp(b.p,d);pp.z=CUT;
  return {key:a.key<b.key?a.key+'-'+b.key:b.key+'-'+a.key,p:pp,c:a.c.clone().lerp(b.c,d),n:a.n.clone().lerp(b.n,d).normalize()};
 };
 const add=({key,p,c,n})=>{
  if(keys.has(key))return keys.get(key);
  const i=positions.length/3;
  const y=lift(-p.z,p.x);
  positions.push(p.x,p.y+y,p.z);colors.push(...c.toArray());normals.push(...n.toArray());
  keys.set(key,i);return i;
 };
 for(let i=0;i<idx.count;i+=3){
  const tri=[read(idx.getX(i)),read(idx.getX(i+1)),read(idx.getX(i+2))],poly=[];
  for(let j=0;j<3;j++){
   const a=tri[j],b=tri[(j+1)%3],x=a.p.z<=CUT,y=b.p.z<=CUT;
   if(x)poly.push(a);
   if(x!==y)poly.push(cross(a,b));
  }
  if(poly.length>=3){
   const f=poly.map(add);
   for(let k=2;k<f.length;k++)indices.push(f[0],f[k-1],f[k]);
  }
 }
 const v=new T.BufferGeometry();
 v.setAttribute('position',new T.Float32BufferAttribute(positions,3));v.setAttribute('color',new T.Float32BufferAttribute(colors,3));v.setAttribute('normal',new T.Float32BufferAttribute(normals,3));v.setIndex(indices);
 const m=new T.Mesh(v,obj.material);m.receiveShadow=true;g.dispose();return m;
}
function joinMaterial(material,transition=false){
 const original=material.onBeforeCompile.bind(material);
 material.customProgramCacheKey=()=> transition?'w0a-east-outside-transition-v2':'w0a-east-outside-integrated-road-v1';
 material.onBeforeCompile=(s,r)=>{
  original(s,r);
  s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   // vGrain is the exact shared donor's world position. Ease the
   // West limestone into the original iron-road recipe at wheel height.
   {
    vec2 e=vGrain.xz;
    float across=abs(e.y),he=mix(3.38,5.85,smoothstep(3.,10.9,e.x));
    float apron=(1.-smoothstep(4.4,11.8,e.x))*(1.-smoothstep(he-.22,he+.22,across));
    vec2 tile=(e+vec2(.022*sin(e.y*12.4),.026*sin(e.x*17.5)))/vec2(.51,.37);
    tile.x+=.47*mod(floor(tile.y),2.);
    vec2 t=fract(tile);t=min(t,1.-t)*vec2(.51,.37);
    float fe=max(length(dFdx(e)),length(dFdy(e)));
    float joint=smoothstep(.012,.037+min(.027,fe*.30),min(t.x,t.y));
    float vein=noiseG(vec3(e*.71,1.4));
    float groutTint=noiseG(vec3(floor(tile)*1.87,6.6));
    vec3 flint=mix(vec3(.138,.121,.098),vec3(.345,.291,.223),groutTint)*(.84+.26*vein);
    flint=mix(flint*.57,flint,joint);
    float outsideEdge=(1.-smoothstep(3.25,15.4,e.x))*smoothstep(he+.07,he+.64,across);
    vec3 lawn=vec3(.191,.285,.112)*(.83+.26*vein);
    diffuseColor.rgb=mix(diffuseColor.rgb,lawn,outsideEdge);
    diffuseColor.rgb=mix(diffuseColor.rgb,flint,apron);
    ${transition?`
    // Stretch staggered limestone channels into the local gravel road.
    // No texture atlas or change to the source terrain height or triangles.
    float spread=noiseG(vec3(e.x*.34,e.y*.71,6.19));
    float grit=noiseG(vec3(e.x*18.0,e.y*21.0,1.37));
    float grain=noiseG(vec3(e.x*43.0,e.y*52.0,3.03));
    float winding=e.y+.15*sin(e.x*.41)+.12*sin(e.x*.108);
    float wheel=exp(-pow((abs(winding)-1.72)*1.16,2.0));
    float breakAfter=(1.-smoothstep(13.,26.,e.x+3.8*spread));
    float ribbons=1.-smoothstep(.037,.083+fe*.46,abs(t.y-vec2(.51,.37).y*.31));
    vec3 clay=mix(vec3(.16,.128,.088),vec3(.275,.236,.17),spread);
    vec3 road=clay*(.79+.37*grit+.18*grain-.11*wheel);
    road=mix(road,flint,breakAfter*(.58+.22*ribbons)*(1.-smoothstep(5.20,6.16,across)));
    float shoulder=(1.-smoothstep(17.,29.,e.x))*smoothstep(5.85,6.72,across+.14*(spread-.5));
    float green=noiseG(vec3(e.x*.59,e.y*.94,2.1));
    vec3 grass=mix(vec3(.14,.155,.090),vec3(.32,.28,.17),green)*(.84+.31*grit);
    diffuseColor.rgb=mix(diffuseColor.rgb,grass,.77*shoulder);
    float swept=1.-smoothstep(6.02,6.59,across+.13*sin(e.x*.89)+.16*(spread-.5));
    diffuseColor.rgb=mix(diffuseColor.rgb,road,swept*smoothstep(3.0,6.6,e.x)*(1.-smoothstep(42.,67.,e.x)));
    ` : ''}

   }
   #include <roughnessmap_fragment>
  `);
 };
 return material;
}
export async function stageEastOutside({scene,floorY,transition=false}){
 const centre=[];
 for(const z of [-5.8,-3,0,3,5.8]){
  const y=floorY(2.91,z);if(y===null||y<-.05||y>.19)throw Error('West join lacks measured floor at z '+z);
  centre.push({z,y});
 }
 const dock=centre[2].y;
 const lift=(x,z)=>(dock+.014)*(1-T.MathUtils.smoothstep(x,3,12));
 const group=new T.Group();group.name='W0a East outdoor art continuation east of x=3';group.rotation.y=-Math.PI/2;
 const ground=crop(terrain(),lift);joinMaterial(ground.material,transition);ground.name='Clipped existing East road terrain';
 const edging=crop(verge(),lift);edging.name='Clipped existing East verge';
 group.add(ground,edging);scene.add(group);group.updateMatrixWorld(true);
 const path=new URL('../../public/assets/wildshard-art/',import.meta.url);
 const loader=new GLTFLoader(),cache=new Map(),propProof=[];
 const original=[
  [-19,-37,1.18,-1,'wsc-prop-046-conifer-tree-far'],[20.3,-37,1.18,1,'wsc-prop-046-conifer-tree-far'],
  [-18,-60,1.36,-1,'wsc-prop-046-conifer-tree-far'],[19.3,-60,1.36,1,'wsc-prop-046-conifer-tree-far'],
  [-25,-72,1.65,-1,'wsc-prop-046-conifer-tree-far'],[26.3,-72,1.65,1,'wsc-prop-046-conifer-tree-far'],
  [-18,-26,1.05,-.17,'wsc-prop-054-yard-shed'],[18,-33,1.05,.17,'wsc-prop-054-yard-shed'],
  [-24,-46,1.26,.23,'wsc-prop-057-foundry-furnace'],[24,-53,1.26,-.23,'wsc-prop-057-foundry-furnace'],
 ];
 const isTree=/tree-far/;
 for(const [x,z,scale,turn,id] of original){
  if(!cache.has(id))cache.set(id,loader.loadAsync(new URL(id+'.glb',path).toString()).then(r=>r.scene));
  const o=(await cache.get(id)).clone(true), tree=isTree.test(id);
  o.position.set(x,groundY(x,z)+(tree?0:-.08)+lift(...toWorld(x,z)),z);o.scale.setScalar(scale);o.rotation.y=tree?turn*z*.37:turn;
  o.traverse(n=>{if(n.isMesh){n.castShadow=false;n.receiveShadow=true;}});
  group.add(o);group.updateMatrixWorld(true);const box=new T.Box3().setFromObject(o);
  if(box.min.x<3||!(box.max.z< -6.25||box.min.z>6.25))throw Error('East context asset entered the road');
  propProof.push({id,centreXZ:toWorld(x,z),bbox:[box.min.toArray(),box.max.toArray()]});
 }
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),p=new T.Vector3();
 const floorEast=(x,z)=>{
  ray.set(p.set(x,.65,z),down);ray.far=1.2;
  return ray.intersectObject(ground,false)[0]?.point.y??null;
 };
 const sample=(x,z)=>{
  ray.set(p.set(x,11,z),down);ray.far=14;
  return ray.intersectObject(ground,false)[0]?.point.y??null;
 };
 const rebuiltTransition=transition?rebuildEastTransition({scene,sample,sourceFloor:floorY,eastFloor:floorEast}):null;
 const outer=[];
 for(let x=3.02;x<=98;x+=1.98)for(const z of [-5.8,-3,0,3,5.8]){
  const y=floorEast(x,z);if(y===null||y<-.041||y>.11)throw Error('Original East road datum drift at '+x+' '+z);
  outer.push(y);
 }
 const edge=centre.map(v=>({...v,east:floorEast(3.004,v.z)}));
 if(edge.some(v=>v.east===null||Math.abs(v.east-v.y)>.08))throw Error('The visual join has a large vertical mismatch');
 return {floorEast,sampleEast:sample,groundEdge:map.depthFar*-1,receipt:{westLimit:3,roadWidth:12.5,noDuplicateGate:true,artOnly:true,westEdge:edge,eastRoadGroundProbes:outer.length,eastRoadRange:[Math.min(...outer),Math.max(...outer)],terrainTriangles:ground.geometry.index.count/3,vergeTriangles:edging.geometry.index.count/3,trackedProps:propProof,rebuiltTransition}};
}
