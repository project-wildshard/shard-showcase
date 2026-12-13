import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const C=s=>new T.Color(s), V=(...p)=>new T.Vector3(...p),lerp=T.MathUtils.lerp;
const specs=[
 {id:'Mercer crossing',axis:'z',lots:[3,4],span:[-6.36,6.36],runs:[[-87.1,-84.15],[-82.74,-80.15]],
  height:[5.72,5.83],hue:['#857d62','#cab98d','#925b45'],seed:61},
 {id:'Cross Lane market',axis:'x',lots:[5,4],span:[-104.36,-88.64],runs:[[8.35,11.21],[12.68,15.73]],
  height:[5.42,5.63],hue:['#6e8073','#b3a783','#8d7049'],seed:163}
];
const R=k=>{const v=Math.sin(k*87.36+1.08)*44217.014;return v-Math.floor(v);};
const warp=(axis,a,v,y)=>axis==='z'?V(a,y,v):V(v,y,a);
const num=(x)=>Number(x.toFixed(4));
function rope(group,curve,r,c){
 const m=new T.Mesh(new T.TubeGeometry(curve,18,r,6,false),new T.MeshStandardMaterial({color:c,roughness:.96}));
 m.castShadow=true;m.receiveShadow=true;group.add(m);
 return m;
}
function fabric(group,at,palette,seed){
 const n=36,m=20,P=[],K=[],I=[];
 const [shade,cloth,stripe]=palette.map(C);
 for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
  const u=i/n,v=j/m,p=at(u,v);
  P.push(p.x,p.y,p.z);
  const border=Math.min(v,1-v),band=(border<.085||Math.abs(v-.118)<.018||Math.abs(v-.882)<.018);
  const pastel=cloth.clone().lerp(shade,.20+.16*Math.sin(u*7+v*8+seed)+.10*Math.cos(u*20+v*15));
  const color=pastel.lerp(stripe,band?.88:.06).multiplyScalar(.91+.10*R(i*173+j*31+seed));
  K.push(color.r,color.g,color.b);
  if(i<n&&j<m){const s=i*(m+1)+j;I.push(s,s+m+1,s+1,s+1,s+m+1,s+m+2);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3))
  .setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);g.computeVertexNormals();
 const surf=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide}));
 surf.castShadow=true;surf.receiveShadow=true;group.add(surf);return I.length/3;
}
export function hangMarketStreetSails({scene,lots,floorY}){
 const source=scene.children.find(o=>o.name.startsWith('Main Street lease lots:'));
 if(!source)throw Error('Missing rebuilt street supports');
 scene.updateMatrixWorld(true);
 const root=new T.Group(),d=drafter(),ray=new T.Raycaster(),proof=[];
 const flax=C('#77654a'),seam=C('#9b8767'),oxidized=C('#655947'),stone=C('#a1937b');
 root.name='Main Street and Cross Lane tensioned market sails';
 for(const q of specs){
  const posts=q.lots.map(i=>lots[i-1]);
  const gauge=q.axis==='z'?[posts[0].z1-.36,posts[1].z0+.36]:[posts[0].x1-.36,posts[1].x0+.36];
  if(gauge.some((x,i)=>Math.abs(x-q.span[i])>1e-6))throw Error(q.id+' frontage has moved');
  const supports=[],floors=[],panels=[];
  const dir=q.axis==='z'?V(0,0,1):V(1,0,0);
  for(const [i,run] of q.runs.entries()){
   const [a,b]=run, y0=q.height[0]+i*.108, y1=q.height[1]-i*.081;
   const anchors=[];
   for(const [j,u] of [a,b].entries()){
    for(const [k,line] of q.span.entries()){
     const sign=k?1:-1,desired=k?y1:y0,lineOf=q.axis==='z'?'z':'x';
     let h=null;
     // The survey is a seat search, not permission to hang from air or a
     // glazed aperture. Start at the design peg and move within its pier.
     for(const [du,dy] of [[0,0],[.24,0],[-.24,0],[.46,0],[-.46,0],[0,.29],[.42,.26],[-.42,.26],[.61,.31],[-.61,.31],[0,.52],[-.33,.52],[.33,.52],[0,.71],[-.33,.71],[.33,.71]]){
      const p=warp(q.axis,u+du,line-sign*1.45,desired+dy);
      ray.set(p,dir.clone().multiplyScalar(sign));ray.far=1.85;
      h=ray.intersectObject(source,true).find(r=>Math.abs(r.point[lineOf]-line)<.095&&/plaster|limestone|oak/.test(r.object.name));
      if(h)break;
     }
     if(!h)throw Error(q.id+' missing visual anchor '+[u,line,desired]);
     const s=h.point,point=s.clone().addScaledVector(dir,-sign*.156);
     anchors.push(point);supports.push(s.toArray().map(num));
     const horizontal=q.axis==='z';
     d.box('limestone',horizontal?.29:.24,.39,horizontal?.24:.29,s.x,s.y,s.z,stone);
     const ring=new T.TorusGeometry(.076,.025,7,16);
     if(!horizontal)ring.rotateY(Math.PI/2);
     d.add('iron',ring.translate(point.x,point.y,point.z),oxidized,null,.016,q.seed+j*13+k);
    }
   }
   for(let j=0;j<=8;j++)for(const k of [.25,.5,.75]){
    const s=warp(q.axis,lerp(a,b,k),lerp(...q.span,.10+.80*j/8),0);
    const y=floorY(s.x,s.z);
    if(y===null||y<-.15||y>.29)throw Error(q.id+' sag checked against unsupported floor '+[s.x,s.z,y]);
    floors.push([s.x,y,s.z].map(num));
   }
   // Four independent tension points. The narrow channels between the
   // sails let in sun; the cloth drops in the middle rather than tiling flat.
   const top=(u,v)=>{
    const p=anchors[0].clone().lerp(anchors[1],u),r=anchors[2].clone().lerp(anchors[3],u);
    return p.lerp(r,v);
   };
   const runInset=q.axis==='z'?.074:.062;
   const spanInset=q.axis==='z'?.064:.054;
   const point=(u,v)=>{
    const u0=spanInset+(1-2*spanInset)*u,v0=runInset+(1-2*runInset)*v;
    const sag=Math.sin(u*Math.PI)**1.23,flap=Math.sin(v*Math.PI);
    const bowed=.51*sag+.22*sag*flap;
    const p=top(u0,v0);
    p.y-=bowed+.074*Math.sin(u*22+v*5+q.seed)*sag*(.36+.64*flap);
    const edge=.14*Math.sin(u*Math.PI)*(v-.5);
    if(q.axis==='z')p.x-=edge;else p.z-=edge;
    return p;
   };
   const triangles=fabric(root,point,q.hue,q.seed+i*19);
   for(const u of [0,1])for(const v of [0,1]){
    const a=top(u,v),b=point(u,v),c=a.clone().lerp(b,.54);c.y-=.028;
    rope(root,new T.CatmullRomCurve3([a,c,b]),.016,flax);
   }
   for(const v of [0,1])rope(root,new T.CatmullRomCurve3(Array.from({length:17},(_,k)=>point(k/16,v))),.020,seam);
   for(const u of [0,1])rope(root,new T.CatmullRomCurve3(Array.from({length:5},(_,k)=>point(u,k/4))),.018,seam);
   panels.push({run,triangles});
  }
  proof.push({id:q.id,lots:q.lots,axis:q.axis,supports,floors,panels});
 }
 const batches=d.attach(root);scene.add(root);
 const box=new T.Box3().setFromObject(root,true);
 if(box.min.y<4.40)throw Error('Sail or rig line dropped into clear access');
 return {streets:proof,batches,lowestPoint:num(box.min.y),visualOnly:true,collidersChanged:false};
}
