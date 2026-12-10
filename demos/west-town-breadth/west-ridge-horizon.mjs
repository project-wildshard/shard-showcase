import * as T from 'three';

const smooth=T.MathUtils.smoothstep, lerp=T.MathUtils.lerp;
const C=x=>new T.Color(x);
function hash(x,z,k=0){
 const a=Math.sin(x*127.1+z*311.7+k*39.991)*43758.5453;
 return a-Math.floor(a);
}
function field(x,z,amp){
 const a=Math.floor(x),b=Math.floor(z),fx=smooth(x-a,0,1),fz=smooth(z-b,0,1);
 return (lerp(lerp(hash(a,b),hash(a+1,b),fx),lerp(hash(a,b+1),hash(a+1,b+1),fx),fz)-.5)*amp;
}
const bump=(z,center,r)=>Math.exp(-((z-center)**2)/(r*r));
const bands=[
 {x0:-294,x1:-250.4,z0:-206,z1:207,amplitude:1,lobes:[[-100,25,49],[-59,30,36],[-32,15,19],[20,11,29],[57,24,28],[85,39,41],[141,21,52]],grass:'#617759',shadow:'#425d4e',rock:'#858578',woods:186},
 {x0:-352,x1:-291,z0:-218,z1:231,amplitude:1.08,lobes:[[-137,40,35],[-83,43,35],[-24,40,45],[21,31,43],[102,36,36],[172,45,49]],grass:'#78867f',shadow:'#677874',rock:'#8b9390',woods:0}
];
function grade(b,x,z){
 const s=(b.x1-x)/(b.x1-b.x0);
 const ridge=Math.sin(Math.PI*s)**1.42,center=bump(z,8,24.5);
 const envelope=b.lobes.reduce((p,[k,a,r])=>p+a*bump(z,k,r),0);
 const n=field(x*.104,z*.073,5.8)+field(x*.23,z*.16,2.6)+field(x*.52,z*.36,1.22);
 const land=b.amplitude*(envelope+.25*n-7.1*center);
 return -.45+Math.max(0,land*ridge+ridge*n);
}
function mesh(group,name,positions,colors,indices,roughness){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(indices);
 g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness}));m.name=name;m.receiveShadow=false;m.castShadow=false;group.add(m);
 return g.index.count/3;
}

// Art-only watershed outside the original west boundary. Neither the
// original terrain nor any route, climbing point, or grapple asset is edited.
export function buildWestRidgeHorizon({scene,nativeBounds}){
 const group=new T.Group();group.name='Beyond the West Gate: two folded watershed ridges';const summary=[];
 for(const b of bands){
  if(b.x1>=nativeBounds.min.x-3||b.x0>=b.x1)throw Error('West ridge must stay outside source boundary');
  const X=34,Z=186,vertices=[],colors=[],indices=[];
  const grass=C(b.grass),shade=C(b.shadow),rock=C(b.rock);
  let peak=0;
  for(let j=0;j<=Z;j++)for(let i=0;i<=X;i++){
   const x=lerp(b.x0,b.x1,i/X), z=lerp(b.z0,b.z1,j/Z),y=grade(b,x,z);
   peak=Math.max(y,peak);vertices.push(x,y,z);
   const slope=Math.max(Math.abs(y-grade(b,Math.min(x+.6,b.x1),z)),Math.abs(y-grade(b,x,z+.6)));
   const streak=.5+.5*Math.sin(y*.71+x*.26+field(x*.10,z*.16,2.2));
   const woods=smooth(field(x*.103+1,z*.063,1),-.12,.31)*(1-smooth(y,14,33));
   const c=grass.clone().lerp(shade,.15+.27*smooth(field(x*.16,z*.16,1),-.5,.5)+woods*.23).lerp(rock,smooth(slope,.32,1.13)*(.21+.31*streak));
   c.multiplyScalar(.88+.19*hash(i,j,3)*.48+.13*streak);colors.push(c.r,c.g,c.b);
   if(i&&j){const n=j*(X+1)+i;indices.push(n,n-X-1,n-1,n-1,n-X-1,n-X-2);}
  }
  const landTriangles=mesh(group,'Far fold terrain',vertices,colors,indices,.99);
  const p=[],c=[],ix=[];let trees=0;
  for(let n=0;n<b.woods*7&&trees<b.woods;n++){
   const x=lerp(b.x0+5,b.x1-4,hash(n,8,9)),z=lerp(-180,185,hash(n,11,4)),y=grade(b,x,z);
   if(y<2.4||y>24.8||Math.abs(z)<15||field(x*.113+1,z*.082,1)<.015)continue;
   const h=1.46+2.48*hash(n,3,41),w=.69+.69*hash(n,17,6),offset=p.length/3;
   const palette=C('#455a49').lerp(C('#748069'),hash(n,9,14)*.55);
   const cols=7,rings=[[.14,.38],[.33,.91],[.51,.70],[.67,.76],[.82,.45],[1,.035]];
   for(const [j,[s,r]] of rings.entries())for(let k=0;k<cols;k++){
    const a=2*Math.PI*k/cols,wrap=.83+.26*hash(n+k,j,83),rad=w*r*wrap;
    p.push(x+rad*Math.cos(a)+s*.18*Math.sin(n),y+s*h,z+rad*Math.sin(a));
    const v=palette.clone().multiplyScalar(.78+.26*s+.2*hash(k,j,n));c.push(v.r,v.g,v.b);
    if(j){const a=offset+j*cols+k,d=offset+j*cols+(k+1)%cols;ix.push(a,d,d-cols,a,d-cols,a-cols);}
   }
   trees++;
  }
  const treeTriangles=trees?mesh(group,'Distant coppice clusters',p,c,ix,.99):0;
  summary.push({x:[b.x0,b.x1],z:[b.z0,b.z1],peak,trees,triangles:landTriangles+treeTriangles});
 }
 scene.add(group);
 return {folds:summary,sourceWestEdge:nativeBounds.min.x,distantVisualOnly:true,nativeCollisionChanged:false,nativeTerrainChanged:false};
}
