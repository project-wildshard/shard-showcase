import * as T from 'three';

// Range measuring hall: the public return uses coursed stone and
// weight-bearing ribs instead of the generic lime house façade.
const C=s=>new T.Color(s), V=p=>p.map(q=>new T.Vector2(...q));
const rnd=k=>{const v=Math.sin(110.35*k+6.4)*59317.84;return v-Math.floor(v);};
const outline=(u,w,b,h)=>[[u-w*.5,b],[u+w*.5,b],[u+w*.5,h],[u-w*.5,h]];
function arch(x,b,u,spring,r,n=24){
 const a=[[x-u,b],[x+u,b]];
 for(let i=0;i<=n;i++){const p=Math.PI*i/n;a.push([x+u*Math.cos(p),spring+r*Math.sin(p)]);}
 return a;
}
export function carveRangeHallNorth({d,t,s,l,w,prism}){
 if(s.id!==42||l.z0!==20||l.h!==10.5||Math.abs(w-18.2)>1e-7)throw Error('Range hall return moved');
 const stone=C('#908779'),trim=C('#b1a289'),shade=C('#847465'),oak=C('#584c3c'),lead=C('#50554e');
 const holes=[
  {x:0,b:.048,u:.90,y:1.74,r:.90,kind:'door'},
  ...[-6.18,-3.22,3.22,6.18].map(x=>({x,b:1.32,u:.48,y:2.22,r:.26,kind:'grill'})),
  ...[4.38,7.01].flatMap(b=>[-5.73,0,5.73].map(x=>({x,b,u:.64,y:b+1.46,r:.26,kind:'casement'})))
 ];
 const shape=new T.Shape(V(outline(0,w,0,l.h)));
 for(const q of holes)shape.holes.push(new T.Path(V(arch(q.x,q.b,q.u,q.y,q.r))));
 d.add('limestone',new T.ExtrudeGeometry(shape,{depth:.36,bevelEnabled:false}).translate(0,0,-.367),shade,t,.022);
 const box=(m,x,y,z,W,H,D,c)=>d.box(m,W,H,D,x,y,z,c,t);
 const p=(m,ps,back,front,c)=>d.add(m,prism(ps,back,front),c,t,.022);
 let stones=0;
 for(let row=0;row<27;row++){
  const y0=row*l.h/27,y1=(row+1)*l.h/27;
  const ranges=holes.filter(q=>q.b<y1+.03&&q.y+q.r>y0-.03).flatMap(q=>[q.x-q.u-.15,q.x+q.u+.15]);
  const joints=[-w*.5+.024,...ranges.sort((a,b)=>a-b),w*.5-.024];
  for(let i=0;i<joints.length;i+=2){
   let j=0;
   for(let x=joints[i];x<joints[i+1]-.072;j++){
    const r=rnd(row*447+i*39+j*641),right=Math.min(joints[i+1],x+(.47+.51*r)*(1+row*.012));
    const a=x+.011,b=right-.011,y=y0+.014,v=y1-.018,c=.031+.026*r;
    if(b>a+.044){
     p('limestone',[[a+c*.5,y],[b-c,y+.007],[b,y+c],[b-.018,v],[a+.029,v-.007],[a,y+c]],-.037,.031+.028*r,
       stone.clone().lerp(shade,.26*r).multiplyScalar(.84+.26*r));stones++;
    }
    x=right;
   }
  }
 }
 for(const x of [-7.89,-2.06,2.06,7.89]){
  const bands=[[0,.48,.58,.252],[.48,3.24,.46,.19],[3.24,6.06,.37,.145],[6.06,8.81,.285,.10]];
  for(const [b,e,w,proj] of bands){
   const n=Math.ceil((e-b)/.29);
   for(let j=0;j<n;j++){
    const f=(j+.5)/n,siz=w*(1-.075*f),at=b+(e-b)*f;
    box('limestone',x,at,(proj-.075)*.5,siz,(e-b)/n-.011,proj+.075,trim.clone().multiplyScalar(.84+.15*rnd(x*163+j*91+b)));
   }
   const bevel=[[-w*.61,e-.074],[w*.61,e-.074],[w*.48,e+.044],[-w*.48,e+.044]].map(([a,b])=>[a+x,b]);
   p('limestone',bevel,-.06,proj+.032,trim);
  }
 }
 const breaks=[.39,3.64,9.84];
 for(const [i,y] of breaks.entries()){
  box('limestone',0,y,.075,w+.004,.115,.22,i===0?shade:trim);
  if(i)box('limestone',0,y-.089,.044,w+.010,.07,.156,stone);
 }
 for(const [i,q] of holes.entries()){
  const {x,b,u,y,r,kind}=q;
  const path=arch(x,b,u,y,r);
  const entry=kind==='door',grill=kind==='grill';
  p(entry?'oak':'glass',path,-.350,-.296,entry?oak:grill?C('#2b2d27'):C('#46534e'));
  for(const sign of [-1,1]){
   const end=y-b;
   for(let j=0;j<5;j++)box('limestone',x+sign*(u+.071),b+(j+.5)*end/5,.026,.144,end/5-.013,.144,trim.clone().multiplyScalar(.83+.17*rnd(x+j*29)));
  }
  for(let k=0;k<13;k++){
   const a=Math.PI*k/13+.013,b=Math.PI*(k+1)/13-.013,lip=.157+(k===6?.055:0);
   const pt=(v,c)=>[x+(u+c)*Math.cos(v),y+(r+c)*Math.sin(v)];
   p('limestone',[pt(b,0),pt(a,0),pt(a,lip),pt(b,lip)],-.057,k===6?.13:.108,trim.clone().multiplyScalar(.85+.21*rnd(i*89+k*113)));
  }
  if(entry){
   box('limestone',x,.049,-.015,2.23,.078,.53,trim);
   for(let j=0;j<15;j++){
    const at=x+((j+.5)/15*2-1)*u,head=y+r*Math.sqrt(1-((at-x)/u)**2)-.061;
    box('oak',at,(head+b+.021)*.5,-.211,u*2/15-.009,head-b-.021,.054,oak.clone().multiplyScalar(.77+.32*rnd(j*79)));
   }
   for(const a of [.73,1.26])box('iron',x,a,-.170,1.75,.054,.039,lead);
   box('iron',x+.31,1.10,-.143,.061,.108,.068,C('#b4a07c'));
  } else {
   box('limestone',x,b-.045,.041,2*u+.38,.114,.305,trim);
   const n=grill?5:3;
   for(let j=0;j<n;j++){
    const at=x+(j-(n-1)*.5)*u*.34,h=y+r*Math.sqrt(1-((at-x)/u)**2)-.012;
    box(grill?'iron':'oak',at,(h+b)*.5,-.180,.043,h-b,.062,grill?lead:oak);
   }
   const middle=T.MathUtils.lerp(b,y,.61);
   box(grill?'iron':'oak',x,middle,-.174,2*u,.047,.062,grill?lead:oak);
  }
 }
 return {lot:42,face:'north',stones,closedApertures:holes.length-1,ribs:4,doorAxis:[t.elements[12],t.elements[14]],centreDoorKept:true,visualOnly:true};
}
