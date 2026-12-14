// Park's far skyline is a broad watershed, separated from the signed meadow.
// Two analytic folds leave the old procession opening free and define the distant horizon.
import * as T from 'three';
const C=x=>new T.Color(x);
const lerp=T.MathUtils.lerp, smooth=T.MathUtils.smoothstep;
const bump=(x,c,r)=>Math.exp(-Math.pow((x-c)/r,2));
function rand(a,b,n){const m=Math.sin(a*78.23+b*125.51+n*51.17)*77742.379;return m-Math.floor(m);}
function f(x,z,n){
 const a=Math.floor(x),b=Math.floor(z),u=smooth(x-a,0,1),v=smooth(z-b,0,1);
 return lerp(lerp(rand(a,b,n),rand(a+1,b,n),u),lerp(rand(a,b+1,n),rand(a+1,b+1,n),u),v);
}
const profiles=[
 {name:'South meadow pale foothills',near:2.25,depth:51,zfar:0,slopes:[[-190,27,43],[-152,42,42],[-121,18,33],[-67,22,34],[-39,35,36],[11,42,47],[53,31,46]],tone:'#71836d',dark:'#586c60',cliff:'#95906f'},
 {name:'Far slate watershed',near:42.5,depth:49,zfar:1,slopes:[[-196,40,48],[-149,39,42],[-108,26,36],[-67,32,37],[-29,49,43],[24,50,50],[65,37,43]],tone:'#7b8c82',dark:'#6c807b',cliff:'#90a092'},
];
export function buildParkSouthWatershed(scene,nativeBounds){
 if(!nativeBounds?.isBox3||!Number.isFinite(nativeBounds.max.z)||nativeBounds.max.z<157||nativeBounds.max.z>254)
  throw Error('Expected the signed full southern town landscape extent');
 const group=new T.Group();group.name='Park southern watershed skyline beyond the original playable footprint';
 const X=100,Z=22, x0=-263,x1=111,result=[],width=x1-x0;
 for(const [i,p] of profiles.entries()){
  const z0=nativeBounds.max.z+p.near,z1=z0+p.depth;
  function ground(x,z){
   const u=(x-x0)/width,Tz=(z-z0)/p.depth;
   const h=p.slopes.reduce((n,[c,a,r])=>n+a*bump(x,c,r),0)-12.8*bump(x,-94,32);
   const density=(f(x*.093,z*.083,i)-.5)*6.1+(f(x*.241,z*.200,i+5)-.5)*2.9+(f(x*.51,z*.48,i+13)-.5)*1.18;
   const edge=smooth(u,0,.14)*(1-smooth(u,.87,1));
   const wave=Math.pow(Math.max(0,Math.sin(Tz*Math.PI)),1.37);
   return -.6+Math.max(0,(h*.72+density)*edge*wave);
  }
  const geo=[],col=[],idx=[];
  const moss=C(p.tone),shade=C(p.dark),stone=C(p.cliff);
  let peak=0;
  for(let j=0;j<=Z;j++)for(let k=0;k<=X;k++){
   const x=lerp(x0,x1,k/X),z=lerp(z0,z1,j/Z),y=ground(x,z);
   peak=Math.max(peak,y);geo.push(x,y,z);
   const slope=Math.max(Math.abs(y-ground(x+.45,z)),Math.abs(y-ground(x,z+.45)));
   const green=f(x*.131,z*.147,i+19),fine=f(x*.73,z*.59,i+6);
   const wash=smooth(slope,.29,1.31)*(.33+.32*Math.sin(y*.51+x*.22));
   const v=moss.clone().lerp(shade,.24+.47*green).lerp(stone,wash).multiplyScalar(.91+.18*fine);
   col.push(...v.toArray());
   if(j&&k){const n=j*(X+1)+k;idx.push(n,n-X-1,n-1,n-1,n-X-1,n-X-2);}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(geo,3)).setAttribute('color',new T.Float32BufferAttribute(col,3)).setIndex(idx);
  g.computeVertexNormals();
  const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.99,metalness:0}));
  mesh.name=p.name;mesh.castShadow=false;mesh.receiveShadow=false;group.add(mesh);
  result.push({name:p.name,extentZ:[+z0.toFixed(2),+z1.toFixed(2)],peak:+peak.toFixed(2),triangles:idx.length/3});
 }
 scene.add(group);
 return {root:group,toggle:on=>group.visible=!!on,receipt:{layers:result,originalZEdge:nativeBounds.max.z,nearLayerGap:profiles[0].near,landscapeOnly:true,affectedNativeTriangles:0,addedColliders:0}};
}
