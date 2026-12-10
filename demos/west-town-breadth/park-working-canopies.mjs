import * as T from 'three';

const color=s=>new T.Color(s);
const mix=T.MathUtils.lerp;

// Two workshop hoods share a ribbed folded-slate construction, not a mesh.
// Their sections meet the host wall behind its face; the apron stays clear.
export function parkWorkingCanopy({d,t,surf,lot}){
 const v=lot===28
  ?{left:-4.65,right:1.51,wall:7.91,drop:.53,z:[-.086,.089,.281,.52,.688],slate:'#59574d',oak:'#665341',posts:[-4.46,-1.66,1.38]}
  :lot===30
  ?{left:-2.30,right:1.14,wall:10.753,drop:.67,z:[-.081,.102,.349,.62,.80],slate:'#545950',oak:'#5e5443',posts:[-2.23,-.73,1.03]}
  :null;
 if(!v)throw Error('Unexpected Park canopy lot');
 const rnd=i=>{const q=Math.sin(i*67.48+lot)*50937.228;return q-Math.floor(q);};
 const {left,right,wall,drop,z,posts}=v;
 const levels=[0,.14,.39,.74,1];
 const edge=(x,j)=>[x,wall-drop*levels[j]-.032*Math.sin((x-left)/(right-left)*Math.PI),z[j]];
 const sheet=(kind,p,n)=>d.add(kind,surf(p.flat(),[0,2,1,0,3,2,0,1,2,0,2,3]),n,t,.012);
 const bar=(kind,a,b,w,k,n)=>d.bar(kind,a,b,w,k,n,t);
 const tint=(s,j,range=.17)=>color(s).multiplyScalar(1+(rnd(j)-.5)*range);
 let strips=0;
 for(let j=0;j<z.length-1;j++){
  sheet('tile',[edge(left,j),edge(right,j),edge(right,j+1),edge(left,j+1)],tint(v.slate,43+j));
  for(let x=left+.008,k=0;x<right-.05;k++){
   const x2=Math.min(right-.004,x+.31+.22*rnd(115*j+13*k));
   if(x2-x<.05)break;
   const a=edge(x,j),b=edge(x2-.008,j),c=edge(x2-.014,j+1),e=edge(x+.004,j+1);
   for(const p of [a,b,c,e])p[1]+=.014+.018*rnd(56*k+11*j);
   sheet('tile',[a,b,c,e],tint(v.slate,k*59+j*17,.26));strips++;x=x2+.008;
  }
  for(const [k,x] of [left,right].entries())bar('oak',edge(x,j),edge(x,j+1),.104,.114,tint(v.oak,29*j+k));
 }
 for(let i=0;i<19;i++){
  const a=edge(mix(left,right,i/19),z.length-1),b=edge(mix(left,right,(i+1)/19),z.length-1);
  bar('iron',a,b,.086,.083,tint(v.slate,786+i));
 }
 for(const [i,x] of posts.entries()){
  const q=edge(x,z.length-1);
  bar('oak',[x,q[1]-.73,-.038],[x,q[1]-.064,q[2]-.093],.129,.131,tint(v.oak,i+34));
  bar('oak',[x,q[1]-.78,.012],[x,q[1]-.066,.012],.142,.154,tint(v.oak,i+359));
 }
 return {lot,strips,bracketCount:posts.length,reach:z.at(-1),clearY:wall-drop-.84,roofletSections:z.length-1};
}
