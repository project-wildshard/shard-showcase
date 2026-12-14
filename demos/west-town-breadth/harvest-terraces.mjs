import * as T from 'three';
const S=T.MathUtils.smoothstep;
const R=(i,j=0)=>{const k=Math.sin(i*72.237+j*19.731+9.419)*42903.431;return k-Math.floor(k);};
const V=(x,y,z)=>new T.Vector3(x,y,z);
const C=h=> new T.Color(h);
const crops=['#8f955d','#808d52','#929967','#929355','#a19e68'].map(C);
const pile=['#ab925d','#b8a16e','#977d4c','#baa26c'].map(C);
const rows=[
 {side:'west',x:-57.7,a:-83,b:-118,turn:.68,span:43},
 {side:'east',x:-18.7,a:-82,b:-120,turn:2.51,span:51}
];
const hayseats=[[-53.8,-108.8],[-55.3,-112.7],[-59.1,-111.3],[-19.4,-101.4],[-20.8,-104.5],[-17.8,-108.1]];
function paint(source){
 const m=source.clone();
 m.customProgramCacheKey=()=>source.customProgramCacheKey()+'|working-paddock-swaths-v1';
 m.onBeforeCompile=(s,r)=>{
  source.onBeforeCompile(s,r);
  s.fragmentShader=`
  float whHash(vec2 x){vec3 p=fract(x.xyx*vec3(.1031,.1199,.1261));p+=dot(p,p.yxz+22.2);return fract((p.x+p.y)*p.z);}
  float whNoise(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(whHash(i),whHash(i+vec2(1,0)),f.x),mix(whHash(i+vec2(0,1)),whHash(i+1.),f.x),f.y);}
  `+s.fragmentShader.replace('#include <metalnessmap_fragment>',`{
   vec3 vw=-vViewPosition;
   vec3 pp=cameraPosition+vec3(dot(viewMatrix[0].xyz,vw),dot(viewMatrix[1].xyz,vw),dot(viewMatrix[2].xyz,vw));
   vec2 p=pp.xz;
   float whZ=-p.y;
   float whSide=smoothstep(-63.,-61.,p.x)*(1.-smoothstep(-51.,-49.,p.x))
              +smoothstep(-25.,-22.7,p.x)*(1.-smoothstep(-15.5,-13.,p.x));
   float whArea=whSide*smoothstep(79.,86.,whZ)*(1.-smoothstep(115.,121.5,whZ));
   if(whArea>.001){
    float whLocal=whNoise(p*vec2(.623,.213));
    float whDeep=whNoise(p*.104);
    float whRow=sin(3.73*p.x+2.14*sin(p.y*.147)+.49*sin(p.y*.41));
    float whOpen=smoothstep(.28,.74,whLocal*.49+whDeep*.45+whRow*.115+.14);
    float whDip=(1.-smoothstep(2.7,6.1,abs(p.x+54.3-1.25*sin(p.y*.182))))*.38;
    float whFine=whNoise(p*15.7)*(1.-smoothstep(.042,.183,length(fwidth(p))));
    vec3 whEarth=mix(vec3(.143,.169,.095),vec3(.202,.221,.115),whLocal);
    vec3 whStubble=mix(vec3(.277,.265,.131),vec3(.366,.341,.174),whDeep);
    vec3 whPigment=mix(whEarth,whStubble,whOpen*.85);
    whPigment*=.83+.25*whLocal+.18*whFine;
    whPigment=mix(whPigment,whPigment*vec3(.67,.83,.76),whDip);
    diffuseColor.rgb=mix(diffuseColor.rgb,whPigment,whArea*.96);
   }
  }
  #include <metalnessmap_fragment>`);
 };
 return m;
}
function cloth(){
 const p=[],c=[],ix=[];
 return {
  v(x,y,z,t){const i=p.length/3;p.push(x,y,z);c.push(t.r,t.g,t.b);return i;},
  tr(a,b,d){ix.push(a,b,d);},
  build(label,material){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ix);
   g.computeVertexNormals();g.computeBoundingSphere();
   const m=new T.Mesh(g,material);m.name=label;m.receiveShadow=true;return m;
  }
 };
}
export function buildHarvestTerraces(scene,base,floorY){
 const ground=base.getObjectByName('WIP_precinct_ground');
 if(!ground?.isMesh||!ground.material?.isMeshStandardMaterial)throw Error('Missing original Stable ground');
 const native=ground.geometry,prev=ground.material,mat=paint(prev),on=new T.Group();
 on.name='North Stable · cut hay meadows';
 const obstacles=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||!/ba(s|rk)|trough|mounting|fence|rail|station|basin|training|hoop|[^a-z]path|rock|wall|shelter|roof/i.test(o.name))return;
  const b=new T.Box3().setFromObject(o,true),s=b.getSize(V(0,0,0));
  if(s.y<.06||s.x>7||s.z>7||b.max.y<.15||b.min.x> -13||b.max.x< -64||b.max.z<-124||b.min.z>-78)return;
  obstacles.push(b);
 });
 function safe(x,z,rad){
  if(x< -62+rad||x> -14-rad||x> -50-rad&&x< -25+rad||z>-81-rad||z<-120+rad)return null;
  if(obstacles.some(b=>b.min.x-rad<x&&x<b.max.x+rad&&b.min.z-rad<z&&z<b.max.z+rad))return null;
  const y=floorY(x,z);if(y===null||y<-.055||y>.09)return null;
  return y;
 }
 const reeds=cloth(),stacks=cloth();let clumps=0,leaves=0,min=Infinity;
 for(const [idx,row] of rows.entries())for(let strip=0;strip<4;strip++){
  for(let i=0;i<row.span;i++){
   const k=i+strip*83+idx*451,t=(i+.23+.51*R(k,32))/row.span;
   const z=T.MathUtils.lerp(row.a,row.b,t);
   const center=row.x+(strip-1.45)*1.81+.90*Math.sin(t*4.3+row.turn)+.37*Math.sin(t*13.3+strip*.17);
   const ripeness=.48+.49*Math.sin(t*2.77+strip*.57)**2;
   if(R(k,23)>.38+.61*ripeness)continue;
   const x=center+(R(k,64)-.5)*1.39,y=safe(x,z,.35);
   if(y===null)continue;
   if(hayseats.some(([a,b])=>Math.hypot(x-a,z-b)<.86))continue;
   clumps++;min=Math.min(min,Math.abs(x+38));
   for(let j=0;j<13;j++){
    const p=k*17+j,q=j*2.39996323+R(k,37)*6.283185,r=Math.sqrt(R(p,9))*.51,ox=x+r*Math.sin(q),oz=z+r*Math.cos(q),oy=safe(ox,oz,.10);
    if(oy===null||Math.abs(y-oy)>.044)continue;
    const h=.09+.30*(.41+.59*ripeness)*R(p,8),rad=.010+.012*R(p,3),dx=Math.sin(q),dz=Math.cos(q),b=h*(.32+.24*R(p,12));
    const t=crops[Math.floor(R(p,91)*crops.length)].clone().multiplyScalar(.77+.27*R(k,92));
    const a=reeds.v(ox-dz*rad,oy-.010,oz+dx*rad,t),d=reeds.v(ox+dz*rad,oy-.010,oz-dx*rad,t);
    const e=reeds.v(ox+b*.42*dx-dz*rad*.81,oy+h*.64,oz+b*.42*dz+dx*rad*.81,t);
    const f=reeds.v(ox+b*.42*dx+dz*rad*.81,oy+h*.64,oz+b*.42*dz-dx*rad*.81,t);
    const g=reeds.v(ox+b*dx,oy+h,oz+b*dz,t.multiplyScalar(1.11));
    reeds.tr(a,d,e);reeds.tr(e,d,f);reeds.tr(e,f,g);leaves++;
   }
  }
 }
 const kept=[];
 for(const [j,[x,z]] of hayseats.entries()){
  const y=safe(x,z,.94);
  if(y===null||![[.66,0],[-.66,0],[0,.66],[0,-.66]].every(([a,b])=>{const v=safe(x+a,z+b,.20);return v!==null&&Math.abs(y-v)<.055;}))continue;
  const loops=[],w=.72+.27*R(j,3),h=.71+.25*R(j,37),starts=24;
  for(let i=0;i<=13;i++){
   const p=i/13,a=[];const l=Math.pow(Math.cos(p*Math.PI*.5),.79)*(.91+.20*Math.sin(p*3.86));
   for(let k=0;k<starts;k++){
    const th=k/starts*6.283185,rr=(1+.11*Math.sin(th*5+j)+.075*Math.cos(th*11-i*.82))*w*l;
    const q=C('#ffffff').lerp(pile[(k+j*3)%4],.93).multiplyScalar(.65+.24*R(k,j)+.11*p);
    a.push(stacks.v(x+Math.cos(th)*rr+.16*p,y-.02+p*h+.041*l*R(k,i),z+Math.sin(th)*rr*.81-.12*p,q));
   }
   loops.push(a);
  }
  for(let i=0;i<13;i++)for(let k=0;k<starts;k++){
   const n=(k+1)%starts;stacks.tr(loops[i][k],loops[i+1][k],loops[i][n]);stacks.tr(loops[i][n],loops[i+1][k],loops[i+1][n]);
  }
  kept.push([x,z]);
 }
 if(kept.length<4||clumps<190||leaves<2100||min<11)throw Error('Harvest terraces leave the verified side paddocks or lose coverage '+[kept.length,clumps,leaves,min]);
 const g=reeds.build('Curved cut edges with loose standing seed grass',new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide}));
 const r=stacks.build('Loose pressed hay waiting for the Stable',new T.MeshStandardMaterial({vertexColors:true,roughness:.99,side:T.DoubleSide}));
 r.castShadow=true;on.add(g,r);scene.add(on);
 const toggle=enabled=>{if(native!==ground.geometry)throw Error('Original field mesh changed');ground.material=enabled?mat:prev;on.visible=!!enabled;};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,nativeTerrainUnchanged:true,addedColliders:0,fieldLobes:2,swaths:8,clumps,leaves,hayseats:kept,nearestHoofTrackCentre:+min.toFixed(3),drawBatches:2}};
}
