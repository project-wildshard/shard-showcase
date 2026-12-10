import * as T from 'three';
import {surf} from './rebuilt-block.mjs';

const C=x=>new T.Color(x);
const rnd=k=>{const n=Math.sin(k*51.577+.48)*38163.01;return n-Math.floor(n);};
const tone=(x,k,a=.23)=>C(x).multiplyScalar(1+(rnd(k)-.5)*a);
export const waterHoods={
  38:{name:'lead fountain rain hood',wallX:-42.4,sign:1,z:41.75,
    program:[{u:0,w:5.88,back:3.84,front:3.24,depth:1.21,gable:.29}]},
  43:{name:'reservoir receiving door hoods',wallX:-29.6,sign:-1,z:42,
    program:[
      {u:-3.036,w:3.31,back:3.37,front:2.77,depth:1.24,gable:0},
      {u:3.1812,w:3.0,back:3.38,front:2.78,depth:1.16,gable:0}
    ]},
};
export function addWaterworkHoods({d,t,s,w,h}){
 const q=waterHoods[s.id];
 if(!q||Math.abs(t.elements[12]-q.wallX)>.002||
    Math.abs(t.elements[14]-q.z)>.002||Math.abs(w-(s.id===38?10.7:13.2))>.002||h!==9)
  throw Error('Unverified Range service frontage');
 const metal=s.id===38?'#68766b':'#58655c',wood=s.id===38?'#615749':'#5d5040';
 const b=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t);
 const strut=(m,a,b,w,k,c)=>d.bar(m,a,b,w,k,c,t);
 const face=(m,a,b,c,e,col)=>{
  d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),col,t,.022);
 };
 const summary=[];
 for(const [j,f] of q.program.entries()){
  const a=f.u-f.w*.5,bx=f.u+f.w*.5;
  const r=(u,v,lip=0)=>{
   const x=a+(bx-a)*u,z=-.073+(f.depth+.073)*v;
   const hip=.145*Math.pow(Math.abs(2*u-1),5)*v;
   const nose=f.gable*Math.max(0,1-Math.abs(2*u-1))*Math.sin(Math.PI*.5*v);
   const y=f.back+(f.front-f.back)*v+.043*Math.sin(Math.PI*v)+nose-hip;
   return [x,y+lip,z-.078*v*Math.pow(Math.abs(2*u-1),4)];
  };
  const n=Math.ceil(f.w/(s.id===38?.415:.297));
  for(let i=0;i<n;i++){
   const a=i/n,b=(i+1)/n,m=(i+.5)/n,k=331*j+71*i+s.id;
   for(let j=0;j<8;j++){
    const u=j/8,v=(j+1)/8;
    face('tile',r(a+.0012,u),r(b-.0012,u),r(b-.0012,v),r(a+.0012,v),tone(metal,k+j*79,.20));
    if(j===0||j===7)face('oak',r(a,u,-.034),r(b,u,-.034),r(b,v,-.034),r(a,v,-.034),tone(wood,k+j*79));
   }
   strut('iron',r(a,.018,.024),r(a,.994,.026),.029,.038,tone(metal,k+879,.17));
   strut('oak',r(a,1,-.035),r(b,1,-.035),.127,.137,tone(wood,k));
   if(i%3===1)strut('oak',r(m,.0,-.07),r(m,.923,-.068),.10,.12,tone(wood,k+100));
  }
  // Short knee brackets return to the wall, not the pavement.
  const supports=s.id===38?[.10,.32,.68,.90]:[.13,.87];
  for(const [i,u] of supports.entries()){
   const [x,y,z]=r(u,.79,-.14), footing=[x,f.front-.47,.07];
   strut('oak',footing,[x,y,z],.147,.187,tone(wood,i*57+j*535,.17));
   const rim=C(s.id===38?'#a49b82':'#928674');
   b('limestone',x,footing[1],.019,.242,.391,.191,rim);
   b('iron',x,footing[1]+.14,.12,.17,.079,.048,tone('#50554a',i+j*13));
  }
  const low=f.front-.47-.196;
  if(low<2.1||Math.abs(f.u)+f.w*.5>w*.5-.09)throw Error('Hood fouls frontage clearance');
  summary.push({span:f.w,depth:f.depth,lowerBracket:low,panels:n,brackets:supports.length});
 }
 return {lot:s.id,kind:q.name,hoods:summary,withinFrontageSpan:true,noStreetPosts:true};
}
