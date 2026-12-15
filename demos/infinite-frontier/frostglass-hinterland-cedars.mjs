import * as T from 'three';
import {FROSTGLASS,frostglassSeat,frostglassLocal,coldwaterAt} from './frostglass-inlet-field.mjs';
import {height,groundAtWalk} from './world.mjs';
const X=386,Z=-1045,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const BARK=C('#5d4d3e'),DARK=C('#27443c'),MOSS=C('#57674c'),LIGHT=C('#65835b');
const groves=[
 {s:245,v:-995,a:77,b:85,c:15},{s:343,v:-1092,a:82,b:76,c:23},{s:486,v:-1004,a:77,b:66,c:16},
 {s:526,v:-1165,a:91,b:77,c:21},{s:647,v:-1040,a:89,b:70,c:15},{s:686,v:-1247,a:98,b:69,c:16},
 {s:142,v:-1143,a:70,b:54,c:12},
 {s:237,v:-815,a:108,b:43,c:26},{s:380,v:-871,a:130,b:55,c:39},
 {s:574,v:-851,a:130,b:49,c:42},{s:688,v:-904,a:99,b:57,c:25},
 {s:760,v:-1031,a:102,b:76,c:28},{s:925,v:-1094,a:98,b:78,c:27}
];
const R=(a,b)=>{const v=Math.sin(a*73.461+b*38.871)*59491.224;return v-Math.floor(v);};
export function hinterlandCedarsNear(x,z){
 const p=frostglassLocal(x,z);return Math.hypot(p.s-X,p.v-Z)<2600;
}
export function hinterlandCedarSites(){
 const all=[];
 for(const [k,g] of groves.entries()){
  const sites=[];
  for(let i=0;i<420&&sites.length<g.c;i++){
   const radius=Math.sqrt(R(i,k+2)),a=R(i+41,k)*Math.PI*2,s=g.s+g.a*Math.cos(a)*radius,v=g.v+g.b*Math.sin(a)*radius;
   const p=frostglassSeat(s,v),y=height(p.x,p.z),raw=groundAtWalk(p.x,p.z),track=coldwaterAt(s,v);
   if(y<24||(k>6&&v> -775)||Math.abs(y-raw)>6.5||(track&&track.d<13)||all.some(x=>Math.hypot(x.s-s,x.v-v)<6.8)||sites.some(x=>Math.hypot(x.s-s,x.v-v)<7.2))continue;
   if(Math.hypot(height(p.x+2,p.z)-height(p.x-2,p.z),height(p.x,p.z+2)-height(p.x,p.z-2))/4>1.12)continue;
   sites.push({s,v,y:Math.min(y,raw)-.78,h:(k>6?6.8:6)+(k>6?16.5:12)*R(i+5,k),key:k*447+i,k});
  }
  all.push(...sites);
 }
 return all;
}
export function buildHinterlandCedars(){
 const root=new T.Group(),geo=[[],[]],colors=[[],[]],o=frostglassSeat(X,Z),sites=hinterlandCedarSites();
 root.position.set(o.x,0,o.z);root.rotation.y=FROSTGLASS.yaw;
 function tri(a,b,c,t,i=0){for(const p of [a,b,c]){geo[i].push(...p.toArray());colors[i].push(...t.toArray());}}
 for(const tree of sites){
  const {h,key}=tree,base=V(tree.s-X,tree.y,tree.v-Z),side=.62+R(key,14)*1.2;
  const stem=(k)=>base.clone().add(V(side*k*k,h*k,.28*k*Math.sin(k*2.9+key)));
  for(let t=0;t<3;t++)for(let j=0;j<6;j++){
   const a=j*Math.PI/3,b=(j+1)*Math.PI/3,l=t/3,m=(t+1)/3,x=stem(l),y=stem(m);
   const n=.12+h*.025*(1-l),o=.04+h*.021*(1-m),dir=a=>V(Math.cos(a),0,Math.sin(a));
   const A=x.clone().addScaledVector(dir(a),n),B=x.clone().addScaledVector(dir(b),n),C=y.clone().addScaledVector(dir(b),o),D=y.clone().addScaledVector(dir(a),o);
   const shade=BARK.clone().multiplyScalar(.83+.26*R(j,key));
   tri(A,B,C,shade);tri(A,C,D,shade);
  }
  const tone=DARK.clone().lerp(MOSS,R(key,19)*.59).lerp(LIGHT,.12+R(key,7)*.31);
  const levels=5+(key%2),lean=.67+.57*R(key,36);
  for(let j=0;j<levels;j++){
   const k=.24+j*.132,centre=stem(k),radius=h*(.313-.243*k)*(.86+.27*R(key,j));
   const whorl=1.24*j+.51*R(key+1,22),arms=5+(key+j)%2;
   for(let b=0;b<arms;b++){
    const a=b*Math.PI*2/arms+whorl,extent=radius*(.68+.54*R(key+j,b)),guide=V(Math.cos(a),0,Math.sin(a)),across=V(-Math.sin(a),0,Math.cos(a));
    const axis=(t)=>centre.clone().addScaledVector(guide,extent*t).add(V(lean*t*t,-radius*(.18*t+.09*Math.sin(t*4.5)),.21*t));
    const membrane=(x,wing)=>axis(x).addScaledVector(across,wing*radius*(.28+.10*R(j+b,key))*Math.sin(Math.PI*x)**.55).add(V(0,-Math.abs(wing)*radius*.10,0));
    const shade=tone.clone().lerp(LIGHT,.10*j/levels).multiplyScalar(.84+.23*R(key+b,j+8));
    const peak=axis(.46).add(V(0,radius*.29,0));
    for(let i=0;i<3;i++){
     const t=i/3,y=(i+1)/3;
     const q=(x,i)=>membrane(x,(.80+.20*R(i+key,b))*(i%2===0?1:.78));
     const f=(x,i)=>membrane(x,-(.86+.14*R(j+key,i))*(i%2===0?.84:1.02));
     tri(peak,q(t,i),q(y,i+1),shade,1);
     tri(peak,f(y,i+1),f(t,i),shade.clone().multiplyScalar(.89),1);
     if(i===1)tri(peak,q(y,i+1),f(y,i+1),shade.clone().multiplyScalar(.79),1);
    }
   }
  }
 }
 const parts=[];
 for(const i of [0,1]){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(geo[i],3)).setAttribute('color',new T.Float32BufferAttribute(colors[i],3));
  g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide,emissive:i?'#37493b':'#000000',emissiveIntensity:i?.09:0});
  const layer=new T.Mesh(g,m);layer.receiveShadow=true;layer.castShadow=i===0;
  root.add(layer);parts.push(g,m);
 }
 return {root,receipt:{trees:sites.length,groves:groves.length,draws:2,cutSlopeAware:true,scallopedCrown:true},dispose(){parts.forEach(g=>g.dispose());}};
}
