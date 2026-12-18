import * as T from 'three';
// Vesper: adult cartographer of the night sea. Anatomy is defined in metres
// relative to eye line. The neck ring, eyelid aperture and mouth seam remain
// compatible with Foundry's animated head. No third-party character assets.
const g=(x,c,r)=>Math.exp(-((x-c)**2)/(r*r));
export function carveVesper(p,i,x,y,z){
 // Original, broad planes rather than isolated per-feature bulges. The
 // anterior maxilla flows into a restrained, closed mouth; heavier posterior
 // cheek and sloped jaw balance a tapered, forward-set chin.
 const a=Math.abs(x),sg=Math.sign(x),fr=T.MathUtils.smoothstep(z,.025,.067);
 const p2=(cx,cy,sx,sy)=>fr*g(a,cx,sx)*g(y,cy,sy);
 const zyg=p2(.049,-.017,.033,.025),jaw=p2(.056,-.055,.032,.027),chin=p2(.009,-.075,.033,.019);
 const ridge=p2(.004,.004,.012,.038),alar=p2(.013,-.022,.010,.012),tip=p2(.002,-.017,.013,.013);
 const lip=p2(.006,-.047,.026,.012),corner=p2(.026,-.049,.012,.012);
 const lipGroove=p2(.011,-.0475,.022,.004),pad=p2(.012,-.039,.020,.007);
 const orbit=p2(.033,.012,.025,.010),outer=p2(.046,.014,.013,.015);
 const brow=p2(.033,.034,.029,.010),temple=p2(.065,.027,.020,.039);
 const asym=Math.tanh(65*x);
 p[i]+=sg*(.0026*zyg-.0067*jaw-.0024*chin-.0018*alar+.0014*temple)+.00085*p2(.006,-.064,.028,.020);
 p[i+1]+=.0033*zyg+.0035*chin+.0021*corner+.0012*asym*corner-.0016*tip+.0013*outer-.0015*brow;
 p[i+2]+=.0038*zyg+.0032*jaw+.0048*chin+.0033*ridge-.0023*tip-.0014*alar-.0062*lip+.0016*lipGroove+.0023*pad-.0007*corner+.0013*brow+.0014*orbit;
}
// Working in metres, the profile and transverse section below make the
// nose/lips/cheeks one continuous face. Where the old head contains nasal
// or oral folds, conservatively preserve the signed depth behind its skin.
const sat=(x)=>Math.max(0,Math.min(1,x)),ss=(a,b,x)=>{const t=sat((x-a)/(b-a));return t*t*(3-2*t);};
const profile=[[-95,51],[-82,68],[-74,75.3],[-62,77.8],[-48,78.7],[-30,79.5],[-12,77.3],[2,74],[18,74],[30,79],[50,82],[70,78],[88,60]];
function depth(y){
 let k=1;while(k<profile.length-1&&y>profile[k][0])++k;
 const a=profile[k-1],b=profile[k],z=profile[Math.max(0,k-2)],c=profile[Math.min(profile.length-1,k+1)],span=b[0]-a[0],t=sat((y-a[0])/span),h=t*(1-t);
 return a[1]*(1-t)+b[1]*t+h*((1-t)*(span*(b[1]-z[1])/(b[0]-z[0])-(b[1]-a[1]))+t*((b[1]-a[1])-span*(c[1]-a[1])/(c[0]-a[0])));
}
export function meridianFlesh(p,i,x0,y0,z0,under){
 const x=x0*1000,y=y0*1000,z=z0*1000,ax=Math.abs(x),box=(xc,yc,rx,ry)=>g(ax,xc,rx)*g(y,yc,ry);
 const front=ss(26,58,z)*ss(-88,-76,y)*(1-ss(55,77,y)),side=1-ss(49,69,ax);
 if(!front)return;
 const socket=box(31,11.3,25,14),m=box(0,-45.5,25,14);
 // Natural-size, closed lips and a subtle non-symmetric corner lift.
 p[i]-=x0*.12*m*front;
 const heightShrink=(y+45.5)*.26*m;
 p[i+1]+=front*(-heightShrink+2.2*box(22,-46,8,9)+.45*Math.sign(x)*box(18,-46,11,8))*.001;
 const xd=Math.abs(p[i]*1000),yd=p[i+1]*1000,field=(xc,yc,rx,ry)=>g(xd,xc,rx)*g(yd,yc,ry);
 const oval=.0035*xd*xd+.00000060*xd**4;
 let surf=depth(yd)-oval+3.4*field(43,-9,27,22)+2.8*field(33,-34,23,23)
 -3.2*field(32,12,24,9)+1.9*field(32,28,21,12);
 // Refine the bony root, cartilage, paired alae, columella and two low
 // openings as surfaces rather than a transverse cut through the nose.
 surf+=6.4*field(0,7,9.8,26)+10.6*field(0,-9,9.1,20)+6.7*field(0,-16.7,8.4,9.1)
 +5.8*field(10.9,-20.1,6.4,5.8)-2.3*field(8.3,-23,4.2,3.4)+1.5*field(0,-25,3.1,4);
 const u=sat(xd/23),edge=1-ss(.73,1.04,xd/23),slit=-45.9+1.8*u*u;
 surf+=1.0*field(4.7,-32,3.2,6.5)-.55*field(0,-32,3.5,6.6)+edge*(1.8*g(yd,slit+3+1.1*g(xd,6,4),2.8)+2.4*g(yd,slit-3.4,3.8)-.70*g(yd,slit,1.50));
 surf+=3.1*field(0,-71,22,11)-1.5*field(0,-59.8,18,6);
 const blend=front*side*(1-.98*socket)*(.73+.115*m);
 p[i+2]=T.MathUtils.lerp(p[i+2],(surf+under*1000)/1000,blend);
}
// Structured ink-black part with layers: curved sheets, not sausages. Small
// lateral normals bulge the sheet, so the broad lobe carries a single highlight.
export function fitMeridianGroom(head,base,cap,surfaceZ,inkfall=false){
 const P=cap.attributes.position,N=cap.attributes.normal;
 function sample(u,v,offset=.001){
  u=((u%1)+1)%1; v=Math.max(0,Math.min(.999,v));
  const X=u*64,Y=v*40,i=Math.floor(X),j=Math.floor(Y),t=X-i,h=Y-j,k=j*65+i;
  const v3=(A,n)=>new T.Vector3().fromBufferAttribute(A,n);
  const interp=A=>v3(A,k).lerp(v3(A,k+1),t).lerp(v3(A,k+65).lerp(v3(A,k+66),t),h);
  return interp(P).addScaledVector(interp(N).normalize(),offset);
 }
 // Each overlapping lock grows from the part before it crosses the scalp.
 // Distinct guides open the left temple; a long right forelock moves the
 // visual weight off centre. Tips are geometry, not rectangular alpha cards.
 const pts=[],cols=[],uv=[],ix=[];
 const circumference=252,rows=58;
 const sampleCurtain=(t,a,lift=0,lengthOffset=0)=>{
  const angle=Math.atan2(Math.sin(a),Math.cos(a)),sn=Math.sin(angle),cs=Math.cos(angle);
  const side=Math.sign(sn),sideMix=ss(.22,1.30,Math.abs(angle));
  const asym=.5+.5*Math.sin(angle+.30),back=(1-cs)*.5;
  const rim=.64;
  const arc=Math.min(1,t/rim),h=Math.max(0,(t-rim)/(1-rim));
  // A single continuous envelope gives the scalp proper crown volume.
  // The growth flow bends toward the tuck at the left temple instead
  // of mapping a separate sheet from every crown index to the fringe.
  const bend=(inkfall?(.46-.16*sn):(.33+.10*sn))*Math.sin(Math.PI*arc)*Math.cos(angle+(inkfall?.45:.22));
  const t0=angle+bend+(.13*Math.sin(2*angle-.3)+(inkfall?.15*Math.sin(angle+.31):0))*h;
  const shadePhase=a*19+.86*Math.sin(a*4+1.4*arc)+.8*arc;
  const relief=.00065*Math.sin(shadePhase)+.00032*Math.sin(2.04*shadePhase+.5);
  const low=ss(.08,.40,arc);
  const depth=(inkfall?.0011:.0021)+(inkfall?.0017:.0033)*Math.sin(Math.PI*arc)+low*relief+lift;
  const pt=sample(t0/(2*Math.PI),.998-.993*arc,depth);
  if(h){
   const drift=.008*Math.sin(Math.PI*h)*(.65+.35*sn);
   const rimL=inkfall?(.008+.013*g(angle,-.52,.43)+sideMix*(.063+.107*asym)+back*.188):(.004+.008*asym+.014*g(angle,.18,.47)+sideMix*(.088+.058*asym)+back*.038);
   // Rounded lobes break into fine points at the hem, not at the root.
   const hem=(.008+.004*sideMix)*Math.sin(a*13+.7*Math.sin(a*4))+.003*Math.sin(a*31);
   const len=Math.max(.002,rimL+hem*low+lengthOffset);
   pt.y-=len*h;
   const outward=sideMix*((inkfall?.0085:.012)*Math.sin(Math.PI*h)+.006*h)+drift*.45;
   pt.x+=sn*outward+side*sideMix*(.008+h*.005)*Math.sin(2.6*h+.7*Math.sin(a*4))*h;
   pt.z+=cs*outward-(.004+.026*sideMix+(inkfall?.045:.015)*back)*h*h;
   if(inkfall){
    const collect=ss(.40,.83,back)*ss(.09,.46,h),flow=1-.28*ss(.68,.96,h),twist=.016*Math.sin(4.2*h+.80*Math.sin(angle));
    pt.x=pt.x*(1-.72*collect*flow)+collect*(.033*h+.014*Math.sin(3.6*h));
    pt.z+=.033*g(angle,1.15,.37)*h*h-.116*collect*back*ss(.29,.89,h);
    pt.y+=.035*g(angle,-1.20,.52)*h+twist*collect;
   }
  }
  return pt;
 };
 for(let j=0;j<=rows;j++)for(let i=0;i<=circumference;i++){
  const a=i/circumference*Math.PI*2,t=j/rows,p=sampleCurtain(t,a);
  const h=.84+.054*Math.sin(a*13+.53*t)+.030*Math.cos(29*a+.8*Math.sin(4*a+2*t));
  pts.push(p.x,p.y,p.z);uv.push(i/circumference,t);cols.push(h,h*.985,h*.96);const k=j*(circumference+1)+i;
  if(j<rows&&i<circumference)ix.push(k,k+circumference+1,k+1,k+1,k+circumference+1,k+circumference+2);
 }
 // Secondary tapered sheets cover the transition into each group, with
 // crescent rather than flat cross-sections. No disconnected crown roots.
 const strata=inkfall?62:36;
 for(let n=0;n<strata;n++){
  const a=(n+.45)/strata*Math.PI*2,rnd=.5+.5*Math.sin(n*13.1),xtra=.005+(inkfall?.016:.011)*rnd,wd=inkfall?.012+.028*rnd:.029+.042*rnd;
  const base=pts.length/3;
  for(let j=0;j<=32;j++)for(let i=0;i<=4;i++){
   const v=j/32,u=(i/4)*2-1,t=.32+.68*v;
   const taper=Math.max(.001,Math.sin(Math.PI*(v*.93+.052))*(1-v*v*v));
   const angle=a+u*wd*taper+.055*Math.sin(2.8*v+n*.74)*v;
   const p=sampleCurtain(t,angle,(.00065+.00145*(1-u*u))*Math.sin(v*Math.PI),xtra*v*v);
   pts.push(p.x,p.y,p.z);uv.push(angle/(2*Math.PI),t);
   const h=.84+.10*rnd+.045*(1-u*u);cols.push(h,h*.985,h*.96);
   const k=base+j*5+i;if(j<32&&i<4)ix.push(k,k+5,k+1,k+1,k+5,k+6);
  }
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)).setAttribute('color',new T.Float32BufferAttribute(cols,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(ix);geo.computeVertexNormals();
 const mat=new T.MeshPhysicalMaterial({color:base.color.clone().lerp(new T.Color(inkfall?0x202734:0x30282d),inkfall?.40:.26),vertexColors:true,side:T.DoubleSide,roughness:inkfall?.60:.53,metalness:0,anisotropy:.61,anisotropyRotation:1.57,specularIntensity:.48,sheen:.18,sheenRoughness:.55,sheenColor:0x71646b});
 const phase={value:0},travel={value:0};
 head.userData.fitGroom=(p,walk)=>{phase.value=p;travel.value=walk?1:.10;};
 mat.onBeforeCompile=sh=>{sh.uniforms.stride=phase;sh.uniforms.travel=travel;sh.vertexShader='varying vec2 lockUv;uniform float stride;uniform float travel;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlockUv=uv;float e=smoothstep(.62,1.,uv.y); transformed.x+=e*e*.005*travel*sin(stride-.63*e+uv.x*.7);transformed.z+=e*e*.0032*travel*cos(stride*2.-e);');sh.fragmentShader='varying vec2 lockUv;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat s=lockUv.x*139.+.19*sin(5.*lockUv.y+lockUv.x*3.);diffuseColor.rgb*=1.+.13*sin(6.283*s)*(1.-smoothstep(.25,.9,fwidth(s)));');};
 const lock=new T.Mesh(geo,mat);lock.name=inkfall?'Inkfall | tapered practical drape':'Meridian | waterfall locks and swept temple';head.add(lock);
 if(inkfall){
  // A wrapped cord at the gather; not a rigid crown accessory. The arc
  // hugs the lower envelope and slots beneath the overlapping tips.
  const q=sampleCurtain(.84,Math.PI+.075,.0016),m=new T.MeshStandardMaterial({color:0x50353a,roughness:.81});
  for(let j=0;j<3;j++){
   const oy=(j-1)*.0023;
   const guides=[[-.016,oy,.0034],[-.008,oy+.001,-.0032],[.004,oy+.0012,-.0051],[.014,oy,.001]];
   const curve=new T.CatmullRomCurve3(guides.map(([x,y,z])=>q.clone().add(new T.Vector3(x,y,z))));
   head.add(new T.Mesh(new T.TubeGeometry(curve,19,.00085,6),m));
  }
  return;
 }
 // Polished, asymmetric astrolabe pin above the left ear.
 const pinMat=new T.MeshStandardMaterial({color:0xbd955a,metalness:.82,roughness:.27});
 const anchor=sample(-.206,.24,.0052),pin=new T.Group();pin.position.copy(anchor);pin.rotation.set(.10,-1.02,-.14);head.add(pin);
 for(let i=0;i<2;i++){const m=new T.Mesh(new T.TorusGeometry(.0078-i*.0035,.00067,6,28),pinMat);pin.add(m);}
 const hand=new T.Mesh(new T.CylinderGeometry(.00065,.00038,.021,7),pinMat);hand.rotation.z=.61;pin.add(hand);
}

// A narrow scarf is independent of the hair, and only equipped with the
// scholar ensemble. Closed ring sections keep the three-quarter silhouette
// smooth; the small jewel and twin-cut ribbon stay attached to the cloth.
export function fitVesperCowl(spine,head,L){
 const N=72,R=18,pts=[],uv=[],ix=[],grid=[];
 const mat=new T.MeshStandardMaterial({color:0x273d3d,roughness:.70,side:T.DoubleSide});
 const silk=new T.MeshStandardMaterial({color:0x425a55,roughness:.57,side:T.DoubleSide});
 const gold=new T.MeshStandardMaterial({color:0xc2965e,roughness:.41,metalness:.69});
 for(let j=0;j<=R;j++){const line=[];
 for(let i=0;i<=N;i++){const u=i/N,v=j/R,t=u*2*Math.PI,c=Math.cos(t),s=Math.sin(t),ripple=.0014*Math.sin(2*t+7*v)*Math.sin(v*Math.PI);
  const y=(.379-.024*v+.0008*s-.017*v**2.7*Math.max(c,0))*L;
  const rx=.045+.020*v*v+ripple,rz=.047+.021*v*v+ripple;
  const p=new T.Vector3(s*rx,y,.007+c*rz);uv.push(u,v);pts.push(p.x,p.y,p.z);line.push(p);const k=j*(N+1)+i;
  if(i<N&&j<R)ix.push(k,k+N+1,k+1,k+1,k+N+1,k+N+2);
 }grid.push(line);}
 const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(ix);geom.computeVertexNormals();
 const collar=new T.Mesh(geom,mat);collar.name='Meridian silk collar';spine.add(collar);
 for(const [r,m,w] of [[0,silk,.0012],[R-2,gold,.00058],[R,silk,.0010]]){
  const c=new T.CatmullRomCurve3(grid[r].slice(0,-1),true,'centripetal'),mesh=new T.Mesh(new T.TubeGeometry(c,N,w,7,true),m);spine.add(mesh);
 }
 const clasp=new T.Mesh(new T.OctahedronGeometry(.0064),gold);clasp.position.set(.009,.347*L,.069);clasp.scale.set(.8,1.3,.45);spine.add(clasp);
}
