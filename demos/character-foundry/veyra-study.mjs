// Veyra: an original adult glass-choir chorister. Face landmarks in metres in head-local space.
import * as T from 'three';
export const veyraBody={label:'Veyra · compact dancer',bodyStudy:'nacre-fencer',height:1.731,legReach:1.025,shoulder:.168,chest:.168,hip:.183,waist:.120,arm:.044,leg:.093,depth:1.04,feminine:true};
export const veyraDuelistBody={...veyraBody,label:'Veyra · longline duelist',duelist:true,height:1.802,legReach:1.065,shoulder:.192,chest:.179,hip:.175,waist:.117,arm:.0475,leg:.098,depth:1.012};
export function veyraDuelistLegs(thigh,shin){
 return [thigh.map(([y,x,z,d,w],i)=>[y,x*[.86,.94,1.05,1.025][i],z*[.91,.96,1.036,1.015][i],d,w]),
 shin.map(([y,x,z,d,w],i)=>[y,x*[.86,.92,1.00,.88][i],z*[.94,.96,1.015,.92][i],d,w])];
}
export const veyraFace=[.080,.057,.081,.0128];
export const veyraStyle={label:'Veyra · Nacre',body:'Veyra',face:'Nacre',hair:'Pewter page',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:4,ensemble:'moon-cantor-robe-2'};
const smooth=T.MathUtils.smoothstep, bell=(x,r)=>Math.exp(-((x/r)**2));
export function fitNacreFigure(x,h,z,covered=false,duelist=false){
 // Sculpt the clavicular slope and torso cross-sections with continuous
 // profile weights rather than scaling the upper body or lengthening limbs.
 const a=Math.abs(x),s=Math.sign(x),front=smooth(z,.023,.094),rear=1-smooth(z,-.091,-.030);
 const gate=smooth(h,.014,.060)*(1-smooth(h,.324,.395));
 const lateral=smooth(a,.045,.142);
 const shoulder=bell(a-.142,.043)*bell(h-(.315-.10*(a-.12)),.039);
 const thorax=bell(h-.230,.060)*bell(a-.068,.050);
 const sternum=bell(h-.231,.064)*bell(a,.031);
 const flank=bell(h-.105,.046);
 const backline=bell(h-.154,.071)*bell(a-.051,.055);
 const blade=bell(h-.258,.054)*bell(a-.099,.038);
 const hip=bell(h-.045,.041);
 const keel=duelist?gate*bell(h-.178,.052):0, serratus=duelist?gate*bell(h-.210,.046)*bell(a-.112,.046):0;
 const pec=duelist?bell(h-.264,.065)*bell(a-.074,.063):0;
 const waistTaper=duelist?gate*bell(h-.111,.052):0;
 return [s*(.0094*serratus+.0054*keel*lateral-.0042*waistTaper*lateral+.0058*gate*lateral*hip-.0041*gate*lateral*flank-.0048*shoulder),
  -.0112*shoulder,
  gate*(front*(-.0045*pec+.0061*thorax-.0041*sternum-.0026*flank)
    +rear*(.0071*backline-.0032*blade))*(covered?.84:1)-.0016*shoulder];
}
export function sculptVeyra(out,i,x,y,z){
 const ax=Math.abs(x),sg=Math.sign(x),g=(cx,cy,rx,ry)=>bell(ax-cx,rx)*bell(y-cy,ry);
 const fore=smooth(z,.018,.071),socket=smooth(Math.hypot((ax-.0308)/.015,(y-.0113)/.0082),1.11,1.92);
 const malar=g(.047,-.015,.019,.027),rim=g(.050,-.047,.022,.030),chin=g(.014,-.077,.025,.019);
 const philtrum=g(.007,-.036,.004,.008),muzzle=g(.012,-.048,.030,.018);
 const nasal=g(.003,-.015,.012,.019),wing=g(.014,-.023,.008,.010);
 // Zip the donor's long lip posture into a quiet contact with a raised outer commissure.
 const gate=fore*(1-smooth(ax,.023,.034));const mt=y+.046;
 out[i+1]-=mt*.39*bell(mt,.014)*gate;
 out[i+2]-=.0023*bell(mt-.006,.006)*gate;
 out[i]+=sg*fore*socket*(.0031*malar-.0059*rim-.0008*chin-.0017*wing);
 out[i+1]+=fore*socket*(.0022*malar+.0014*chin+.0022*nasal+.0012*g(.023,-.050,.007,.006));
 out[i+2]+=fore*socket*(.0035*malar-.0028*rim+.0024*chin-.0033*muzzle+.0016*philtrum-.0029*nasal+.0011*bell(x,.011)*bell(y,.015));
}
const tau=Math.PI*2;
export function pewterPage(head,hue=4,envelope=(p)=>p){
 const baseTone=[0x211d24,0x48352b,0x633a2e,0x9c8162,0x787575][hue]??0x787575;
 const p=[],uv=[],indices=[],an=240,tn=60;
 // A continuous shell with independent part, crown, occiput and undercut lip.
 // Each fibre starts at the part (not the centre of an ellipse) and follows the same cut.
 function point(a,t,shell=0){
  const aa=Math.atan2(Math.sin(a),Math.cos(a)),sa=Math.abs(aa),edge=smooth(sa,.62,1.32);
  const fringe=.047+.007*Math.sin(2.1*aa+.52)-.034*bell(aa+.31,.31)+.014*bell(aa-.42,.47);
  const nape=-.069-.026*bell(aa+.99,.43)+.028*bell(aa-1.20,.53)+.015*bell(Math.abs(aa)-3.14,.62);
  const bottom=T.MathUtils.lerp(fringe,nape,edge)-.0019*(.5+.5*Math.cos(23*a+.9*Math.sin(3*a)))**2;
  const turn=aa+.41*(1-t)**1.4*Math.cos(aa+.48)+.12*Math.sin(t*Math.PI)*Math.cos(aa-.14);
  const cy=.030,H=.099;
  const angle=Math.acos(T.MathUtils.clamp((bottom-cy)/H,-1,1))*t;
  const y=cy+H*Math.cos(angle);
  const span=angle>1.55?1.-.056*((angle-1.55)/1.11)**2:Math.sin(angle);
  const ripple=.0015*Math.cos(19*a+.7*Math.sin(6*a))*Math.sin(angle)**1.8;
  const bowl=.0016+shell+.0018*edge*Math.sin(Math.PI*t);
  const planeT=(1-t)**2;
  return envelope(new T.Vector3((.085+bowl+ripple)*span*Math.sin(turn)-.020*planeT,
   y+.0009*(1-t)*Math.cos(a)*Math.sin(angle),
   -.009+.012*planeT+(.104+bowl+ripple)*span*Math.cos(turn)-.0020*edge*smooth(t,.88,1)),shell);
 }
 for(let j=0;j<=tn;j++)for(let i=0;i<=an;i++){let v=point(i/an*tau,j/tn);p.push(...v);uv.push(i/an,j/tn);if(j&&i){let k=j*(an+1)+i;indices.push(k-1,k-an-2,k,k,k-an-2,k-an-1)}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();
 const m=new T.MeshPhysicalMaterial({color:baseTone,roughness:.66,metalness:0,specularIntensity:.43,side:T.DoubleSide,anisotropy:.31,anisotropyRotation:Math.PI/2,sheen:.13,sheenColor:0xb8abbd,sheenRoughness:.55});
 m.customProgramCacheKey=()=>'pewter-page-flow-3';
 m.onBeforeCompile=sh=>{sh.vertexShader='varying vec2 card;\n'+sh.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\ncard=uv;');sh.fragmentShader='varying vec2 card;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float u=card.x, v=card.y;
 float strand=u+0.0006*sin(30.*v+19.*u)+0.0004*cos(12.*v-32.*u);
 float c=.5+.5*cos(6.283185*19.*u+.7*sin(6.283185*6.*u));
 float f=.5+.5*cos(6.283185*355.*strand); f=mix(f,.5,smoothstep(.25,1.25,fwidth(strand*355.)));
 float fine=.5+.5*cos(6.283185*89.*strand+sin(16.*u+9.*v));
 float root=smoothstep(.01,.74,v+0.08*c);
 diffuseColor.rgb*=mix(vec3(.30,.29,.27),vec3(1.19,1.17,1.14),root)*(.70+.19*c+.13*f+.11*fine);
 `);};
 const cap=new T.Mesh(geo,m);cap.name='Pewter page · crescent cut';cap.castShadow=true;head.add(cap);

 // Overlapping scissor-cut sections form the silhouette; the fibre shader alone
 // cannot give a fringe a shadow or keep its side panels off the cheek.
 const sheets=[],suv=[],si=[],flow=[];
 const sections=[[-1.1,.16,.018],[-.93,.16,.014],[-.76,.17,.017],[-.60,.15,.014],
  [-.46,.16,.013],[-.29,.14,.010],[-.12,.13,.007],[.04,.13,.004],[.19,.11,.003],
  [.89,.14,.012],[1.04,.18,.019],[1.22,.16,.012],[1.48,.21,.011],[1.70,.19,.014],
  [2.04,.22,.009],[2.56,.22,.008],[-2.62,.24,.008],[-2.04,.20,.009],[-1.55,.19,.012]];
 for(const [j,[land,span,extra]] of sections.entries()){
  const baseIdx=sheets.length/3, cols=12,rows=32, start=.26+.065*Math.cos(j);
  const left=land<.3,seed=.68*Math.sin(j*2.18),flip=left?-1:1;
  for(let q=0;q<=rows;q++) for(let k=0;k<=cols;k++){
   const t=q/rows,u=k/cols, g=.02+.98*Math.sin(Math.PI*(.085+.89*t))**.73;
   const tt=start+(1-start)*t,ends=Math.min(1,t/.89);
   const rot=land+flip*(.38*(1-t)**1.5+.069*Math.sin(Math.PI*t))+span*(2*u-1)*g;
   const lift=.0006+.0021*Math.sin(Math.PI*t)**.85+.0017*Math.sin(Math.PI*u)*Math.sin(Math.PI*t);
   const pt=point(rot,tt,lift);
   const tip=.018*Math.max(0,1.-(land+.8)**2/.15);
   pt.y-=(.0005+extra*.72+tip*.6)*t**5*(.84+.16*Math.sin(u*Math.PI));
   pt.x+=flip*(.0009+.0019*Math.sin(j*1.39))*t*t;
   sheets.push(...pt);suv.push(.03*j+u*.07+seed,t);flow.push(u,t);
   if(k&&q){let b=baseIdx+q*(cols+1)+k;si.push(b-1,b-cols-2,b,b,b-cols-2,b-cols-1);}
  }
 }
 const sheetGeo=new T.BufferGeometry();sheetGeo.setAttribute('position',new T.Float32BufferAttribute(sheets,3));sheetGeo.setAttribute('uv',new T.Float32BufferAttribute(suv,2));sheetGeo.setAttribute('sectionCoord',new T.Float32BufferAttribute(flow,2));sheetGeo.setIndex(si);sheetGeo.computeVertexNormals();
 const lm=m.clone(); lm.color.setHex(baseTone).multiplyScalar(.96);lm.alphaTest=.33;lm.alphaToCoverage=true;lm.customProgramCacheKey=()=>'nacre-cut-soft-tip-v1';lm.onBeforeCompile=sh=>{
  m.onBeforeCompile(sh);
  sh.vertexShader='attribute vec2 sectionCoord; varying vec2 sec;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsec=sectionCoord;');
  sh.fragmentShader='varying vec2 sec;\n'+sh.fragmentShader.replace('#include <alphatest_fragment>',`float hairEdge=min(sec.x,1.-sec.x);
    float gstrand=.5+.5*cos(6.283185*(sec.x*45.+.18*sin(sec.y*8.)));
    float taper=1.-smoothstep(.77+.16*gstrand,1.,sec.y);
    float border=smoothstep(.008,.13,hairEdge+.032*gstrand);
    diffuseColor.a*=taper*border*smoothstep(0.,.15,sec.y);
    #include <alphatest_fragment>
  `);
 };
 const locks=new T.Mesh(sheetGeo,lm);locks.name='Pewter page · nineteen overlapping cut sections';head.add(locks);
 // Randomized tapered individual guide ribbons, almost flush. Separate torn
 // tips on temple and nape break the wig edge without obscuring either eye.
 const rp=[],ri=[],col=[];let state=742153;const rng=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 for(let lock=0;lock<510;lock++){
  const a=tau*(lock+rng()*.6)/510,frontal=Math.cos(a)>.70;const len=.002+rng()*(frontal?.004:.014);
  const start=.33+.42*rng(),w=.00014+.00035*rng(),tint=.10+.17*rng(),ix=rp.length/3,steps=17,drift=(rng()-.5)*.065;
  for(let j=0;j<=steps;j++){
   let k=j/steps,t=start+(1-start)*k,q=point(a+drift*k,t,.00045);q.y-=len*k**6;
   let side=point(a+drift*k+.002,t,.00045).sub(point(a+drift*k-.002,t,.00045)).normalize().multiplyScalar(w*Math.sin(Math.PI*k)**.73);
   for(let s of [-1,1]){rp.push(...q.clone().addScaledVector(side,s));col.push(tint*.95,tint*.91,tint*.97);}
   if(j){let n=ix+j*2;ri.push(n-2,n-1,n,n,n-1,n+1);}
  }
 }
 const strands=new T.BufferGeometry();strands.setAttribute('position',new T.Float32BufferAttribute(rp,3));strands.setAttribute('color',new T.Float32BufferAttribute(col,3));strands.setIndex(ri);strands.computeVertexNormals();
 const hair=new T.Mesh(strands,new T.MeshStandardMaterial({color:0xc4b8b4,roughness:.56,side:T.DoubleSide,vertexColors:true}));hair.name='Pewter page · tapered perimeter';head.add(hair);
}
