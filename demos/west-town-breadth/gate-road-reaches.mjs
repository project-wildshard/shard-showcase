import * as T from 'three';

const V=(...q)=>new T.Vector3(...q),C=s=>new T.Color(s);
const {smoothstep:S,lerp:L}=T.MathUtils;
const R=k=>{const n=Math.sin(k*91.39+7.28)*47677.73;return n-Math.floor(n);};
const roadNames=/West_Gate_exterior_approach|two_West_Gate_branches|precise_footprint_and_Park_Gate_route/i;
const groundNames=/^ZIP_.*West_ground_extension|^CLIMB_.*southern_ground_extension|^HOVER_.*ground_extension_y_-128|^green_footprint_with_pedestrian_square_and_curbs(?:_[23])?$/;
const guardNames=/observation_path|road|route|station|threshold|pad|footpath/i;
const regions=[
 {id:'West quarry broken reach',west:true,a:[165.6,207.8],off:[8.2,23.9],height:4.5,seed:17,rock:'#8c8270',soil:'#767653'},
 {id:'Park meadow scarp',west:false,a:[104.8,145.6],off:[7.15,24.6],height:3.42,seed:51,rock:'#8f8b72',soil:'#718252'},
];
const point=(q,a,b)=>q.west?[-a,-b]:[-95+b,a];

const hashGLSL=`
varying vec3 grWorld;
float grHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1021,.1103,.0977));
 q+=dot(q,q.yzx+21.17);return fract((q.x+q.y)*q.z);
}
float grNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(grHash(i),grHash(i+vec2(1.,0.)),f.x),
  mix(grHash(i+vec2(0.,1.)),grHash(i+vec2(1.)),f.x),f.y);
}
`;
const surface=`
{
 vec2 p=grWorld.xz;
 float broad=grNoise(p*vec2(.36,.31)+7.2);
 float packed=grNoise(p*vec2(1.91,2.34));
 float grit=grNoise(p*21.4);
 float foot=max(length(dFdx(p)),length(dFdy(p)));
 float west=(1.-smoothstep(-155.,-143.,p.x))*smoothstep(-215.,-197.,p.x)
    *(1.-smoothstep(12.,20.,abs(p.y-.15*max(0.,-p.x-155.))));
 float park=smoothstep(74.,84.,p.y)*(1.-smoothstep(132.,152.,p.y))*
    (1.-smoothstep(13.0,19.1,abs(p.x+95.+.15*max(0.,p.y-75.))));
 float section=max(west,park);
 float surfaceSwirl=.33*sin(p.x*.49+p.y*.7)+.36*(broad-.5);
 float wCenter=max(p.x*-1.-153.,0.)*.18+.84*sin(p.x*.17+1.0);
 float pCenter=-96.3-.18*max(p.y-78.,0.)+.18*sin(p.y*.26);
 float cross=west>park?p.y-wCenter:p.x-pCenter;
 float t=abs(abs(cross+surfaceSwirl)-1.05);
 float wheel=(1.-smoothstep(.28,.82,t))*(.48+.51*broad);
 vec3 road=mix(vec3(.199,.174,.132),vec3(.355,.314,.232),.59*broad+.41*packed);
 float chip=smoothstep(.52,.79,packed+.19*grit);
 road=mix(road,road*(.77+.39*chip),1.-smoothstep(.03,.38,foot));
 road*=.96+.18*grit-.24*wheel;
 // Both original surface families meet on the same world-space field.
 // The higher track mesh retains its relief; darker grass and the dusty
 // irregular shoulder are continuous across its formerly straight border.
 float lips=abs(cross+surfaceSwirl);
 float verge=smoothstep(2.1,5.55,lips+.67*packed);
 float colorDrift=.55*broad+.30*packed+.15*grit;
 vec3 sod=mix(vec3(.161,.172,.105),vec3(.291,.274,.165),colorDrift);
 vec3 mixed=mix(road,sod,verge);
 float weather=section*(.71+.27*smoothstep(.26,.69,broad));
 #if GR_TRACK == 1
 diffuseColor.rgb=mix(diffuseColor.rgb,mixed,weather);
 #else
 float seam=1.-smoothstep(5.05,9.6,lips);
 diffuseColor.rgb=mix(diffuseColor.rgb,mixed,weather*seam*.91);
 #endif
}
`;

function paint(base){
 const out=[],styles=[new Map(),new Map()];
 base.traverse(o=>{
  if(!o.isMesh||Array.isArray(o.material)||!o.material?.isMeshStandardMaterial)return;
  const track=roadNames.test(o.name),ground=groundNames.test(o.name);
  if(!track&&!ground)return;
  const prior=o.material,bank=styles[Number(track)];
  if(!bank.has(prior)){
   const material=prior.clone();
   material.name=prior.name+' · exterior road reach';
   material.customProgramCacheKey=()=>prior.customProgramCacheKey()+'|gate-road-reaches-v2/'+Number(track);
   material.onBeforeCompile=(shader,r)=>{
    prior.onBeforeCompile.call(prior,shader,r);
    shader.vertexShader='varying vec3 grWorld;\n'+shader.vertexShader.replace('#include <worldpos_vertex>',
     '#include <worldpos_vertex>\n grWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
    shader.fragmentShader='#define GR_TRACK '+Number(track)+'\n'+hashGLSL+shader.fragmentShader.replace('#include <alphamap_fragment>',
     surface+'\n#include <alphamap_fragment>');
   };
   bank.set(prior,material);
  }
  o.material=bank.get(prior);out.push({name:o.name,track});
 });
 if(out.filter(o=>o.track).length<5||out.filter(o=>!o.track).length<3)throw Error('Outside route donors missing');
 return out;
}

export function buildGateRoadReaches({scene,base,floorY}){
 scene.updateMatrixWorld(true);
 const guards=[];
 base.traverse(o=>{if(o.isMesh&&guardNames.test(o.name)){
  const b=new T.Box3().setFromObject(o,true);
  if(b.min.y<.45&&b.max.y>=-.02)guards.push([o,b]);
 }});
 const r=new T.Raycaster(),down=V(0,-1,0),p=V(0,0,0);
 const track=(x,z,radius=.44)=>{
  for(const [dx,dz] of [[0,0],[radius,0],[-radius,0],[0,radius],[0,-radius]]){
   const a=x+dx,b=z+dz;
   const meshes=guards.filter(([,q])=>a>=q.min.x&&a<=q.max.x&&b>=q.min.z&&b<=q.max.z).map(([o])=>o);
   if(!meshes.length)continue;
   r.set(p.set(a,.57,b),down);r.far=.61;
   if(r.intersectObjects(meshes,false).length)return true;
  }
  return false;
 };
 const root=new T.Group();root.name='Broken quarry lip and meadow outcrops beyond the gates';
 const strata=new T.MeshStandardMaterial({vertexColors:true,roughness:.98});
 strata.customProgramCacheKey=()=> 'gate-reaches-crag-v1';
 strata.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 grWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n grWorld=position;');
  s.fragmentShader=hashGLSL+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   {
    vec3 p=grWorld;
    float px=max(length(dFdx(p)),length(dFdy(p)));
    vec2 q=p.xz+vec2(.52,.73)*p.y;
    float shape=grNoise(q*.48), coarse=grNoise(q*1.9);
    float seam=1.-smoothstep(.037,.17+px*.31,abs(fract((p.y-.055*p.z)*2.03+.31*shape)-.36));
    float grain=grNoise(q*19.8)*(1.-smoothstep(.05,.23,px));
    diffuseColor.rgb*=.83+.18*shape+.18*coarse+.13*grain-.30*seam*smoothstep(.9,2.1,p.y);
   }
  `);
 };
 const sections=[];
 for(const q of regions){
  const rows=64,cols=31,P=[],Q=[],I=[],valid=[],floors=[],offsets=[],heights=[];
  for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
   const t=i/rows,u=j/cols;
   const a=L(...q.a,t),b=L(...q.off,u)+.55*S(u,0,.28)*Math.sin(t*12.4+q.seed)+.25*Math.sin(t*18);
   const [x,z]=point(q,a,b),y=floorY(x,z);
   const guard=track(x,z);
   const ok=y!==null&&y>=-.055&&y<=.19&&b>6.7&&!guard;
   const fade=S(t,0,.23)*(1-S(t,.67,1))*S(u,0,.25)*(1-S(u,.67,1));
   // A long soft tail meets the valley; three harder stepped shelves turn
   // toward the camera. The profiles are not repeated boulders or cones.
   const ledge=Math.max(Math.max(0,1-Math.abs(t-.37)*4.15),
     .72*Math.max(0,1-Math.abs(t-.62)*5.6),.52*Math.max(0,1-Math.abs(t-.75)*5.8));
   const fracture=.12*Math.sin(t*43+u*17+q.seed)+.079*Math.cos(t*93-u*28);
   const terrace=.61+.22*S(u,.24,.30)+.17*S(u,.47,.54);
   const h=Math.max(0,q.height*fade*(.30+.70*ledge+fracture)*terrace);
   valid.push(ok);floors.push(y);offsets.push(b);heights.push(h);
   P.push(x,(y??0)+.006+h,z);
   const pale=S(h,.55,2.45)*(1-.35*S(u,.62,.87));
   const tone=C(q.soil).lerp(C(q.rock),pale*(.64+.35*R(i*149+j*43)));
   Q.push(...tone.multiplyScalar(.82+.23*R(i*55+j*239+q.seed)).toArray());
  }
  const support=[],active=new Set(),edge=new Set();let rejected=0;
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
   const k=i*(cols+1)+j,l=k+cols+1;
   const cell=[k,k+1,l,l+1];
   if(!cell.every(n=>valid[n])||Math.max(...cell.map(n=>floors[n]))-Math.min(...cell.map(n=>floors[n]))>.14){
    rejected++;cell.forEach(n=>edge.add(n));continue;
   }
   const cross=(P[(k+1)*3+2]-P[k*3+2])*(P[l*3]-P[k*3])-(P[(k+1)*3]-P[k*3])*(P[l*3+2]-P[k*3+2]);
   I.push(...(cross>0?[k,k+1,l,k+1,l+1,l]:[k,l,k+1,k+1,l,l+1]));
   cell.forEach(n=>active.add(n));
  }
  let maxRise=0,minOffset=Infinity;
  for(const n of active){
   if(edge.has(n)){P[n*3+1]-=heights[n];heights[n]=0;}
   maxRise=Math.max(maxRise,heights[n]);minOffset=Math.min(minOffset,offsets[n]);

  }
  for(let i=0;i<I.length;i+=591){
   const face=I.slice(i,i+3);
   const x=face.reduce((a,n)=>a+P[n*3],0)/3,z=face.reduce((a,n)=>a+P[n*3+2],0)/3;
   const y=floorY(x,z);
   if(y!==null)support.push([x,y,z]);
  }
  if(I.length<3200||maxRise<1.65||minOffset<6.7)throw Error('No safe supported crag: '+[q.id,I.length,maxRise,minOffset]);
  const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3))
    .setAttribute('color',new T.Float32BufferAttribute(Q,3)).setIndex(I);
  geom.computeVertexNormals();geom.computeBoundingBox();
  const m=new T.Mesh(geom,strata);m.receiveShadow=true;m.name=q.id;root.add(m);
  sections.push({id:q.id,west:q.west,from:q.a[0],to:q.a[1],minOffset,maxRise,triangles:I.length/3,rejected,support});
 }
 const painted=paint(base);
 scene.add(root);return {sections,painted,guardedMeshCount:guards.length,nativeTerrainUnchanged:true,collisionChanged:false};
}
