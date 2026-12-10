import * as T from 'three';

const C=x=>new T.Color(x),P=x=>new T.Vector2(...x);
const r=n=>{const f=Math.sin(n*91.571+.3)*49867.55;return f-Math.floor(f);};
const tint=(c,s,f=.19)=>c.clone().multiplyScalar(.99+f*(r(s)-.5));
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const cut=q=>[[q.u-q.x,q.y],[q.u+q.x,q.y],...Array.from({length:31},(_,j)=>{
 const a=j*Math.PI/30;return [q.u+q.x*Math.cos(a),q.spring+q.r*Math.sin(a)];
})];
export const hallVaults=[
 {u:-2.68,x:.91,y:.225,spring:2.45,r:.74,store:'oil jars'},
 {u:.012,x:1.16,y:.225,spring:2.72,r:.91,store:'weighing counter'},
 {u:2.71,x:.89,y:.225,spring:2.53,r:.72,store:'sacks and bins'},
];
export function buildParkHallVaults({d,t,w,prism,surf}){
 if(Math.abs(w-8.7)>.001)throw Error('Park Hall found outside surveyed width');
 const wall=C('#aca38c'),stone=C('#a89c83'),wet=C('#7b7b6c'),light=C('#bdb094');
 const oak=C('#68533d'),end=C('#65564a'),dark=C('#4a463c'),copper=C('#93744e'),grain=C('#877a55');
 const p=(m,q,a,b,c,i)=>d.add(m,prism(q,a,b),c,t,.019,i);
 const box=(m,x,y,z,X,Y,Z,c)=>d.box(m,X,Y,Z,x,y,z,c,t);
 const quad=(m,a,b,c,e,col,i)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),col,t,.027,i);
 const shell=new T.Shape(rect(-w/2,0,w/2,4.13).map(P));
 for(const q of hallVaults)shell.holes.push(new T.Path(cut(q).map(P)));
 d.add('limestone',new T.ExtrudeGeometry(shell,{depth:.399,bevelEnabled:false}).translate(0,0,-.413),wall,t,.012);
 // Deep chambers inside the existing wall envelope. Vaults, piers and
 // worktops remain perceptible at player height without opening a new path.
 let units=0,soffitSegments=0;
 for(const [i,q] of hallVaults.entries()){
  const key=i*877,depth=1.93+i*.13,arc=(a,z)=>[q.u+(q.x+z)*Math.cos(a),q.spring+(q.r+z)*Math.sin(a)];
  p('plaster',cut(q),-depth-.083,-depth,wall.clone().lerp(dark,.55),key);
  box('limestone',q.u,.151,-depth*.48,2*q.x+.136,.148,depth+.19,stone.clone().lerp(wet,.36));
  for(const hand of [-1,1]){
   quad('limestone',[q.u+hand*q.x,q.y,-.218],[q.u+hand*q.x,q.spring,-.218],
    [q.u+hand*q.x,q.spring,-depth],[q.u+hand*q.x,q.y,-depth],wall.clone().lerp(wet,.31),key+hand+18);
   for(let j=0;j<8;j++){
    const H=(q.spring-q.y)/8,X=.182+.045*r(key+j*91+hand);
    box('limestone',q.u+hand*(q.x+X*.52),q.y+H*(j+.5),-.016,X,H-.016,.28,tint(stone,key+hand+j*31));
   }
   box('limestone',q.u+hand*(q.x+.106),q.y+.037,.014,.263,.192,.334,tint(wet,key+hand*77));
   box('limestone',q.u+hand*(q.x+.121),q.spring-.085,.041,.285,.183,.355,tint(light,key+hand*83));
  }
  for(let j=0;j<21;j++){
   const a=(j+.027)*Math.PI/21,b=(j+.973)*Math.PI/21,d0=j===10?.214:.167+.012*r(key+j*61);
   p('limestone',[arc(a,0),arc(a,d0),arc(b,d0),arc(b,0)],-.21,.105,tint(light,key+j*719),key+j+291);
   const l=j*Math.PI/21,h=(j+1)*Math.PI/21,[x,y]=arc(l,-.007),[x1,y1]=arc(h,-.007);
   for(let k=0;k<4;k++){
    const a=-.12-(depth-.12)*k/4,b=-.12-(depth-.12)*(k+1)/4+.007;
    quad('limestone',[x,y,a],[x1,y1,a],[x1,y1,b],[x,y,b],tint(wall.clone().lerp(wet,.09+k*.045),key+63*j+k*471,.095),key+j+k*83);
    soffitSegments++;
   }
  }
  // Counterfronts form a barrier at the existing parcel and all active
  // pieces sit behind the stone line. Distinct bay uses, shared geometry.
  const y=i===1?1.13:i===0?.97:1.05,dz=i===1?-.67:-.87;
  box('oak',q.u,y-.137,dz,2*q.x-.12,.13,.46,oak);
  for(let j=0,n=i===1?13:10;j<n;j++){
   const w=(2*q.x-.13)/n,x=q.u+(j-(n-1)*.5)*w;
   box('oak',x,(q.y+y-.14)*.5,dz+.196,w-.013,y-q.y-.143,.073,tint(oak,key+j*71,.35));
  }
  box('oak',q.u,y,dz,2*q.x+.06,.120,.59,tint(oak,key+7));
  box('oak',q.u,y+.047,dz-.018,2*q.x-.022,.038,.515,tint(end,key+41,.33));
  if(i===0){
   for(let j=0;j<3;j++){
    box('oak',q.u,1.48+j*.49,-1.50,1.61,.083,.52,tint(oak,key+j*73));
    for(let k=0;k<4;k++){
     const z=.73+.27*r(j*73+k*13),x=q.u+(k-1.5)*.35+.036*(r(j*525+k*17)-.5);
     const shape=[[.105,0],[.122,.06],[.167,.16],[.171,.26],[.133,.36],[.089,.42],[.085,.48],[.099,.488],[.10,.52],[.067,.521]].map(P);
     const g=new T.LatheGeometry(shape,13).scale(z,z,z).translate(x,1.53+j*.49,-1.42+.09*r(j*41+k*87));
     d.add('tile',g,tint(C(['#9b714c','#837257','#80624d','#a38d65'][k]),j*701+k*27),t,.016,key+k+j);
    }
   }
  }else if(i===1){
   box('oak',q.u,2.78,-1.56,2.01,.129,.236,oak);
   box('oak',q.u,1.44,-1.50,1.92,.91,.152,end);
   box('iron',q.u,1.43,-.73,.081,.47,.080,copper);
   box('iron',q.u,1.661,-.725,1.02,.056,.060,copper);
   for(const side of [-1,1]){
    const x=q.u+side*.443,y0=1.327+side*.041;
    for(const leg of [-1,1]){
     d.bar('iron',[x+leg*.08,1.643,-.725],[x+leg*.244,y0,-.725],.022,.024,copper,t);
    }
    d.add('iron',new T.LatheGeometry([[0,-.038],[.16,-.031],[.235,.014],[.242,.043],[.221,.042],[.150,-.014],[0,-.014]].map(P),20).translate(x,y0,-.725),copper,t,.021,key+side);
   }
  }else{
   for(let j=0;j<5;j++){
    const x=q.u+(j%3-1)*.453,z=-1.55+(j%2)*.21,H=1.28+(j>2?.28:0);
    const sack=new T.SphereGeometry(1,13,8).scale(.263,.36,.224).rotateZ((j%3-1)*.21).translate(x,H,z);
    d.add('linen',sack,tint(grain,key+j*161,.34),t,.022,key+j);
    box('oak',x,H+.32,z,.134,.051,.108,tint(oak,key+j*61));
   }
   box('oak',q.u,1.48,-1.77,1.45,.105,.19,oak);
  }
 }
 for(let j=0;j<11;j++){
  const lo=j*.348+.033,hi=lo+.327;
  for(let a=-w*.5+.019,k=0;a<w*.5-.14;k++){
   const v=Math.min(w*.5-.014,a+.31+.43*r(k*83+j*491));
   if(v-a<.104)break;
   if(!hallVaults.some(q=>hi>q.y-.065&&lo<q.spring+q.r+.23&&a<q.u+q.x+.235&&v>q.u-q.x-.235)){
    const n=r(j*739+k*81)*.03+.015;
    p('limestone',[[a+n,lo],[v-n,lo+.007],[v,lo+.082],[v-.021,hi],[a+n,hi-.011],[a,hi-.09]],-.028,.031+.03*r(j*85+k*291),tint(stone.clone().lerp(wet,j<2?.43:.14),j*31+k*11),j*29+k);
    units++;
   }
   a=v+.014;
  }
 }
 // The continuous lintel carries all three vaults into the unchanged
 // upper hall; short horizontal planes, no detached prop framing.
 box('limestone',0,3.984,.040,w+.003,.166,.351,light);
 box('limestone',0,3.879,.014,w-.012,.074,.235,wet);
 return {lot:39,bays:hallVaults.map((q,i)=>({store:q.store,span:2*q.x,depth:1.93+i*.13})),coursedStones:units,soffitSegments,protectedParcel:true,closedCounters:true,maximumProjection:.228,nativeCollisionChanged:false};
}
