import * as T from 'three';
const C=(c,k=0)=>new T.Color(c).multiplyScalar(.90+.19*(.5+.5*Math.sin(k*31.113+.31)));
const R=k=>{const s=Math.sin(k*31.113+.541)*43758.5453;return s-Math.floor(s);};
const V=p=>new T.Vector2(...p);
const rect=(u,y,w,h)=>[[u-w/2,y],[u+w/2,y],[u+w/2,y+h],[u-w/2,y+h]];
const edge=(o,i,n,ring=0)=>{
 const a=Math.PI*i/n;
 return [o.u+(o.w/2+ring)*Math.cos(a),o.spring+(o.r+.77*ring)*Math.sin(a)];
};
const outline=o=>[...rect(o.u,o.bottom,o.w,o.spring-o.bottom).slice(0,2),...Array.from({length:23},(_,j)=>edge(o,j,22))];
const windows=[
 {u:-2.57,w:3.08,bottom:4.54,spring:5.58,r:.47,c:'warm'},
 {u:2.53,w:2.96,bottom:4.53,spring:5.64,r:.42,c:'cool'},
 {u:.062,w:.91,bottom:5.72,spring:6.46,r:.34,c:'vent'},
];
export const recordsCuts=windows.map(outline);

export function fitExchangeRecordsWindows({d,t,prism,surf,w,h}){
 if(Math.abs(w-10.2)>.003||h!==7.5)throw Error('Exchange records envelope moved');
 const p=(m,q,a,b,c,k)=>d.add(m,prism(q,a,b),C(c,k),t,.017,k+701);
 const box=(m,x,y,z,w,h,dd,c,k)=>d.box(m,w,h,dd,x,y,z,C(c,k),t);
 const quad=(a,b,c,e,tone,k)=>d.add('limestone',surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),C(tone,k),t,.019,k+701);
 const ash='#ab9c82',oak='#62543f',graphite='#4d5246',stone='#9a8f76';
 for(const [j,o] of windows.entries()){
  const cut=recordsCuts[j];
  p(o.c==='vent'?'oak':'glass',cut,-.591,-.555,o.c==='warm'?'#665a43':o.c==='cool'?'#4f625a':'#3b4238',j);
  for(let i=0;i<cut.length;i++){
   const a=cut[i],v=cut[(i+1)%cut.length];
   quad([...a,.056],[...v,.056],[...v,-.554],[...a,-.554],i===0?stone:ash,j*71+i);
  }
  const N=o.c==='vent'?9:16;
  for(let i=0;i<N;i++){
   const A=i+.055,B=i+1-.055,outer=i===(N>>1)?.221:.148+.034*R(i+11*j);
   p('limestone',[edge(o,A,N),edge(o,B,N),edge(o,B,N,outer),edge(o,A,N,outer)],-.075,.12,ash,j*19+i);
  }
  const length=o.spring-o.bottom;
  for(const side of [-1,1])for(let i=0;i<4;i++){
   const width=i%2?.20:.262;
   const x=o.u+side*(o.w*.5+width*.46+.013);
   p('limestone',rect(x,o.bottom+i*length/4+.004,width,length/4-.014),-.115,.10,stone,i*9+j*13+side*57);
  }
  box('limestone',o.u,o.bottom-.062,-.012,o.w+.43,.155,.42,ash,j);
  if(o.c==='vent'){
   for(let i=0;i<6;i++)box('oak',o.u,o.bottom+.115+i*.107,-.227,o.w*.91,.072,.192,oak,i+17);
  }else{
   box('oak',o.u,o.bottom+length*.70,-.23,o.w-.02,.069,.111,oak,9);
   for(let i=1;i<=3;i++){
    const x=o.u-o.w/2+o.w*i/4,r=(x-o.u)/(o.w*.5),rise=o.r*Math.sqrt(1-r*r);
    box('oak',x,o.bottom+(length+rise-.056)*.5,-.238,.085,length+rise-.068,.14,oak,i+99);
   }
   const from=o.u-o.w/2+.057,span=o.w-.114;
   for(let i=0;i<12;i++){
    const a=from+span*(i+.5)/12;
    const r=(a-o.u)/(o.w*.5),H=o.spring+o.r*Math.sqrt(1-r*r)-.124;
    const tone=o.c==='warm'?['#7e694c','#75644e','#655d50'][i%3]:['#62766b','#6c7970','#586b62'][i%3];
    box('glass',a,o.bottom+(H-o.bottom)/2,-.479,span/12-.012,H-o.bottom-.029,.038,tone,i+j*13);
    if(i%2===0)box('iron',a,o.bottom+length*.28,-.411,.024,length*.50,.05,graphite,i+43);
   }
  }
 }
 for(const dir of [-1,1])for(let j=0;j<8;j++){
  const y=4.04+j*.39,width=j%2?.195:.319;
  const x=dir*(w/2-width*.5-.020);
  p('limestone',rect(x,y,width,.377),-.054,.055,stone,j+dir*71);
 }
 return {upperLights:windows.length,largerBaySpans:windows.filter(o=>o.c!=='vent').map(o=>o.w),recess:.555,upperVent:true,roofRetained:true,originalWeighingRoomRetained:true};
}

// A weathered shallow apron meets the original waterworks. Its flagged slab
// tops stay within roughly 5 cm of the original collision floor at every checked point.
export function layWaterworksApron({scene,lots,floorY,drafter,surf}){
 const l=lots[37];
 if(l.x0!==-52||l.x1!==-42||l.z0!==36)throw Error('Unexpected Waterworks donor envelope '+JSON.stringify(l));
 const d=drafter(),g=new T.Group();g.name='Lot 38 waterworks flags and discharge strip';
 const zIn=35.98,zOut=34.526,from=-51.13,to=-42.77;
 let samples=0,maxOffset=0,stones=0;
 function ground(x,z){
  const y=floorY(x,z);if(y===null||y<-.085||y>.20)throw Error('Apron lost original support '+[x,y,z]);
  samples++;return y;
 }
 const surface=(pts,c,k,offset)=>{
  const n=pts.length,v=[],tri=[];
  for(const [x,z] of pts){const dz=offset(x,z);maxOffset=Math.max(dz,maxOffset);v.push(x,ground(x,z)+dz,z);}
  for(let i=1;i<n-1;i++)tri.push(0,i+1,i);
  d.add('road',surf(v,tri),C(c,k),null,.023,k+871);
 };
 const taper=(x,z)=>.025+.019*Math.sin(Math.PI*T.MathUtils.clamp((z-zOut)/(zIn-zOut),0,1))*(.61+.39*Math.sin((x-from)*.68+.84));
 const paint=(a,b,c,e,col,k,offset)=>surface([[a,c],[b,c],[b,e],[a,e]],col,k,offset);
 paint(from,to,zOut,zIn,'#786d5b',82,()=>.020);
 const bands=[zOut,zOut+.38,zOut+.91,zOut+1.35,zIn];
 for(let j=0;j<4;j++)for(let a=from+.026,i=0;a<to-.125;i++){
  const z0=bands[j]+.012,z1=bands[j+1]-.014,k=i*31+j*73;
  const b=Math.min(to-.021,a+.40+.46*R(k)+(i===0&&j%2?.17:0));
  const d=.027+.047*R(k+34),e=.019+.032*R(k+18);
  if(b-a>.135){
   surface([[a+d,z0],[b-d,z0+.007],[b,z0+e],[b-.011,z1-e],[b-d,z1],[a+d,z1-.007],[a,z1-e],[a,z0+e]],
    j===0?'#928978':i%6===0?'#9f947d':'#a79b83',k,taper);
   stones++;
  }
  a=b+.018;
 }
 // The slotted cap lands where the downflow would leave the covered work area.
 const hx=-49.91,hz=zOut+.49;
 paint(hx-.56,hx+.56,hz-.122,hz+.143,'#444841',41,(x,z)=>taper(x,z)+.005);
 for(let i=0;i<12;i++){
  const x=hx-.525+.094*i;
  paint(x,x+.046,hz-.101,hz+.121,'#747469',87+i,(x,z)=>taper(x,z)+.007);
 }
 for(const z of [hz-.126,hz+.125])paint(hx-.577,hx+.585,z,z+.027,'#828075',115,(x,z)=>taper(x,z)+.007);
 const triangles=d.attach(g);scene.add(g);
 return {lot:38,face:'north',stones,grateSlots:11,supportSamples:samples,maxVisualRise:+maxOffset.toFixed(4),bounds:[from,to,zOut,zIn],triangles,collisionChanged:false};
}
