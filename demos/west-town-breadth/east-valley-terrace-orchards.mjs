import * as T from 'three';
const V=(...a)=>new T.Vector3(...a), C=x=>new T.Color(x), tau=Math.PI*2;
const R=(a,b)=>{const x=Math.sin(a*124.987+b*27.299+.219)*35241.723;return x-Math.floor(x);};
const sites=[
 // The central view to the road, flume and cliff doors stays clear. The
 // orchard drifts occupy only the rolling olive land beyond the workyards.
 {x:35,z:-37,a:12,b:7,c:13}, {x:54,z:-48,a:15,b:9,c:17},
 {x:75,z:-37,a:12,b:7,c:14}, {x:31,z:39,a:11,b:7,c:11},
 {x:53,z:42,a:14,b:8,c:16}, {x:74,z:48,a:13,b:8,c:15},
];
function builder(mask=null){
 const pos=[],paint=[],indices=[],uv=[];
 return {
  add(p,c,j,tex=null){const o=pos.length/3;pos.push(...p.flatMap(v=>v.toArray()));for(const col of c)paint.push(...col.toArray());indices.push(...j.map(i=>i+o));if(tex)uv.push(...tex.flat());},
  mesh(name,color){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3))
       .setAttribute('color',new T.Float32BufferAttribute(paint,3)).setIndex(indices);
   g.computeVertexNormals();g.computeBoundingSphere();if(mask){if(uv.length!==pos.length/3*2)throw Error("Incomplete compound-leaf UVs");g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));}
   const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.92,metalness:.02,color,...(mask?{map:mask,alphaTest:.245}:{} )}));
   m.name=name;m.receiveShadow=true;return m;
  },
  triangles(){return indices.length/3;}
 };
}
const ash=['#566b4d','#627956','#748c5d','#798357','#697955','#718065'].map(C);
const wood=['#534e3d','#605744','#695d48'].map(C);
const nut=['#6e7653','#7d7954','#637451','#597552'].map(C);
function limb(dst,a,b,w,z,c){
 const d=b.clone().sub(a).normalize(), right=d.clone().cross(Math.abs(d.y)>.9?V(0,0,1):V(0,1,0)).normalize(),other=d.clone().cross(right).normalize();
 const points=[],colors=[],faces=[];
 for(let j=0;j<2;j++)for(let i=0;i<9;i++){
  const u=i*tau/9, rad=j?z:w;
  points.push((j?b:a).clone().addScaledVector(right,Math.cos(u)*rad).addScaledVector(other,Math.sin(u)*rad));
  colors.push(c.clone().multiplyScalar(.79+.24*R(i,7)));
  if(j){const k=(i+1)%9;faces.push(i,k,i+9,k,k+9,i+9);}
 }
 dst.add(points,colors,faces);
}
function compoundLeaves(){
 const n=128,d=new Uint8Array(n*n*4),shapes=[];
 // The paired lanceolate leaves alternate on an actual fine twig.
 // Each sheet is generated in place, not downloaded or an opaque square.
 for(let j=0;j<9;j++)for(const side of [-1,1]){
  const z=.16+j*.074,wx=(.78-.05*j)*(.49+.48*R(j,side));
  const x=.50+side*wx*.22, a=side*(.81+R(j,side+4)*.42);
  shapes.push([x,z,a,.155+.074*R(j,side+31),.054+.024*R(j,side+12)]);
 }
 for(let k=0;k<n*n;k++){
  const u=(k%n+.5)/n,v=(Math.floor(k/n)+.5)/n;
  let alpha=0, lit=.90;
  const stem=.50+.023*Math.sin(v*6.33);
  if(v>.076&&v<.93&&Math.abs(u-stem)<.009){alpha=210;lit=.91;}
  for(const [x,z,a,l,w] of shapes){
   const c=Math.cos(a),s=Math.sin(a),X=u-x,Y=v-z,A=(X*s+Y*c)/l,B=(X*c-Y*s)/w;
   const pattern=1.-(A*A+B*B/(.28+.65*Math.max(0,1.-Math.abs(A))));
   if(pattern<=0)continue;
   const a0=255*Math.min(1,pattern*9.7);
   if(a0>alpha){alpha=a0;lit=.94+.048*Math.sin(u*173+v*52)*Math.sin(v*74)+.13*Math.abs(A)+.12*R(k,4);}
  }
  d.set([Math.round(255*Math.min(1,lit)),Math.round(255*Math.min(1,lit*.96)),Math.round(255*Math.min(1,lit*.84)),alpha],k*4);
 }
 const tex=new T.DataTexture(d,n,n);tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=true;
 tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;return tex;
}
function spray(dst,head,yaw,wide,high,seed,tint){
 for(let i=0;i<11;i++){
  const a=yaw+i*tau/11+.42*(R(seed+i,54)-.5), tilt=.15+.75*R(i+seed,9);
  const lazy=V(Math.cos(a),tilt,Math.sin(a)).normalize();
  const center=head.clone().addScaledVector(lazy,(.10+.29*R(i,seed))*wide)
   .add(V(0,high*(.35*R(seed+i,11)-.20),0));
  const side=V(-Math.sin(a),.18*(R(seed+i,7)-.5),Math.cos(a)).normalize();
  const bend=V(0,.15+.11*R(seed+i,39),0), span=(.66+.47*R(seed+i,12))*wide;
  const width=(.49+.34*R(i+seed,13))*wide, p=[],uv=[],color=[];
  for(let j=0;j<3;j++){
   const q=j/2;
   for(const sign of [-1,1]){
    p.push(center.clone().addScaledVector(lazy,(q-.26)*span).addScaledVector(side,sign*(.44+.09*Math.sin(q*Math.PI))*width).addScaledVector(bend,Math.sin(q*Math.PI)));
    uv.push([sign===-1?0:1,q]);color.push(tint.clone().multiplyScalar(.82+.37*R(seed+i,j+103)+.11*q));
   }
  }
  dst.add(p,color,[0,1,2,1,3,2,2,3,4,3,5,4],uv);
 }
}
function orchardSoil(floor){
 const original=floor.material,replacement=original.clone(),active={value:1};
 replacement.customProgramCacheKey=()=>original.customProgramCacheKey()+'|verified-olive-talus-v1';
 const masks=sites.map(({x,z,a,b})=>`c=max(c,1.-smoothstep(.50,1.15,length((terrain-vec2(${x.toFixed(1)},${z.toFixed(1)}))/vec2(${a.toFixed(1)},${b.toFixed(1)}))+.30*(wad-.5)));`).join('\n');
 replacement.onBeforeCompile=function(shader,renderer){
  original.onBeforeCompile.call(original,shader,renderer);
  const needle='#include <metalnessmap_fragment>';
  if(!shader.fragmentShader.includes('varying vec3 vGrain;')||!shader.fragmentShader.includes(needle))
   throw Error('The exact East terrain map is required to blend the orchard soil');
  shader.uniforms.orchardSoil=active;
  shader.fragmentShader='uniform float orchardSoil;\n'+shader.fragmentShader.replace(needle,`
   if (orchardSoil>0.0) {
    vec2 terrain=vGrain.xz;
    float wad=noiseG(vec3(terrain*.26,14.)), detail=noiseG(vec3(terrain*1.51,28.));
    float c=0.;
    ${masks}
    c*=smoothstep(24.,30.,abs(terrain.y));
    float oldGrass=noiseG(vec3(terrain*.69,7.));
    vec3 soil=diffuseColor.rgb*mix(vec3(.65,.69,.56),vec3(.88,.98,.83),wad);
    vec3 grass=mix(soil,vec3(.141,.175,.091)*(.65+.52*detail),smoothstep(.27,.73,oldGrass)*.74);
    diffuseColor.rgb=mix(diffuseColor.rgb,grass,c*.87);
   }
   `+needle);
 };
 floor.material=replacement;
 return on=>{if(floor.material!==replacement)throw Error('Original East terrain material association changed');active.value=on?1:0;};
}
export function buildEastValleyTerraceOrchards(scene){
 const floor=scene.getObjectByName('Clipped existing East road terrain'),rock=scene.getObjectByName('Stratified rock and vegetated cap');
 if(!floor?.isMesh||!rock?.isMesh)throw Error('Native East land and cliff must precede orchard placement');
 const refs=[floor,rock].map(o=>[o,o.geometry]);
 scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(V(0,10,0),V(0,-1,0),0,12);
 const obstruction=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===floor||o===rock||o.isInstancedMesh)return;
  if(!/shed|fir|ironwood|smelter|furnace|works|drying|oak|barn|wall|bridge|shed/i.test(o.name+' '+o.parent?.name))return;
  const b=new T.Box3().setFromObject(o,true);
  if(b.min.x>20&&b.max.x<98&&Math.max(Math.abs(b.min.z),Math.abs(b.max.z))>19&&b.max.y>1.1)obstruction.push(b);
 });
 const heights=(x,z)=>{ray.ray.origin.set(x,10,z);return ray.intersectObject(floor,false)[0]?.point.y??null;};
 const leafArt=compoundLeaves(),b=builder(),f=builder(leafArt),pot=builder(leafArt),seen=[],keep=[];
 for(const [group,site] of sites.entries()){
  let n=0;
  for(let j=0;j<site.c*6&&n<site.c;j++){
   const seed=group*541+j,u=R(seed,1)*tau,k=Math.sqrt(R(seed,2));
   const x=site.x+Math.cos(u)*site.a*k,z=site.z+Math.sin(u)*site.b*k+Math.sin(u*3.)*1.4;
   if(x<22||x>87||Math.abs(z)<29||Math.abs(z)>58)continue;
   const height=2.5+2.95*R(seed,8)**1.24,spread=.83+.43*R(seed,11);
   if(seen.some(p=>Math.hypot(p[0]-x,p[2]-z)<2.45+.21*height))continue;
   if(obstruction.some(v=>x>v.min.x-1.6&&x<v.max.x+1.6&&z>v.min.z-1.6&&z<v.max.z+1.6))continue;
   const y=heights(x,z);if(y===null||y<-.4||y>5.8)continue;
   const yN=heights(x+.65,z),yS=heights(x,z+.65);
   if(yN===null||yS===null||Math.max(Math.abs(yN-y),Math.abs(yS-y))>.49)continue;
   const base=V(x,y-.056,z),crown=base.clone().add(V(.11+.23*R(seed,14),height*.70,.31*(R(seed,17)-.5)));
   const kink=base.clone().lerp(crown,.48).add(V(-.13,0,.10)),brk=wood[(seed+group)%wood.length].clone().multiplyScalar(.88+.22*R(seed,3));
   limb(b,base,kink,.16*height/3,.126*height/3,brk);limb(b,kink,crown,.126*height/3,.07*height/3,brk);
   const type=R(seed,23)>.66;
   const cols=type?nut:ash,c0=cols[(seed+group)%cols.length];
   const limbs=type?6:7;
   for(let i=0;i<limbs;i++){
    const a=i*tau/limbs+R(seed,15)*tau*.78,s=(.25+.47*R(i+seed,4))*height*spread;
    const here=kink.clone().lerp(crown,.27+.46*R(seed+i,13)),end=crown.clone().add(V(Math.cos(a)*s,height*(.24*R(i+seed,19)-.035),Math.sin(a)*s*.87));
    limb(b,here,end,.061,.023,brk);
    const fol=c0.clone().lerp(cols[(i+seed+2)%cols.length],.28).multiplyScalar(.85+.26*R(seed,i));
    spray(f,end,a,.43+.66*R(seed+i,7)+.21*spread,.33+.66*R(seed+i,8),seed+i*44,fol);
    if(i%3===0)spray(f,end.clone().lerp(crown,.56).add(V(.05,.48,.0)),a-.41,.50+.66*spread,.54,seed+i*73,fol);
   }
   spray(f,crown.clone().add(V(.02,.64,0)),.55, .54+spread*.74,.74,seed+89,c0);
   seen.push([x,y,z]);n++;
   if(j%2===0)for(let k=0;k<4;k++){
    const a=R(seed,k+31)*tau,dx=Math.cos(a)*(1+.71*R(seed,k+41)),dz=Math.sin(a)*(1+.71*R(seed,k+45));
    const hy=heights(x+dx,z+dz);if(hy===null)continue;
    spray(pot,V(x+dx,hy+.18,z+dz),a,.26+.28*R(seed,k+51),.31,seed+43*k,nut[(seed+k)%4]);
   }
  }
  if(n<8)throw Error('Sparse or obstructed East orchard terrace '+group+': '+n);
  keep.push(n);
 }
 const root=new T.Group();root.name='East Valley panorama · two flanks of broadleaf terraces';
 root.add(b.mesh('Terrace trees · branched trunks', '#fff9f0'),f.mesh('Terrace trees · shaded olive and service-tree crowns','#f5faee'),pot.mesh('Succession scrub beneath the orchard trees','#fffbe9'));
 scene.add(root);
 const tint=orchardSoil(floor);
 const toggle=on=>{if(refs.some(([obj,g])=>obj.geometry!==g))throw Error('Original terrain shell moved');root.visible=!!on;tint(on);};
 return {root,toggle,receipt:{compoundLeafMaterial:true,siteScaleSoil:true,rootedTrees:seen.length,rootedTerraces:keep,sceneryOnly:true,globalGeometryAndRoadUnchanged:true,clearRoadHalfWidthMeters:24,
  verifiedFootings:seen.map(v=>v.map(p=>+p.toFixed(2))),addedColliders:0,drawBatches:3,triangles:b.triangles()+f.triangles()+pot.triangles()}};
}
