import * as T from 'three';
import {cloudPostRoadPoint,cloudPostRoadSegments} from './cloudroot-vale.mjs';
import {groundAtWalk,hash} from './world.mjs';
const base=cloudPostRoadPoint(0),noise=(i,j)=>hash(i,j,836019);
const hue=['#6c6650','#756c51','#635c48','#8f8061','#514d43','#aaa088','#645742'].map(c=>new T.Color(c));
export const cloudPostRoadNear=(x,z)=>Math.hypot(x-base.x,z-base.z)<1150;
export function cloudPostRoadSeat(){
 const a=cloudPostRoadPoint(.32),b=cloudPostRoadPoint(1.17);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.095};
}
export function buildCloudPostRoad(){
 const root=new T.Group();root.position.set(base.x,0,base.z);root.name='Stonebrook · mill road';
 const P=[],C=[],S=[],I=[];let length=0,maxGrade=0,posts=0;
 function add(x,y,z,c,f){
  const i=P.length/3;P.push(x-base.x,y,z-base.z);C.push(...c.toArray());S.push(f);return i;
 }
 function quad(a,b,c,d){const i=add(...a);add(...b);add(...c);add(...d);I.push(i,i+1,i+2,i,i+2,i+3);}
 const n=cloudPostRoadSegments*35,m=10;
 const left=(a,b)=>{const d=Math.hypot(b.x-a.x,b.z-a.z);return [(b.z-a.z)/d,(a.x-b.x)/d];};
 let last; const grid=[];
 for(let i=0;i<=n;i++){
  const u=cloudPostRoadSegments*i/n,c=cloudPostRoadPoint(u),v=left(cloudPostRoadPoint(Math.max(0,u-.015)),cloudPostRoadPoint(Math.min(cloudPostRoadSegments,u+.015)));
  const y=groundAtWalk(c.x,c.z);
  if(last){const d=Math.hypot(c.x-last.x,c.z-last.z);length+=d;maxGrade=Math.max(maxGrade,Math.abs(y-last.y)/d);}
  last={...c,y};
  for(let j=0;j<=m;j++){
   const k=2*j/m-1,edge=Math.abs(k),width=2.28+.32*Math.cos(length*.107)+.21*Math.sin(length*.57);
   const cross=k*width+(noise(i,j)-.5)*.10,x=c.x+v[0]*cross,z=c.z+v[1]*cross;
   const dusty=hue[0].clone().lerp(hue[1],noise(i>>2,j)).lerp(hue[2],.4+.5*Math.sin(k*6.5+length*.1)**2).multiplyScalar(.89+.18*noise(i,j+45));
   const a=add(x,groundAtWalk(x,z)+.036,z,dusty,edge);
   grid.push(a); if(i&&j){const b=i*(m+1)+j;I.push(grid[b-m-2],grid[b-1],a,grid[b-m-2],a,grid[b-m-1]);}
  }
  if(i%35===23){
   const x=c.x+v[0]*3.15,z=c.z+v[1]*3.15,y=groundAtWalk(x,z)-.15;
   for(const side of [-1,1]){
    const a=x+side*.156,b=z+side*.156,tone=hue[6].clone().multiplyScalar(side<0?.81:1);
    quad([a,y,z-.153,tone,0],[a,y,z+.153,tone,0],[a+.045,y+1.04,z+.142,tone,0],[a+.045,y+1.04,z-.142,tone,0]);
    quad([x-.156,y,b,tone,0],[x+.156,y,b,tone,0],[x+.20,y+1.04,b,tone,0],[x-.113,y+1.04,b,tone,0]);
    const flag=hue[5];quad([a+side*.004,y+.70,z-.13,flag,0],[a+side*.004,y+.70,z+.13,flag,0],[a+.042+side*.004,y+.90,z+.13,flag,0],[a+.042+side*.004,y+.90,z-.13,flag,0]);
   }posts++;
  }
 }
 const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('roadEdge',new T.Float32BufferAttribute(S,1)).setIndex(I);
 geom.computeVertexNormals();geom.computeBoundingSphere();
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1,polygonOffset:true,polygonOffsetFactor:-1});
 mat.onBeforeCompile=s=>{
  s.vertexShader='attribute float roadEdge; varying float rootEdge; varying vec3 rootStone;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrootEdge=roadEdge; rootStone=position;');
  s.fragmentShader=`varying float rootEdge; varying vec3 rootStone;
   float postRand(vec3 p){return fract(sin(dot(p,vec3(63.7,12.37,49.8)))*43758.5453);}
   float postNoise(vec3 p){vec3 a=floor(p),q=fract(p);q=q*q*(3.-2.*q);
    return mix(mix(mix(postRand(a),postRand(a+vec3(1,0,0)),q.x),mix(postRand(a+vec3(0,1,0)),postRand(a+vec3(1,1,0)),q.x),q.y),
      mix(mix(postRand(a+vec3(0,0,1)),postRand(a+vec3(1,0,1)),q.x),mix(postRand(a+vec3(0,1,1)),postRand(a+vec3(1,1,1)),q.x),q.y),q.z);}
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float n=postNoise(rootStone*1.9),grain=postNoise(rootStone*37.); if(rootEdge > .78+n*.28)discard;
   float ant=min(1.,.46/max(fwidth(rootStone.x*14.)+fwidth(rootStone.z*14.),.001));
   diffuseColor.rgb *= .81+.33*n+(.23*grain-.115)*ant;`);
 };
 const mesh=new T.Mesh(geom,mat);mesh.receiveShadow=true;root.add(mesh);
 return {root,receipt:{millRoadLength:length,millRoadMaxGrade:maxGrade,millRoadPosts:posts},dispose(){geom.dispose();mat.dispose();}};
}
