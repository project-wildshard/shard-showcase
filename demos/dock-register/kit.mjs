import * as T from 'three';
const s=(color,roughness=.46,metalness=.47,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});
const casting=s(0x494a45,.48,.67),dark=s(0x253535,.56,.64), edge=s(0xb48753,.38,.68), oxide=s(0x98654b,.61,.62), charcoal=s(0x171f23,.75,.21);
const V=(x,y,z)=>new T.Vector3(x,y,z);
const cache=new Map(),use=(k,f)=>{if(!cache.has(k))cache.set(k,f());return cache.get(k);};
function mesh(g,ge,ma,n,x=0,y=0,z=0){const a=new T.Mesh(ge,ma);a.name=n;a.position.set(x,y,z);g.add(a);a.castShadow=true;a.receiveShadow=true;return a;}
const b=(g,w,h,d,m,n,x,y,z)=>mesh(g,use([w,h,d].join('/'),()=>new T.BoxGeometry(w,h,d)),m,n,x,y,z);
const ring=(g,r,t,m,n,x,y,z)=>mesh(g,use('ring/'+r+'/'+t,()=>new T.TorusGeometry(r,t,8,44)),m,n,x,y,z);
function bevel(w,h,d,r){
 const p=new T.Shape();p.moveTo(-w/2+r,-h/2);p.lineTo(w/2-r,-h/2);p.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);p.lineTo(w/2,h/2-r);p.quadraticCurveTo(w/2,h/2,w/2-r,h/2);p.lineTo(-w/2+r,h/2);p.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);p.lineTo(-w/2,-h/2+r);p.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
 return new T.ExtrudeGeometry(p,{depth:d,bevelEnabled:true,bevelSize:.013,bevelThickness:.012,bevelSegments:2,curveSegments:6});
}
function bolt(g,x,y,z,mat=edge,r=.019){const o=mesh(g,use('bolt/'+r,()=>new T.CylinderGeometry(r,r,.018,6)),mat,'Hex key bolt',x,y,z);o.rotation.x=Math.PI/2;}
function texture(id){
 const c=document.createElement('canvas');c.width=768;c.height=192;const cx=c.getContext('2d');
 let state=id==='D1'?5297:1989;
 function rand(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;}
 const gr=cx.createLinearGradient(0,0,0,192);
 if(id==='D1'){gr.addColorStop(0,'#39625e');gr.addColorStop(1,'#223534');}
 else {gr.addColorStop(0,'#82533c');gr.addColorStop(1,'#462f2c');}
 cx.fillStyle=gr;cx.fillRect(0,0,768,192);
 for(let i=0;i<1800;i++){const u=rand()*768,v=rand()*192;cx.fillStyle=i%4?'#efddb127':'#060d103c';cx.fillRect(u,v,rand()*3.8,rand()*1.65);}
 cx.strokeStyle='#bea77b';cx.lineWidth=2;cx.strokeRect(12,11,744,170);cx.strokeRect(18,17,732,158);
 cx.strokeStyle='#ddc69a';cx.lineWidth=2;cx.beginPath();cx.moveTo(237,31);cx.lineTo(237,161);cx.stroke();
 cx.fillStyle='#f6e6bd';cx.font='bold 111px sans-serif';cx.fillText(id,43,135);
 cx.font='bold 54px sans-serif';cx.fillText('LOADING',267,99);
 cx.font='22px monospace';cx.fillText('C1  /  BRASSWICK WORKS',270,141);
 for(let i=0;i<5;i++){const x=666+i*11;cx.fillStyle=i%2?'#e1c38a':'#a2835a';cx.beginPath();cx.moveTo(x,101);cx.lineTo(x+9,84);cx.lineTo(x+13,84);cx.lineTo(x+4,101);cx.fill();}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
export function placard(id){
 const g=new T.Group();g.name='Enamel loading placard '+id;
 mesh(g,use('backing',()=>bevel(2.03,.480,.058,.07)),dark,'Cast enamel backing',0,0,.012);
 mesh(g,use('rim',()=>bevel(1.974,.421,.020,.055)),edge,'Raised metal rim',0,0,.070);
 const panel=s(0xffffff,.48,.16,{map:texture(id)});
 const p=mesh(g,use('enamel',()=>new T.PlaneGeometry(1.925,.399)),panel,'Fired enamel and scored line',0,0,.106);
 for(const x of [-.947,.947])for(const y of [-.169,.169])bolt(g,x,y,.119);
 // Legs bolt to the original lintel outside the existing indicator.
 for(const x of [-1.12,1.12]){
  b(g,.126,.181,.110,casting,'Lintel bolt shoe',x,-.545,-.028);
  for(const y of [-.596,-.503])bolt(g,x,y,.031,edge,.017);
  const k=b(g,.067,.504,.082,casting,'Hot-bent support strap',x*.929,-.303,.032);k.rotation.z=-Math.sign(x)*.28;
  const p=b(g,.162,.073,.070,edge,'Cast strap saddle',x*.866,-.100,.046);
 }

 return g;
}
export function exhaust(){
 const g=new T.Group();g.name='Side bay vent with formed concentric housing';
 const lat=(p,m,n,z)=>{const o=mesh(g,new T.LatheGeometry(p.map(([a,b])=>new T.Vector2(a,b)),48),m,n,0,0,z);o.rotation.x=Math.PI/2;};
 mesh(g,bevel(.98,.98,.052,.089),dark,'Square wall receiver',0,0,.010);
 for(const x of [-.401,.401])for(const y of [-.401,.401]){b(g,.091,.091,.035,dark,'Vent receiver shoe',x,y,-.008);bolt(g,x,y,.085,edge,.023);}
 lat([[.444,0],[.451,.022],[.421,.038],[.390,.115],[.358,.298],[.398,.337],[.399,.358],[.367,.382],[.321,.375],[.293,.264],[.314,.092],[.349,0]],casting,'Drawn and rolled exhaust housing',0);
 ring(g,.373,.032,oxide,'Copper edge gasket',0,0,.342);
 ring(g,.339,.016,edge,'Formed brass lip',0,0,.379);
 const dish=mesh(g,new T.CircleGeometry(.334,48),charcoal,'Recess behind the grille',0,0,.166);dish.castShadow=false;
 for(let i=-4;i<=4;i++){
  const y=i*.069,w=2*Math.sqrt(.332*.332-y*y);
  const vane=b(g,w,.038,.086,casting,'Angled drip-resistant vane',0,y,.330);vane.rotation.x=-.39;
  if(i%2===0)bolt(g,w*.42,y-.008,.368,oxide,.012);
 }
 for(const sig of [-1,1]){
  const x=sig*.245;
  b(g,.036,.473,.035,dark,'Vane spacer rails',x,0,.253);
  for(const y of [-.165,.165])bolt(g,x,y,.291,oxide,.014);
 }
 for(let i=0;i<10;i++){const a=i*Math.PI/5;bolt(g,.392*Math.cos(a),.392*Math.sin(a),.347,edge,.016);}
 const angle=-.41,hood=bevel(.900,.115,.192,.058),h=mesh(g,hood,oxide,'Runoff brow',0,.404,.231);h.rotation.x=angle;
 return g;
}
