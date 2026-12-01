import * as T from 'three';
import {mat,mesh,box,rod,batch,seed} from '../bracken-deck/kit.mjs';
const iron=mat('#32464b',.55,.63),steel=mat('#88918c',.54,.46);
const rim=mat('#b2a589',.50,.67),base=mat('#81796e',.88),saffron=mat('#b6773d',.67,.42);
const mottled=['#64756d','#697871','#495d58','#8a8b72','#536761','#5d7a72'].map(c=>mat(c,.7,.55));
const edge=mat('#273e42',.58,.53),stale=mat('#73817c',.63,.37),e=mat('#ffaf58',.68,.27);e.emissive.set('#e0712c');e.emissiveIntensity=.47;
const torus=(g,m,x,y,z,r,t,n=36,ry=0)=>{
 const a=mesh(g,new T.TorusGeometry(r,t,8,n),m,x,y,z);
 a.rotation.set(ry,0,0);return a;
};
const round=(g,m,x,z,outline)=>mesh(g,new T.LatheGeometry(outline.map(v=>new T.Vector2(...v)),36),m,x,0,z);
const curve=(g,m,p,r,n=16)=>{
 const path=new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a)));
 return mesh(g,new T.TubeGeometry(path,n,r,10,false),m)
};
function patches(g,x,z,r,y,h,m){
 for(let j=0;j<13;j++){
  const a=j*2*Math.PI/13+.11;
  const n=box(g,m[j%m.length],x+(r+.012)*Math.sin(a),y,z+(r+.012)*Math.cos(a),.052,h,.045);
  n.rotation.y=a;
  for(const dy of [-.43,.41]){
   const n=box(g,rim,x+(r+.038)*Math.sin(a),y+h*dy,z+(r+.038)*Math.cos(a),.088,.045,.035);
   n.rotation.y=a;
  }
 }
}
function stack(g,x,h,r){
 const z=.13,c=g;
 for(const az of [-1,1])for(const ax of [-1,1]){
  const X=x+ax*r*.51,Z=z+az*r*.56;
  box(c,base,X,.169,Z,.49,.338,.47);rod(c,iron,[X,.3,Z],[x+ax*.32,h*.42,z+az*.31],.080,.069,8);
  rod(c,steel,[X,.40,Z],[x+ax*.54,h*.42,z-az*.28],.048,.035,8);
 }
 round(c,mottled[x>0?1:3],x,z,[[.23,h*.22],[.28,h*.29],[r*.99,h*.51],[r,h*.53],[r,h*.78],[r*.95,h*.80],[.44,h*.88],[.39,h*.88],[.38,h*.81]]);
 for(const [y,R] of [[h*.51,r*.98],[h*.55,r+.001],[h*.68,r+.003],[h*.79,r-.013]]){
  torus(c,y===h*.68?saffron:iron,x,y,z,R,.041,36,Math.PI/2);
 }
 patches(c,x,z,r,h*.665,h*.225,mottled);
 round(c,iron,x,z,[[.41,h*.86],[.41,h*.91],[.54,h*.94],[.56,h],[.51,h],[.48,h*.946],[.34,h*.93],[.34,h*.88]]);
 torus(c,steel,x,h*.94,z,.547,.044,36,Math.PI/2);
 for(let j=0;j<9;j++){
  const a=j*Math.PI*2/9;
  rod(c,rim,[x+.42*Math.cos(a),h*.91,z+.42*Math.sin(a)],[x+.53*Math.cos(a),h*.978,z+.53*Math.sin(a)],.024,.020,7);
 }
 const cab=x>0?.45:-.41;
 curve(c,iron,[[x+cab,h*.71,z+.52],[x+cab,h*.71+r*.52,z+.82],[x+cab,h*.70+r*.52,z+1.17]],r*.24);
 torus(c,rim,x+cab,h*.70+r*.52,z+1.12,r*.245,.047);
}
export function cyclone(){
 const g=new T.Group();g.name='WSC-MODULE-077 Ashlace twin exhaust collectors';
 stack(g,-1.14,5.91,.815);stack(g,1.03,6.94,.87);
 curve(g,edge,[[-1.45,3.39,.11],[-.49,3.52,.05],[.10,4.43,.04],[1.02,4.81,.19]],.29,22);
 for(let i=0;i<8;i++)rod(g,stale,[1.64,.40+i*.286,.76],[2.04,.40+i*.286,.76],.022,.022,7);
 for(const x of [1.64,2.04])rod(g,steel,[x,.25,.76],[x,2.84,.76],.034,.034,8);
 return batch(g)
}
export function shutter(){
 const root=new T.Group();root.name='WSC-PROP-128 Ashlace draft damper';
 const s=new T.Group();plateFrame(s);root.add(batch(s));
 const times=[0,1,2,3,4],angles=[0,.16,.58,.18,0],tracks=[];
 for(let i=0;i<5;i++){
  const hinge=new T.Group();hinge.name='AshlaceHinge'+i;
  hinge.position.set(0,.795+(i-2)*.168,.122);root.add(hinge);
  const w=i===0||i===4?.542:.727;
  const f=box(hinge,i%2?stale:steel,0,0,0,w,.135,.056);f.rotation.x=.12;
  for(const x of [-w/2,w/2])rod(hinge,rim,[x,0,0],[x*1.1,0,0],.023,.018,8);
  const q=[];
  for(const a of angles)q.push(...new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),a*(1+(i-2)*.047)).toArray());
  tracks.push(new T.QuaternionKeyframeTrack(hinge.name+'.quaternion',times,q));
 }
 root.animations=[new T.AnimationClip('Draft cycle',4,tracks)];
 return root
}
function plateFrame(g){
 const ring=(m,r,t,y=.795,z=0)=>torus(g,m,0,y,z,r,t,36);
 ring(iron,.478,.089,.795,.008);ring(rim,.478,.039,.795,.088);
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4;rod(g,saffron,[Math.sin(a)*.491,.795+Math.cos(a)*.491,.078],[Math.sin(a)*.491,.795+Math.cos(a)*.491,.139],.032,.026,7);
 }
 box(g,iron,0,.245,.007,.72,.185,.218);box(g,e,.27,.245,.127,.115,.055,.035);
}
