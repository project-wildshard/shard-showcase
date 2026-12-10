import * as T from 'three';
const V=(...x)=>new T.Vector3(...x),C=x=>new T.Color(x);
const Y=V(0,1,0),X=V(1,0,0);
const fract=s=>s-Math.floor(s),r=n=>fract(Math.sin(n*79.49+.73)*41923.7);
const colors={
 lime:['#425b42','#6a8051','#87925b','#b4ad70'],
 pear:['#505736','#748047','#9b8d52','#b3a364'],
};

// Scattered tapered leaflets grow from curved shoots, not spherical masses.
// The two trees share construction, not outline: low spreading lime and
// upright narrow pear. The first ground-to-fork stem stays in the old bed.
export function sculptCourtCrown({spec:k,base:a,seed:n,segment,emit}){
 if(!['lime','pear'].includes(k.kind))throw Error('No revised court crown for '+k.kind);
 const lime=k.kind==='lime',H=k.h,greys=colors[k.kind].map(C);
 const S=(x,y,z)=>a.clone().add(V(x,y,z));
 const B=S(lime?.12:.10,H*.33,lime?-.13:.03),F=S(lime?-.14:.12,H*.65,lime?.055:-.06);
 segment(a,B,.108,.081,n);segment(B,F,.081,.052,n+3);
 const O=S(lime?-.28:.17,H*.9,lime?.18:-.10);
 segment(F,O,.052,.026,n+9);
 let leaves=0,shoots=0,maxSpan=0,lowest=Infinity,highest=-Infinity,minBranch=Infinity;
 const leaf=(p,size,theta,key)=>{
  const heading=V(Math.cos(theta),.29+.81*(r(key+4)-.5),Math.sin(theta)).normalize();
  const w=V().crossVectors(heading,Math.abs(heading.y)>.85?X:Y).normalize().applyAxisAngle(heading,(r(key+34)-.5)*2.18);
  const normal=V().crossVectors(heading,w).normalize();
  const width=size*(lime?.55:.37)*(1+.25*(r(key+53)-.5));
  const v=(u,s,b)=>p.clone().addScaledVector(heading,size*u).addScaledVector(w,s*width).addScaledVector(normal,size*b);
  const q=[v(-.94,0,0),v(-.58,-.67,.02),v(-.58,0,.13),v(-.58,.63,-.04),
    v(-.02,-1.0,-.031),v(-.02,0,.171),v(-.02,.94,-.037),
    v(.50,-.67,-.052),v(.50,0,.113),v(.50,.62,-.061),v(1.0,0,-.10)];
  const baseTone=greys[0].clone().lerp(greys[1],.35+.56*r(key+31))
   .lerp(greys[2],.18+.36*r(key+235)).lerp(greys[3],(Math.max(0,p.y-a.y-H*.76)/H)*1.8*r(key+1));
  for(const [i,f] of [[0,[0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3]],[1,[4,7,5,5,7,8,5,8,9,5,9,6,7,10,8,8,10,9]]]){
   const col=baseTone.clone().multiplyScalar((i?1.045:.91)*(.88+.22*r(key+38)));
   emit(f.map(t=>q[t]),col);
  }
  for(const v of q){maxSpan=Math.max(maxSpan,Math.hypot(v.x-a.x,v.z-a.z));lowest=Math.min(lowest,v.y-a.y);highest=Math.max(highest,v.y-a.y);}
  leaves++;
 };
 const limbs=lime?11:10;
 for(let i=0;i<limbs;i++){
  const key=n+i*251,angle=i*2.399963+.19*(r(key)-.5),u=i/(limbs-1);
  const E=V(Math.cos(angle),0,Math.sin(angle)),W=V(-E.z,0,E.x);
  const start=B.clone().lerp(F,.40+.62*u);
  const span=k.crown*(lime?(.64+.46*r(key+1)):(.47+.36*r(key+1)))*(1-.37*u);
  const shoulder=start.clone().addScaledVector(E,span*.39).add(V(0,H*(.103+.11*r(key+5))+(lime?0:.18),0));
  const tip=shoulder.clone().addScaledVector(E,span*.61).add(V(0,H*(.12+.111*r(key+22)),0));
  if(lime){tip.x-=.14*u;tip.z-=.11*u;}
  else{tip.y+=.19;tip.x+=.12*u;}
  minBranch=Math.min(minBranch,shoulder.y-a.y,tip.y-a.y);
  segment(start,shoulder,.052*(1-.39*u),.034,key+7);
  segment(shoulder,tip,.034,.011,key+26);
  for(let j=0;j<5;j++){
   const k0=key+j*163,side=j%2===0?1:-1,v=.22+.178*j;
   const s=shoulder.clone().lerp(tip,v);
   const length=(lime?.55:.48)*(.63+.46*r(k0+1));
   const end=s.clone().addScaledVector(W,side*length*.79).addScaledVector(E,length*.38)
    .add(V(0,length*(lime?.26:.52)+.11*r(k0+3),0));
   segment(s,end,.015,.005,k0+41);shoots++;
   const density=lime?31:38;
   for(let q=0;q<density;q++){
    const p=k0+q*151,aa=q*2.399963+.19*r(p+2),f=.19+.97*r(p+131),cloud=.21+.12*r(k0+4);
    const rho=Math.sqrt(r(p+97))*cloud,at=s.clone().lerp(end,f)
     .addScaledVector(E,Math.cos(aa)*rho).addScaledVector(W,Math.sin(aa)*rho*(lime?.94:.70))
     .add(V(0,(r(p+3)-.40)*cloud*1.31,0));
    leaf(at,k.leaf*(.59+.75*r(p+5)),aa+.55*r(p+88),p);
   }
  }
 }
 // Three uneven crown sprouts make the top merge into the rest of the tree.
 for(let i=0;i<3;i++){
  const az=i*2.399963+.2,key=n+12037+i*139;
  const P=O.clone().add(V(.32*Math.cos(az),.13+.32*r(key),.38*Math.sin(az)));
  segment(F.clone().lerp(O,.76),P,.016,.005,key);shoots++;
  for(let q=0;q<50;q++){
   const p=key+q*79,t=q*2.399963,d=(lime?.42:.35)*Math.sqrt(r(p+4));
   const at=P.clone().add(V(d*Math.cos(t),.41*(r(p+8)-.49),d*Math.sin(t)));
   leaf(at,k.leaf*(.62+.61*r(p+1)),t,p);
  }
 }
 return {kind:k.kind,leaves,shoots,crownHeight:highest,crownBase:lowest,maximumCrownRadius:maxSpan,aboveBedBranchHeight:minBranch};
}
