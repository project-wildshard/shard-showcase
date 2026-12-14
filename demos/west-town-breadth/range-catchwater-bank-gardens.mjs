import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const bases=['#3d523d','#475c42','#657052','#6a7349','#757954'].map(C);
const ends=['#8c8e58','#9c9e73','#a5a471','#7e936b','#bec18e'].map(C);
const petals=['#b9ac87','#a89c81','#928b7a','#b7ae9c'].map(C);
const bends=[.18,-.21,.25],widths=[1.39,2.15,1.63];
function rand(seed){
 let x=seed>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};
}
function drawing(){
 const p=[],c=[],tri=[];
 const point=(v,col)=>{const n=p.length/3;p.push(v.x,v.y,v.z);c.push(col.r,col.g,col.b);return n;};
 return {
  quad(a,b,d,e,l,m){const q=[point(a,l),point(b,l),point(d,m),point(e,m)];tri.push(q[0],q[1],q[2],q[0],q[2],q[3]);},
  face(a,b,d,l,m){tri.push(point(a,l),point(b,l),point(d,m));},
  finish(name,rough=.92){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(tri);
   g.computeVertexNormals();g.computeBoundingSphere();
   const o=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:rough}));
   o.name=name;o.castShadow=true;o.receiveShadow=true;return o;
  }
 };
}
export function growRangeCatchwaterBanks(scene,base,floor,view,waterRows){
 const terrain=base.getObjectByName('WIP_precinct_ground'),original=terrain?.geometry;
 if(!original||waterRows?.length!==3)throw Error('Need the original ground, route and three fitted water bodies');
 const course=Array.from({length:132},(_,j)=>view(j/131).eye);
 const support=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(o.isMesh&&!o.isInstancedMesh&&o!==terrain&&o.material?.transparent!==true){
   const b=new T.Box3().setFromObject(o,true),s=b.getSize(V());
   if(s.x<40&&s.y<12&&s.z<36&&b.min.z<151&&b.max.z>58&&b.min.x< -17&&b.max.x> -77&&b.min.y<1.75&&b.max.y>.20)support.push([o,b]);
  }
 });
 const ray=new T.Raycaster(V(),V(0,-1,0),0,3.6),m=drawing(),f=drawing();
 let plants=0,flowers=0,rays=0,routeGap=Infinity;
 const counts=[];
 for(const [i,{centre:[x,z],lengthMetres:nameLength}] of waterRows.entries()){
  const r=rand(467373+i*3781),theta=bends[i],w=widths[i],
   css=Math.cos(theta),sss=Math.sin(theta),l=nameLength;
  let bankPlants=0;
  for(const side of [-1,1])for(let j=0;j<177;j++){
   const v=(j+.27+.44*r())/177,t=(v-.5)*l;
   if(Math.sin(23*v+i*3)+Math.sin(11*v+2.1*side)+r()*.91 < -.46)continue;
   const u=side*(w*.71+.34+2.30*r()**2.02);
   const a=x+u*css+t*sss,b=z-u*sss+t*css;
   const clear=Math.min(...course.map(([cx,,cz])=>Math.hypot(a-cx,b-cz)));
   if(clear<2.95)continue;
   const y=floor(a,b);rays++;if(!Number.isFinite(y)||y<-.16||y>.28)continue;
   ray.ray.origin.set(a,3.24,b);
   if(ray.intersectObjects(support.filter(([,q])=>a>=q.min.x&&a<=q.max.x&&b>=q.min.z&&b<=q.max.z).map(([s])=>s),false).some(hit=>hit.point.y>y+.13))continue;
   routeGap=Math.min(clear,routeGap);plants++;bankPlants++;
   const p=V(a,y+.003,b),s=.22+.88*r()**1.38,baseC=bases[(j+i)%bases.length],tip=ends[(j+i*2)%ends.length];
   for(let k=0;k<7;k++){
    const ang=r()*Math.PI*2,run=V(Math.cos(ang),0,Math.sin(ang)),n=V(-run.z,0,run.x);
    const width=.014+.04*r(),ht=s*(.38+.29*r()),bow=ht*(.21+.41*r());
    const o=p.clone().addScaledVector(run,.035+r()*.08),me=o.clone().addScaledVector(run,bow*.41).add(V(.022,ht*.59,-.026)),
     end=o.clone().addScaledVector(run,bow).add(V(.057,ht,-.058));
    const a0=o.clone().addScaledVector(n,-width*.29),a1=o.clone().addScaledVector(n,width*.29),
     b0=me.clone().addScaledVector(n,-width*.71),b1=me.clone().addScaledVector(n,width*.71);
    m.quad(a0,a1,b1,b0,baseC,tip);m.face(b0,b1,end,tip,baseC);
    if(k===0&&s>.45&&r()<.76){
     const a=end.clone().add(V(.065,.15,-.028)),b=a.clone().addScaledVector(run,.039),c=a.clone().addScaledVector(run,-.056);
     f.face(end,b,c,baseC,tip);
     for(let k=0;k<6;k++){
      const x=Math.cos(k*Math.PI/3),z=Math.sin(k*Math.PI/3);
      const q=petals[(j+i+k)%petals.length],r=.038+.012*(k%2);
      f.face(a.clone().add(V(x*r,-.003,z*r)),a.clone().add(V(-z*.017,.034,x*.017)),a.clone().add(V(z*.025,.013,-x*.025)),q,q);
     }
     flowers++;
    }
   }
  }
  if(bankPlants<56)throw Error('Each spring bank must be well-rooted on original soil');
  counts.push(bankPlants);
 }
 const root=new T.Group();root.name='South Range · wetland drifts across the three catchwater lots';
 root.add(m.finish('Curved sedge and iris blades'),f.finish('Cream buds over live herb stems',.88));
 scene.add(root);
 return {root,toggle(on){if(terrain.geometry!==original)throw Error('Cannot modify the signed Range terrain');root.visible=!!on;},
  receipt:{rootedDrifts:counts,rootedTufts:plants,floweringStems:flowers,groundRays:rays,
   clearOriginalRouteMetres:+routeGap.toFixed(2),originalFootwayUnchanged:true,addedColliders:0,extraDraws:2}};
}
