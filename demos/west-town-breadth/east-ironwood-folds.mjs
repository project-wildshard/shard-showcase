import * as T from 'three';

const mix=T.MathUtils.lerp, smooth=T.MathUtils.smoothstep, C=x=>new T.Color(x);
const H=(x,z,k=0)=>{
 const v=Math.sin(x*117.17+z*29.31+k*17.97)*43758.545312;
 return v-Math.floor(v);
};
function noise(x,z,k){
 const i=Math.floor(x),j=Math.floor(z),u=smooth(x-i,0,1),v=smooth(z-j,0,1);
 return mix(mix(H(i,j,k),H(i+1,j,k),u),mix(H(i,j+1,k),H(i+1,j+1,k),u),v)-.5;
}
const bell=(z,c,w)=>Math.exp(-(((z-c)/w)**2));
// Profiles place the low saddle off-axis behind the near side of the road.
// The two foreground bluffs do not repeat or mirror their silhouettes.
const folds=[
 {name:'North ferric escarpment',x0:112,x1:171,z0:-126,z1:30,bends:[[-93,25,44],[-61,33,23],[-38,21,17],[-22,10,15]],rock:'#8d7666',shade:'#53574e',wood:'#475842',key:12},
 {name:'South ironwood backs',x0:119,x1:177,z0:-28,z1:133,bends:[[25,13,20],[56,28,29],[86,20,36],[110,26,30]],rock:'#807967',shade:'#505f57',wood:'#4d6253',key:31},
 {name:'Distant watershed',x0:166,x1:219,z0:-182,z1:175,bends:[[-106,35,45],[-60,25,33],[-19,14,17],[10,21,26],[64,33,35],[130,40,41]],rock:'#8e9287',shade:'#647572',wood:'#65766e',key:73}
];
function height(b,x,z){
 const t=(x-b.x0)/(b.x1-b.x0),u=(z-b.z0)/(b.z1-b.z0);
 if(t<=0||t>=1||u<=0||u>=1)return -1.5;
 const h=b.bends.reduce((p,[c,a,w])=>p+a*bell(z,c,w),0);
 const warp=t+.16*Math.sin(t*Math.PI)*Math.sin(z*.085+b.key);
 const profile=Math.pow(Math.sin(Math.PI*warp),b.key===12?1.22:1.6);
 const taper=smooth(u,0,.12)*(1-smooth(u,.89,1));
 const erosion=noise(x*.087,z*.071,b.key)*7+noise(x*.20,z*.136,b.key+1)*2.5+noise(x*.44,z*.31,b.key+7)*.71;
 const strata=.29*Math.sin(h*profile*.88+z*.16+x*.18);
 return -1.5+Math.max(0,(h+erosion+strata)*profile*taper);
}
function batch(name,p,c,i,group){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
  .setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(i);
 g.computeVertexNormals();g.computeBoundingBox();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({roughness:.96,vertexColors:true}));m.name=name;group.add(m);
 return g;
}
export function buildEastIronwoodFolds({scene,groundEdge}){
 if(!Number.isFinite(groundEdge)||groundEdge>110.01)throw Error('East source terrain limit changed');
 const group=new T.Group();group.name='Beyond East Gate · weathered ironwood valley';
 const bands=[];
 for(const b of folds){
  const p=[],c=[],i=[],nx=44,nz=b.key===73?122:92;
  const rock=C(b.rock),shade=C(b.shade),wood=C(b.wood);
  let highest=-Infinity;
  for(let j=0;j<=nz;j++)for(let k=0;k<=nx;k++){
   const x=mix(b.x0,b.x1,k/nx),z=mix(b.z0,b.z1,j/nz),y=height(b,x,z);
   p.push(x,y,z);highest=Math.max(highest,y);
   const pitch=Math.hypot(height(b,x+.42,z)-height(b,x-.42,z),height(b,x,z+.42)-height(b,x,z-.42));
   const plane=smooth(pitch,.30,1.58)*smooth(y,2,11);
   const strata=.5+.5*Math.sin(y*1.12+x*.19+z*.115+noise(x*.11,z*.09,9)*2.2);
   const runoff=smooth(noise(x*.15,z*.043,b.key+3),-.32,.41);
   const col=wood.clone().lerp(shade,runoff*.53).lerp(rock,plane*(.52+.48*strata)).multiplyScalar(.88+.17*strata+.11*runoff);
   c.push(col.r,col.g,col.b);
   if(k&&j){const v=j*(nx+1)+k;i.push(v-nx-2,v-1,v-nx-1,v-nx-1,v-1,v);}
  }
  const rockG=batch(b.name,p,c,i,group);
  // Low crooked woodland clumps on the facing foothills, sparser on exposed ledges.
  const qp=[],qc=[],qi=[];
  let trees=0;
  for(let n=0,nMax=b.key===73?0:780;n<nMax;n++){
   const x=mix(b.x0+4,b.x1-6,H(n,7,b.key)),z=mix(b.z0+6,b.z1-6,H(n,33,b.key)),y=height(b,x,z);
   const slope=Math.abs(height(b,x+1,z)-y)+Math.abs(height(b,x,z+1)-y);
   if(y<1||y>23||slope>1.05||noise(x*.17,z*.081,27)<.02)continue;
   const off=qp.length/3,h=1.1+2.3*H(n,2,b.key),radius=h*(.26+H(n,17,b.key)*.2);
   const rings=[[.04,.035],[.35,.60],[.56,1],[.77,.79],[.96,.25],[1.035,.018]];
   const lean=(H(n,66,b.key)-.5)*.52,jog=H(n,93,b.key)*6.283;
   const tint=wood.clone().lerp(shade,H(n,61,b.key)*.40);
   for(let r=0;r<rings.length;r++)for(let k=0;k<8;k++){
    const [e,v]=rings[r],a=jog+Math.PI*k/4,w=v*radius*(.79+H(n,k+r*8,b.key)*.37);
    qp.push(x+Math.cos(a)*w+lean*e,y+h*e,z+Math.sin(a)*w+lean*e*.8);
    const col=tint.clone().multiplyScalar(.69+e*.45+H(n,k+71,b.key)*.19);qc.push(col.r,col.g,col.b);
    if(r){const cur=off+r*8+k,next=off+r*8+(k+1)%8;qi.push(cur,next,next-8,cur,next-8,cur-8);}
   }
   trees++;
  }
  const crownG=trees?batch(b.name+' · oak coppice',qp,qc,qi,group):null;
  const minimumX=Math.min(rockG.boundingBox.min.x,crownG?.boundingBox.min.x??Infinity);
  if(minimumX<groundEdge+1)throw Error('East backdrop intrudes on source terrain');
  bands.push({name:b.name,minimumX,highest,triangles:i.length/3+qi.length/3,trees});
 }
 scene.add(group);
 return {groundEdge,bands,backdropOnly:true,originalGroundAndRouteUnchanged:true};
}
