import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';

const C=s=>new T.Color(s);
const rnd=k=>{const v=Math.sin(k*113.173+.71)*42373.19;return v-Math.floor(v);};
const L=T.MathUtils.lerp;
function sheet(d,kind,v,color,seed){
 const p=[...v.flat(),...v.flat()],indices=v.length===3?[0,1,2,3,5,4]:[0,1,2,0,2,3,4,6,5,4,7,6];
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(indices);
 g.computeVertexNormals();d.add(kind,g,color,null,.017,seed);
}
function hood(d,{map,y,span,reach,curve,color,metal,anchors,id}){
 const n=6;
 let turns=0,ribs=0;
 const tip=(u,v)=>{
  const k=Math.max(0,Math.min(1,u/span));
  const depth=reach*(.89+.11*Math.sin(k*Math.PI));
  const z=L(-.068,depth,v),Y=y-curve*(v*.56+v*v*.44)+.045*Math.sin(k*Math.PI);
  return map(u,Y,z);
 };
 const frame=C('#62503e'),old=C('#74604a');
 const bar=(m,a,b,w,h,c)=>d.bar(m,a,b,w,h,c);
 // Shaped, standing-seam sheets retain a curve without a block fascia.
 for(let i=0;i<n;i++){
  const c0=i/n,c1=(i+1)/n;
  sheet(d,'oak',[tip(0,c0),tip(span,c0),tip(span,c1),tip(0,c1)],old,id+i);
  for(let x=0,j=0;x<span-.015;j++){
   const x2=Math.min(span,x+.255+.18*rnd(id+j*13));
   if(x2-x<.014)break;
   const f=(u,v)=>{const p=tip(u,v);p[1]+=.023;return p;};
   sheet(d,'iron',[f(x+.003,c0),f(x2-.002,c0),f(x2-.002,c1),f(x+.003,c1)],C(color).multiplyScalar(.79+.37*rnd(id+j*41)+.037*i),id+j+i*13);
   if(i===0)ribs++;
   bar('iron',f(x,c0),f(x,c1),.024,.026,C(metal));
   x=x2;
  }
  for(const x of [.027,span-.027])bar('oak',tip(x,c0),tip(x,c1),.075,.073,frame);
  turns++;
 }
 for(let i=0;i<Math.ceil(span/.37);i++){
  const end=Math.ceil(span/.37),a=tip(i*span/end,1),b=tip((i+1)*span/end,1);
  bar('iron',a,b,.064,.062,C(metal).multiplyScalar(.89+.14*rnd(id+i)));
 }
 bar('oak',map(.027,y-.112,.006),map(span-.027,y-.112,.006),.115,.134,frame);
 let clear=Infinity;
 for(const x of anchors){
  const a=tip(x,.84),f=reach*.88;
  const p=map(x,a[1]-.498,.008),q=map(x,a[1]-.075,f);
  bar('oak',p,q,.101,.113,frame);
  bar('oak',map(x,p[1]-.083,.001),map(x,a[1]+.015,.001),.135,.139,old);
  bar('oak',q,tip(x,.86),.083,.095,frame);
  clear=Math.min(clear,p[1]-.164);
 }
 return {clear,ribs,turns,span,reach,anchors:anchors.length};
}

export function buildWorkingFrontHoods({scene,lots}){
 const s=lots[18],p=lots[27];
 if(s.h!==7.5||p.h!==9||s.x0!==-91||s.z1!==-36||p.x0!==-112||p.z0!==19)
  throw Error('Working-front hosts no longer match the lot survey');
 const d=drafter(),group=new T.Group();
 const south=(u,y,v)=>[-90.44+u,y,s.z1-.40+v];
 const northwest=(u,y,v)=>[-111.11+u,y,p.z0+.40-v];
 const west=(u,y,v)=>[p.x0+.40-v,y,19.99+u];
 const slate='#62665c',trim='#515955';
 const sail=hood(d,{map:south,y:3.606,span:9.88,reach:.82,curve:.319,color:slate,metal:trim,anchors:[.25,3.27,6.71,9.53],id:194});
 const dye=hood(d,{map:northwest,y:3.252,span:2.87,reach:.77,curve:.212,color:'#667069',metal:'#56645c',anchors:[.26,2.60],id:282});
 const ret=hood(d,{map:west,y:3.252,span:.78,reach:.77,curve:.212,color:'#667069',metal:'#56645c',anchors:[.59],id:288});
 // Mitred turn wraps the clipped northwest arris. All corners share a
 // pitched center seam; the roof sits neither on the ground nor on posts.
 const inA=northwest(0,3.275,-.068),inB=west(0,3.275,-.068);
 const eA=northwest(0,3.063,.77*.89),eB=west(0,3.063,.77*.89);
 const c=[p.x0+.40-.52,3.036,p.z0+.40-.52];
 // Three triangles close the fold without overlapping coplanar faces.
 sheet(d,'iron',[inA,eA,c],C('#69736a'),2887);
 sheet(d,'iron',[inA,c,eB],C('#5b6a60'),2821);
 sheet(d,'iron',[inA,eB,inB],C('#626f64'),2889);
 d.bar('iron',eA,c,.064,.058,C('#56645c'));
 d.bar('iron',c,eB,.064,.058,C('#56645c'));
 group.name='Sailmaker dispatch hood and corner dye canopy';
 const triangles=d.attach(group);
 scene.add(group);
 return {sailmaker:{lot:19,face:'south',...sail},dyer:{lot:28,faces:['north','west'],hood:dye,foldedReturn:ret},
  minimumClearance:Math.min(sail.clear,dye.clear,ret.clear),triangles,
  stockWindowsKept:true,stockRouteKept:true,collidersChanged:false};
}
