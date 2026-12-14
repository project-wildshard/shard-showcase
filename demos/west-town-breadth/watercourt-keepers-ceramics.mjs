import * as T from 'three';
const V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x),E=T.MathUtils.lerp;
const R=(a,b)=>{const k=Math.sin(a*51.29+b*42.61+.022)*42048.31;return k-Math.floor(k);};
const plans=[
 {story:'Cistern rain gauge',x:-42.40,side:1,span:[36.51,39.15],options:[[37.91,2.83],[37.85,2.72],[37.96,2.94]],w:1.96,h:.84,type:0},
 {story:'Canal flow and sluice hours',x:-42.40,side:1,span:[44.37,46.92],options:[[45.63,2.84],[45.67,2.69],[45.64,2.97]],w:2.03,h:.85,type:1},
];
const glass=['#294d55','#476f75','#bfb3a0','#a56e50','#c49e6a','#6b7b68','#93816a'].map(C);
const frame=['#514735','#71634c','#83765d'].map(C);
function batch(){
 const pos=[],cols=[],ix=[];
 function add(p,c,f){const n=pos.length/3;pos.push(...p.flat());for(const a of c)cols.push(...a.toArray());ix.push(...f.map(x=>x+n));}
 function mesh(name,rough,metal){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(cols,3)).setIndex(ix);
  g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
  const m=new T.Mesh(g,new T.MeshStandardMaterial({roughness:rough,metalness:metal,side:T.DoubleSide,vertexColors:true}));
  m.name=name;m.receiveShadow=true;return m;
 }
 return {add,mesh};
}
function motif(u,v,j){
 if(Math.abs(u)>.930||Math.abs(v)>.890)return (Math.round((v+u)*14)%4===0)?4:0;
 const r=Math.hypot(u*1.11,v*.89),d=Math.abs(u*1.3-v*.63),a=Math.atan2(v,u);
 if(j===0){
  const channel=Math.sin(u*6.4+.55)*.233;
  if(Math.abs(r-.28)<.070||Math.abs(r-.48)<.040&&v>.06)return 4;
  if(Math.abs(v-channel)<.059||Math.abs(v-channel+.21)<.044)return 1;
  return v<-.56&&Math.abs(Math.sin(u*18.))>.71?3:2;
 }
 if(j===1){
  const wave=(.070+.075*(1.-Math.abs(u)))*Math.sin(u*11.8+.31);
  if(Math.abs(v+u*.28+wave)<.12)return 1;
  if(Math.abs(v+u*.28+wave-.24)<.05||Math.abs(v+u*.28+wave+.25)<.05)return 5;
  if(r<.41&&Math.abs(Math.cos(a*5.))>.80)return 4;
  return (Math.abs(v)>.51&&Math.abs(u)>.57&&d<.72)?3:2;
 }
 if(j===2){
  const gate=Math.sqrt(Math.pow(u*.54,2.)+v*v);
  if(Math.abs(gate-.54)<.073&&v>-.36||Math.abs(v+.48)<.05&&Math.abs(u)<.84)return 1;
  if(Math.abs(u)<.20&&v<.45&&v>-.35)return 0;
  return gate<.31||Math.abs(v-.62)<.035?4:2;
 }
 if(Math.abs(Math.sin(4.8*u+Math.cos(v*3.)*.26))<.22&&v<.58&&v>-.53)return 1;
 if(Math.abs(v+.54)<.051||Math.abs(v-.49)<.041)return 3;
 return Math.abs(u)+Math.abs(v)*.92<.29?4:2;
}
export function buildWatercourtKeepersCeramics(scene){
 const wall=scene.getObjectByName('Range watercourt, five lots and fitted stone gutters');
 if(!wall?.isGroup)throw Error('The signed Range building group is required');
 scene.updateMatrixWorld(true);
 const walls=wall.children.filter(o=>o.isMesh&&o.geometry?.getAttribute('position')?.count>300&&
   /plaster|limestone|stone|oak/i.test(o.material?.name+' '+o.name));
 if(walls.length<2)throw Error('Native wall material sources are missing');
 const refs=walls.map(o=>[o,o.geometry]);
 const root=new T.Group();root.name='Range Watercourt · glazed charts on original working walls';
 const glaze=batch(),fired=batch(),ray=new T.Raycaster(),normalMatrix=new T.Matrix3(),normal=V(0,0,0);let tiles=0,tested=0;
 const found=[];
 const check=(p,z,y)=>{
  ray.set(V(p.x+1.25*p.side,y,z),V(-p.side,0,0));ray.near=0;ray.far=1.56;
  const hit=ray.intersectObjects(walls,false).find(t=>{
   normalMatrix.getNormalMatrix(t.object.matrixWorld);normal.copy(t.face.normal).applyNormalMatrix(normalMatrix);
   return normal.x*p.side>.69&&Math.abs(t.point.x-p.x)<.22;
  });
  tested++;return hit?.point.x??null;
 };
 for(const spec of plans){
  let place=null;
  for(const [z,y] of spec.options){
   if(z-spec.w*.50<spec.span[0]||z+spec.w*.50>spec.span[1])continue;
   const fs=[];
   for(const u of [-1,-.5,0,.5,1])for(const v of [-1,-.5,0,.5,1])fs.push(check(spec,z+u*spec.w*.49,y+v*spec.h*.50));
   if(fs.some(x=>x===null))continue;
   if(Math.max(...fs)-Math.min(...fs)>.067)continue;
   // Seat the entire ceramic inset in a sufficiently flat render bay.
   place=[z,y,spec.side>0?Math.max(...fs):Math.min(...fs)];break;
  }
  if(!place)continue;
  const [z0,y0,x0]=place,[nx,ny]=[24,spec.h>.6?11:8],h=spec.h;
  const at=(z,y,depth)=>[x0+depth*spec.side,y0+y,z0+z];
  function plaque(w,height,z,y,depth,c,to){
   const x=w/2,h0=height/2;
   to.add([at(z-x,y-h0,depth),at(z+x,y-h0,depth),at(z-x,y+h0,depth),at(z+x,y+h0,depth)],[c,c,c,c],[0,1,2,1,3,2]);
  }
  plaque(spec.w+.087,h+.084,0,0,.015,frame[0],fired);
  plaque(spec.w+.035,.033,0,-h*.5-.016,.066,frame[2],fired);
  plaque(spec.w+.035,.028,0,h*.5+.016,.066,frame[2],fired);
  for(const side of [-1,1])plaque(.026,h+.040,side*(spec.w*.5+.016),0,.062,frame[1],fired);
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
   const a=E(-spec.w/2,spec.w/2,i/nx)+.004,b=E(-spec.w/2,spec.w/2,(i+1)/nx)-.004;
   const c=E(-h/2,h/2,j/ny)+.004,d=E(-h/2,h/2,(j+1)/ny)-.004;
   const s=spec.type*749+i*71+j*8,k=.008,delta=.055+.008*R(s,9),off=.023;
   const id=motif((2*i+1)/nx-1,(2*j+1)/ny-1,spec.type);
   const tint=glass[id].clone().lerp(glass[Math.abs(i+2*j)%3],.012+.052*R(s,11)).multiplyScalar(.81+.30*R(s,3));
   const p=[at(a,c,off),at(b,c,off),at(b,d,off),at(a,d,off),
    at(a+k,c+k,delta),at(b-k,c+k,delta),at(b-k,d-k,delta),at(a+k,d-k,delta)];
   const shade=tint.clone().multiplyScalar(.67);
   glaze.add(p,[shade,shade,shade,shade,tint,tint,tint.clone().multiplyScalar(1.10),tint],[4,5,6,4,6,7,0,1,4,1,5,4,1,2,5,2,6,5,2,3,6,3,7,6,3,0,7,0,4,7]);
   tiles++;
  }
  found.push({name:spec.story,center:[x0,y0,z0].map(v=>+v.toFixed(3)),width:spec.w,minY:+(y0-h/2-.04).toFixed(3)});
 }
 if(found.length!==2||tiles!==528)throw Error('Both original fountain mural bays must be supported: '+found.map(x=>x.name).join(', '));
 root.add(glaze.mesh('Individual warm-toned and blue fired ceramic tesserae',.51,.08),fired.mesh('Oak and dark clay panel rebates',.89,0));
 scene.add(root);
 const toggle=on=>{if(refs.some(([o,g])=>o.geometry!==g))throw Error('Original Watercourt facade moved');root.visible=!!on;};
 return {root,toggle,receipt:{sceneryOnly:true,originalWallSlotsAndRoutesUnchanged:true,ceramicPanels:found,
  glazedTesserae:tiles,wallProofRays:tested,addedColliders:0,drawBatches:2}};
}
