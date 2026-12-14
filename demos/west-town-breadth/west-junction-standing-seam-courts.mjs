import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const setups=[[9.3,5.4],[8.65,5.9]];
const roofColors=['#597770','#64877a','#7b927a','#776c54','#9c896a'].map(C);
const R=(a,b)=>{const k=Math.sin(a*63.831+b*118.353+3.2)*43818.271;return k-Math.floor(k);};
function metalWeather(tag){
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:tag==='skin'?.25:.36,roughness:.74});
 m.customProgramCacheKey=()=> 'west-pressure-roofs-aged-copper-'+tag;
 m.onBeforeCompile=s=>{
  const v='varying vec3 roofWeather;\n';
  s.vertexShader=v+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n roofWeather=(modelMatrix*vec4(transformed,1.0)).xyz;');
  s.fragmentShader=v+`
  float rwh(vec2 p){vec3 q=fract(p.yxx*vec3(.1291,.1141,.1097));q+=dot(q,q.zxy+17.4);return fract((q.x+q.y)*q.z);}
  float rwn(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(rwh(i),rwh(i+vec2(1,0)),u.x),mix(rwh(i+vec2(0,1)),rwh(i+vec2(1,1)),u.x),u.y);}
  `+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    {
     vec3 w=roofWeather;
     vec2 p=w.xz;
     float washes=rwn(p*vec2(.54,.73)),flow=rwn(p*vec2(4.5,.64)),inf=rwn(p*vec2(16.1,20.7));
     float blot=smoothstep(.36,.75,.49*washes+.32*flow+.19*inf);
     float lime=smoothstep(.54,.91,rwn(p*vec2(.38,.51))*washes+.22*flow);
     vec3 bronze=mix(vec3(.143,.115,.069),vec3(.274,.194,.103),flow*.77+.15*inf);
     vec3 oxide=mix(vec3(.073,.126,.117),vec3(.167,.229,.179),washes*.72+.23*flow);
     diffuseColor.rgb=mix(oxide,bronze,blot*.75+.13*lime);
     float grain=1.-smoothstep(.020,.113,max(length(dFdx(p)),length(dFdy(p))));
     diffuseColor.rgb*=.87+.21*flow+.13*grain*inf;
     roughnessFactor=.68+.23*blot+.06*inf;
    }`);
 };
 return m;
}
function combine(g,c,out){
 const geom=g.index?g.toNonIndexed():g;geom.deleteAttribute('uv');
 const n=geom.attributes.position.count,p=new Float32Array(n*3);
 for(let i=0;i<n;i++)p.set(c.toArray(),i*3);
 geom.setAttribute('color',new T.Float32BufferAttribute(p,3));out.push(geom);
}
function sheet(w,d,place,id){
 const N=52,M=26,p=[],col=[],idx=[];
 for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
  const x=-1+2*i/N,t=-1+2*j/M;
  const point=place(x,t,2);
  const c=roofColors[(id+i%3+1)%roofColors.length].clone().multiplyScalar(.90+.14*R(i,j));
  p.push(...point.toArray());col.push(c.r,c.g,c.b);
  if(i&&j){
   const a=j*(N+1)+i,b=a-1,c=a-N-1,e=c-1;
   idx.push(a,b,c,b,e,c);
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
  .setAttribute('color',new T.Float32BufferAttribute(col,3)).setIndex(idx);
 g.computeVertexNormals();g.computeBoundingSphere();return g;
}
export function restoreWestJunctionStandingSeams(scene,base,yards){
 const native=base.getObjectByName('WIP_precinct_ground'),source=native?.geometry;
 const oldRoot=scene.getObjectByName('West Junction · tandem pressure and filtration courts');
 const tile=oldRoot?.getObjectByName('Rebuilt block tile');
 if(!source||!tile?.isMesh||yards?.length!==2)throw Error('Expected both qualified pressure yard roofs and the native ground');
 const original=tile.geometry,visible=tile.visible,parent=tile.parent,root=new T.Group();
 root.name='West Junction · paired weathered standing-seam copper courts';
 const bent=[],trims=[],skins=[];let standing=0,metalArea=0;
 for(const [k,seat] of yards.entries()){
  const [cx,cy,cz]=seat.center,[w,d]=setups[k];
  if(!seat.centralBridgeCorridorUnchanged||seat.nativeFootings!==35)throw Error('Original valve shelter clearance missing');
  const roof=(u,v)=>2.87+(k?.50:.72)*Math.pow(1-Math.abs(v),.79)+.14*Math.cos(u*2.35+k)-.079*u*u;
  const at=(u,v,dy=2)=>V(cx+w*.526*u,cy+roof(u,v)+.016+dy*.028+.015*Math.sin(u*20+v*9)*Math.sin(v*Math.PI),cz+d*.532*v);
  const skin=new T.Mesh(sheet(w,d,at,k),metalWeather('skin'));skin.name=k?'Continuous filtering court cover':'Continuous valve court cover';
  skin.castShadow=true;skin.receiveShadow=true;root.add(skin);skins.push(skin);
  for(let j=0;j<19;j++){
   const u=-.96+1.92*j/18;
   for(const s of [-1,1]){
    const path=new T.CatmullRomCurve3(Array.from({length:13},(_,i)=>at(u,s*i/12,2.74)));
    combine(new T.TubeGeometry(path,18,.0215,5,false),roofColors[(k+j)%roofColors.length],bent);standing++;
   }
  }
  for(const v of [-1,0,1]){
   const path=new T.CatmullRomCurve3(Array.from({length:17},(_,i)=>at(-1.013+2.026*i/16,v,2.43)));
   combine(new T.TubeGeometry(path,22,v===0?.042:.047,7,false),roofColors[3],trims);
  }
  for(const j of [-1,1]){
   const path=new T.CatmullRomCurve3(Array.from({length:17},(_,i)=>at(j,-1+2*i/16,2.3)));
   combine(new T.TubeGeometry(path,24,.042,7,false),roofColors[4],trims);
  }
  metalArea+=w*d*1.052*1.064;
 }
 for(const [a,name] of [[bent,'Raised solder seams'],[trims,'Continuous ridge caps and eaves']]){
  const g=mergeGeometries(a),m=new T.Mesh(g,metalWeather('trim'));
  m.name=name;m.castShadow=true;m.receiveShadow=true;root.add(m);
 }
 scene.add(root);
 function toggle(on){
  if(tile.geometry!==original||tile.parent!==parent||native.geometry!==source)throw Error('Existing yard support or native ground changed');
  root.visible=!!on;
  tile.visible=on?false:visible;
 }
 toggle(true);
 return {root,toggle,receipt:{originalTimberSeatFramesRetained:true,originalPipesAndWalkwaysRetained:true,
  continuousCopperRoofs:skins.length,standingSeams:standing,metalSurfaceArea:+metalArea.toFixed(2),
  originalRoofAsReferenceRetained:true,newDraws:skins.length+2,addedColliders:0}};
}
