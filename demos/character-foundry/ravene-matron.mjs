import * as T from 'three';
const g=(x,y,c,d,w,h)=>Math.exp(-(((x-c)/w)**2)-(((y-d)/h)**2));
const S=T.MathUtils.smoothstep;
// Ravene, adult Keeper of the Black Tides. Coordinates in head-local metres.
// All layers fade short of the neck loop so the existing joint stays exact.
export function sculptRavene(arr,i,x,y,z){
 if(y<-.097)return;
 const a=Math.abs(x),side=Math.sign(x),front=S(z,.008,.062),band=S(y,-.096,-.071);
 // Reconstruct from the neutral CC0 surface; other portraits' cheek pads,
 // nose ridges, sockets and lip corrections are deliberately not inherited.
 arr[i]=x;arr[i+1]=y;arr[i+2]=z;
 const malar=g(a,y,.048,-.012,.025,.021),cheek=g(a,y,.049,-.034,.026,.021);
 const hinge=g(a,y,.052,-.059,.030,.024),chin=g(x,y,0,-.075,.028,.018);
 const sidePlane=g(a,y,.063,-.004,.019,.050),temple=g(a,y,.063,.037,.020,.024);
 const lowerFace=g(a,y,.028,-.062,.036,.019),forehead=g(x,y,0,.054,.056,.038);
 const bridge=g(x,y,0,.003,.010,.036),ala=g(a,y,.013,-.022,.008,.009);
 const noseTip=g(x,y,0,-.018,.016,.012),muzzle=g(x,y,0,-.048,.039,.018);
 const brow=g(a,y,.029,.031,.022,.011),mouth=g(a,y,.025,-.047,.010,.009);
 const eyeX=side*.0308, eyeY=.01126,ex=x-eyeX,ey=y-eyeY;
 const orbit=(1-S(Math.abs(ex),.0145,.027))*(1-S(Math.abs(ey),.008,.025))*S(z,.051,.063);
 // Long oval narrowing to chin, smoother malar slope and less projecting
 // brow; modestly enlarged open almond aperture without inflating the skull.
 arr[i]+=band*side*(-.0055*hinge-.0030*sidePlane-.0017*lowerFace+.0017*temple)+.17*ex*orbit;
 const lid=orbit*Math.exp(-((ex/.015)**2))*(ey>0?Math.exp(-(((ey-.0042)/.0065)**2)):0);
 arr[i+1]+=band*front*(.0009*malar-.0018*chin+.0019*mouth)+.29*ey*orbit-.00115*lid;
 arr[i+2]+=band*front*(.0012*malar+.0017*cheek+.0007*chin-.0011*temple-.0007*forehead-.0037*brow+.0012*bridge-.0011*ala-.0009*noseTip-.0028*muzzle);

}
export function addRavenSilk(head,base,cap){
 const P=cap.attributes.position;
 const read=(a,v)=>{const f=((a/Math.PI/2)%1+1)%1*64,t=Math.min(.997,Math.max(.001,v))*40,k=Math.floor(t)*65+Math.floor(f),u=f%1,w=t%1,at=k=>new T.Vector3().fromBufferAttribute(P,k);return at(k).lerp(at(k+1),u).lerp(at(k+65).lerp(at(k+66),u),w);};
 const v=[],ix=[],uv=[],colors=[],TAU=Math.PI*2;
 function sheet(curve,wide,s,pigment,tip=.13){
  const a=v.length/3,N=29,M=6;
  for(let j=0;j<=N;j++){const t=j/N,c=curve.getPoint(t),tan=curve.getTangent(t).normalize(),rad=new T.Vector3(c.x,.026,c.z+.016).normalize(),right=new T.Vector3().crossVectors(tan,rad).normalize(),normal=new T.Vector3().crossVectors(right,tan).normalize(),turn=.48*Math.sin(5*t+s)-.24;
   right.applyAxisAngle(tan,turn);normal.applyAxisAngle(tan,turn);
   const r=wide*(.21+.79*S(t,0,.16))*(1-(1-tip)*S(t,.56,1));
   for(let k=0;k<=M;k++){const f=k/M,h=2*f-1,bend=(1-h*h)*r*.27,tilt=.00030*Math.sin(29*t+.8*s+f*3);const p=c.clone().addScaledVector(right,h*r).addScaledVector(normal,bend+tilt);
    v.push(p.x,p.y,p.z);uv.push(f,t);const tint=pigment*(.88+.13*(1-h*h)+.035*Math.cos(k*3+s));colors.push(tint,tint*.985,tint);
    if(k<M&&j<N){let q=a+j*(M+1)+k;ix.push(q,q+M+1,q+1,q+1,q+M+1,q+M+2);}
   }
  }
 }
 // Graduated S-shaped marcel waves, with staggered parting and staggered tips.
 for(let i=0;i<91;i++){const f=i/90,a=.96+f*(TAU-1.92),sign=Math.sign(Math.sin(a)),back=Math.max(0,-Math.cos(a)),seed=Math.sin(i*81.55)*.5+.5;
  const pt=(r,y,delta,offset)=>new T.Vector3(Math.sin(a+delta)*r+offset,y,Math.cos(a+delta)*(r+.005)-.018);
  const end=-.153-.154*back-.070*seed+.032*sign;
  const root=(da,h,lift)=>read(a+da,h).addScaledVector(new T.Vector3(Math.sin(a+da),.32+h,Math.cos(a+da)).normalize(),lift);
  const path=[root(.23*sign,.74+.18*seed,.0022),root(.11*sign,.46+.14*seed,.0047),root(.04*sign,.13+.05*seed,.0062),pt(.082+.006*seed,-.041,.084*sign,-.002),pt(.091+.011*back,-.095,-.105*sign,-.003),pt(.084+.026*back,-.137,.104*sign,-.003),pt(.097+.031*back,.56*end-.066,-.142*sign,.002),pt(.091+.043*back,end,.086*sign,-.009)];
  sheet(new T.CatmullRomCurve3(path),.0069+.0031*seed,i,.74+.22*seed,.020+.08*seed);
 }
 // Loose waves cross the temples without crossing the eyes, exposing the far ear.
 for(const side of [-1,1])for(let j=0;j<(side<0?15:6);j++){
  const f=j/(side<0?14:5),a=side*(.62+.25*f),root=read(a-.30*side,.54+.20*f);
  sheet(new T.CatmullRomCurve3([root,
   new T.Vector3(side*(.047+.011*f),.087-.009*f,.060-.010*f),
   new T.Vector3(side*(.067+.009*f),.050-.012*f,.053+.003*f),
   new T.Vector3(side*(.074+.005*f),.015-.021*f,.040+.003*f),
   new T.Vector3(side*(.077+.009*f),-.045-.012*f,.023+.004*f),
   new T.Vector3(side*(.071+.005*f),-.110-.028*f,.020-.013*f),
   new T.Vector3(side*(.090+.007*f),-.143-.047*f,.021-.017*f)]),.0023+.0017*f,j,.74+.19*f,.018);
 }
 // Overlapping directional forelocks grow along the exact head envelope.
 // Each skims the forehead-side part, then rolls back at the ear.
 for(const side of [-1,1])for(let q=0;q<19;q++){const f=q/18,part=-.41+side*(.046+.020*f),es=.70-.33*f,end=side*(1.25+.34*f);
  const controls=[];for(let k=0;k<=8;k++){const u=k/8,a=part+(end-part)*u;
   const h=es*(1-u)**1.20+.025+.061*Math.sin(Math.PI*u)-.018*f*u;
   const normal=new T.Vector3(Math.sin(a),.28+1.3*h,Math.cos(a)).normalize();
   controls.push(read(a,h).addScaledVector(normal,.0018+.0022*Math.sin(Math.PI*u)+.0006*Math.cos(8*f)));
  }
  sheet(new T.CatmullRomCurve3(controls),.0031+.0013*f,q+98,.73+.23*f,.04);
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(ix);geo.computeVertexNormals();
 const m=new T.MeshPhysicalMaterial({color:0x352a30,roughness:.69,metalness:0,sheen:.19,sheenColor:0x4b3644,sheenRoughness:.57,side:T.DoubleSide,vertexColors:true});
 m.onBeforeCompile=s=>{
 s.vertexShader='varying vec2 rvUV;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nrvUV=uv;');
 s.fragmentShader='varying vec2 rvUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float lane=rvUV.x*34.+.64*sin(rvUV.y*6.)+.13*sin(rvUV.y*19.);
 float aa=1.-smoothstep(.21,.80,fwidth(lane));float thread=.5+.5*cos(lane*6.283);
 diffuseColor.rgb*=.87+.28*mix(.5,thread,aa);`);
 };
 const silk=new T.Mesh(geo,m);silk.name='Ravene | graphite marcel wave cards';head.add(silk);
 // Hand-forged fan comb: a warm metal spine set with three river garnets.
 const alloy=new T.MeshPhysicalMaterial({color:0xb69e7f,metalness:.72,roughness:.33});
 const stone=new T.MeshPhysicalMaterial({color:0x592c38,roughness:.17,metalness:.25,clearcoat:.7});
 const at=(a,h,push=0)=>read(a,h).addScaledVector(new T.Vector3(Math.sin(a),.30,Math.cos(a)).normalize(),push);
 const wire=(points,r)=>{const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),14,r,6,false),alloy);head.add(m);};
 for(let j=0;j<5;j++){const a=1.16+j*.103;wire([at(a,.085,.0067),at(a+.08,.136,.0092),at(a+.16,.21+.029*Math.sin(j*Math.PI/4),.0062)],.00077);}
 wire(Array.from({length:7},(_,j)=>at(1.14+.085*j,.09,.0077)),.0010);
 for(let j=0;j<3;j++){const item=new T.Mesh(new T.OctahedronGeometry(.0026,1),stone);item.position.copy(at(1.23+.15*j,.123,.0097));head.add(item);}

}
