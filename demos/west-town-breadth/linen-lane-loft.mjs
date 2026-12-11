import * as T from 'three';

const C=h=>new T.Color(h);
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const rnd=i=>{const a=Math.sin(i*79.293+.118)*42117.39;return a-Math.floor(a);};

export function buildLinenLaneLoft({d,t,w,h,s,frontWall,prism,surf}){
 if(Math.abs(w-11.1)>.005||h!==6||s.id!==40)throw Error('Linen store width changed');
 const split=3.21,lime=C('#ac9e81'),stone=C('#918370'),oak=C('#514839'),shadow=C('#383831');
 const box=(m,x,y,z,w,h,l,c)=>d.box(m,w,h,l,x,y,z,c,t);
 const P=(m,path,b,f,c,i)=>d.add(m,prism(path,b,f),c,t,.018,i);
 frontWall(d,w,split,t,{...s,sets:[]},{doors:true});
 const A=[[-4.40,3.92],[-.37,3.92],[-.37,4.97],[-.73,5.43],[-4.04,5.43],[-4.40,4.95]],
 B=rect(.93,4.08,3.46,5.19);
 const vec=a=>a.map(p=>new T.Vector2(...p));
 const wall=new T.Shape(vec(rect(-w*.5,split,w*.5,h)));
 for(const cut of [A,B])wall.holes.push(new T.Path(vec(cut)));
 d.add('plaster',new T.ExtrudeGeometry(wall,{depth:.406,bevelEnabled:false}).translate(0,0,-.406),lime,t,.024,412);
 for(const [i,p] of [A,B].entries())P('plaster',p,-.77,-.726,shadow,i);
 // The long interior beam and shaped corner brackets hold a genuine loft
 // opening. Do not put additional posts in the narrow alley.
 for(const x of [-4.44,-.32]){
  d.bar('oak',[x,3.90,.09],[x,5.01,.08],.19,.216,oak,t);
  const s=x< -2?1:-1;
  d.bar('oak',[x,4.87,.085],[x+s*.52,5.48,.025],.175,.19,oak,t);
  d.bar('oak',[x,3.49,.07],[x+s*.37,3.99,.23],.155,.163,oak,t);
 }
 box('oak',-2.39,5.46,.034,3.40,.171,.235,oak);
 box('oak',-2.39,3.937,.062,4.22,.131,.285,oak);
 box('oak',-2.39,4.51,-.062,4.01,.112,.12,oak);
 box('oak',-2.39,5.21,-.254,3.93,.075,.099,oak);
 for(const [i,x] of [-3.79,-2.96,-2.03,-1.21].entries()){
  const y=4.22+.07*rnd(i+50),step=.62+.09*rnd(i+91),coords=[],ix=[];
  for(let j=0;j<=8;j++)for(let k=0;k<=8;k++){
   const u=j/8,v=k/8;
   coords.push(x+(u-.5)*step+.061*v*Math.sin(i+u),y+(1-v)*.943+.052*v*Math.cos(3*Math.PI*u),-.32+.079*Math.sin(4*Math.PI*u+.7*i)*(.21+.79*v));
   if(j&&k){
    const a=9*j+k,b=a-9,c=a-10,e=a-1;ix.push(b,c,e,b,e,a,b,e,c,b,a,e);
   }
  }
  d.add('linen',surf(coords,ix),C(['#a69b77','#b6a583','#777b68','#9a8066'][i]),t,.023,553+i);
 }
 for(let i=0;i<6;i++){
  const x=1.11+i*.43;
  box('glazedLoft',x,4.62,-.335,.36,.91,.047,C('#778478').multiplyScalar(.78+.17*rnd(i+955)));
  box('oak',x+.215,4.63,-.18,.069,1.035,.145,oak);
 }
 for(const y of [4.08,4.51,5.20])box('oak',2.195,y,.01,2.74,.11,.215,oak);
 for(const x of [.90,3.48])box('oak',x,4.635,.025,.176,1.28,.20,oak);
 box('limestone',2.195,4.02,.075,2.89,.108,.29,stone);
 box('oak',0,5.745,.026,w+.008,.173,.192,oak);
 return {lot:40,side:'north',openingCount:2,clothPanels:4,doorKept:true,roofKept:true,deepestBacking:.726};
}
