import * as T from 'three';
import {finish,anchorWeave} from './garment-finish.mjs';

export const CAIRNLINE='ink-cartographer-body-cairnline';
export const CAIRNLINE_RAGLAN='ink-cartographer-body-cairnline-raglan';
export const isCairnline=id=>id===CAIRNLINE||id===CAIRNLINE_RAGLAN;
const {smoothstep:sm,lerp}=T.MathUtils;
const gauss=x=>Math.exp(-x*x),wave=(x,w)=>.5+.5*Math.sin(x*w);
const corners=[[1,0,0],[0,1,0],[0,0,1]];
const splits=[
 [corners[0],[.5,.5,0],[.5,0,.5]],[[.5,.5,0],corners[1],[0,.5,.5]],
 [[.5,0,.5],[0,.5,.5],corners[2]],[[.5,.5,0],[0,.5,.5],[.5,0,.5]]
];

// Signed pattern coordinates in wrap-relative rig space. The shoulder,
// cuff and waist cuts are explicit, not determined by vertex colour.
export function cairnlineDraft(x,y,z,arm,wrist,L,hand=0){
 x/=L;y/=L;z/=L;wrist/=L;
 const ax=Math.abs(x),front=sm(z,-.015,.065),back=1-front;
 const hem=.023+.007*front+.010*sm(ax,.067,.154);
 const neck=.451-.020*front+.005*sm(x,-.09,.12);
 const body=Math.min(y-hem,neck-y,(.752-arm)*.18);
 const sleeve=Math.min((arm-.416)*.156,wrist+.168,.384-ax);
 const shell=Math.min(Math.max(body,sleeve),(.212-hand)*.14);

 // The raglan leaf changes ownership across a continuous curved cut,
 // crossing the collar-side crown higher on the back than on the chest.
 const saddle=arm-(.338+.103*front+.061*gauss((y-.212)/.064)-.074*gauss((y-.344)/.071));
 const route=x-(-.071+.138*sm(y,.062,.399)-.024*gauss((y-.181)/.061));
 // Wide gray inset, seam and a slender warm welt occupy distinct sets.
 const bib=Math.min(route+.018,.044-route,z+.017,.392-y,y-hem-.014);
 const placket=Math.min(.007-Math.abs(route-.006),z+.014,.383-y,y-hem-.013);
 const tapedEdge=Math.min(.0022-Math.abs(route-.012),z+.016,.381-y,y-hem-.016);
 const shoulderY=.303+.027*sm(ax,.027,.175)-.027*sm(ax,.172,.251);
 const yoke=Math.min(y-shoulderY,.403-y,-z+.011,(.79-arm)*.14);
 const yokeStitch=Math.min(.0031-Math.abs(y-shoulderY),-z-.033,(.72-arm)*.13);
 const underarm=Math.min((arm-.60)*.14,.024-Math.abs(z+.020+.068*sm(y,.095,.287)),.270-y,x*x-.036);
 const keeper=Math.min(.0035-Math.abs(wrist+.159),arm-.73);
 const cuff=Math.min(.018-Math.abs(wrist+.162),arm-.66);
 const waist=Math.min(hem+.024-y,y-hem,(.64-arm)*.17);
 const pocketPath=y-(.118+.12*(ax-.118)),pocket=Math.min(.007-Math.abs(pocketPath),ax-.090,.157-ax,z-.032);
 const collar=Math.min(y-(neck-.028),neck-y,.124-ax,(.47-arm)*.12);
 // A few low gathered folds gather beside the zipper and under the
 // yoke; they dissolve into the sleeve rather than tracing muscle.
 const air=.0035+.0036*gauss((y-.121)/.073)*(1-sm(arm,.41,.72))
  +.0024*gauss((y-.165)/.099)*wave(20*x+4*y,7)*(1-sm(arm,.45,.70))
  +.0023*back*gauss((y-shoulderY-.016)/.044);
 const bridge=.0075*front*gauss(x/.085)*gauss((y-.253)/.066)*(1-sm(arm,.20,.62));
 return {shell,saddle,bib,placket,tapedEdge,yoke,yokeStitch,underarm,keeper,cuff,waist,pocket,collar,air,bridge,route,x,y,z,hem,arm,shoulderY,pocketPath};
}

function clip(poly,field){
 const out=[];
 for(let i=0;i<poly.length;i++){
  const a=poly[i],b=poly[(i+1)%poly.length],da=field(a),db=field(b);
  if(da>=0)out.push(a);
  if((da>=0)!==(db>=0)){
   const f=da/(da-db);out.push(a.map((w,k)=>lerp(w,b[k],f)));
  }
 }
 return out;
}

export function bindCairnline({spine,geometry,index,chart,L,raglan=false}){
 const shell=o=>o.shell;
 const pattern=[
  ...(raglan?[
   ['slate shell, raglan torso',0x364c59,'wool',0,[shell,o=>-o.saddle+.007],true],
   ['slate shell, bias-cut raglan sleeve ',0x324955,'wool',.00055,[shell,o=>o.saddle+.005],true],
   ['lapped raglan sleeve stitch',0x59717b,'linen',.00125,[shell,o=>o.saddle+.002,o=>.014-o.saddle],true],
  ]:[['slate shell, eased chest and sleeve',0x364c59,'wool',0,[shell],true]]),
  ['offset blue-gray chest facing',0x51646d,'linen',.0013,[shell,o=>o.bib],true],
  ['low stand collar and copper leather placket',0x553b35,'hide',.0024,[shell,o=>.014-o.route,o=>o.route+.002,o=>o.z+.014,o=>.383-o.y,o=>o.y-o.hem-.013],true],
  ['inset burnished copper welt',0xa07152,'linen',.0037,[shell,o=>.014-o.route,o=>o.route-.010,o=>o.z+.016,o=>.381-o.y,o=>o.y-o.hem-.016],true],
  ['stand collar cut in waxed twill',0x263840,'waxed',.0019,[shell,o=>o.collar],true],
  ['rear storm yoke',0x273841,'waxed',.0016,raglan?[shell,o=>o.yoke,o=>-o.saddle+.013]:[shell,o=>o.yoke],true],
  ['bound rear seam',0x7c6555,'linen',.0026,[shell,o=>.0031-(o.y-o.shoulderY),o=>o.y-o.shoulderY+.0031,o=>-o.z-.033,o=>.72-o.arm,...(raglan?[o=>-o.saddle+.010]:[])],true],
  ['stretch underarm panels',0x253943,'wool',.0016,[shell,o=>o.underarm],true],
  ['flat wrapped cuff',0x24373e,'hide',.0018,[shell,o=>o.cuff],true],
  ['copper cuff stitch',0x8c644c,'linen',.0026,[shell,o=>o.keeper],true],
  ['turned waist keeper',0x283a41,'hide',.00145,[shell,o=>o.waist],true],
  ['welt pocket mouths',0x263a47,'waxed',.0017,[shell,o=>.007-(o.y-o.pocketPath),o=>o.y-o.pocketPath+.007,o=>Math.abs(o.x)-.090,o=>.157-Math.abs(o.x),o=>o.z-.032],true]
 ];
 const panels=pattern.map(([name,color,kind,h,fields,sub])=>{
  const mat=finish(color,kind),samples=[],rest=[];
  for(let i=0;i<index.length;i+=3){
   const ids=[index[i],index[i+1],index[i+2]],values=ids.map(j=>chart[j]);
   const at=w=>values[0].map((_,j)=>w[0]*values[0][j]+w[1]*values[1][j]+w[2]*values[2][j]);
   const cache=new Map(),sample=w=>{
    let v=cache.get(w);
    if(!v){const p=at(w);v={p,cut:cairnlineDraft(...p.slice(0,5),L,p[5])};cache.set(w,v);}
    return v;
   };
   if(values.every(v=>cairnlineDraft(...v.slice(0,5),L,v[5]).shell<-.05))continue;
   for(let poly of sub?splits:[corners]){
    for(const field of fields){
     if(!poly.length)break;
     poly=clip(poly,w=>field(sample(w).cut));
    }
    for(let j=1;j<poly.length-1;j++)for(const w of [poly[0],poly[j],poly[j+1]]){
     const {p,cut}=sample(w);rest.push(...p.slice(0,3));
     // Keep the fold on cloth, not the skin. The tucked edge is
     // slightly lower than the fabric one stitch away, and rests
     // with the same barycentric support at heel strike and toe-off.
     const lap=raglan?.00048*gauss((cut.saddle-.008)/.046):0;
     samples.push([ids,w,cut.air+h-lap,cut.bridge]);
    }
   }
  }
  const g=new T.BufferGeometry(),m=new T.Mesh(g,mat);
  for(const k of ['position','normal'])g.setAttribute(k,new T.BufferAttribute(new Float32Array(rest.length),3));
  anchorWeave(m,Float32Array.from(rest));m.name='Cairnline / '+name;m.frustumCulled=false;m.receiveShadow=true;
  m.castShadow=name.startsWith('slate shell');spine.add(m);
  return{g,samples};
 });
 const p=new T.Vector3(),n=new T.Vector3(),tmp=new T.Vector3();
 return {frame(){
  const src=geometry.attributes.position,normal=geometry.attributes.normal;
  for(const {g,samples} of panels){
   const out=g.attributes.position,norm=g.attributes.normal;
   for(let i=0;i<samples.length;i++){
    const [ids,w,h,bridge]=samples[i];p.set(0,0,0);n.set(0,0,0);
    for(let j=0;j<3;j++){
     p.addScaledVector(tmp.fromBufferAttribute(src,ids[j]),w[j]);
     n.addScaledVector(tmp.fromBufferAttribute(normal,ids[j]),w[j]);
    }
    n.normalize();p.addScaledVector(n,h*L);p.z+=bridge*L;
    out.setXYZ(i,p.x,p.y,p.z);norm.setXYZ(i,n.x,n.y,n.z);
   }
   out.needsUpdate=true;norm.needsUpdate=true;
  }
 }};
}
