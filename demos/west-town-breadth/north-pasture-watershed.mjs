import * as T from 'three';
const L=T.MathUtils.lerp,S=T.MathUtils.smoothstep,C=x=>new T.Color(x);
const bound=[
 {z0:-329,z1:-250,left:-185,right:90,peak:[[ -135,26,35],[-101,37,35],[-72,19,20],[-31,6,27],[1,25,28],[33,36,34],[61,24,31]],palette:['#495e51','#738175','#a39f83'],tone:'#a5b6b7'},
 {z0:-403,z1:-327,left:-207,right:113,peak:[[-157,45,34],[-113,38,31],[-75,29,42],[-36,13,23],[-2,31,37],[48,64,30],[83,54,36]],palette:['#6e7d7b','#8b9890','#b3b4a5'],tone:'#aebfc0'}
];
function h(x,z){const f=Math.sin(127.91*x+317.14*z+63.21)*43758.553;return f-Math.floor(f);}
function noise(x,z){
 const i=Math.floor(x),j=Math.floor(z),f=S(x-i,0,1),t=S(z-j,0,1);
 return L(L(h(i,j),h(i+1,j),f),L(h(i,j+1),h(i+1,j+1),f),t);
}
function grade(b,x,z){
 const u=T.MathUtils.clamp((z-b.z0)/(b.z1-b.z0),0,1);
 const roll=Math.pow(Math.sin(Math.PI*u),1.32);
 const edge=S(x,b.left,b.left+22)*(1-S(x,b.right-23,b.right));
 const major=b.peak.reduce((acc,[cx,hy,span])=>acc+hy*Math.exp(-((x-cx)**2)/(span*span)),0);
 const g1=(noise(x*.079+14,z*.047)-.45)*8.3,g2=(noise(x*.192,z*.207+22)-.5)*3.3;
 const runnel=.23+.77*Math.abs(Math.sin(x*.153+u*2.3+noise(x*.038,z*.029)*3.6));
 return -.59+roll*edge*(major+g1+g2-4.8*(1-runnel)*S(major,8,29));
}
function atmosphere(m,air,near,far,lo,hi){
 m.onBeforeCompile=(s)=>{
  s.uniforms.ridgeAir={value:air};
  s.vertexShader='varying vec3 ridgePoint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nridgePoint=(modelMatrix*vec4(transformed,1.0)).xyz;');
  s.fragmentShader='varying vec3 ridgePoint;\nuniform vec3 ridgeAir;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   float distXZ=length(ridgePoint.xz-cameraPosition.xz);
   float ridgeDepth=smoothstep(${near.toFixed(1)},${far.toFixed(1)},distXZ);
   float ridgeHeight=smoothstep(0.0,30.0,ridgePoint.y);
   float ridgeFade=mix(${lo},${hi},ridgeDepth)+.077*(1.0-ridgeHeight);
   outgoingLight=mix(outgoingLight,ridgeAir,ridgeFade);
   #include <opaque_fragment>`);
 };
 m.customProgramCacheKey=()=>`north-pasture-watershed-${near}-${far}`;
}
export function buildNorthPastureWatershed(scene,base){
 const box=new T.Box3().setFromObject(base,true),original=base.getObjectByName('WIP_precinct_ground');
 if(!original?.geometry||box.min.z> -240||box.min.z< -247)throw Error('Unexpected native north horizon edge');
 const nativeGround=original.geometry,root=new T.Group(),folds=[];
 root.name='Past the North Oval · broken upland above the back paddock';
 for(const [i,b] of bound.entries()){
  if(b.z1>box.min.z-4.5)throw Error('Horizon must remain entirely past source boundary');
  const p=[],c=[],ind=[],xN=140,zN=44,colors=b.palette.map(C);let height=0;
  for(let j=0;j<=zN;j++)for(let k=0;k<=xN;k++){
   const x=L(b.left,b.right,k/xN),z=L(b.z0,b.z1,j/zN),y=grade(b,x,z);
   height=Math.max(height,y);
   let slope=Math.hypot(grade(b,x+1,z)-y,grade(b,x,z+1)-y);
   const pocket=noise(x*.20,z*.19),drains=.5+.5*Math.sin((y+.26*z+x*.10)*.98+noise(x*.114,z*.164)*4.2);
   const stratum=S(drains,.51,.89)*S(slope,.35,1.18);
   const skin=colors[0].clone().lerp(colors[1],.10+.51*pocket+.19*S(y,15,42))
    .lerp(colors[2],stratum*.46+.18*S(slope,.73,1.27)).multiplyScalar(.80+.31*noise(x*.60+4,z*.69));
   p.push(x,y,z);c.push(skin.r,skin.g,skin.b);
   if(j&&k){
    const a=j*(xN+1)+k,d=xN+1;
    ind.push(a,a-d,a-1,a-1,a-d,a-d-1);
   }
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
   .setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ind);
  g.computeVertexNormals();
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.97,fog:false,side:T.DoubleSide});
  atmosphere(m,C(b.tone),i?200:135,i?450:340,i?.59:.30,i?.90:.69);
  const mesh=new T.Mesh(g,m);mesh.name=i?'Broken snowless divide':'Near fold of the riding watershed';
  root.add(mesh);folds.push({northEdge:b.z0,southEdge:b.z1,peakMeters:+height.toFixed(2),triangles:ind.length/3});
 }
 scene.add(root);
 return {root,toggle(on){
  if(original.geometry!==nativeGround)throw Error('The ridges must not replace the original ground');
  root.visible=!!on;
 },receipt:{folds,nativeNorthEdge:box.min.z,visualOnly:true,addedColliders:0,drawBatches:2}};
}
