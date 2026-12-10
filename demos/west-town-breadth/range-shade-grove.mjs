import * as T from 'three';

// Source tree centers and the original individual crown envelopes, in metres.
// Seats and the path belong to the source scene and are not part of this swap.
const sites=[
 [-66.895,112.047,[-68.939,3.015,109.877],[-64.980,5.346,113.585],.25],
 [-61.895,115.047,[-63.648,2.826,113.155],[-60.183,4.887,116.306],1.71],
 [-39.895,129.546,[-42.120,3.386,127.204],[-37.854,5.961,131.258],2.35],
 [-35.895,131.045,[-37.658,2.750,129.146],[-34.176,4.796,132.316],.72],
 [-42.695,102.045,[-44.669,2.895,99.944],[-40.829,5.138,103.518],3.26],
];
const donorName=/range.*land.*five.*sculpted.*shade.*trees.*and.*seat.*blocks/i;
const materialKey=m=>m.name.split(' · ')[0];
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), C=x=>new T.Color(x);
const R=n=>{const v=Math.sin(n*19.733+45.21)*37109.771;return v-Math.floor(v);};
const darkBark=C('#514639'), paleBark=C('#84765c');
const leafColors=[['#414c35','#a6aa74'],['#42513b','#959860'],['#3d4a30','#b0a775'],['#4a5336','#9e985e'],['#3d4c37','#9ba36a']].map(p=>p.map(C));

function buffers(){
 const pos=[],rgb=[];
 return {
  face(a,b,c,t){
   for(const p of [a,b,c]){pos.push(p.x,p.y,p.z);rgb.push(t.r,t.g,t.b);}
  },
  mesh(name,options){
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
   geo.computeVertexNormals();
   const m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.91,...options}));
   m.name=name;m.castShadow=true;m.receiveShadow=true;
   return m;
  },
  count:()=>pos.length/9,
 };
}
export function rebuildRangeShadeGrove({scene,base,floorY}){
 const donors=new Map(),seatCounts={};
 base.traverse(o=>{
  if(!o.isMesh||!donorName.test(o.parent?.name??''))return;
  const name=materialKey(o.material);
  const count=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;
  if(/^RANGE LAND (timber|shrub|olive|palegrass)$/.test(name))donors.set(name,count);
  else if(/^RANGE LAND (cedar|light)$/.test(name))seatCounts[name]=count;
 });
 if(donors.size!==4||donors.get('RANGE LAND timber')!==120||Object.values(seatCounts).sort().join(',')!=='48,48')
  throw Error('Expected five shade trunks and four source seats: '+JSON.stringify([Object.fromEntries(donors),seatCounts]));
 const trunks=buffers(),leaves=buffers(),proof=[];
 for(const [i,[x,z,lo,hi,splay]] of sites.entries()){
  const [a,b]=[V(...lo),V(...hi)],seed=8859+i*751;
  const y=floorY(x,z);
  if(y===null||Math.abs(y-.02)>.015)throw Error('Shade tree ground differs from survey: '+[x,y,z]);
  const ctr=a.clone().lerp(b,.5),r=b.clone().sub(a).multiplyScalar(.5);
  const trunk=V(x,y-.025,z),fork=V(x+Math.cos(splay)*.13,a.y*.83,z+Math.sin(splay)*.16);
  const crown=V(ctr.x,ctr.y+r.y*.44,ctr.z);
  const leafStart=leaves.count(),branchStart=trunks.count();
  const bark=(points,rs,n,k)=>{
   const rings=points.map((p,j)=>{
    const axis=points[Math.min(points.length-1,j+1)].clone().sub(points[Math.max(0,j-1)]).normalize();
    const s=V().crossVectors(axis,V(1,.075,0)).normalize(),t=V().crossVectors(axis,s);
    return Array.from({length:n},(_,m)=>{
     const rad=2*Math.PI*m/n;
     const f=rs[j]*(.89+.24*R(k+m*19)+.075*R(k+j*31+m*19));
     return p.clone().addScaledVector(s,f*Math.cos(rad)).addScaledVector(t,f*Math.sin(rad));
    });
   });
   for(let j=1;j<rings.length;j++)for(let m=0;m<n;m++){
    const p=rings[j-1],q=rings[j],m1=(m+1)%n;
    const c=darkBark.clone().lerp(paleBark,.15+.50*R(k+m*51)+.15*R(k+j*11+m*51));
    trunks.face(p[m],p[m1],q[m1],c);trunks.face(p[m],q[m1],q[m],c);
   }
  };
  const leaf=(p,k,light)=>{
   const az=R(k+3)*Math.PI*2, l=.061+.061*R(k+8);
   const u=V(Math.cos(az),R(k+14)*1.3-.59,Math.sin(az)).normalize().multiplyScalar(l);
   const v=V(-Math.sin(az),(R(k+19)-.5)*.86,Math.cos(az)).normalize().multiplyScalar(l*(.42+.25*R(k+27)));
   const p0=p.clone().addScaledVector(u,-1),p1=p.clone().add(u),m=p.clone().add(V(0,.017,0));
   const pts=[p0,p1,m,p.clone().add(v),p.clone().sub(v)];
   if(pts.some(q=>q.x<a.x||q.z<a.z||q.y<a.y||q.x>b.x||q.z>b.z||q.y>b.y))return;
   const c=leafColors[i][0].clone().lerp(leafColors[i][1],light*(.35+.65*R(k+42))).multiplyScalar(.78+.30*R(k+51));
   leaves.face(p0,pts[3],m,c);leaves.face(m,pts[3],p1,c);
   leaves.face(p0,m,pts[4],c.clone().multiplyScalar(.91));leaves.face(m,p1,pts[4],c);
  };
  bark([trunk,V(x+.026,y+.29,z-.02),V(x-.08,y+1.2,z+.05),fork,crown],[.23,.158,.132,.093,.022],12,seed);
  // Limbs fork at varied heights. Compact secondary sprays produce a
  // scalloped canopy with gaps down to the trunk, not a filled ellipsoid.
  for(let j=0;j<12;j++){
   const k=seed*67+j*761,angle=splay+j*2.399963+.55*R(k),spread=(j<2?.28:.54)+.17*R(k+2);
   const tip=V(ctr.x+Math.cos(angle)*r.x*spread,ctr.y+r.y*(.42*R(k+18)-.34+.61*(j<3)),ctr.z+Math.sin(angle)*r.z*spread);
   const joint=fork.clone().lerp(crown,.07+.57*R(k+27)),bend=joint.clone().lerp(tip,.58).add(V(0,.11,0));
   bark([joint,bend,tip],[.066,.041,.011],8,k);
   for(let m=0;m<5;m++){
    const q=k*41+m*173,az=angle+1.27*(m-2)+.2*R(q+1);
    const t=bend.clone().lerp(tip,.28+.64*R(q+5)),l=.19+.18*R(q+7);
    const end=t.clone().add(V(Math.cos(az)*r.x*l,r.y*(.10+.26*R(q+12)),Math.sin(az)*r.z*l));
    bark([t,t.clone().lerp(end,.54),end],[.022,.013,.0025],6,q);
    for(let n=0;n<44;n++){
     const u=q*89+n*313,turn=n*2.399963+.7*R(u),half=2*R(u+17)-1;
     const spread=Math.cbrt(R(u+59)),rad=Math.sqrt(1-half*half)*spread;
     const f=.33+.67*R(u+41),center=t.clone().lerp(end,f);
     center.add(V(Math.cos(turn)*r.x*.24*rad,half*r.y*.25*spread,Math.sin(turn)*r.z*.24*rad));
     leaf(center,u,.26+.42*f+.17*half+.12*R(q+31));
    }
   }
  }
  proof.push({at:[x,y,z],sourceCrown:[lo,hi],leaves:(leaves.count()-leafStart)/4,barkTriangles:trunks.count()-branchStart});
 }
 if(proof.some(t=>t.leaves<2100))throw Error('Incomplete shade tree canopies');
 // Hide only the four visual source primitives, never the source seat
 // surfaces. Geometry, scene positions and native collision stay intact.
 base.traverse(o=>{if(o.isMesh&&donorName.test(o.parent?.name??'')&&donors.has(materialKey(o.material)))o.visible=false;});
 const root=new T.Group();root.name='Range garden original five shade sites';
 root.add(trunks.mesh('Forked, tapered trunks and limbs',{side:T.DoubleSide}),leaves.mesh('Gapped canopies of folded foliage',{side:T.DoubleSide}));
 scene.add(root);
 return {sites:proof,cut:Object.fromEntries(donors),seatCounts,originalSeatsKept:4,newFootprints:0,visualOnly:true,nativeFloorChanged:false,nativeCollisionChanged:false};
}
