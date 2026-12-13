import * as T from 'three';
import {refitStableLoft} from './stable-dyer-workwalls.mjs';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const FR=T.MathUtils.lerp;
const noise=i=>{const x=Math.sin(i*71.033+.918)*41129.71;return x-Math.floor(x);};
const color=(s,n,k=.22)=>new T.Color(s).multiplyScalar(.96+k*(noise(n)-.5));
const v=([x,y])=>new T.Vector2(x,y);
const loop=(l,b,r,h)=>[[l,b],[r,b],[r,h],[l,h]];
const vents=[{u:-5.37,w:3.08,b:1.37,s:2.79,r:.49},
 {u:-.20,w:4.17,b:1.15,s:2.75,r:.79},
 {u:5.38,w:2.96,b:1.49,s:2.80,r:.52}];
const point=(q,t,w=0)=>[q.u+(q.w/2+w)*Math.cos(t),q.s+(q.r+w)*Math.sin(t)];
const throat=q=>[[q.u-q.w/2,q.b],[q.u+q.w/2,q.b],...Array.from({length:25},(_,j)=>point(q,Math.PI*j/24))];

export function buildStableEastPassage({scene,base,stableDyerWorkwalls=false}){
 const panel=base.getObjectByName('Stable_lime_plaster_wall002'),foot=base.getObjectByName('Stable_stone_plinth002');
 if(!panel?.isMesh||!foot?.isMesh||!panel.visible||!foot.visible)throw Error('Stable east render donors missing');
 const b=new T.Box3().setFromObject(panel),f=new T.Box3().setFromObject(foot),z=(b.min.z+b.max.z)/2;
 if(Math.abs(z+46.4)>.03||Math.abs(b.max.x+10.15)>.02||Math.abs(f.max.x+10.1)>.02||Math.abs(b.max.y-5.25)>.022)
  throw Error('Stable east donor dimensions moved');
 const left=-8.385,right=8.385,frame=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(b.max.x,0,z);
 const d=drafter(), lim='#958b76', deep='#5f5a4c', oak='#645039', ash='#80694e', weather='#6c7460', tile='#69675b';
 const p=(m,a,bb,cc,c)=>d.add(m,prism(a,bb,cc),c,frame,.018);
 const sheet=(m,a,b,c,e,q)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),q,frame,.02);
 const box=(m,x,y,z,w,h,s,c)=>d.box(m,w,h,s,x,y,z,c,frame);
 const bar=(m,a,b,w,s,c)=>d.bar(m,a,b,w,s,c,frame);
 const beam=3.89;
 // Thick masonry shell with openings cut through the stone, rather than
 // window-shaped cards pasted in front of the old solid wall.
 const shape=new T.Shape(loop(left,.935,right,beam).map(v));
 for(const q of vents)shape.holes.push(new T.Path(throat(q).map(v)));
 d.add('limestone',new T.ExtrudeGeometry(shape,{depth:.467,bevelEnabled:false}).translate(0,0,-.47),color(deep,77),frame,.02);
 p('limestone',loop(left,.009,right,.95),-.527,.030,color('#70695a',44));
 // Continuous shadow lining closes oblique gaps past the cut jambs.
 p('oak',loop(left,.90,right,beam),-.653,-.603,color('#302f27',411));
 let courses=0,archBlocks=0,boards=0,slats=0;
 for(let a=.018,j=0;a<beam-.08;j++){
  const H=Math.min(beam-.034,a+.193+.147*noise(19*j));
  for(let x=left+.013,i=0;x<right-.084;i++){
   const salt=37+j*791+i*52;
   const w=.38+.53*noise(salt)+(i===0&&j%2?.19:0),h=Math.min(x+w,right-.012);
   let spans=[[x,h]];
   for(const q of vents){
    if(H<=q.b-.05||a>q.s+q.r+.145)continue;
    const E=Math.max(0,a-q.s)/(q.r+.14);
    const R=q.w/2*Math.sqrt(Math.max(0,1-Math.min(1,E)**2))+.17;
    const L=q.u-R, U=q.u+R;
    spans=spans.flatMap(([l,r])=>r<=L||l>=U?[[l,r]]:[[l,Math.min(L,r)],[Math.max(U,l),r]]);
   }
   for (const [l,r] of spans)if(r-l>.09){
    const k=.018+.02*noise(salt+32);
    const poly=[[l+k,a+.011],[r-k,a+.009],[r,a+.042],[r-.01,H-.054],[r-k,H-.014],[l+k,H-.019],[l,H-.056],[l+.004,a+.061]];
    p('limestone',poly,-.028,.039+.041*noise(salt+817),color(j<3?'#857d69':lim,salt));courses++;
   }
   x=h+.011;
  }
  a=H+.007;
 }
 for(const [i,q] of vents.entries()){
  const R=q.w/2,left=q.u-R,right=q.u+R;
  p('oak',throat(q),-.568,-.522,color('#302f28',i*71));
  for(let j=0;j<13;j++){
   const a=Math.PI*(j+.021)/13,b=Math.PI*(j+.979)/13,span=.135+.025*noise(j*59+i);
   p('limestone',[point(q,a,0),point(q,a,span),point(q,b,span),point(q,b,0)],-.072,.108+.030*noise(j*29+i*91),color('#a8997d',i*711+j*29));archBlocks++;
  }
  for(const e of [-1,1]){
   const x=q.u+e*(R+.055);
   box('limestone',x,(q.b+q.s)/2,-.185,.142,q.s-q.b,.50,color(lim,71+i*75+e));
   box('oak',q.u+e*(R-.09),(q.b+q.s)/2,-.293,.115,q.s-q.b+.09,.115,color(oak,29+i+e));
   sheet('limestone',[q.u+e*R,q.s,.088],[q.u+e*R,q.b,.088],[q.u+e*R,q.b,-.487],[q.u+e*R,q.s,-.487],color(deep,29+i+e));
  }
  box('limestone',q.u,q.b-.092,.013,q.w+.31,.143,.345,color('#a6987d',i*33));
  const mule=i===1;
  for(let y=q.b+.14,j=0;y<q.s+q.r-.10;j++,y+=mule?.187:.165){
   const u=Math.max(0,(y+.039-q.s)/q.r),span=q.w*Math.sqrt(1-u*u)-.19;
   if(span<.25)continue;
   const g=new T.BoxGeometry(span,.058,.170).rotateX(mule?-.35:-.46).translate(q.u,y,-.218+.019*noise(j*57+i*71));
   d.add('oak',g,color(mule?'#80705b':weather,i*97+j*88,.36),frame,.018);slats++;
  }
  if(mule)box('oak',q.u,2.19,-.095,.122,2.06,.151,color(oak,311));
 }
 // Upper wall switches to an actual boarded loft. The seam combines a
 // short stone drip, shadow pocket, and fascia seated against the framing.
 const oldLoft=count=>{
  const p=(m,a,bb,cc,c)=>count.add(m,prism(a,bb,cc),c,frame,.018);
  const box=(m,x,y,z,w,h,s,c)=>count.box(m,w,h,s,x,y,z,c,frame);
  const bar=(m,a,b,w,s,c)=>count.bar(m,a,b,w,s,c,frame);
 box('oak',0,(beam+5.25)/2,-.255,right-left,5.25-beam,.403,color(oak,71));
 for(let x=left+.014,i=0;x<right-.08;i++){
  const r=Math.min(right-.011,x+.154+.141*noise(i*91));
  const a=noise(i*373)*.023;
  p('oak',[[x,beam+.011],[r-.009,beam+.018],[r,5.207-a],[x+.005,5.214]],-.052,.016+.036*noise(i*51),color(ash,i*90,.44));x=r+.007;boards++;
 }
 for(const y of [3.97,5.15])box('oak',0,y,.043,right-left,.151,.171,color(oak,y*712));
 for(const [i,x] of [-8.18,-4.09,.05,4.19,8.18].entries()){
  box('oak',x,4.56,.039,.184,1.22,.148,color(oak,113+i*19));
  if(i!==4)bar('oak',[x+.05,4.09,.052],[x+.83,4.95,.052],.117,.132,color(oak,7+i*17));
 }
 };
 let loft=null;
 if(stableDyerWorkwalls){
  loft=d.preserveShading(oldLoft,()=>refitStableLoft({d,t:frame,prism,left,right,beam}));
  boards=0;
 }else oldLoft(d);
 for(let x=left,i=0;x<right-.008;i++){
  const r=Math.min(right,x+.40+.27*noise(i*78));
  sheet('tile',[x,3.91,.165],[r-.007,3.91,.165],[r,4.032,.028],[x,4.032,.028],color(tile,i*87));
  x=r;
 }
 panel.visible=false;foot.visible=false;
 const group=new T.Group();group.name='Stable east cut: ventilated stalls and board loft';const east=d.attach(group);
 scene.add(group);

 // Existing W307 foot courses stop at different return planes.
 // Lay alternating long/short quoins around the old native corner post.
 const q=drafter();
 const X=-27.85,Z=-38.05;
 const faceA=new T.Matrix4().makeTranslation(X,0,Z+.263);
 const faceB=new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(X-.265,0,Z);
 for(let j=0;j<5;j++){
  const y=.036+j*.178,h=y+.165,t=j%2===0, L=t?.29:.42,R=t?.35:.22;
  const stone=color(lim,j*91,.16);
  q.add('limestone',prism([[-.241,y+.023],[R-.025,y+.011],[R,h-.045],[R-.019,h],[-.23,h+.006],[-.26,h-.041]],-.075,.032),stone,faceA,.017);
  q.add('limestone',prism([[-L+.019,y+.011],[.255,y+.021],[.277,y+.064],[.265,h-.023],[.241,h+.006],[-L+.018,h-.006]],-.065,.030),stone,faceB,.016);
 }
 const stitch=new T.Group();stitch.name='Stable southwest bonded footing';const corner=q.attach(stitch);scene.add(stitch);
 return {donors:[panel.name,foot.name],eastBounds:[b.min.toArray(),b.max.toArray()],vents,courses,archBlocks,boards,slats,
  ...(loft?{workwall:loft}:{}),eastTriangles:east,cornerTriangles:corner,cornerCourses:5,ground:finishEastPassage(base),visualOnly:true};
}

function finishEastPassage(base){
 const name='source_ground_plane_and_added_circulation',floor=base.getObjectByName(name);
 if(!floor?.isMesh||Array.isArray(floor.material))throw Error('Stable east floor donor moved');
 const prior=floor.material,m=prior.clone();
 m.name=prior.name+' · Stable east cut setts';
 m.customProgramCacheKey=()=>prior.customProgramCacheKey()+'|stable-east-pass-v1';
 m.onBeforeCompile=(shader,r)=>{
  prior.onBeforeCompile.call(prior,shader,r);
  shader.vertexShader='varying vec3 e308World;\n'+shader.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n e308World=(modelMatrix*vec4(transformed,1.)).xyz;');
  shader.fragmentShader=`
 varying vec3 e308World;
 float e308Hash(vec2 p){vec3 h=fract(p.xxy*vec3(.1031,.0927,.1083));h+=dot(h,h.yzx+30.71);return fract((h.x+h.y)*h.z);}
 float e308Fade(float v,float a,float b,float k){return smoothstep(a,a+k,v)*(1.-smoothstep(b-k,b,v));}
 `+shader.fragmentShader.replace('#include <alphamap_fragment>',`
 vec2 e308P=e308World.xz;
 float e308Mask=e308Fade(e308P.x,-10.13,-7.50,.22)*e308Fade(e308P.y,-55.88,-37.18,.68)
   *(1.-smoothstep(.09,.16,abs(e308World.y)));
 float e308Rip=sin(1.87*e308P.y)+.43*sin(3.14*e308P.x+4.22*e308P.y);
 vec2 e308Q=vec2((e308P.x+.027*e308Rip)/.304,e308P.y/.392);
 float e308Row=floor(e308Q.y);
 e308Q.x+=.48*mod(e308Row,2.)+.15*(e308Hash(vec2(e308Row,31.))-0.5);
 vec2 e308J=abs(fract(e308Q)-.5);
 float e308E=min(.5-max(e308J.x,e308J.y),(.922-e308J.x-e308J.y)*.71);
 float e308AA=clamp(max(length(dFdx(e308Q)),length(dFdy(e308Q)))*.62,.004,.11);
 float e308Stone=smoothstep(.025-e308AA,.063+e308AA,e308E);
 float e308Wet=(1.-smoothstep(.06,.36,abs(e308P.x+9.56+.023*e308Rip)));
 float e308N=e308Hash(floor(e308Q))*.70+.19*e308Hash(floor(e308P*37.))+.11*e308Rip;
 vec3 e308Colour=mix(vec3(.232,.208,.163),vec3(.401,.371,.308),clamp(e308N,0.,1.));
 vec3 e308Joint=mix(vec3(.103,.095,.074),vec3(.191,.168,.132),e308Hash(floor(e308P*41.)));
 vec3 e308Sett=mix(e308Joint,e308Colour,e308Stone)*mix(1.,.69,e308Wet);
 diffuseColor.rgb=mix(diffuseColor.rgb,e308Sett,e308Mask*.94);
 #include <alphamap_fragment>
 `);
 };
 floor.material=m;
 return {source:name,worldSpaceOnly:true,bounds:[-10.13,-55.88,-7.50,-37.18],geometryChanged:false};
}
