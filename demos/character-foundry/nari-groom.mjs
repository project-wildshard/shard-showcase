// Crown-raked hair cards, a nested rolled chignon and a celadon moon hairpin.
// Scalp samples come from the candidate's actual fitted head, not an unscaled ellipsoid.
import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export function addNariGroom(p,cap,H,surfaceZ){
 const hair=new T.MeshPhysicalMaterial({color:H.color.clone().multiplyScalar(.63),side:T.DoubleSide,roughness:.76,metalness:0,anisotropy:.19,ior:1.42,specularIntensity:.38,envMapIntensity:.32,sheen:.08,sheenRoughness:.55,sheenColor:0x544653,vertexColors:true});
 hair.onBeforeCompile=sh=>{sh.vertexShader='varying vec2 spun;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nspun=uv;');
 sh.fragmentShader='varying vec2 spun;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float spin=spun.x*67.+.15*sin(spun.y*15.);float aa=1.-smoothstep(.25,1.,fwidth(spin));
 diffuseColor.rgb*=1.+aa*(.23*sin(6.283*spin)+.10*cos(6.283*spin*1.72));`);};
 const geoPos=cap.getAttribute('position'),W=64,R=40;
 function sample(a,v){let u=((a/(2*Math.PI))%1+1)%1*W;v=T.MathUtils.clamp(v,0,.994)*R;
 let i=Math.floor(u),j=Math.floor(v),f=u-i,h=v-j;
 const get=(di,dj)=>V().fromBufferAttribute(geoPos,(j+dj)*(W+1)+i+di);
 return get(0,0).lerp(get(1,0),f).lerp(get(0,1).lerp(get(1,1),f),h);}
 function add(geo,mat,name){const m=new T.Mesh(geo,mat);p.add(m);m.name=name;return m}
 // Bent ribbons approximate ordered clumps with overlapping feathered ends.
 let pts=[],cols=[],uv=[],ix=[];
 function card(fn,wfn,n=38){let start=pts.length/3;for(let j=0;j<=n;j++){let t=j/n,{p:q,dir,nor}=fn(t);
 for(let h=0;h<=6;h++){let u=h/6,b=2*u-1,w=wfn(t),l=q.clone().addScaledVector(dir,b*w).addScaledVector(nor,w*.084*(1-b*b));
 pts.push(...l.toArray());uv.push(u,t);let k=.87+.13*(1-b*b)+.06*Math.sin(t*10.3+u*11.);cols.push(k,k,k);}
 if(j){for(let h=0;h<6;h++){let a=start+(j-1)*7+h;ix.push(a,a+7,a+1,a+1,a+7,a+8);}}}}
 const nrm=q=>q.clone().sub(V(0,.043,-.009)).normalize();
 // A continuous comb field on the actual scalp replaces ridged strips, which
 // produced flat highlights and wedge-shaped gaps in portrait close-ups.
 const scalpMat=new T.MeshPhysicalMaterial({color:H.color.clone().multiplyScalar(.80),roughness:.61,anisotropy:.38,ior:1.42,specularIntensity:.24,envMapIntensity:.23,sheen:.075,sheenColor:0x53464b,side:T.DoubleSide,transparent:true,depthWrite:false,alphaTest:.015});
 scalpMat.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec2 narUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nnarUV=uv;');
  sh.fragmentShader='varying vec2 narUV;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float theta=(narUV.x-.94)*6.28318;
   float d=atan(sin(theta),cos(theta));float v=narUV.y;
   float swept=d*(1.-.36*v)+sign(d)*.39*sin(3.14159*v)*exp(-.46*abs(d));
   float macro=.5+.5*cos(swept*19.+.17*sin(swept*35.)+1.2*v);
   float freq=117.*swept+1.05*sin(4.*v+swept);
   float aa=1.-smoothstep(.32,1.5,fwidth(freq));
   float grain=.5+.5*cos(6.28318*freq)*aa;
   float root=.005+.016*(.5+.5*sin(d*72.+sin(d*19.)))+.009*grain;
   float fw=max(.021,1.15*fwidth(v));
   diffuseColor.a*=smoothstep(root-fw,root+fw,v);

   diffuseColor.rgb*=.80+.27*macro+.31*grain;
   float part=exp(-pow(d/(.017+.019*v),2.))*(1.-smoothstep(.61,.85,v));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.078,.061),part*.60);
  `);};
 const scalp=p.children[p.children.length-1];
 if(scalp?.geometry?.getAttribute('position')?.count===geoPos.count){scalp.material=scalpMat;scalp.renderOrder=3;scalp.name='Nari · continuous fan-combed scalp';}
 // Two integrated curtains drape from the crown onto the actual curved forehead.
 // Roots start inside the fitted scalp, tips taper in small irregular groups.
 let bp=[],bu=[],bi=[];const center=V(0,.041,-.010),ray=new T.Raycaster(),surface=new T.Mesh(p.userData.neckSurface,new T.MeshBasicMaterial({side:T.DoubleSide}));
 const capCheck=new T.Mesh(cap,surface.material);
 for(const sign of [-1,1]){
  let base=bp.length/3;const N=64,M=14;
  for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
   const u=i/N,t=j/M,part=-.28,edge=sign*(sign>0?1.12:1.13);
   let a=T.MathUtils.lerp(part+sign*.006,edge,u)+sign*.18*Math.sin(t*Math.PI)*u*(1-u)*3.;
   // Side-part at the brow rather than a jagged edge high on the
   // forehead. Irregular tapered ribbons are clustered, not sawteeth.
   const fringe=.052*Math.sin(14*u+.4)+.023*Math.cos(33*u);
   let bottom=.38*Math.exp(-((u/.28)**2))-.091-.143*Math.sqrt(u)+fringe*Math.sin(Math.PI*u);
   if(sign>0)bottom+=.098*Math.sin(Math.PI*u);
   if(sign<0) bottom+=.165*Math.sin(Math.PI*u*.74);
   const el=T.MathUtils.lerp(1.15-.17*u,bottom,t),rad=V(Math.sin(a)*Math.cos(el),Math.sin(el),Math.cos(a)*Math.cos(el));
   ray.set(center.clone().addScaledVector(rad,.24),rad.clone().negate());const hit=ray.intersectObject(surface)[0],baseHit=ray.intersectObject(capCheck)[0];
   let point=hit?hit.point:center.clone().addScaledVector(rad,.079);
   point.addScaledVector(rad,.0024+.0044*Math.sin(Math.PI*t)**.80+.0032*(1-t));
   // Keep a measured gap above the combed cap at all overlaps;
   // never let the same highlight jump between two crossing surfaces.
   if(baseHit){const d=baseHit.point.clone().sub(point).dot(rad);if(d>-.00095)point.addScaledVector(rad,d+.00095);}
   bp.push(...point.toArray());bu.push(u,t);
   if(j&&i){let k=base+j*(N+1)+i;bi.push(k-N-2,k-1,k,k-N-2,k,k-N-1);}
  }
 }
 surface.material.dispose();
 let bangs=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(bp,3)).setAttribute('uv',new T.Float32BufferAttribute(bu,2)).setIndex(bi);bangs.computeVertexNormals();
 let bangMat=new T.MeshPhysicalMaterial({color:H.color.clone().multiplyScalar(.82),roughness:.62,specularIntensity:.36,envMapIntensity:.25,ior:1.42,side:T.DoubleSide,transparent:true,depthWrite:false,alphaTest:.015});
 bangMat.onBeforeCompile=s=>{s.vertexShader='varying vec2 fanUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfanUV=uv;');s.fragmentShader='varying vec2 fanUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float d=fanUV.x+.017*sin(fanUV.y*4.+fanUV.x*6.);float vv=.5+.5*cos(d*331.);
 float aa=1.-smoothstep(.38,1.2,fwidth(d*160.));float f=.5+.5*cos(d*1004.);
 float tip=1.-fanUV.y,tail=.006+.014*(.5+.5*cos(86.*d))+.010*mix(.5,f,aa);
 float width=max(.013,.9*fwidth(tip));diffuseColor.a*=smoothstep(tail-width,tail+width,tip);

 diffuseColor.rgb*=.73+.30*vv+aa*.33*f;
 `);};add(bangs,bangMat,'Nari · asymmetric swept fringe').renderOrder=4;
 // Break the smooth fringe into tapered, layered locks, following the actual
 // sampled fringe surface. Neighboring locks share roots, not identical tips.
 const fringeSurface=(f,u,v)=>{
   const off=f*65*15,xx=Math.max(0,Math.min(.99999,u))*64,yy=Math.max(0,Math.min(.99999,v))*14,ii=Math.floor(xx),jj=Math.floor(yy);
   const pt=(a,b)=>V().fromArray(bp,3*(off+(jj+b)*65+ii+a));
   return pt(0,0).lerp(pt(1,0),xx-ii).lerp(pt(0,1).lerp(pt(1,1),xx-ii),yy-jj);
 };
 for(let f=0;f<2;f++)for(let j=0;j<18;j++){
   const phase=j*1.657+f,x=(.35+j+.21*Math.sin(phase))/18.1,end=.70+.28*(.5+.5*Math.sin(phase*2.1)),extra=.0018+.0042*(.5+.5*Math.cos(phase*2.3));
   card(t=>{const u=Math.max(.004,Math.min(.996,x+.037*Math.sin(Math.PI*t)*Math.sin(phase))),v=Math.min(.997,.12+t*end);
     const q=fringeSurface(f,u,v),right=fringeSurface(f,u+.002,v).sub(fringeSurface(f,u-.002,v)).normalize();
     const radial=q.clone().sub(center).normalize(),advance=fringeSurface(f,u,v).sub(fringeSurface(f,u,Math.max(0,v-.026))).normalize();
     q.addScaledVector(radial,.00069+.0016*Math.sin(Math.PI*t)).addScaledVector(advance,extra*t**4);
     return {p:q,dir:right,nor:radial};},t=>.00008+(.0015+.0016*(.5+.5*Math.sin(phase)))*Math.sin(Math.PI*(.042+.954*t))**.64,23);
 }
 const ch=V(.013,.050,-.095);
 // Closed, subtly coiled bun surface. Flat overlapping ribbons created
 // gaps and black wedges when the user orbited behind the head.
 const qpos=[],quv=[],qix=[],Q=72,S=38;
 for(let j=0;j<=S;j++)for(let i=0;i<=Q;i++){
  const v=j/S,u=i/Q,a=u*2*Math.PI,e=Math.PI*v;
  const turn=a+.50*Math.sin(Math.PI*v)+.37*v;
  const ridge=(.00180*Math.cos(7*turn-5.1*e)+.00067*Math.cos(14*turn-9.4*e))*Math.sin(e)**1.5;
  const r=Math.sin(e);
  qpos.push(ch.x+(.039+ridge)*r*Math.cos(turn),ch.y+(.031+.78*ridge)*r*Math.sin(turn),ch.z-.012+(.033+ridge)*Math.cos(e));
  quv.push(u+v*.31,v);
  if(j&&i){const k=j*(Q+1)+i;qix.push(k-Q-2,k-1,k,k-Q-2,k,k-Q-1);}
 }
 const bgeo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(qpos,3)).setAttribute('uv',new T.Float32BufferAttribute(quv,2)).setIndex(qix);bgeo.computeVertexNormals();
 const coil=hair.clone();coil.vertexColors=false;coil.roughness=.72;coil.onBeforeCompile=hair.onBeforeCompile;
 add(bgeo,coil,'Nari · closed silk chignon');
 // Two locks break at different jaw heights. Individual roots are in the cap.
 for(const side of [-1,1])for(let j=0;j<3;j++){
 let root=sample(side*(1.015+.072*j),.17);
 let curve=new T.CatmullRomCurve3([root, V(side*(.070+.002*j),.030,.052),V(side*(.074+.003*j),-.003,.056),V(side*(.076+.003*j),-.030-.020*j,.051),V(side*(.071+.002*j),-.060-.011*j-(side<0?.010:0),.055-.011*j)]);
 card(t=>({p:curve.getPoint(t),dir:V(side*.85,0,-.45),nor:V(side*.45,0,.89)}),t=>.00008+.0027*(1-t)**.71,34);}
 // A folded silk fall: coalescing strands leave the nape as one mass,
 // split around the shoulders, and gather behind the bodice. Front hems
 // remain clear of the eyes even during neck rotations.
 for(const sign of [-1,1])for(let j=0;j<15;j++){
   const f=j/14,a=sign*(1.94+f*.94),P=sample(a,.39);
   const strand=new T.CatmullRomCurve3([P,sample(a,.055),V(sign*(.079-.039*f),-.070,-.063-.065*f),V(sign*(.086-.040*f),-.121,-.079-.064*f),V(sign*(.077-.042*f),-.198,-.080-.061*f),V(sign*(.047-.043*f),-.284-.048*Math.sin(f*2.7),-.107-.037*f),V(sign*(.062-.045*f),-.341-.050*Math.sin(f*2.4+.3),-.128-.037*f)]);
   const tangent=V(sign*.55,0,-.835),normal=V(sign*.835,0,.55);
   card(t=>({p:strand.getPoint(t),dir:tangent,nor:normal}),t=>.00013+.0132*(1-.67*t)*Math.sin(Math.PI*(.010+.985*t))**.31,52);
 }
 let G=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)).setAttribute('color',new T.Float32BufferAttribute(cols,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(ix);G.computeVertexNormals();add(G,hair,'Nari · combed silk and coiled chignon');
 const metal=new T.MeshStandardMaterial({color:0xbf9763,roughness:.40,metalness:.74});
 const jade=new T.MeshPhysicalMaterial({color:0x94cbc1,roughness:.23,clearcoat:.48});
 const tube=(a,b,r,mat)=>add(new T.TubeGeometry(new T.LineCurve3(a,b),4,r,8,false),mat,'Nari · hairpin');
 const A=V(-.049,-.002,-.121),B=V(.091,.056,-.116);tube(A,B,.00125,metal);
 const ring=add(new T.TorusGeometry(.0071,.0011,10,32),metal,'Nari · moon pin');ring.position.copy(B);
 tube(B,V(.091,.039,-.116),.00045,metal);
 for(let j=0;j<3;j++){let pearl=add(new T.SphereGeometry(.002,10,8),jade,'Nari · jade');pearl.position.set(.091,.047-.004*j,-.116);}
 let leaf=add(new T.SphereGeometry(1,16,12),jade,'Nari · jade pendant');leaf.scale.set(.0031,.0058,.0023);leaf.position.set(.091,.033,-.116);
}
