import * as T from 'three';

const cache=new Map();
function murmur(seed){let x=(seed|0)^0x3f3f3f3f;x=Math.imul(x^(x>>>16),0x45d9f3b);x=Math.imul(x^(x>>>16),0x45d9f3b);return ((x^(x>>>16))>>>0)/4294967296;}

// The marks follow the actual cheek and jaw surface. Exclude the lip and
// nostril regions; keep the beard separate from all heads/skin choices.
export function beardDensity(x,y,z){
 const a=Math.abs(x),jawEdge=-.033+.52*(a-.062)+.004*Math.sin(34*x);
 const lower=T.MathUtils.smoothstep(y,-.112,-.088);
 const cheek=(1-T.MathUtils.smoothstep(y,jawEdge-.013,jawEdge+.003))*(.58+.42*(1-T.MathUtils.smoothstep(a,.026,.073)));
 const front=T.MathUtils.smoothstep(z,.010,.042);
 const mouth=(1-T.MathUtils.smoothstep(a,.023,.033))*(1-T.MathUtils.smoothstep(Math.abs(y+.050),.008,.014));
 const moustache=(1-T.MathUtils.smoothstep(a,.024,.032))*T.MathUtils.smoothstep(y,-.043,-.038)*
  (1-T.MathUtils.smoothstep(y,-.032,-.026))*T.MathUtils.smoothstep(z,.080,.094);
 const sideburn=T.MathUtils.smoothstep(a,.067,.085)*(1-T.MathUtils.smoothstep(a,.095,.108))*
  T.MathUtils.smoothstep(y,-.070,-.049)*(1-T.MathUtils.smoothstep(y,.013,.031))*T.MathUtils.smoothstep(z,.004,.023);
 return Math.max(moustache*.89,lower*cheek*front,sideburn*.59)*(1-mouth);
}

export const COPPERCLASP='Copperclasp moustache';
// Both wings grow out of the upper lip, empty at the philtrum and lips.
// The underlying face, eye and brow materials are unchanged.
export function claspDensity(x,y,z){
 const a=Math.abs(x),span=T.MathUtils.smoothstep(a,.0017,.0058)*(1-T.MathUtils.smoothstep(a,.029,.034));
 const n=a/.034, axis=-.0376-.006*n+.003*n*n*n-.0012*Math.sin(a*91);
 const thick=.0059*(1-.36*n)+.0016*Math.sin(Math.PI*n);
 const edge=Math.abs(y-axis);
 return span*T.MathUtils.smoothstep(z,.066,.087)*(1-T.MathUtils.smoothstep(edge,thick*.48,thick));
}

export function addFacialStrands(parent,base,head,key,style='Short beard'){
 const clasp=style===COPPERCLASP,density=clasp?claspDensity:beardDensity;
 const cacheKey=key+' / '+style;let groom=cache.get(cacheKey);
 if(!groom){
  const locations=head.getAttribute('position'),normal=head.getAttribute('normal'),indices=head.getIndex().array;
  const bundles=[],vertices=[],colors=[],faces=[];
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),pos=new T.Vector3(),norm=new T.Vector3(),
   n0=new T.Vector3(),n1=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3(),cross=new T.Vector3(),
   q=new T.Vector3(),tangent=new T.Vector3(),perp=new T.Vector3();
  let total=0;
  for(let j=0;j<indices.length;j+=3){
   a.fromBufferAttribute(locations,indices[j]);b.fromBufferAttribute(locations,indices[j+1]);c.fromBufferAttribute(locations,indices[j+2]);
   const x=(a.x+b.x+c.x)/3,y=(a.y+b.y+c.y)/3,z=(a.z+b.z+c.z)/3;
   if(density(x,y,z)<.01)continue;
   total+=cross.crossVectors(u.subVectors(b,a),v.subVectors(c,a)).length()*.5;
   bundles.push([j,total]);
  }
  for(let i=1;i<=(clasp?6100:5700);i++){
   const k=i*27,draw=murmur(k)*total;let lo=0,hi=bundles.length-1;
   while(lo<hi){const mid=(lo+hi)>>1;if(bundles[mid][1]<draw)lo=mid+1;else hi=mid;}
   if(!bundles.length)break;
   const j=bundles[lo][0],j0=indices[j],j1=indices[j+1],j2=indices[j+2];
   const r=Math.sqrt(murmur(k+3)),t=murmur(k+6),w0=1-r,w1=r*(1-t),w2=r*t;
   pos.fromBufferAttribute(locations,j0).multiplyScalar(w0).addScaledVector(a.fromBufferAttribute(locations,j1),w1).addScaledVector(b.fromBufferAttribute(locations,j2),w2);
   const d=density(pos.x,pos.y,pos.z);if(murmur(k+9)>.90*d)continue;
   norm.fromBufferAttribute(normal,j0).multiplyScalar(w0).addScaledVector(n0.fromBufferAttribute(normal,j1),w1).addScaledVector(n1.fromBufferAttribute(normal,j2),w2).normalize();
   const length=(clasp?(.0028+.0046*murmur(k+12)):(.0017+.0038*murmur(k+12)))*d,width=.000055+.000095*murmur(k+15);
   const upperLip=pos.z>.082&&pos.y>-.043;
   tangent.set((clasp?.83:upperLip?.57:.21)*Math.sign(pos.x)+.30*(murmur(k+18)-.5),clasp?-.47:-.90,-.20);
   tangent.addScaledVector(norm,-tangent.dot(norm)).normalize();
   perp.crossVectors(norm,tangent).normalize();
   const vtx=vertices.length/3,light=.66+.41*murmur(k+21);
   for(let step=0;step<3;step++){
    const f=step/2,w=width*(1-.94*f);
    q.copy(pos).addScaledVector(tangent,length*f).addScaledVector(norm,.00019+length*.24*f*(1-.58*f));
    if(clasp)q.y+=.22*length*f*f*T.MathUtils.smoothstep(Math.abs(pos.x),.012,.027);
    vertices.push(q.x-perp.x*w,q.y-perp.y*w,q.z-perp.z*w,q.x+perp.x*w,q.y+perp.y*w,q.z+perp.z*w);
    colors.push(light,light,light,light,light,light);
    if(step<2){const j=vtx+step*2;faces.push(j,j+1,j+2,j+2,j+1,j+3);}
   }
  }
  groom=new T.BufferGeometry().setIndex(faces);
  groom.setAttribute('position',new T.Float32BufferAttribute(vertices,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3));groom.computeVertexNormals();cache.set(cacheKey,groom);
 }
 const dye=base.clone();dye.vertexColors=true;dye.roughness=.80;
 const result=new T.Mesh(groom.clone(),dye);result.name=clasp?'Copperclasp / swept native facial strands':'beard-strands';parent.add(result);
}
