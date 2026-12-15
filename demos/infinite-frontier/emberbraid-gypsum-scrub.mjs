import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {EMBERBRAID,emberLocal,emberSeat,gypsumRouteV} from './emberbraid-fan-field.mjs';
const seg=448,H=(i,j)=>hash(i,j,611447),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const floor=(s,v)=>{const p=emberSeat(s,v);return groundAtWalk(p.x,p.z);};
const start=4260,end=8870;
export const gypsumScrubBand=(x,z)=>{const p=emberLocal(x,z);return p.s>start-540&&p.s<end+535&&Math.abs(gypsumRouteV(p.s)-p.v)<500?Math.floor((p.s-start)/seg):null;};
export function seedGypsumScrub(tile){
 const placements=[];
 for(let i=0;i<104;i++){
  const key=tile*113+i,s=start+tile*seg+(i+H(key,1))*(seg/104);
  if(s<start||s>end)continue;
  const sign=H(key,2)>.46?1:-1;
  const bar=.5+.5*Math.sin((s-start)*.029+sign);
  const d=8.4+(H(key,3)**1.6)*(27+64*bar);if(H(key,4)>.70+bar*.25)continue;
  const v=gypsumRouteV(s)+sign*d,y=floor(s,v);
  const slope=Math.hypot(floor(s+1.7,v)-y,floor(s,v+1.7)-y)/1.7;
  if(y<65||slope>.56)continue;
  const size=.39+H(key,5)**1.72*.99+bar*.11;
  placements.push({s,v,y:y-.075*size,scale:size,type:H(key,6)>.55?1:0,yaw:H(key,7)*Math.PI*2});
 }
 return placements;
}
function makeProfile(type){
 const position=[],color=[],index=[];
 const wood=new T.Color(type===0?'#735e48':'#7c6b50'), leafA=new T.Color(type===0?'#62724b':'#92916c'), leafB=new T.Color(type===0?'#9a9968':'#c2b994');
 const push=(p,c)=>{position.push(p.x,p.y,p.z);color.push(c.r,c.g,c.b);return position.length/3-1;};
 for(let b=0;b<8;b++){
  const theta=b*2.399963+type*.67,dx=Math.cos(theta),dz=Math.sin(theta),reach=.24+H(b,type+81)*.64,height=.27+H(b,type+21)*.74;
  const along=k=>V(dx*reach*k**1.52+.09*k*k,height*k*(1+.11*Math.sin(k*3.1)),dz*reach*k**1.52+.12*k*k);
  let rings=[];
  for(let i=0;i<=5;i++){
   const t=i/5,p=along(t),p0=along(Math.max(0,t-.04)),p1=along(t+.04);
   const direction=p1.sub(p0).normalize(),normal=V(-dz,0,dx);
   const side=new T.Vector3().crossVectors(direction,normal).normalize();
   const r=(1-t)*.025+.008,row=[];
   for(let j=0;j<5;j++){
    const a=j*Math.PI*2/5;
    row.push(push(p.clone().addScaledVector(normal,r*Math.cos(a)).addScaledVector(side,r*Math.sin(a)),wood));
   }
   if(i)for(let j=0;j<5;j++){const n=(j+1)%5;index.push(rings[j],rings[n],row[j],rings[n],row[n],row[j]);}
   rings=row;
  }
  for(let f=0;f<13;f++){
   const t=.23+.749*f/12,g=along(t),a=theta+((f%2)*2-1)*(1.08+.46*H(b*19+f,30));
   const len=(type===0?.30:.25)*(1-.46*t)*(.73+.49*H(b*19+f,31)),w=len*(type===0?.14:.22);
   const d=V(Math.cos(a),.32+.32*H(b*19+f,39),Math.sin(a)).normalize(),side=V(-d.z,0,d.x).normalize();
   const c=leafA.clone().lerp(leafB,H(b*19+f,33)*.86),mid=g.clone().addScaledVector(d,len*.55),tip=g.clone().addScaledVector(d,len);
   const stem=push(g,c),m=push(mid.clone().add(V(0,w*.54,0)),c.clone().multiplyScalar(1.08));
   const left=push(mid.clone().addScaledVector(side,w),c.clone().multiplyScalar(.82)),right=push(mid.clone().addScaledVector(side,-w),c);
   const point=push(tip,c.clone().lerp(leafB,.52));
   index.push(stem,left,m,stem,m,right,m,left,point,m,point,right);
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(position,3)).setAttribute('color',new T.Float32BufferAttribute(color,3)).setIndex(index);
 g.computeVertexNormals();return g;
}
export function buildGypsumScrub(band){
 const root=new T.Group(),rows=[band-1,band,band+1].flatMap(seedGypsumScrub);
 root.name='Gypsum Saddle · sunward scrub';
 root.position.set(EMBERBRAID.x,0,EMBERBRAID.z);root.rotation.y=EMBERBRAID.yaw;
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94});
 const batches=[0,1].map(type=>{
  const g=makeProfile(type),data=rows.filter(r=>r.type===type),b=new T.InstancedMesh(g,mat,data.length),o=new T.Object3D();let i=0;
  for(const r of data){
   o.position.set(r.s,r.y,r.v);o.rotation.y=r.yaw;o.scale.set(r.scale,r.scale*(type===0?.89:.75),r.scale);o.updateMatrix();b.setMatrixAt(i++,o.matrix);
  }
  b.computeBoundingSphere();root.add(b);return b;
 });
 return {root,band,receipt:{rootedShrubs:rows.length,draws:2,spanMetres:3*seg},dispose(){for(const b of batches){b.geometry.dispose();b.dispose();}mat.dispose();}};
}
