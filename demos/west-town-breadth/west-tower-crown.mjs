import * as T from 'three';
const V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x);
const X=-217.954,Z=-35.075,deck=47.05,eaves=51.36,ridge=57.25;
const exact={
 'Textured gray deck panels':'deck',
 'Steel landing trims':'iron',
 'Signal orange powdercoat':'frame',
 'Concrete footing':'base',
};
const finish={
 deck:`float grain=wtN(vec2(p.x*4.2,p.y*.42)),g=wtN(p*17.);vec2 board=vec2(p.x*.86,p.y*3.2);
  float cut=1.-smoothstep(.018,.068,min(fract(board.y),1.-fract(board.y)));vec3 timber=mix(vec3(.197,.137,.082),vec3(.394,.301,.171),.26+.66*grain);
  diffuseColor.rgb=mix(timber,timber*.62,cut*.61)*(.84+.17*grain+.12*g); roughnessFactor=.89;`,
 iron:`float g=wtN(p*vec2(2.2,.81));diffuseColor.rgb=mix(vec3(.096,.129,.115),vec3(.205,.236,.202),.14+.73*g);
  roughnessFactor=.69+.17*g;metalnessFactor=mix(metalnessFactor,.38,.66);`,
 frame:`float oldStripe=.79-smoothstep(.14,.21,abs(fract(w.y*.456+.05)-.5))*.60;
  vec3 worn=mix(vec3(.167,.112,.070),vec3(.283,.208,.120),.40*wtN(p*.93)+.21);
  diffuseColor.rgb=mix(worn,diffuseColor.rgb,oldStripe)*(.85+.20*wtN(p*4.1));roughnessFactor=.84;`,
 base:`vec2 cell=(p+.023*sin(p.yx*3.62))/vec2(.81,.369);
  cell.x+=.49*mod(floor(cell.y),2.);
  vec2 d=min(fract(cell),1.-fract(cell));float seam=1.-smoothstep(.025,.064,min(d.x,d.y));
  vec3 c=mix(vec3(.209,.195,.159),vec3(.416,.378,.307),.25+.55*wtH(floor(cell)));
  diffuseColor.rgb=mix(c,c*.64,seam*.74)*(.79+.23*wtN(p*1.84));roughnessFactor=.91;`
};
const shader=`
float wtH(vec2 q){vec3 p=fract(q.xyx*vec3(.1031,.1137,.1379));p+=dot(p,p.yxz+19.19);return fract((p.x+p.y)*p.z);}
float wtN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wtH(i),wtH(i+vec2(1.,0.)),f.x),mix(wtH(i+vec2(0.,1.)),wtH(i+1.),f.x),f.y);}
`;
const context=`
 vec3 e=-vViewPosition;
 vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,e),dot(viewMatrix[1].xyz,e),dot(viewMatrix[2].xyz,e));
 vec3 v=abs(normalize(cross(dFdx(w),dFdy(w))));
 vec2 p=v.y>.54?w.xz:(v.x>v.z?w.zy:w.xy);
`;
const slopes=[
 [[-8.35,0,-8.35],[8.35,0,-8.35],[-5.50,1,0],[5.50,1,0]],
 [[8.35,0,8.35],[-8.35,0,8.35],[5.50,1,0],[-5.50,1,0]],
];
function world([x,y,z]){return V(X+x,T.MathUtils.lerp(eaves,ridge,y),Z+z);}
const H=(a,b)=>{const t=Math.sin(a*83.51+b*19.68+4.07)*43749.982;return t-Math.floor(t);};
function shingleRoof(){
 const vertices=[],colors=[];
 const hues=[C('#62594c'),C('#6f6556'),C('#766b5c'),C('#746351'),C('#4c5350'),C('#736c5e')];
 function row(a,b,d,v){return a.clone().lerp(b,v).add(d);}
 function f(a,b,c,d,shade){
  for(const t of [a,b,c,a,c,d]){vertices.push(...t.toArray());colors.push(...shade.toArray());}
 }
 let slates=0;
 for(const [n,coords] of slopes.entries()){
  const [a,b,c,d]=coords.map(world);
  for(let j=0;j<22;j++){
   const lo=j/22,hi=Math.min(1,(j+1.16)/22);
   const bottom=a.clone().lerp(c,lo),top=a.clone().lerp(c,hi),d0=b.clone().lerp(d,lo),d1=b.clone().lerp(d,hi);
   const m=Math.round(19-4*lo);
   for(let i=0;i<m;i++){
    const offset=(j%2)*.44/m,f0=i===0?0:i/m+offset,f1=i===m-1?1:(i+1)/m+offset;
    const raise=.055+H(j,i)*.026,off=V(0,raise,0);
    const p0=row(bottom,d0,off,f0).add(V(0,-.025,0)),p1=row(bottom,d0,off,f1),p2=row(top,d1,off,f1),p3=row(top,d1,off,f0);
    const shade=hues[(i+2*j+3*n)%hues.length].clone().multiplyScalar(.88+.20*H(i+21*n,j));
    f(p1,p0,p3,p2,shade);
    f(p0.clone().add(V(0,-.063,0)),p0,p1,p1.clone().add(V(0,-.063,0)),shade.clone().multiplyScalar(.56));
    slates++;
   }
  }
 }
 for(const s of [-1,1]){
  const a=world([s*8.35,0,-8.35]),b=world([s*8.35,0,8.35]),top=world([s*5.50,1,0]);let q=0;
  for(let j=0;j<17;j++){const k0=j/17,k1=(j+1)/17,lo=a.clone().lerp(top,k0),hi=b.clone().lerp(top,k0),lp=a.clone().lerp(top,k1),hp=b.clone().lerp(top,k1);
   q=Math.max(1,Math.round(18*(1-k0)));
   for(let i=0;i<q;i++){
    const color=hues[(i+j)%hues.length].clone().multiplyScalar(.82+.29*H(i,j+19));
    const p0=lo.clone().lerp(hi,i/q),p1=lo.clone().lerp(hi,(i+1)/q),p2=lp.clone().lerp(hp,(i+1)/q),p3=lp.clone().lerp(hp,i/q);
    f(p0,p1,p2,p3,color);slates++;
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vertices,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.computeVertexNormals();return {mesh:new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide})),slates};
}
export function buildWestTowerCrown(scene,base){
 const root=new T.Group();root.name='West grapple tower high slate lantern';base.updateMatrixWorld(true);
 const affected=[];let preserved=0;
 base.traverse(o=>{
  if(!o.isMesh||!o.name.includes('West_grapple_tower_|_'))return;
  const old=o.material,role=exact[old.name.split(' · ')[0]];if(!role){preserved++;return;}
  const g=o.geometry,m=old.clone();
  m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/west-tower-crown-v1/'+role;
  m.onBeforeCompile=(s,r)=>{old.onBeforeCompile(s,r);s.fragmentShader=shader+s.fragmentShader.replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>\n{${context}${finish[role]}}`);};
  affected.push([o,g,old,m]);
 });
 if(affected.length!==4||preserved!==7)throw Error('Original West tower material/cue roster changed: '+JSON.stringify([affected.length,preserved]));
 const {mesh,slates}=shingleRoof();mesh.name='Four overlapping high slate roof pitches';mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
 const wood=new T.MeshStandardMaterial({color:'#5c4a38',roughness:.89}),metal=new T.MeshStandardMaterial({color:'#687469',roughness:.76,metalness:.36});
 function beam(a,b,w,d,mat){
  const len=a.distanceTo(b),o=new T.Mesh(new T.BoxGeometry(w,len,d),mat);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());root.add(o);
 }
 for(const sx of [-1,1])for(const sz of [-1,1]){
  const a=V(X+sx*7.38,deck-.032,Z+sz*7.38),b=V(X+sx*7.38,eaves+.16,Z+sz*7.38);
  beam(a,b,.35,.35,wood);beam(b,V(X+sx*5.42,ridge+.01,Z),.28,.27,wood);
  // Outer corbels meet the native perimeter from below instead of
  // leaving the lantern columns visually floating above the top deck.
  const toe=V(X+sx*6.97,46.72,Z+sz*6.97),seat=V(a.x,47.42,a.z);
  beam(toe,seat,.36,.36,wood);
  beam(V(toe.x,46.90,toe.z),V(a.x,47.12,a.z),.20,.24,metal);

  beam(V(X+sx*7.36,eaves-1.55,Z+sz*7.36),V(X+sx*5.73,eaves-.13,Z+sz*7.36),.21,.22,wood);
 }
 for(const k of [-1,1]){
  beam(V(X-7.38,47.40,Z+k*7.38),V(X+7.38,47.40,Z+k*7.38),.24,.25,wood);
  beam(V(X+k*7.38,47.40,Z-7.38),V(X+k*7.38,47.40,Z+7.38),.24,.25,wood);
 }
 beam(V(X-5.62,ridge+.015,Z),V(X+5.62,ridge+.015,Z),.235,.28,metal);
 for(const x of [X-5.42,X+5.42]){beam(V(x,ridge-.05,Z),V(x,ridge+.84,Z),.115,.115,metal);}
 scene.add(root);
 const toggle=on=>{root.visible=!!on;for(const [o,g,old,m] of affected){if(o.geometry!==g)throw Error('Native tower geometry changed');o.material=on?m:old;}};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,nativeGeometryUnchanged:true,nativeCueMeshesPreserved:preserved,recladMeshes:affected.length,roofSlates:slates,originalDeckTop:deck,roofEaves:eaves,roofRidge:ridge}};
}
