import * as T from 'three';
import {batch,box,mat,rod,seed} from './kit.mjs';

export const anchors=Object.freeze({
 quest:[-36,17,Math.PI],contracts:[-26,-17,0],trophies:[-42,-18,0],feats:[-54,-12,.24]
});
const walnut=mat('#4d3326',.86), oak=mat('#825332',.85), slate=mat('#305351',.83), copper=mat('#a3774b',.57,.54);
const stone=mat('#aa967b',.93), patina=mat('#638a7a',.78,.20), iron=mat('#33423c',.75,.42), terracotta=mat('#9f5140',.92);
export function featsLectern(){
 const g=new T.Group();g.name='WSC-PROP-097 Civic feats lectern';
 box(g,stone,0,.13,0,2.15,.26,.83);
 box(g,iron,0,.285,0,1.92,.076,.71);
 for(const x of [-.62,.62]){
  box(g,oak,x,.704,-.105,.18,.82,.31);
  rod(g,iron,[x,.29,.24],[x,.95,-.06],.037,.045,8);
  box(g,walnut,x,.93,-.105,.29,.16,.35);
 }
 const panel=new T.Group();panel.position.set(0,1.31,-.115);panel.rotation.x=-.70;g.add(panel);
 box(panel,walnut,0,0,0,1.89,.88,.164);
 box(panel,copper,0,0,.086,1.795,.791,.045);
 box(panel,slate,0,0,.117,1.71,.714,.051);
 for(const x of [-.82,.82])for(const y of [-.326,.326])rod(panel,copper,[x,y,.146],[x,y,.167],.022,.019,9);
 for(const y of [-.278,.278])box(panel,patina,0,y,.144,1.36,.018,.012);
 return batch(g);
}
function typography(title,sub,theme,width,height,x,y,z){
 const c=document.createElement('canvas');c.width=1024;c.height=256;
 const p=c.getContext('2d'),warm=theme==='bronze';
 const bg=warm?'#423127':'#243e39', fg=warm?'#f8d7a5':'#f1d29e';
 p.fillStyle=bg;p.fillRect(0,0,1024,256);
 for(let i=0;i<2800;i++){
  p.globalAlpha=.018+seed(i*53)*.05;
  p.fillStyle=i%3?fg:'#170f09';p.fillRect(seed(i*73+19)*1024,seed(i*81)*256,1+seed(i*13)*6,1+seed(i*87)*2);
 }
 p.globalAlpha=.90;p.lineWidth=4;p.strokeStyle='#b58b59';p.strokeRect(18,17,988,222);
 p.lineWidth=2;p.strokeRect(27,26,970,204);p.textAlign='center';
 p.fillStyle=fg;p.font='bold 91px Georgia';p.fillText(title,512,130,927);
 p.font='bold 28px sans-serif';p.fillText(sub,512,185,887);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 const m=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshStandardMaterial({map:tex,roughness:.78}));
 m.position.set(x,y,z);return m;
}
function housing(g,w,h,kind){
 const top=kind==='quest'?patina:kind==='trophy'?iron:terracotta;
 const width=w+.66;
 for(const x of [-w*.47,w*.47]){
  box(g,stone,x,.232,-.05,.50,.464,.60);
  box(g,walnut,x,h*.49,-.11,.217,h*.87,.29);
  box(g,copper,x,.49,-.10,.253,.086,.327);
  box(g,copper,x,h-.455,-.10,.248,.070,.327);
  rod(g,oak,[x,h-.85,-.05],[x,h-.17,.64],.064,.051,9);
  rod(g,oak,[x,h-.85,-.05],[x+(x>0?-.69:.69),h-.125,-.07],.065,.053,9);
 }
 box(g,walnut,0,h-.06,-.05,width,.195,.28);
 for(let i=0;i<Math.ceil(width/.26);i++){
  const x=-width*.5+.136+i*.26;
  const skin=box(g,i%5?top:copper,x,h+.09,.021,.255,.070,1.02);
  skin.rotation.x=.18;
  const seam=box(g,i%3?top:copper,x-.121,h+.131,.01,.024,.034,1.04);
  seam.rotation.x=.18;
 }
 box(g,iron,0,h-.020,.55,width,.100,.105);
 box(g,copper,0,h-.034,.608,width-.045,.027,.029);
}
function leaflets(){
 const c=document.createElement('canvas');c.width=640;c.height=512;
 const p=c.getContext('2d');p.clearRect(0,0,640,512);
 for(let j=0;j<7;j++){
  const u=seed(j*23+2), x=54+(j%4)*151, y=34+Math.floor(j/4)*229+u*25;
  p.save();p.translate(x,y);p.rotate((u-.5)*.20);
  p.fillStyle='rgba(14,12,9,.40)';p.fillRect(-20,9,106,158);
  p.fillStyle=['#d8bc88','#e5cfa6','#c9ad85'][j%3];p.fillRect(-25,0,104,153);
  p.fillStyle='#523b28';p.fillRect(-13,29,80,3);
  for(let k=0;k<7;k++)p.fillRect(-12,48+k*10,48+23*seed(k*76+j),2);
  p.fillStyle='#ae6a49';p.beginPath();p.arc(51,126,9,0,Math.PI*2);p.fill();
  p.restore();
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 return new T.Mesh(new T.PlaneGeometry(1.84,1.22),new T.MeshStandardMaterial({map:tex,alphaTest:.20,roughness:.96}));
}
function scaleAt(source,x,y,z,s=1){
 const obj=source.clone(true);obj.position.set(x,y,z);
 if(Array.isArray(s))obj.scale.set(...s);else obj.scale.setScalar(s);
 obj.traverse(v=>{if(v.isMesh){v.castShadow=true;v.receiveShadow=true}});
 return obj;
}
export async function buildCommons({scene,loader}){
 const names=['quest-board','wsc-prop-007-contract-placards','wsc-module-017-trophy-wall-backing','wsc-prop-051-trophy-display-frame'];
 names.push('wsc-prop-006-west-flower-tub');
 const [quest,contracts,wall,frame,flower]=await Promise.all(names.map(n=>loader.loadAsync('../../public/assets/wildshard-art/'+n+'.glb').then(o=>o.scene)));
 const roots={},obstacles=[];
 for(const [key,[x,z,yaw]] of Object.entries(anchors)){
  const g=new T.Group();g.position.set(x+64,.065,z);g.rotation.y=yaw;g.name=key;scene.add(g);
  roots[key]=g;obstacles.push(g);
 }
 const q=roots.quest,dq=new T.Group();housing(dq,5.92,3.34,'quest');
 for(const x of [-1.49,1.49]){
  q.add(scaleAt(quest,x,.02,-.10,1.04));
  const leaves=leaflets();leaves.position.set(x,1.371,.192);q.add(leaves);
 }
 q.add(batch(dq),typography('QUEST BOARD','BRASSWICK · MARKET WARD','green',3.87,.80,0,2.924,.278));
 const c=roots.contracts,dc=new T.Group();housing(dc,5.80,3.22,'contracts');
 box(dc,stone,0,.27,-.04,5.42,.54,.64);
 box(dc,walnut,0,1.52,-.08,5.28,1.94,.35);
 box(dc,slate,0,1.48,.112,4.94,1.67,.060);
 for(const x of [-1.61,0,1.61]){
  c.add(scaleAt(contracts,x,.82,.172,1.02));
  box(dc,copper,x,1.10,.157,1.34,.030,.065);
 }
 c.add(batch(dc),typography('CONTRACTS','WARDEN NOTICES · EAST ROAD','bronze',3.95,.795,0,2.794,.275));
 const t=roots.trophies,dt=new T.Group();housing(dt,9.23,3.84,'trophy');
 t.add(scaleAt(wall,0,0,-.055,[1.13,1.12,1.13]));
 const slots=[];
 for(const y of [.737,1.708]){
  for(let i=0;i<6;i++){
   const x=(i-2.5)*1.33;
   const f=scaleAt(frame,x,y,.254,[.63,.61,.92]);
   f.name='Empty trophy frame '+(slots.length+1);slots.push(f);t.add(f);
   box(dt,iron,x,y+.02,.267,.63,.07,.080);
  }
 }
 t.add(batch(dt),typography('TROPHY HALL','BRASSWICK CIVIC COMMENDATIONS','green',5.04,.92,0,3.207,.364));
 const f=roots.feats,df=new T.Group();
 // Lettering is scene-specific rather than baked into the reusable lectern.
 f.add(featsLectern());
 const pl=typography('FEATS','BRASSWICK RECORDS','green',1.59,.57,0,0,.151);
 const carrier=new T.Group();carrier.position.set(0,1.31,-.115);carrier.rotation.x=-.70;carrier.add(pl);f.add(carrier);
 box(df,stone,0,-.06,0,3.22,.133,2.11);
 for(const x of [-1.81,1.81])f.add(scaleAt(flower,x,0,-.26,.60));
 f.add(batch(df));
 return {roots,obstacles,slots,anchors};
}
