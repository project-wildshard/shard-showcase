import * as T from 'three';

const C=x=>new T.Color(x);
const V=([x,y])=>new T.Vector2(x,y);
const f=k=>{const q=Math.sin(k*71.147+1.628)*51332.7;return q-Math.floor(q);};
const arch=(u,w,base,shoulder,rise)=>{
 const r=w/2,out=[[u-r,base],[u+r,base],[u+r,shoulder]];
 for(let i=1;i<=14;i++){const a=i*Math.PI/14;out.push([u+r*Math.cos(a),shoulder+rise*Math.sin(a)]);}
 return out;
};
const rect=(u,w,a,b)=>[[u-w/2,a],[u+w/2,a],[u+w/2,b],[u-w/2,b]];
const byId={
 3:{side:'west',door:-.75,theme:'mercer’s stone side',base:'#95866e',wall:'#b0997b',oak:'#584737',shutter:'#65706a',stone:true},
 4:{side:'east',door:.94,theme:'joinery oak and rubble side',base:'#837e6f',wall:'#aaa18a',oak:'#5a4f3d',shutter:'#59614e',stone:false},
};
export function leaseSideWall(d,house,face,w,h,t,prism){
 const q=byId[house.id];if(q?.side!==face)return null;
 const stone=C(q.base),lime=C(q.wall),oak=C(q.oak),shutter=C(q.shutter),dark=C('#645a49');
 const box=(m,w,h,dz,x,y,z,c)=>d.box(m,w,h,dz,x,y,z,c,t);
 const panel=(m,p,lo,hi,c)=>d.add(m,prism(p,lo,hi),c,t,.021);
 const door={u:q.door,w:1.44,lo:.26,hi:2.37,shoulder:2.10,d:true,curve:q.stone};
 const lo=(q.stone?[[-w*.34,1.16],[w*.29,1.42]]:[[-w*.31,1.67],[w*.33,1.38]]).map(([u,w])=>({u,w,lo:.91,hi:2.30,shoulder:1.99,curve:q.stone}));
 const high=(q.stone?[-.34,-.065,.272]:[-.312,.10,.33]).map((f,i)=>({u:w*f,w:q.stone?1.05:1.31,lo:4.20+(i%2*.11),hi:5.56+(i%2*.126),shoulder:5.25+(i%2*.11),curve:q.stone&&i===1}));
 const apertures=[door,...lo,...high];
 const cut=o=>o.curve?arch(o.u,o.w,o.lo,o.shoulder,o.hi-o.shoulder):rect(o.u,o.w,o.lo,o.hi);
 const shape=new T.Shape(rect(0,w,0,h).map(V));
 for(const o of apertures)shape.holes.push(new T.Path(cut(o).map(V)));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.354,bevelEnabled:false}).translate(0,0,-.353),lime,t,.017);
 const baseCap=q.stone?2.88:1.14;
 let blocks=0;
 for(let j=0,n=q.stone?12:5;j<n;j++){
  const dy=baseCap/n,y=j*dy;let l=-w*.5+.01;
  const cuts=apertures.filter(o=>y+dy>o.lo-.09&&y<o.hi+.14).map(o=>[o.u-o.w/2-.126,o.u+o.w/2+.126]).sort((a,b)=>a[0]-b[0]);
  for(let i=0;l<w*.5-.048;i++){
   const k=house.id*113+j*91+i*613, end=Math.min(w*.5-.01,l+.36+.57*f(k)+(i===0&&j%2?.14:0));
   let a=l;const spans=[];
   for(const [lo,hi] of cuts)if(a<hi&&end>lo){
    if(lo>a)spans.push([a,lo-.012]);
    a=hi+.015;
   }
   if(a<end)spans.push([a,end]);
   for(const [a,b] of spans)if(b-a>.073){
    const off=.022+f(k+91)*.033;
    panel('limestone',[[a+off,y+.012],[b-off,y+.006],[b,y+.063],[b-.008,y+dy-.052],[b-off*.79,y+dy-.012],[a+off*.53,y+dy-.015],[a,y+dy-.056],[a,y+.054]],-.024,.054+.032*f(k+18),
     stone.clone().lerp(lime,.06+.25*f(k+15)).multiplyScalar(.83+.25*f(k+389)));
    blocks++;
   }
   l=end+.013;
  }
 }
 const n=q.stone?4:5;
 for(let j=0;j<=n;j++){
  const u=(j/n-.5)*(w-.29)+(j===0?-.016:0);
  if(q.stone){
   if(j>0&&j<n)continue;
   for(let k=0;k<14;k++){
    const z=k%2?.29:.37;
    box('limestone',z,.411,.135,u+(j===0?.072:-.072),.315+k*.472,.001,stone.clone().lerp(lime,.27+.33*f(k*87)));
   }
  }else if(!apertures.some(v=>Math.abs(v.u-u)<v.w*.5+.09)){
   const ht=h-1.01;
   box('oak',.135,ht,.160,u,1.01+ht*.5,.055,oak.clone().multiplyScalar(.86+.21*f(j*97)));
  }
 }
 for(const [i,o] of apertures.entries()){
  const l=o.curve?o.shoulder:o.hi, w=o.w,u=o.u;
  panel(o.d?'oak':'glass',cut(o),-.352,-.307,o.d?oak.clone().multiplyScalar(.57):C('#363d36'));
  for(const side of [-1,1]){
   box(q.stone?'limestone':'oak',o.d?.17:.132,l-o.lo+.050,.248,u+side*(w*.50+.067),(l+o.lo)/2,-.048,q.stone?stone.clone().lerp(lime,.44):oak.clone().multiplyScalar(.97+.11*f(i+side*67)));
   if(!o.d&&i<3){
    const sw=w*.33;
    for(let j=0;j<5;j++)box('oak',sw/5-.005,o.hi-o.lo-.23,.069,u+side*(w*.5+sw*.48+.085)+(j-2)*sw*.2,(o.lo+o.hi)/2,.077,
     shutter.clone().multiplyScalar(.89+.16*f(i*77+j+side*21)));
   }
  }
  if(o.curve){
   const r=w*.5,R=o.hi-o.shoulder;
   const P=(a,k)=>[u+(r+k)*Math.cos(a),o.shoulder+(R+k)*Math.sin(a)];
   for(let j=0;j<13;j++){
    const a=j*Math.PI/13+.010,b=(j+1)*Math.PI/13-.010,t=j===6?.174:.135;
    panel('limestone',[P(a,0),P(b,0),P(b,t),P(a,t)],-.14,.084,stone.clone().lerp(lime,.24+.35*f(i*39+j)));
   }
  }else box(q.stone?'limestone':'oak',w+.25,.129,.257,u,o.hi+.058,-.009,q.stone?stone.clone().lerp(lime,.41):oak);
  box('limestone',w+.27,.087,.299,u,o.lo-.045,.042,stone.clone().lerp(lime,.36));
  if(o.d){
   for(let j=0;j<11;j++)box('oak',w/11-.009,(l-o.lo)*.98,.061,u+(j-5)*w/11,(l+o.lo)/2,-.255,oak.clone().multiplyScalar(.89+.23*f(i+j*19)));
   for(const y of [.64,1.31])box('iron',w*.89,.054,.048,u,y,-.214,dark);
  }else {
   box('oak',.082,l-o.lo,.062,u,(o.lo+l)/2,-.24,oak);
   box('oak',w*.95,.057,.048,u,o.lo+.47*(l-o.lo),-.23,oak);
  }
 }
 for(const [y,h] of [[3.36,.115],[6.83,.127]]){
  const a=q.stone?stone.clone().lerp(lime,.41):oak;
  for(let i=0;i<4;i++)box(q.stone?'limestone':'oak',w/4-.014,h,.167,w/4*(i-1.5),y,.028,a.clone().multiplyScalar(.87+.19*f(house.id+i*17)));
 }
 return {lot:house.id,face,theme:q.theme,closedDoorAxis:q.door,stoneBlocks:blocks,apertures:apertures.length,roofChanged:false};
}
