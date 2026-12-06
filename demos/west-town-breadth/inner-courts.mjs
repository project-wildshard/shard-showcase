import * as T from 'three';
const courts=[
 {id:'movers-west-yard',x:-102.75,z:-26.50,w:6.80,d:11.95,side:-1,pad:'slate'},
 {id:'zip-rear-yard',x:-116.12,z:-29.27,w:19.34,d:6.15,side:1,pad:'slate'},
 {id:'north-residential-court',x:-72.12,z:-26.96,w:10.57,d:10.25,side:1,pad:'limestone'},
 {id:'south-west-court',x:-71.1,z:27.3,w:9.6,d:8.45,side:1,pad:'limestone'},
 {id:'south-east-court',x:-61.35,z:27.6,w:7.3,d:8.6,side:-1,pad:'brick'}
];
const tones={
 slate:['#89847a','#666d59','#626c50','#8a8068'],
 limestone:['#978c73','#6f7758','#7b805a','#88764e'],
 brick:['#968676','#6e7357','#778457','#9c865f'],
};
const small=(n)=>{const f=Math.sin(n*32.3263+5.817)*76426.35;return f-Math.floor(f);};
const shade=`
float courtHash(vec2 p){p=fract(p*vec2(.1031,.11369));p+=dot(p,p.yx+21.23);return fract((p.x+p.y)*p.x);}
float courtNoise(vec2 p){
 vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
 return mix(mix(courtHash(i),courtHash(i+vec2(1.,0.)),u.x),mix(courtHash(i+vec2(0.,1.)),courtHash(i+vec2(1.,1.)),u.x),u.y);}
`;
const cn=(h)=>'vec3('+new T.Color(h).toArray().map(n=>n.toFixed(5)).join(',')+')';
const fmt=x=>x.toFixed(5);
const inside=(x,z,c)=>Math.abs(x-c.x)<.5*c.w&&Math.abs(z-c.z)<.5*c.d;
function finish(plain){
 const mat=plain.clone(), call=plain.onBeforeCompile.bind(plain);
 mat.customProgramCacheKey=()=> 'w0b-inner-courts-v1-'+plain.customProgramCacheKey();
 const choose=courts.map(c=>{
  const [stone,lawn,dirt]=tones[c.pad];
  return `v=(world.xz-vec2(${fmt(c.x)},${fmt(c.z)}));
  if(abs(v.x)<${fmt(c.w*.5)}&&abs(v.y)<${fmt(c.d*.5)}){
    spot=v;r=vec2(${fmt(c.w*.5)},${fmt(c.d*.5)}); change=1.; side=${fmt(c.side)};
    huePaver=${cn(stone)}; hueGreen=${cn(lawn)}; hueDust=${cn(dirt)};
    tiles=vec2(${c.pad==='brick'?'.52,.28':c.pad==='slate'?'.60,.43':'.89,.57'});
  }`;
 }).join('\n');
 mat.onBeforeCompile=(s,r)=>{
  call(s,r);
  s.vertexShader='varying vec3 vInnerCourt;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vInnerCourt=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vInnerCourt;\n'+shade+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  {
  vec3 world=vInnerCourt,dvx=dFdx(world),dvy=dFdy(world);
  float ground=smoothstep(.73,.98,abs(normalize(cross(dvx,dvy)).y));
  vec2 v,spot=vec2(0.);vec2 r=vec2(1.);float side=0.,change=0.;
  vec2 tiles=vec2(.72,.45);vec3 huePaver=vec3(.27),hueGreen=vec3(.155,.19,.12),hueDust=vec3(.19,.17,.133);
  ${choose}
  if(change>.5){
   vec2 u=world.xz;
   vec2 uv=(u+vec2(sin(u.y*11.83)*.021,sin(u.x*13.6)*.013))/tiles;
   uv.x+=mod(floor(uv.y),2.)*.47;
   vec2 cell=floor(uv),f=fract(uv);
   float g=min(min(f.x,1.-f.x)*tiles.x,min(f.y,1.-f.y)*tiles.y);
   float px=max(length(dvx),length(dvy));
   float gap=smoothstep(.013,.046+min(.025,px*.25),g);
   float grain=courtNoise(u*11.9);
   vec3 paver=huePaver*(.76+.45*courtHash(cell)+.11*grain);
   paver=mix(paver*.51,paver,gap);
   float verge=smoothstep(.98,1.39,abs(spot.x+side*.42)+.32*(courtNoise(u*1.58)-.5));
   float wet=courtNoise(u*.53);
   vec3 lawn=mix(hueGreen,hueDust,.41*wet)*(.69+.51*courtNoise(u*2.89)+grain*.16);
   float weave=smoothstep(.47,.82,courtNoise(u*.61+63.));
   lawn=mix(lawn*.72,lawn,.62+.38*weave);
   float blend=smoothstep(.04,.46,min(r.x-abs(spot.x),r.y-abs(spot.y)));
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(paver,lawn,verge),blend*ground);
  }
  }
  `);
 };
 return mat;
}
export function dressInnerCourts({scene,base,floorY,lots}){
 const patch=new Map(), bounds=new T.Box3();
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material)||!o.geometry)return;
  o.geometry.computeBoundingBox();bounds.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
  if(bounds.min.y<-.78||bounds.max.y>.43)return;
  if(!courts.some(c=>bounds.min.x<c.x+c.w*.5&&bounds.max.x>c.x-c.w*.5&&bounds.min.z<c.z+c.d*.5&&bounds.max.z>c.z-c.d*.5))return;
  if(!patch.has(o.material))patch.set(o.material,finish(o.material));
  const p=patch.get(o.material);o.material=p;
 });
 const root=new T.Group();root.name='West inner courts, only planted outside the clear center paths';
 const pos=[],rgb=[];let probes=0,gaps=0;
 const receipt=courts.map((c,i)=>{
  let safe=0,clumps=0;
  for(let j=0;j<=30;j++)for(const x of [-.43,0,.43]){
   probes++;const z=c.z+c.d*(j/30-.5),f=floorY(c.x+x,z);if(f===null)gaps++;
  }
  const [,,col,old]=tones[c.pad];const leaf=new T.Color(col),dry=new T.Color(old);
  for(let k=0;k<110;k++){
   const n=i*301+k*3.561,x=c.x+(small(n)-.5)*c.w*.88,z=c.z+(small(n+1)-.5)*c.d*.88;
   if(c.w<2||!inside(x,z,c)||Math.abs(x-c.x+c.side*.42)<1.47||lots.some(l=>x>l.x0-.32&&x<l.x1+.32&&z>l.z0-.32&&z<l.z1+.32))continue;
   if(small(n+3)<.50)continue;const y=floorY(x,z);if(y===null||y<-.06||y>.18)continue;
   safe++;
   for(let j=0;j<7;j++){
    const angle=j*2.399+.8*small(n+j),dx=Math.cos(angle),dz=Math.sin(angle),w=.022+.023*small(j+n+48);
    const rr=.17*small(n+j+6),px=x+dx*rr,pz=z+dz*rr,h=.067+.176*small(n+j+23);
    const c=leaf.clone().lerp(dry,small(n+j*1.38)*.60);
    pos.push(px-dz*w,y-.01,pz+dx*w,px+dz*w,y-.01,pz-dx*w,px+dx*h*.65,y+h,pz+dz*h*.65);
    rgb.push(c.r*.61,c.g*.59,c.b*.62,c.r*.65,c.g*.61,c.b*.65,c.r,c.g,c.b);clumps++;
   }
  }
  return {id:c.id,center:[c.x,c.z],surface:[c.w,c.d],plantClusters:safe,leafTriangles:clumps,protectedCenterWidth:2.1};
 });
 if(probes!==465||gaps!==0||!pos.length||!patch.size)throw Error('Inner court ground and protected center failed: '+JSON.stringify({probes,gaps,materials:patch.size}));
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals();
 const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.99,side:T.DoubleSide}));mesh.name='Low fescue: outside the walkable court centers';mesh.receiveShadow=true;mesh.castShadow=false;root.add(mesh);scene.add(root);
 return {courts:receipt,routeProbes:probes,gaps,floorMaterials:patch.size,overlayMeshes:1,arrangement:'grass is a visual overlay only, not a collider'};
}
