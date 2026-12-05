import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Visible-only shoulder treatments. No terrain beyond the clipped East donor.
const edges=[
 {gate:'Stable',kind:'fieldstone',axis:'z',side:-1,offset:5.1,span:[-76.2,-67],r:1},
 {gate:'Stable',kind:'fieldstone',axis:'z',side:1,offset:5.3,span:[-77,-68],r:2},
 {gate:'Park',kind:'herbs',axis:'z',side:-1,offset:5.4,span:[69,82],r:3},
 {gate:'Park',kind:'herbs',axis:'z',side:1,offset:5.5,span:[69.3,80.5],r:4},
];
const C={Stable:-36,Park:-95};
const V=(...p)=>new T.Vector3(...p);
const rnd=k=>{const f=Math.sin(k*81.137+1.42)*17939.5;return f-Math.floor(f);};
function tint(g,color){
 const arr=new Float32Array(g.attributes.position.count*3);for(let i=0;i<arr.length;i+=3)arr.set(color.toArray(),i);
 return g.setAttribute('color',new T.BufferAttribute(arr,3));
}
export function dressGateLinks({scene,floorY}){
 const stone=[],plants=[],runs=[];
 const group=new T.Group();group.name='Remaining gate shoulder features';
 for(const p of edges){
  const x=C[p.gate]+p.side*p.offset;
  let count=0,lowY=Infinity,highY=-Infinity;
  for(let i=0,z=p.span[0]+.25;z<p.span[1]-.2;i++,z+=.47){
   const k=p.r*881+i*531;
   const y=floorY(x,z);if(y===null||y<-.12||y>.18)continue;
   lowY=Math.min(lowY,y);highY=Math.max(highY,y);
   const g=new T.IcosahedronGeometry(1,1).scale(.39+.09*rnd(k),.15+.06*rnd(k+1),.28+.055*rnd(k+3)).rotateY((rnd(k+9)-.5)*.36).translate(x,y+.08,z);
   stone.push(tint(g,new T.Color(p.kind==='fieldstone'?'#81786b':'#6b7062').multiplyScalar(.82+.29*rnd(k+5))));
   if(p.kind==='fieldstone' && i%5!==0){
    const cap=new T.IcosahedronGeometry(1,0).scale(.29+.06*rnd(k+4),.125+.05*rnd(k+7),.22+.06*rnd(k+2)).rotateY(rnd(k+2)*.75).translate(x+.031*p.side,y+.22,z+.051);
    stone.push(tint(cap,new T.Color('#a39881').multiplyScalar(.78+.21*rnd(k+3))));
   }
   if(p.kind==='herbs')for(let j=0;j<13;j++){
    const m=k*67+j*113, a=rnd(m+3)*Math.PI*2, h=.12+.42*rnd(m+7),w=.026+.043*rnd(m+9);
    const x0=x+p.side*(.27+.42*rnd(m)),z0=z+(rnd(m+1)-.5)*.44, y0=floorY(x0,z0);
    if(y0===null)continue;
    const tip=V(x0+.19*Math.sin(a),y0+h,z0+.19*Math.cos(a)),a0=V(x0-w*Math.cos(a),y0,z0+w*Math.sin(a)),a1=V(x0+w*Math.cos(a),y0,z0-w*Math.sin(a));
    const pp=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([...a0.toArray(),...a1.toArray(),...tip.toArray()],3));pp.computeVertexNormals();
    plants.push(tint(pp,new T.Color(['#606951','#809356','#8f854b','#77905c'][Math.floor(4*rnd(m+8))])));
   }
   count++;
  }
  if(count<10)throw Error('Shoulder unsupported by authored ground: '+p.gate);
  runs.push({gate:p.gate,kind:p.kind,minCentreOffset:p.offset-(p.kind==='herbs'?1.04:.54),span:p.span,count,baseY:[lowY,highY]});
 }
 let tris=0;
 for (const [name,geos,side] of [['Broken local fieldstone',stone,T.FrontSide],['Park verge leaves',plants,T.DoubleSide]]){
  const geom=mergeGeometries(geos);if(!geom)throw Error('Cannot batch '+name);
  geos.forEach(g=>g.dispose());
  const mesh=new T.Mesh(geom,new T.MeshStandardMaterial({vertexColors:true,side,roughness:.98}));mesh.name=name;mesh.receiveShadow=true;group.add(mesh);
  tris+=(geom.index?.count??geom.attributes.position.count)/3;
 }
 scene.add(group);
 return {visualOnly:true,runs,triangles:tris,draws:2};
}
