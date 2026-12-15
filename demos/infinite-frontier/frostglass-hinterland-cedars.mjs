import * as T from 'three';
import {FROSTGLASS,frostglassSeat,frostglassLocal,coldwaterAt} from './frostglass-inlet-field.mjs';
import {height,groundAtWalk} from './world.mjs';
const X=386,Z=-1045,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const BARK=C('#5d4d3e'),DARK=C('#27443c'),MOSS=C('#57674c'),LIGHT=C('#65835b');
const groves=[
 {s:245,v:-995,a:77,b:85,c:15},{s:343,v:-1092,a:82,b:76,c:23},{s:486,v:-1004,a:77,b:66,c:16},
 {s:526,v:-1165,a:91,b:77,c:21},{s:647,v:-1040,a:89,b:70,c:15},{s:686,v:-1247,a:98,b:69,c:16},
 {s:142,v:-1143,a:70,b:54,c:12}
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
   if(y<25||Math.abs(y-raw)>6.2||(track&&track.d<13)||all.some(x=>Math.hypot(x.s-s,x.v-v)<6.8)||sites.some(x=>Math.hypot(x.s-s,x.v-v)<7.2))continue;
   if(Math.hypot(height(p.x+2,p.z)-height(p.x-2,p.z),height(p.x,p.z+2)-height(p.x,p.z-2))/4>1.12)continue;
   sites.push({s,v,y:Math.min(y,raw)-.78,h:6+12*R(i+5,k),key:k*447+i,k});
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
  const tone=DARK.clone().lerp(MOSS,R(key,19)*.72).lerp(LIGHT,R(key,7)*.20),levels=7+(key%2);
  for(let j=0;j<levels;j++){
   const k=.26+j*.095,centre=stem(k),radius=h*(.267-.215*k)*(.83+.23*R(key,j)),ang=.89*j+.4*R(key+1,22);
   for(let i=0;i<11;i++){
    const a=i*Math.PI*2/11+ang,b=(i+1)*Math.PI*2/11+ang;
    const outer=(r,i)=>centre.clone().add(V(Math.cos(r)*radius*(.77+.35*R(key+i,j)),.18+.40*Math.sin(r*3.2+key+j),Math.sin(r)*radius*(.79+.39*R(key+i,j+35))));
    const A=outer(a,i),B=outer(b,(i+1)%11);
    const tip=centre.clone().add(V(.35,h*(.255-.12*k),.04));
    const spine=centre.clone().add(V(-.13,-h*.023,.05));
    const color=tone.clone().multiplyScalar(.76+.33*R(i+key,j)+.21*k);
    tri(tip,A,B,color,1);tri(spine,B,A,color.clone().multiplyScalar(.75),1);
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
 return {root,receipt:{trees:sites.length,groves:groves.length,draws:2,cutSlopeAware:true},dispose(){parts.forEach(g=>g.dispose());}};
}
