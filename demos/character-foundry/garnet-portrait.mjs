// Garnet's adult head. Independent transverse craniofacial sections (mm), not
// morphs of the scanned face. Shared head origin and neck bind are retained.
import * as T from 'three';
import {GARNET_NECK_CUT} from './garnet-weld.mjs';
const {sin,cos,exp,abs,sqrt,PI}=Math, G=(v,c,r)=>exp(-(((v-c)/r)**2)), sat=x=>Math.min(1,Math.max(0,x));
const rows=[[-105,48,8,-81],[-100,45,9,-78],[-94,40,22,-75],[-90,39,35,-74],[-87,39,47,-73],[-84,40,58,-72],[-78,43,68,-69],[-68,47,72,-70],[-53,54,75,-70],[-34,63,75,-76],[-13,70,77,-85],[9,73,75,-88],[32,74,76,-88],[55,72,74,-84],[75,68,67,-76],[90,59,56,-65],[104,43,38,-49],[112,17,12,-24],[114,1,-5,-7]];
const mix=(a,b,t)=>a+(b-a)*t;
function section(y,k){let j=1;while(j<rows.length-1&&y>rows[j][0])j++;const a=rows[j-1],b=rows[j],c=rows[Math.max(0,j-2)],d=rows[Math.min(rows.length-1,j+1)],h=b[0]-a[0],t=sat((y-a[0])/h),t2=t*t,t3=t2*t;
 return (2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*h*(b[k]-c[k])/(b[0]-c[0])+(-2*t3+3*t2)*b[k]+(t3-t2)*h*(d[k]-a[k])/(d[0]-a[0]);}
function relief(x,y){const a=abs(x),g=(cx,cy,rx,ry)=>G(a,cx,rx)*G(y,cy,ry);
 return 4.1*g(45,-8,22,18)-3.6*g(35,13,21,12)+2.8*g(30,28,24,9)+7.35*g(0,-1,10,24)+12.9*g(0,-17,9.8,11)+3.4*g(10,-21,5.5,7)-1.8*g(5,-24,4,4.5)+4.6*g(0,-41,21,13)+.82*g(3.35,-34,2.12,6.0)-.58*g(0,-33,2.6,5.6)-2.7*g(0,-62,20,7)+2.6*g(0,-70,23,10)-1.40*g(21,-49,9,14)-1.15*g(45,-36,20,18)+1.0*g(53,-56,14,15);}
export function garnetPlane(x,y){const w=section(y,1),f=section(y,2),b=section(y,3),cz=(f+b)/2,c=sqrt(Math.max(0,1-(x/w)**2));return cz+(f-cz)*c**(.75+.23*G(y,-82,9))+relief(x,y)*c**1.6;}
// Intersect a ray originating inside the cranium. Sampling the shape here avoids
// millions of triangle tests while fitting interchangeable hair caps.
export function garnetScalp(origin,dir){
 let lo=0,hi=.24;for(let i=0;i<18;i++){const t=(lo+hi)/2,x=1000*(origin.x+dir.x*t),y=1000*(origin.y+dir.y*t),z=1000*(origin.z+dir.z*t);
  const w=section(y,1),f=section(y,2),b=section(y,3),cz=(f+b)/2;
  const back=cz-(f-cz)*Math.sqrt(Math.max(0,1-(x/w)**2));
  if(y>=-105&&y<=114&&Math.abs(x)<=w&&z>=back&&z<=garnetPlane(x,y))lo=t;else hi=t;
 }return origin.clone().addScaledVector(dir,(hi+lo)/2);
}
export function createGarnetPortrait(p,tone,iris,brow,weld){
 const group=new T.Group();group.name='Garnet / original radial head and fitted facial surfaces';p.add(group);
 const color=new T.Color(),skin=new T.Color(tone),blush=skin.clone().lerp(new T.Color(0xd4837a),.51),berry=new T.Color(0xa05750),shadow=new T.Color(0x573339);
 const mat=(color,props={})=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.62,...props});
 const face=mat(0xffffff,{vertexColors:true,roughness:.67}),paint=mat(0xffffff,{vertexColors:true,roughness:.53}),ink=mat(0x33232a);
 function panel(name,nu,nv,fn,m,dynamic=false,columns=null){const vs=[],cs=[],ids=[],pars=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=columns?.[i]??i/nu,v=j/nv,r=fn(u,v,1,i);pars.push(u,v);vs.push(r[0]/1000,r[1]/1000,r[2]/1000);cs.push(...(r[3]??skin).toArray());if(i&&j){const d=j*(nu+1)+i,n=d-nu-1;ids.push(n-1,n,d,d,d-1,n-1);}}
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vs,3)).setAttribute('color',new T.Float32BufferAttribute(cs,3)).setIndex(ids);g.computeVertexNormals();const o=new T.Mesh(g,m);o.name=name;o.castShadow=false;group.add(o);
 // A cosmetic surface lies on the same cheek plane. Using face normals here
 // prevents the two sides of a 1 mm lip or eyelid strip reflecting as plastic.
 if(name!=='cranium / maxilla / mandible'&&!name.startsWith('cartilage')){
  const P=g.attributes.position,N=g.attributes.normal,nn=new T.Vector3();
  for(let i=0;i<P.count;i++){
   const x=1000*P.getX(i),y=1000*P.getY(i),dx=(garnetPlane(x+.35,y)-garnetPlane(x-.35,y))/.7,dy=(garnetPlane(x,y+.35)-garnetPlane(x,y-.35))/.7;
   const sign=N.getZ(i)<0?-1:1;nn.set(-dx,-dy,1).normalize().multiplyScalar(sign);N.setXYZ(i,nn.x,nn.y,nn.z);
  }
 }
 if(dynamic)return open=>{const P=g.attributes.position;for(let i=0;i<P.count;i++){const r=fn(pars[i*2],pars[i*2+1],open);P.setXYZ(i,r[0]/1000,r[1]/1000,r[2]/1000);}P.needsUpdate=true;};return o;}
 face.customProgramCacheKey=()=>'garnet-natural-surface-2';
 face.onBeforeCompile=sh=>{sh.vertexShader='varying vec3 garnishP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngarnishP=position;');
 sh.fragmentShader='varying vec3 garnishP; float gnoise(vec3 p){ return fract(sin(dot(p,vec3(34.53,17.13,54.71)))*4193.53); }\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 q=garnishP*2530.;float grain=gnoise(floor(q));
 float az=smoothstep(.024,.063,garnishP.z);
 float cheek=exp(-pow(abs(abs(garnishP.x)-.037)/.024,2.)-pow(abs(garnishP.y+.012)/.011,2.))*az;
 vec2 cells=vec2(abs(garnishP.x)*.97+garnishP.y*.12,garnishP.y)*531.;vec2 cell=floor(cells);vec2 ctr=.15+.7*vec2(gnoise(vec3(cell,2.)),gnoise(vec3(cell,5.)));
 float spot=(1.-smoothstep(.054,.155,length(fract(cells)-ctr)))*step(.74,gnoise(vec3(cell,3.)))*cheek;
 float roll=.5+.5*sin(dot(garnishP,vec3(164.,211.,96.))+1.6*sin(garnishP.y*131.));
 float velvet=exp(-pow((abs(garnishP.x)-.047)/.035,2.)-pow((garnishP.y+.036)/.040,2.))*az;
 diffuseColor.rgb*=1.+.053*(grain-.5)/(1.+.52*length(fwidth(q)));
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.035,.955,.935),velvet*(.18+.21*roll));
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.76,.54,.46),spot*.65);
 `);};
 const columns=Array.from({length:165},(_,i)=>i/164).concat(weld?weld.rings.map(r=>r.u):[]).sort((a,b)=>a-b).filter((v,i,a)=>i===0||v-a[i-1]>1e-6);
 const bindings=columns.map(u=>weld?.bind(u)),tmp=new T.Vector3(),normal=new T.Vector3(),N=columns.length;
 const collarRest=bindings.map(b=>b?weld.sample(b,new T.Vector3()):null);
 const wrap=u=>(u+1)%1;
 const surface=(u,y,rest)=>{
  const a=2*PI*(u-.5),base=sin(a)*section(y,1),f=section(y,2),b=section(y,3),cz=(f+b)/2,k=cos(a),depth=k>=0?garnetPlane(base,y):cz+(f-cz)*k;
  const w=rest?1-T.MathUtils.smoothstep(y,-105,-82):0;
  return [mix(base,1000*(rest?.x??0),w),y,mix(depth,1000*(rest?.z??0),w)];
 };
 const cranial=p.userData.garnetCranium=panel('cranium / maxilla / mandible',N-1,145,(u,v,open,i)=>{
 const y=mix(GARNET_NECK_CUT*1000,114,v),[x,,z]=surface(u,y,collarRest[i]),k=cos(2*PI*(u-.5));
 const cheek=G(abs(x),45,21)*G(y,-11,15)*sat(k),lid=G(abs(x),32,17)*G(y,19,6)*sat(k),nose=G(x,0,9)*G(y,-18,6)*sat(k);
 color.copy(skin).lerp(blush,.65*cheek+.26*nose).lerp(shadow,.18*lid);
 return [x,y,z,color];},face,false,columns);
 {
  // Weld angles are irregular. Sample partial derivatives at equal angular
  // increments to avoid long shading bands over the high-resolution face.
  const normals=cranial.geometry.attributes.normal,across=new T.Vector3(),up=new T.Vector3(),pv=new T.Vector3();
  for(let i=0;i<N;i++){
   const u=columns[i],left=wrap(u-.002),right=wrap(u+.002),hr=weld?.sample(weld.bind(right),new T.Vector3()),hl=weld?.sample(weld.bind(left),new T.Vector3());
   for(let j=0;j<=145;j++){
    const y=mix(GARNET_NECK_CUT*1000,114,j/145),r=collarRest[i];
    across.fromArray(surface(right,y,hr)).sub(pv.fromArray(surface(left,y,hl)));
    up.fromArray(surface(u,Math.min(y+.55,114),r)).sub(pv.fromArray(surface(u,Math.max(y-.55,-105),r)));
    pv.crossVectors(across,up).normalize();
    normals.setXYZ(j*N+i,pv.x,pv.y,pv.z);
   }
  }
  normals.needsUpdate=true;
 }
 // Keep the small helix and concha separate from hair; the lobes nest
 // into the mandible rather than relying on isolated scan triangles.
 for(const side of [-1,1]){
  const ear=(u,r,back=false)=>{
   const a=u*2*PI,top=sin(a),front=cos(a);
   const rim=G(r,.84+.031*top,.105)*(.70+.27*top-.12*front);
   const y=-9+r*(20.6*top+2.3*front)+.93*sin(2*a)*r;
   const taper=.72+.32*sat((top+1)*.65);
   const z=-8+r*(12.2*taper*front-5.2*top)+.7*cos(2*a)*r*r;
   const lobe=G(y,-23.5,6.8)*G(z,-4,7.2);
   const concha=G(y,-10.7,6.1)*G(z,-3.0,6.0);
   const Y=-7.6-9.2*sat((-z+1.4)/11)+.10*(z+4.3)**2;
   // Antihelix ends beneath the upper rim; the tragus is a small
   // anterior cap. They don't form a second concentric ring.
   const root=G(y,Y,1.68)*G(z,-8.1,6.9);
   const branch=G(y,1.1-.40*(z+6),1.85)*G(z,-8.8,3.45);
   const tragus=G(y,-9.2,2.4)*G(z,.60,1.92);
   const lateral=67.95+6.92*sqrt(Math.max(0,1-r*r))+2.4*rim+1.3*root+1.14*branch+1.08*tragus-2.6*concha-1.7*lobe;
   const seam=1-T.MathUtils.smoothstep(r,.77,1);
   const x=side*(lateral-(back?seam*(6.1+2.6*(1-r)):0));
   color.copy(skin).lerp(blush,.25*rim+.38*lobe).lerp(shadow,.45*concha+.16*root+.08*branch+(back?.10:0));
   return[x,y,z,color];
  };
  panel('cartilage / helix and lobe '+side,48,30,(u,r)=>ear(side>0?u:1-u,r),face);
  panel('cartilage / skull-facing return '+side,48,30,(u,r)=>ear(side>0?1-u:u,r,true),face);
 }
 if(weld){
  const position=cranial.geometry.attributes.position,normals=cranial.geometry.attributes.normal;
  const vertices=new Float32Array(position.array),norm=new Float32Array(normals.array),vec=new T.Vector3(),seamDelta=new T.Vector3();
  p.userData.fitGarnetWeld=()=>{
   if(!weld.update())return;
   for(let i=0;i<N;i++){
    weld.sample(bindings[i],tmp,normal);seamDelta.copy(tmp).sub(collarRest[i]);
    for(let j=0;j<=18;j++){
     const pos=j*N+i,y=1000*vertices[3*pos+1],w=1-T.MathUtils.smoothstep(y,-105,-78);
     vec.fromArray(vertices,3*pos).addScaledVector(seamDelta,w);position.setXYZ(pos,vec.x,vec.y,vec.z);
     vec.fromArray(norm,3*pos).lerp(normal,w).normalize();normals.setXYZ(pos,vec.x,vec.y,vec.z);
    }
   }
   position.needsUpdate=true;normals.needsUpdate=true;
  };
 }
 const steps=[],ir=new T.Color(iris).lerp(new T.Color(0x593b32),.48),sclera=new T.Color(0xd0bcb6),irisEdge=new T.Color(0x352427),irisCore=new T.Color(0xb18465),pupil=new T.Color(0x281d22),highlight=new T.Color(0xfff4df);
 for(const s of [-1,1]){const wave=u=>sin(PI*u)**.85,xAt=u=>s*(15.7+29.7*u),base=u=>8.9+4.6*u+.57*sin(PI*u),top=u=>(5.03-.89*u+.12*s)*wave(u),bot=u=>(4.1-.65*u)*wave(u);
 const yAt=(u,v,o)=>base(u)-bot(u)+(top(u)+bot(u))*v*o;
 const zAt=(u,v,o)=>garnetPlane(xAt(u),yAt(u,v,o))+.12+(.29+.96*sin(PI*v))*wave(u);
 steps.push(panel('tear-shaped corneal aperture '+s,96,36,(u,v,o)=>{const x=xAt(u),y=yAt(u,v,o),dx=(abs(x)-30.4+.38*s)/7.9,dy=(y-12.85-.15*s)/7.4,rr=Math.hypot(dx,dy),ang=Math.atan2(dy,dx),rad=.04*cos(ang*34+2*rr)+.02*sin(ang*65+rr);
 color.copy(sclera).lerp(blush,.36*(1-wave(u))).lerp(skin,.70*sat((u-.83)/.17)).lerp(shadow,.21*v**3+.13*sat((u-.75)/.25));
 if(rr<1){color.copy(ir).lerp(irisCore,.3+.29*(1-dy)+rad).lerp(irisEdge,sat((rr-.73)/.23));color.lerp(pupil,1-sat((rr-.52)/.11));color.lerp(shadow,.2*sat(dy));}
 color.lerp(highlight,G(x,30.1*s-1.37,.98)*G(y,13.2,1.5));
 return [x,y,zAt(u,v,o),color];},paint,true));
 // Soft fleshy shelves turn the lacquer-like aperture into an inset eye.
 for(const upper of [true,false]){
  const lid=(u,v,o)=>{const h=wave(u),x=xAt(u),rim=yAt(u,upper?1:0,o),y=rim+(upper?1:-1)*(.05+(upper?5.1:3.25)*h)*v;
   const z=garnetPlane(x,y)+.11+(1-v)**2*.39+(.09+.12*upper)*h*sin(PI*v);
   color.copy(skin).lerp(blush,h*(upper?.45:.27)*(1-v)).lerp(shadow,h*(upper?.18:.08)*(1-v)**2);return[x,y,z,color];};
  steps.push(panel((upper?'upper':'lower')+' lid rollover '+s,66,10,lid,face,true));}
 const browC=new T.Color(brow).lerp(new T.Color(0x43272c),.34);
 for(const kind of ['liner','lower','crease','brow','wing']){const isLid=kind==='liner'||kind==='lower';
 const fn=(u,v,o)=>{let x=xAt(u),y,z;const h=wave(u);if(kind==='brow'){x=s*(15+37*u);y=27.8+4.7*sin(PI*u*.88)-4*u+(v-.5)*(.22+3.05*h)*(1-.47*u);z=garnetPlane(x,y)+.52;color.copy(browC).lerp(skin,.25+.27*(1-h)+.11*v);}
 else if(kind==='wing'){x=s*(45.1+3.69*u);y=13.0+1.46*u+(v-.5)*1.2*(1-u);z=garnetPlane(x,y)+.55;color.copy(shadow);}
 else if(kind==='crease'){y=base(u)+top(u)+2.1+(v-.5)*.80*h;z=garnetPlane(x,y)+.48;color.copy(skin).lerp(shadow,.36*h);}
 else{y=yAt(u,kind==='lower'?0:1,o)+(kind==='lower'?-v:v)*(kind==='lower'?.59:1.52)*h;z=garnetPlane(x,y)+.61;color.copy(kind==='lower'?berry:shadow).lerp(skin,(kind==='lower'?.55:.10)+.2*(1-h));}
 return [x,y,z,color];};const f=panel(kind+s,72,3,fn,paint,isLid);if(isLid)steps.push(f);}
 // Two tiny nostril slivers follow the underside of the authored alar lobes.
 panel('alar recess '+s,28,5,(u,v)=>{const x=s*(3.6+5.1*u),y=-24.5+1.3*sin(PI*u)-.55*u+(v-.5)*1.08*sin(PI*u);return[x,y,garnetPlane(x,y)+.16,skin.clone().lerp(shadow,.54*sin(PI*u))];},face);
 }
 const mouthLine=x=>-44.0+1.29*(abs(x)/22)**2.1-.34*G(x,0,3.5)+.10*x/22;
 for(const upper of [false,true])panel(upper?'Cupid peaks and philtral shelf':'lower lip / vermilion roll',86,14,(u,v)=>{const x=(u-.5)*44,env=sin(PI*u)**.95,ht=upper?(3.25+1.15*G(abs(x),4.9,2.8)-.46*G(x,0,3.3)):4.99,y=mouthLine(x)+(upper?1:-1)*v*ht*env,z=garnetPlane(x,y)+.10+env*(1-v)*.30+env*(.70+.44*!upper)*sin(PI*v);
 color.copy(berry).lerp(skin,.24+.57*v**3+.21*(1-env)).lerp(shadow,.34*exp(-v*8));return[x,y,z,color];},paint);
 let last=1;
 return phase=>{const q=(phase+2.1)%6.83,o=1-.97*G(q,.28,.125);if(abs(o-last)<.012)return;last=o;for(const f of steps)f(o);};
}
