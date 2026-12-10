import * as T from 'three';

const grassMaterial=m=>String(m?.name??'').split(' · ')[0];
const V=(...v)=>new T.Vector3(...v);
const R=k=>{const r=Math.sin(k*61.913+.87)*19853.23;return r-Math.floor(r);};
const C=x=>new T.Color(x);
const greens=['#5b6340','#686d43','#7b8150','#7f8152','#96915c','#a29b69'].map(C);
const pockets=[
 [-105.3,74.55,5.10,4.40],[-106.65,87.5,6.40,5.10],
 [-83.39,69.4,5.04,3.35],[-82.53,89.01,6.02,4.52],
];
const zones=[
 {name:'West entry verge',x:[-115,-101.34],z:[62,69.7]},
 {name:'East entry verge',x:[-88.65,-75.8],z:[62,70.4]},
 {name:'West orchard shoulder',x:[-121,-101.34],z:[70.4,97.1]},
 {name:'East garden shoulder',x:[-88.65,-78],z:[71.7,98.1]},
];
const sourceMeadow=/climb.*southern.*ground.*extension/i;
const sourceRange=/range.*land.*green.*footprint.*pedestrian.*square/i;
const keyOf=o=>grassMaterial(o.material);
const target=o=>((sourceMeadow.test(o.name)||sourceMeadow.test(o.parent?.name??''))&&keyOf(o)==='meadow')||
 (sourceRange.test(o.parent?.name??'')&&keyOf(o)==='RANGE LAND grass');

function fitMaterial(old,kind){
 const m=old.clone();m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/Park verges/v1/'+kind;
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  s.vertexShader='varying vec3 pkWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n pkWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');
  s.fragmentShader=`varying vec3 pkWorld;
   float pkR(vec2 p){p=fract(p*vec2(.1029,.1191));p+=dot(p,p.yx+31.49);return fract(p.x*p.y);}
   float pkN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(pkR(i),pkR(i+vec2(1,0)),f.x),mix(pkR(i+vec2(0,1)),pkR(i+1.),f.x),f.y);}
   `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   {
    vec2 p=pkWorld.xz;
    float local=smoothstep(-125.,-113.,p.x)*(1.-smoothstep(-83.5,-74.0,p.x))*smoothstep(59.8,63.1,p.y)*(1.-smoothstep(97.5,109.,p.y));
    float macro=pkN(p*vec2(.40,.23)),swath=pkN(p*vec2(1.23,.47)),clump=pkN(p*3.15);
    float lod=max(length(dFdx(p)),length(dFdy(p)));
    float fine=pkN(p*42.0)*(1.-smoothstep(.006,.034,lod));
    float moisture=.56*macro+.34*swath+.10*clump;
    vec3 dark=vec3(.147,.163,.085),dry=vec3(.266,.271,.151),loam=vec3(.229,.200,.139);
    float edge=(1.-smoothstep(6.0,7.64,abs(p.x+95.)+.40*(macro-.5)))*(1.-smoothstep(70.,76.,p.y));
    vec3 living=mix(dark,dry,.19+.62*moisture);
    living=mix(living,loam,.44*edge);
    diffuseColor.rgb=mix(diffuseColor.rgb,living*(.91+.15*clump+.16*fine),local);
   }
   `);
 };
 return m;
}

export function growParkVerge({scene,base}){
 const donors=[],supports=[];
 base.traverse(o=>{
  if(!o.isMesh)return;
  if(target(o))donors.push(o);
  const b=new T.Box3().setFromObject(o);
  if(b.min.y<=.46&&b.max.y>=-.14&&b.min.z<100&&b.max.z>61&&b.min.x< -74&&b.max.x> -124)supports.push({o,b});
 });
 if(donors.length!==2)throw Error('Missing two original Park meadow surfaces '+donors.map(o=>o.name));
 const ray=new T.Raycaster(),from=V(),down=V(0,-1,0);
 const surface=(x,z)=>{
  ray.set(from.set(x,.46,z),down);ray.far=.60;
  const h=ray.intersectObjects(supports.filter(({b})=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(({o})=>o),false)[0];
  const y=h?.point.y??null;
  if(y===null||y<-.02||y>.061||!target(h.object))return null;
  return y; // surveyed native surface already hit above
 };
 const positions=[],colors=[],records=[];
 const add=(a,b,c,tint)=>{
  for(const p of [a,b,c]){positions.push(p.x,p.y,p.z);colors.push(tint.r,tint.g,tint.b);}
 };
 const blade=(p,len,wide,a,tilt,tint)=>{
  const f=V(Math.sin(a),0,Math.cos(a)),side=V(f.z,0,-f.x);
  const lo=p.clone().addScaledVector(side,-wide*.55),hi=p.clone().addScaledVector(side,wide*.55);
  const b=p.clone().addScaledVector(f,tilt*.38).add(V(0,len*.60,0));
  const c=b.clone().addScaledVector(side,-wide*.41),d=b.clone().addScaledVector(side,wide*.41);
  const tip=p.clone().addScaledVector(f,tilt).add(V(0,len,0));
  add(lo,hi,c,tint.clone().multiplyScalar(.79));add(hi,d,c,tint);add(c,d,tip,tint.clone().multiplyScalar(1.12));
 };
 for(const [i,v] of zones.entries()){
  let tufts=0,minClear=100,maxHeight=0;
  const tall=i>=2;
  for(let j=0;j<(tall?1320:1260);j++){
   const k=i*9949+j*91+433,x=v.x[0]+(v.x[1]-v.x[0])*R(k),z=v.z[0]+(v.z[1]-v.z[0])*R(k+11);
   if(pockets.some(([px,pz,rx,rz])=>((x-px)/rx)**2+((z-pz)/rz)**2<1)||
     (x+86.)**2+(z-79.47)**2<13.3)continue;
   const margin=Math.abs(x+95);
   if(margin<6.32)continue;
   // Follow uneven mow lines rather than scattering every metre equally.
   const pattern=.24*Math.sin(x*.73+z*.24)+.17*Math.sin(x*.46-z*.53)+.57;
   if(R(k+7)>pattern)continue;
   const y=surface(x,z);if(y===null)continue;
   minClear=Math.min(minClear,margin);
   let len=(tall?.13:.10)+(tall?.22:.15)*R(k+33);
   if(margin<7.2)len*=.56;
   for(let q=0;q<5;q++){
    const u=k*17+q*116,a=q*2.399963+.43*R(u),rad=.047+.10*R(u+3);
    const p=V(x+Math.cos(a)*rad,y-.003,z+Math.sin(a)*rad);
    const h=len*(.67+.38*R(u+12));maxHeight=Math.max(maxHeight,h);
    const c=greens[Math.floor(R(u+27)*greens.length)].clone().multiplyScalar(.84+.27*R(u+43));
    blade(p,h,.022+.013*R(u+5),a,h*(.26+.53*R(u+71)),c);
   }
   tufts++;
  }
  if(tufts<260||minClear<6.32)throw Error('Invalid seeded verge '+v.name+': '+tufts);
  records.push({name:v.name,tufts,minRootToCentre:minClear,maxHeight});
 }
 const mesh=new T.Mesh(new T.BufferGeometry()
  .setAttribute('position',new T.Float32BufferAttribute(positions,3))
  .setAttribute('color',new T.Float32BufferAttribute(colors,3)),
  new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96}));
 mesh.geometry.computeVertexNormals();mesh.name='Park meadow verge staggered grass blades';
 mesh.castShadow=false;mesh.receiveShadow=true;scene.add(mesh);
 for(const o of donors)o.material=fitMaterial(o.material,keyOf(o));
 return {zones:records,braidedTriangles:positions.length/9,originalMaterials:donors.map(keyOf),
  protectedRouteHalfWidth:5.9,visualOnly:true,sourceFloorChanged:false,sourceCollisionChanged:false};
}
