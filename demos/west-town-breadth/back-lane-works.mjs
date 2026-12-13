import * as T from 'three';
const C=(v,k=0)=>new T.Color(v).multiplyScalar(.88+.21*(.5+.5*Math.sin(k*47.71+.31)));
const R=k=>{const x=Math.sin(k*79.111+.901)*43151.372;return x-Math.floor(x);};
const rect=(x,y,w,h)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]];
const bays=[
 {x:-3.24,w:2.91,y:1.00,shoulder:2.34,rise:.36,slats:12},
 {x:3.33,w:3.21,y:.97,shoulder:2.47,rise:.31,slats:15},
];
const edge=(o,a,r=0)=>[o.x+(o.w*.5+r)*Math.cos(a),o.shoulder+(o.rise+r*.71)*Math.sin(a)];
const cut=o=>[...rect(o.x,o.y,o.w,.05).slice(0,2),...Array.from({length:21},(_,i)=>edge(o,Math.PI*i/20))];

export function fitCoachAxleStores({d,t,w,h,s,frontWall,prism}){
 if(s.id!==22||Math.abs(w-12.2)>.003||h!==3.28)throw Error('Coach lower face moved '+[w,h]);
 const cuts=bays.map(cut);
 // Preserve the whole center entrance, its slab and the original upper
 // storeys. The flanking storage openings are actual cuts in the masonry.
 d.preserveShading(q=>frontWall(q,w,h,t,{...s,sets:[]},{doors:true,back:false}),
  ()=>frontWall(d,w,h,t,{...s,sets:[]},{doors:true,back:false,serviceFace:{cuts}}));
 const p=(m,q,a,b,c,k)=>d.add(m,prism(q,a,b),C(c,k),t,.018,k+2008);
 const box=(m,x,y,z,w,h,l,c,k)=>d.box(m,w,h,l,x,y,z,C(c,k),t);
 for(const [i,o] of bays.entries()){
  const W=o.w,rad=W*.5,head=o.shoulder;
  p('oak',cuts[i],-.497,-.453,'#303930',78+i);
  for(const side of [-1,1]){
   const ip=o.x+side*rad;
   p('limestone',[[ip,o.y],[ip+side*.071,o.y],[ip+side*.052,head],[ip,head]],-.452,.12,'#8b8170',side+i*98);
   for(let c=0;c<5;c++){
    const y=o.y+(head-o.y)*c/5,ww=c%2?.222:.342;
    p('limestone',rect(ip+side*(ww*.48+.047),y+.008,ww,(head-o.y)/5-.016),-.115,.093,'#a09378',i*337+c);
   }
  }
  for(let j=0;j<17;j++){
   const a=(j+.037)*Math.PI/17,b=(j+.961)*Math.PI/17,r=j===8?.235:.169+.032*R(j*41+i*71);
   p('limestone',[edge(o,a),edge(o,b),edge(o,b,r),edge(o,a,r)],-.10,.112,'#a5987f',129+j*27+i*51);
  }
  const lo=o.x-rad+.053,span=W-.106;
  for(let j=0;j<o.slats;j++){
   const x=lo+(j+.5)*span/o.slats,f=(x-o.x)/rad,top=head+o.rise*Math.sqrt(1-f*f)-.036;
   box('oak',x,(top+o.y)/2,-.346,span/o.slats-.043,top-o.y-.01,.050,i?'#63533f':'#626e5b',j+i*110);
  }
  const rail=o.y+(head-o.y)*.48;
  box('oak',o.x,rail,-.266,W-.066,.114,.131,'#62503b',371+i);
  for(const x of [o.x-W*.19,o.x+W*.19]){
   const dy=head-o.y+.19;
   box('oak',x,o.y+dy/2,-.238,.110,dy,.152,'#6b573f',x*17);
  }
  p('limestone',[[o.x-rad-.25,o.y-.13],[o.x+rad+.23,o.y-.13],[o.x+rad+.21,o.y+.02],[o.x-rad-.19,o.y+.02]],-.133,.219,'#a39a83',33+i);
 }
 return {lot:22,side:'south',storageBays:bays.length,openingSpans:bays.map(a=>a.w),backingDepth:.453,centerDoorRetained:true,collidersChanged:false};
}

// The south lane is worn along a real, continuous shallow runnel. Model a
// low profiled ribbon and staggered flanking setts, all draped over the
// original supported street with no replacement floor or collision.
export function dressSouthBlindTurn({scene,lots,floorY,drafter,surf}){
 if(lots[28]?.z0!==36||lots[29]?.x1!==-99||lots[27]?.z1!==32)throw Error('South blind lane donor changed');
 const d=drafter(),group=new T.Group();group.name='South alley joined stone runnel at the blind turn';
 const X0=-104.80,X1=-97.96,N=28;
 const mid=x=>34.82+.45*Math.sin((x-X0)/6.84*Math.PI*.82)+.14*Math.sin((x-X0)*1.05+.9);
 const width=x=>.385+.17*Math.sin((x-X0)/(X1-X0)*Math.PI);
 const lip=(x,k)=>mid(x)+k*width(x);
 let supports=0,stones=0,highest=0;
 const riser=(x,z,lift)=>{
  const y=floorY(x,z);
  if(y===null||y<-.10||y>.23)throw Error('South turn lost original street support '+[x,y,z]);
  supports++;highest=Math.max(lift,highest);return [x,y+lift,z];
 };
 const fade=x=>Math.sin(Math.PI*T.MathUtils.clamp((x-X0)/(X1-X0),0,1))**.38;
 const q=(corners,col,k)=>{
  d.add('road',surf(corners.flat(),[0,2,1,0,3,2]),C(col,k),null,.022,k+120);
 };
 for(let k=0;k<N;k++){
  const a=T.MathUtils.lerp(X0,X1,k/N),b=T.MathUtils.lerp(X0,X1,(k+1)/N);
  // The center fading toward both endpoints prevents a rectangular patch boundary.
  for(const [j,[u,v]] of [[-.49,-.32],[-.32,.32],[.32,.49]].entries()){
   const h=(x,i)=>.020+fade(x)*(Math.abs(i)>.45?.019:.010);
   q([riser(a,lip(a,u),h(a,u)),riser(b,lip(b,u),h(b,u)),riser(b,lip(b,v),h(b,v)),riser(a,lip(a,v),h(a,v))],
    j===1?'#625d50':'#817865',61+j+k*5);
  }
 }
 for(const side of [-1,1]){
  for(let a=X0+.047+(side>0?.118:0),k=0;a<X1-.13;k++){
   const b=Math.min(X1-.05,a+.24+.30*R(k+11*side)),f=side*.52,e=side*(1.23+.16*R(k*131+side));
   const mz=(x,u)=>lip(x,u);
   const h=x=>.024+.031*fade(x);
   const a0=a+.018,b0=b-.018;
   const ca=[riser(a0,mz(a0,Math.min(f,e)),h(a0)),riser(b0,mz(b0,Math.min(f,e)),h(b0)),
    riser(b0,mz(b0,Math.max(f,e)),h(b0)-.004),riser(a0,mz(a0,Math.max(f,e)),h(a0)-.004)];
   if(b-a>.128)q(ca,(k%5===0?'#b2a68e':['#98917c','#a09780','#a79b85'][k%3]),k*53+side*757),stones++;
   a=b+.014;
  }
 }
 const triangles=d.attach(group);scene.add(group);
 return {district:'W0b-ALLEY-S',xExtent:[X0,X1],stones,supports,runnelSections:N,maxVisualRise:+highest.toFixed(4),collidersChanged:false,triangles};
}

// The North Alley join used to switch stone size and color down a ruler-
// straight line. A tapered band of small fan-laid setts stitches it across
// the whole walking width near the Coach House, without moving the grade.
export function knitNorthBackLane({scene,lots,floorY,drafter,surf}){
 if(lots[21]?.x0!==-55||lots[23]?.z0!==-32)throw Error('North Alley source shifted');
 const d=drafter(),obj=new T.Group();obj.name='North back alley fan-laid joinery setts';
 const low=-63.8,high=-53.17,zMid=-34,rows=9;
 let setts=0,retainedSupports=0,maxRise=0;
 for(let r=0;r<rows;r++){
  const u=r/rows,v=(r+1)/rows,k=r*32;
  const start=low+.97*Math.abs(u*2-1)**2+.535*R(k+4),end=high-.125-.46*R(k+65);
  for(let a=start,c=0;a<end-.14;c++){
   const k0=r*107+c*23, b=Math.min(end,a+.30+.30*R(k0));
   const face=(f,x)=>{
    const wave=.23*Math.sin((x-low)/10.73*Math.PI)+(f-.5)*.08*Math.sin(x*.65);
    return zMid+(f-.5)*2.96+wave;
   };
   const y=(x,z)=>{
    const support=floorY(x,z);
    if(support===null||support<-.090||support>.20)throw Error('Missing West North Alley floor '+[x,support,z]);
    const core=Math.sin(Math.PI*(x-start)/(end-start));
    const h=.036+.018*Math.max(0,core)+.007*R(k0+1);
    retainedSupports++;maxRise=Math.max(h,maxRise);return [x,support+h,z];
   };
   const a0=a+.012,b0=b-.011,mix=(x,d)=>x+(d-.5)*.31;
   const f=u+.010,h=v-.011,chip=.037+.023*R(k0+7);
   if(b-a>.13){
    const A=mix(a0,u),B=mix(b0,u),X=mix(a0,v),Z=mix(b0,v);
    const points=[[A+chip,face(f,A)],[B-chip,face(f,B)],[B,face(f+.047,B)],
      [Z-.011,face(h-.041,Z)],[Z-chip,face(h,Z)],[X+chip,face(h,X)],[X,face(h-.041,X)],[A,face(f+.046,A)]];
    const top=points.map(([x,z])=>y(x,z)).flat(),tri=[];
    for(let j=1;j<7;j++)tri.push(0,j+1,j);
    const nearWall=Math.min(r,rows-1-r),c0=nearWall<1?'#867d6b':nearWall===1?'#9c907b':R(c*90+r)>.61?'#a09681':'#968e7a';
    d.add('road',surf(top,tri),C(c0,k0),null,.026,k0+459);setts++;
   }
   a=b+.01;
  }
 }
 const triangles=d.attach(obj);scene.add(obj);
 return {district:'W0b-ALLEY-N',extent:[low,high,-35.48,-32.28],fanCourses:rows,setts,retainedSupports,maxRise:+maxRise.toFixed(4),collidersChanged:false,triangles};
}
