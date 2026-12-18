import * as T from 'three';
const tau=2*Math.PI, sat=t=>Math.max(0,Math.min(1,t)), smooth=(a,b,x)=>{let t=sat((x-a)/(b-a));return t*t*(3-2*t);}, V=(...v)=>new T.Vector3(...v);
const noise=k=>{let s=Math.sin(k*19.371+2.771)*77412.107;return s-Math.floor(s);};
// One combed, fitted hair mass feeding a bound fall. All source geometry
// is generated in head-local metres, with the lace pinned to the sampled cap.
export function addHighPony(head,base,cap,forehead){
 const pp=cap.attributes.position,nn=cap.attributes.normal;
 function sample(u,v,h=0){
  let x=(u%1+1)%1*64,y=Math.max(0,Math.min(.99999,v))*40,i=Math.floor(x),j=Math.floor(y),a=i+65*j;
  const f=attr=>V().fromBufferAttribute(attr,a).lerp(V().fromBufferAttribute(attr,a+1),x-i).lerp(V().fromBufferAttribute(attr,a+65).lerp(V().fromBufferAttribute(attr,a+66),x-i),y-j);
  return f(pp).addScaledVector(f(nn).normalize(),h);
 }
 const anchor=sample(.50,.68,.006);
 const fall=new T.CatmullRomCurve3([[0,0,0],[.005,.013,-.019],[.012,.005,-.046],[.026,-.048,-.076],[.010,-.144,-.076],[-.016,-.246,-.096],[-.032,-.356,-.087],[-.043,-.460,-.074],[-.032,-.504,-.075]].map(a=>V(...a).add(anchor)),false,'centripetal');
 const p=[],ix=[],uv=[],col=[],weights=[],edges=[];
 // One wider oval fall; low-frequency lobes break light into flowing
 // sections without a bag of detached tubes. Narrow top becomes full below the clasp.
 function radii(t){return .012+.031*smooth(0,.17,t)-.003*smooth(.28,.63,t)-.040*smooth(.57,1,t);}
 function atTail(t,a,more=0){
  let c=fall.getPoint(t),d=fall.getTangent(t);
  let cross=V(1,0,0).addScaledVector(d,-d.x).normalize(),side=d.clone().cross(cross).normalize();
  let r=radii(t)*(1+.031*Math.cos(7*a+.9*Math.sin(t*5))+.020*Math.sin(13*a-.7*t)),b=.58+.22*Math.sin(t*3.5);
  return c.addScaledVector(cross,(r+more)*Math.cos(a)).addScaledVector(side,(r*b+more)*Math.sin(a));
 }
 function surface(rows,cols,fn,reverse=false){
  let start=p.length/3;
  for(let j=0;j<=rows;j++)for(let k=0;k<=cols;k++){
   let [q,u,t,c,w,edge]=fn(j/rows,k/cols);
   p.push(q.x,q.y,q.z);uv.push(u,t);col.push(c,c,c);weights.push(w||0);edges.push(edge||0);
   if(j<rows&&k<cols){let l=start+j*(cols+1)+k,m=l+cols+1;if(reverse)ix.push(l,l+1,m,l+1,m+1,m);else ix.push(l,m,l+1,l+1,m,m+1);}
  }
 }
 surface(60,64,(t,u)=>{
  let a=tau*u+.29*Math.sin(t*5);
  return [atTail(t,a),u*39,t,.91+.1*Math.cos(8*a-2*t)+.033*Math.cos(19*a+t),t];
 },true);
 // Feather ends fan independently in the final fifth of the fall.
 for(let k=0;k<23;k++){
  let a=tau*k/23,j=noise(k+22),e=.91+.085*j,spread=.004+.010*noise(k+67);
  surface(32,4,(t,u)=>{
   // Keep the main fall one surface. The tips emerge from below the
   // core only at the last part of the tail, instead of stacking
   // many almost coplanar ribbons in the broad specular highlight.
   let h=.60+.16*j, v=h+t*(e-h), end=smooth(.31,1,t),angle=a+.12*Math.sin(5*v+j*4)+(u-.5)*(.24-.228*end), offset=-.0032+(.0048+spread)*end;
   let q=atTail(v,angle,offset);q.x+=end*end*(noise(k+7)-.58)*.020;q.y-=end*end*.028;
   return [q,1.9*u+k*2.2,v,.76+.37*j,v];
  },true);
 }
 // Asymmetric brow-length fringe: broad, overlapping curved sheets,
 // feathered distal edges; surface constrained individually over forehead.
 const browSample=new Map();
 function browZ(x,y){
  const grid=.0045,ix=Math.floor(x/grid),iy=Math.floor(y/grid),u=x/grid-ix,v=y/grid-iy;
  const get=(i,j)=>{const k=i+128*j;if(!browSample.has(k))browSample.set(k,forehead(i*grid,j*grid));return browSample.get(k);};
  return (1-v)*((1-u)*get(ix,iy)+u*get(ix+1,iy))+v*((1-u)*get(ix,iy+1)+u*get(ix+1,iy+1));
 }
 // Continuous fringe membrane: fine alpha-cut hairs dissolve its hem.
 // This avoids the corrugated forehead that a stack of miniature tubes makes.
 function fringe(t,s,lift=0){
   let tip=s*.167-.005,root=.033+s*.119;
   const angle=root+(tip-root)*t+.045*Math.sin(t*Math.PI)+.005*Math.cos(s*3+t*2);
   const v=Math.max(0,.74-.95*t);
   const q=sample(angle,v,.0025+.00055*Math.sin(20*s+4*t)+lift);
   if(t>.74/.95){
    const d=(t-.74/.95)/(1-.74/.95),bias=.014*Math.exp(-(((s+.30)/.37)**2)),off=.036+bias*.78+.0023*Math.cos(6*s+.7)-.013*s*s+.005*s+.0005*Math.sin(11.6*s);
    q.x+=.0028*d*(.3+s);
    q.y-=d*off;
    const fitted=Math.min(q.z+.019,browZ(q.x,q.y)+.00235+lift+.00022*Math.cos(16*s+3*t));
    q.z+=(fitted-q.z)*smooth(0,.31,d);
   }return q;
 }
 surface(40,152,(t,u)=>{
   const s=2*u-1,c=.95+.055*Math.cos(28*s+4*t)+.045*Math.sin(21*s-5*t);
   return [fringe(t,s),u*18,t,c,0,smooth(.71,1,t)];
 });
 // Only a few true loose locks break the silhouette. Fine, unequal ends
 // overlap those of the bangs, rather than one pointed plate per section.
 for(let k=0;k<17;k++){
  const j=noise(k+25),s=(k+.31)/17*2-1;
  surface(24,5,(t,u)=>{
   let span=(u-.5)*(.041+.033*j)*(1-.964*smooth(.70,1,t)),sw=s+.013*Math.sin(t*Math.PI)+span;
   let q=fringe(.12+.88*t,sw,.00070+.00028*Math.sin(Math.PI*u));
   q.y-=(.0009+.0068*j*j)*smooth(.69,1,t)*(.36+.64*Math.pow(Math.abs(s),.55));
   return [q,u*1.2+k*.183,t,.85+.21*j,0,smooth(.74,1,t)];
  });
 }
 // Hair drawn taut towards crown: fitted low, wide ribbons, flowing from
 // temple and nape around the head, instead of marching straight up the scalp.
 for(const sign of [-1,1])for(let k=0;k<22;k++){
  const f=(k+.5)/22,u=sign*(.04+.455*f),j=noise(k*4+23);
  surface(27,6,(t,q)=>{
   const w=(q-.5)*(.042+.008*j)*(1-.80*smooth(.63,1,t)),v=.044+.59*t+.14*Math.sin(Math.PI*t)*(1-f);
   const at=u+(sign*.495-u)*t**1.42+w;
   return [sample(at,v,.0007+.00115*Math.sin(Math.PI*q)*Math.sin(Math.PI*t)),q*2+k*.241,t,.85+.21*j,0];
  },sign<0);
 }
 // Sideburn triangles are their own small fitted envelope. At the ear the
 // displacement is radial (not a ray in +Z), so the side cannot hover.
 for (const sign of [-1,1]){
  surface(26,43,(t,u)=>{
   const angle=sign*(.119+.125*u+.021*Math.sin(Math.PI*t));
   const q=sample(angle,Math.max(0,.44-.49*t),.0018+.00035*Math.sin(16*u+3*t));
   const drop=smooth(.86,1,t)*(.0013+.012*Math.sin(Math.PI*u)**1.3);
   q.y-=drop;q.x+=sign*.0009*smooth(.83,1,t);
   return [q,u*8,t,.9+.07*Math.cos(19*u-2*t),0,smooth(.84,1,t)];
  });
  const temple=sample(sign*.164,.14,.0018),lo=sample(sign*.184,.018,.0017);
  for(let k=0;k<3;k++){
   const spread=.0014*k;
   const strand=new T.CatmullRomCurve3([temple,lo,
     V(sign*(.071+spread),.025,.052-.0018*k),
     V(sign*(.073+spread),-.014,.052-.002*k),
     V(sign*(.071+spread),-.057-.003*k,.054-.003*k),
     V(sign*(.069+spread),-.074-.014*k,.059-.003*k)]);
   surface(29,6,(t,u)=>{
    const q=strand.getPoint(t);
    const w=(k===0?.0028:k===1?.0014:.00065)*(.82+.18*Math.sin(t*Math.PI))*(1-.981*smooth(.4,1,t));
    const edge=2*u-1;q.x+=w*edge*.71+sign*w*.20*(1-edge*edge);q.z+=sign*w*edge*.71;
    return [q,u*1.8+k*.17,t,.88+.03*k,0,smooth(.75,1,t)];
   });
  }
 }
 const geom=new T.BufferGeometry().setIndex(ix).setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(col,3)).setAttribute('fringeEdge',new T.Float32BufferAttribute(edges,1));geom.computeVertexNormals();geom.computeBoundingSphere();geom.boundingSphere.radius+=.038;
 const hair=new T.MeshPhysicalMaterial({color:base.color,side:T.DoubleSide,roughness:.62,alphaTest:.45,alphaToCoverage:true,metalness:0,ior:1.49,specularIntensity:.42,anisotropy:.37,anisotropyRotation:Math.PI*.5,sheen:.19,sheenRoughness:.54,sheenColor:new T.Color(0x756864),vertexColors:true});
 hair.color.multiplyScalar(.81);
 hair.customProgramCacheKey=()=>'wildshard-crown-pony-4';
 hair.onBeforeCompile=s=>{
  s.vertexShader='attribute float fringeEdge; varying float edgeW; varying vec2 ponyUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nponyUV=uv;edgeW=fringeEdge;');
  s.fragmentShader='varying float edgeW; varying vec2 ponyUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float warp = ponyUV.x + .028*sin(ponyUV.y*9.4) + .010*sin(ponyUV.y*26.);
  float f=warp*9.8, coarse=warp*2.7;
  float fine = cos(f*6.28318)*(1.-smoothstep(.25,1.,fwidth(f)));
  float fiber = .5+.5*sin(warp*27.7+.87*sin(warp*8.13)+warp*warp*.031)*(1.-smoothstep(.65,2.6,fwidth(warp*27.7)));
  float strands = .5+.5*sin(warp*13.2+.8*sin(warp*5.1));
  diffuseColor.a*=1.-smoothstep(.77+.048*strands,.96+.027*fiber,edgeW);
  diffuseColor.rgb*=.94+.11*fine+.06*cos(coarse*6.28318)*(1.-smoothstep(.26,1.1,fwidth(coarse)));`);
  s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   float flow=ponyUV.x+.032*sin(ponyUV.y*9.4);
   float fiberSpec=sin(6.28318*flow*4.6+.39*sin(flow*9.7))*(1.-smoothstep(.29,1.15,fwidth(flow*4.6)));
   roughnessFactor=clamp(roughnessFactor + .060*fiberSpec + .018*sin(flow*6.28318*1.21),.36,.74);
  `);

 };
 const hairMesh=new T.Mesh(geom,hair);hairMesh.name='Crown ponytail · fitted fringe and swept fall';hairMesh.castShadow=true;head.add(hairMesh);
 // Anchor band follows the first segment's tangent, not a fixed world axis.
 let tangent=fall.getTangent(.048),band=new T.Mesh(new T.CylinderGeometry(.0149,.0144,.0082,36),new T.MeshStandardMaterial({color:0x3a2930,metalness:.22,roughness:.66}));band.name='Crown ponytail · bound ferrule';band.position.copy(fall.getPoint(.048));band.quaternion.setFromUnitVectors(V(0,1,0),tangent);head.add(band);
 for(let i of [-1,1]){let lip=new T.Mesh(new T.TorusGeometry(.0147,.00065,6,32),new T.MeshStandardMaterial({color:0xaf966b,metalness:.77,roughness:.39}));lip.quaternion.setFromUnitVectors(V(0,0,1),tangent);lip.position.copy(band.position).addScaledVector(tangent,i*.0034);head.add(lip);}
 const pos=geom.attributes.position,rest=Float32Array.from(pos.array),mobile=[];
 for(let i=0;i<weights.length;i++)if(weights[i]>.085)mobile.push(i);
 let prior=null,priorWalk;
 head.userData.fitGroom=(phase,walk)=>{
  if(phase===prior&&walk===priorWalk)return;prior=phase;priorWalk=walk;
  for(let i of mobile){let w=weights[i],fade=smooth(.085,1,w),v=i*3;
   pos.array[v]=rest[v]+(walk?.018:.003)*fade*Math.sin(phase*1.9-w*2.3);
   pos.array[v+1]=rest[v+1]+(walk?.0028:.00045)*fade*(1-Math.cos(phase*1.9-w*1.9));
   pos.array[v+2]=rest[v+2]-(walk?.008:.0012)*fade*(1+.5*Math.sin(phase*3.8-w*1.4));
  }pos.needsUpdate=true;
 };
 return hairMesh;
}
