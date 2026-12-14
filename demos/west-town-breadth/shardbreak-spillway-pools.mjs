import * as T from 'three';
const V=(...p)=>new T.Vector3(...p);
const wet={
 north:{x:91.45,z:-40.92,halfX:7.7,halfZ:6.58,level:1.577,fall:1,seed:.78},
 south:{x:96.42,z:18.96,halfX:7.48,halfZ:5.73,level:.358,fall:2,seed:2.88}
};
const vertex=`
 attribute float basinDepth;
 attribute vec2 basinField;
 varying float vPoolDepth;
 varying vec3 vPoolPoint;
 varying vec2 vPoolField;
 void main(){
  vPoolDepth=basinDepth;
  vPoolPoint=(modelMatrix*vec4(position,1.)).xyz;
  vPoolField=basinField;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }
`;
const fragment=`
 uniform float poolClock;
 varying float vPoolDepth;
 varying vec3 vPoolPoint;
 varying vec2 vPoolField;
 float pwH(vec2 p){vec3 s=fract(p.xyx*vec3(.12631,.10931,.10311));s+=dot(s,s.yzx+17.12);return fract((s.x+s.y)*s.z);}
 float pwN(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(pwH(i),pwH(i+vec2(1.,0.)),q.x),mix(pwH(i+vec2(0.,1.)),pwH(i+vec2(1.,1.)),q.x),q.y);}
 void main(){
  vec2 xz=vPoolPoint.xz;
  float q=length(vPoolField),ed=1.-smoothstep(.78,.995,q);
  float depth=vPoolDepth-.028+.039*pwN(xz*2.6);
  if(depth<.001||ed<.015)discard;
  float s=poolClock*.53;
  float swell=pwN(xz*1.12+vec2(s*.45,-s*.18)),current=sin(xz.x*5.6+xz.y*2.1+s*2.0+.94*swell);
  float second=sin(-xz.x*2.34+xz.y*6.1+s*2.44+.81*swell);
  float wave=sin(xz.x*1.28-xz.y*1.56+s*1.71)+.45*current+.19*second;
  vec3 n=normalize(vec3(.036*current+.017*wave,1.,.039*second+.018*wave));
  vec3 v=normalize(cameraPosition-vPoolPoint);
  float fr=pow(1.-clamp(dot(v,n),0.,1.),4.8);
  vec3 top=vec3(.348,.468,.531),shadow=vec3(.083,.157,.121),shallow=vec3(.267,.344,.245),blue=vec3(.118,.244,.215);
  vec3 c=mix(shallow,blue,smoothstep(.05,.79,depth));
  vec3 fakeEnv=mix(shadow,top,smoothstep(.22,.72,pwN(xz*.22+vec2(v.x*2.3,v.z*2.8))));
  vec3 refl=reflect(-normalize(vec3(-.71,.51,.28)),n);
  float glint=pow(max(dot(refl,v),0.),86.)*(.62+.38*swell);
  float ribbon=smoothstep(.88,.98,.47+.13*wave+.38*swell)*smoothstep(.04,.17,depth);
  vec3 color=mix(c,fakeEnv,.28+.54*fr)+vec3(.87,.68,.45)*glint*.32;
  color=mix(color,vec3(.512,.659,.592),ribbon*.11);
  float shore=smoothstep(.012,.115,depth),alpha=ed*shore*(.68+.21*fr);
  gl_FragColor=vec4(color,alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`;
// Strictly scenic level pools; their outlines are evaluated against the original
// East triangle mesh. No replacement terrain, fake flying puddles or shore colliders.
export function stageShardbreakSpillwayPools(scene,sampleEast){
 const donor=scene.getObjectByName('Clipped existing East road terrain');
 const cistern=scene.getObjectByName('Shardbreak Cistern · galleries and waterkeepers’ ledges');
 if(!donor?.isMesh||!cistern?.isGroup||typeof sampleEast!=='function')throw Error('Both signed East landscape and cliff spillways required');
 cistern.updateWorldMatrix(true,true);
 const original=donor.geometry,clock={value:0},root=new T.Group(),basins=[];
 root.name='Two level pools below actual Shardbreak falls';
 const mat=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms:{poolClock:clock},
  depthWrite:false,transparent:true,side:T.DoubleSide});
 let checks=0;
 for(const [name,f] of Object.entries(wet)){
  const stream=cistern.getObjectByName('Cliff spillway '+f.fall),attr=stream?.geometry?.attributes.position;
  if(!attr||attr.count!==455)throw Error('Invalid original mapped spillway');
  const foot=V().fromBufferAttribute(attr,451).applyMatrix4(stream.matrixWorld);
  if(Math.hypot(foot.x-f.x,foot.z-f.z)>7)throw Error('Original spillway does not bear into pool');
  const step=34,posa=[],field=[],dep=[],index=[];
  let minRoad=Infinity,cover=0,lowest=Infinity,highest=-Infinity;
  for(let i=0;i<=step;i++)for(let j=0;j<=step;j++){
   const u=i/step*2-1,w=j/step*2-1;
   const q=Math.hypot(u,w);
   const shift=.17*Math.sin(u*5.6+f.seed)+.096*Math.sin(u*10.2+f.seed*.72);
   const x=f.x+u*f.halfX,z=f.z+(w+shift*(1-.5*w*w))*f.halfZ;
   const y=sampleEast(x,z);checks++;
   if(!Number.isFinite(y))throw Error('Missing signed original ground under spill basin at '+[x,z]);
   const depth=f.level-y;
   if(q<=.90&&depth>.085){
    cover++;
    lowest=Math.min(lowest,y);highest=Math.max(highest,y);
    minRoad=Math.min(minRoad,Math.abs(z-.43));
   }
   posa.push(x,f.level,z);field.push(u,w);dep.push(depth);
   if(i&&j){
    const k=i*(step+1)+j,k0=k-step-1;
    index.push(k0-1,k-1,k,k0-1,k,k0);
   }
  }
  if(cover<168||minRoad<12.2||highest-lowest>.99)throw Error('Spill basin original elev/road constraint '+[name,cover,minRoad,highest,lowest]);
  const geo=new T.BufferGeometry().setIndex(index).setAttribute('position',new T.Float32BufferAttribute(posa,3)).
   setAttribute('basinField',new T.Float32BufferAttribute(field,2)).setAttribute('basinDepth',new T.Float32BufferAttribute(dep,1));
  geo.computeBoundingSphere();
  const water=new T.Mesh(geo,mat);water.name='Signed '+name+' spillway receiving pool';water.renderOrder=1;root.add(water);
  basins.push({name,level:f.level,foot:foot.toArray().map(v=>+v.toFixed(3)),retainedWetSamples:cover,
   signedRoadReserve:+minRoad.toFixed(3),sourceElevation:[+lowest.toFixed(3),+highest.toFixed(3)],visibleWetAreaApproxM2:+(cover/step**2*(f.halfX*4*f.halfZ)).toFixed(1)});
 }
 scene.add(root);
 function toggle(on){if(original!==donor.geometry)throw Error('Spillway pools need original donor topography');root.visible=!!on;}
 return {toggle,time(t){if(Number.isFinite(t))clock.value=t;},receipt:{basins,nativeFloorSamples:checks,nativeRiverGeometryChanged:false,virtualSkyResponse:true,
  physicalDrainageSimulation:false,collidersChanged:0,drawCalls:2}};
}
