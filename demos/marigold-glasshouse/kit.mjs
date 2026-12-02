import * as T from 'three';
import {mergeVertices,mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export const origin=V(-31.1,.012,105.8);
export function rand(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296}}
const materials={
 plinth:[0x8d7f67,0,.94],mortar:[0xa9987c,0,.96],cream:[0xc4b893,0,.9],
 paint:[0x213c3a,.22,.53], edge:[0x3b6054,.32,.41], hammered:[0x9e7444,.55,.48],
 seam:[0x233130,.48,.57], copper:[0x7e4736,.45,.52],oak:[0x815236,0,.87], darkoak:[0x4d3124,0,.94],
 pear:[0x80412e,.08,.42],sage:[0x70927a,.11,.39],honey:[0xb99257,.10,.41],
 paper:[0xd8bb78,0,.89], mark:[0x3f2f1f,0,1], Soil:[0x333119,0,1], tall:[0x6b8a39,0,.87],
 leaf:[0x334e2c,0,.88],flower:[0xf4a330,0,.78], pale:[0xffc76b,0,.8],
};
const pane=new T.MeshStandardMaterial({color:0x81b89c,metalness:.18,roughness:.27,side:T.DoubleSide,transparent:true,opacity:.26,depthWrite:false});
const goldpane=new T.MeshStandardMaterial({color:0xd9b173,metalness:.1,roughness:.28,side:T.DoubleSide,transparent:true,opacity:.31,depthWrite:false});
const mats=Object.fromEntries(Object.entries(materials).map(([m,[color,metalness,roughness]])=>[m,new T.MeshStandardMaterial({color,metalness,roughness,side:['leaf','tall','flower','pale'].includes(m)?T.DoubleSide:T.FrontSide})]));mats.pane=pane;mats.goldpane=goldpane;
class Work{
 bins=new Map();
 item(g,m,pos=V(0,0,0),quat=new T.Quaternion(), scale=V(1,1,1)){
  const o=(g.index?g.toNonIndexed():g).applyMatrix4(new T.Matrix4().compose(pos,quat,scale));
  if(!this.bins.has(m))this.bins.set(m,[]);
  this.bins.get(m).push(o);
 }
 box(x,y,z,w,h,d,m,ax=0,ay=0,az=0){
  this.item(new T.BoxGeometry(w,h,d),m,V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(ax,ay,az)));
 }
 rod(a,b,r,m,n=9,r2=r){
  const d=b.clone().sub(a);
  this.item(new T.CylinderGeometry(r2,r,d.length(),n),m,a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));
 }
 bar(a,b,x,z,m){
  const d=b.clone().sub(a);
  this.item(new T.BoxGeometry(x,d.length(),z),m,a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));
 }
 disc(x,y,z,a,b,h,m,n=16){
  this.item(new T.CylinderGeometry(a,b,h,n),m,V(x,y,z));
 }
 quad(a,b,c,d,m){
  const g=new T.BufferGeometry().setFromPoints([a,b,c,a,c,d]);
  g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));
  g.computeVertexNormals();
  this.item(g,m);
 }
 done(name){
  const group=new T.Group();group.name=name;
  for(const [m,parts] of this.bins){
   const mesh=new T.Mesh(mergeVertices(mergeGeometries(parts)),mats[m]);
   mesh.name=m;mesh.castShadow=!m.endsWith('pane');mesh.receiveShadow=!m.endsWith('pane');mesh.renderOrder=m.endsWith('pane')?1:0;group.add(mesh);
  }
  return group;
 }
}
function roofLine(side,t,z){
 return V(side*3.45*t,4.7-2.20*(1-Math.sqrt(Math.max(0,1-(t*.997)**2))),z);
}
const arc=[0,.14,.29,.43,.56,.67,.765,.845,.912,.96,.985,1];
export function house(){
 const w=new Work(),r=rand(47799),half=3.31,depth=2.86;
 w.box(0,.072,0,6.73,.144,5.8,'plinth');
 w.box(0,.146,0,6.52,.035,5.60,'mortar');
 for(let i=0;i<12;i++)for(let j=0;j<9;j++){
  const x=(i-5.5)*.52,z=(j-4)*.60;
  w.box(x,.171,z,.504,.031,.577,['cream','plinth','mortar'][Math.floor(r()*3)]);
 }
 w.box(3.47,.047,0,.78,.094,2.48,'mortar');
 for(let j=0;j<5;j++)w.box(3.51,.103,(j-2)*.465,.55,.029,.444,'cream');
 const zs=[-depth,-1.91,-.95,0,.95,1.91,depth];
 for(const side of [-1,1]){
  for(const z of zs){
   if(side===1&&Math.abs(z)<.8)continue;
   w.box(side*half,.27,z,.39,.47,.36,'cream');w.box(side*half,1.50,z,.112,2.35,.115,'paint');
   w.box(side*half,.60,z,.162,.14,.16,'edge');w.box(side*half,2.58,z,.166,.20,.169,'edge');
   for(const z0 of [-.048,.048])w.disc(side*half,2.70,z+z0,.027,.027,.04,'hammered',8);
  }
  w.box(side*half,2.63,0,.24,.14,6.1,'edge');
  w.box(side*3.48,2.67,0,.16,.14,6.22,'copper');
  for(let j=0;j<6;j++){
   const a=zs[j],b=zs[j+1];
   if(side===1&&j>=2&&j<=3)continue;
   const z=(a+b)/2;
   for(const y of [.33,.82,2.03])w.box(side*half,y,z,.092,.10,b-a,'edge');
   w.box(side*half,.56,z,.18,.33,b-a-.12,'oak');
   w.box(side*3.33,.57,z,.042,.22,b-a-.25,'paint');
   const x=side*half;
   w.quad(V(x,.86,a+.056),V(x,.86,b-.056),V(x,2.01,b-.056),V(x,2.01,a+.056),j%4?'pane':'goldpane');
   w.box(side*half,1.44,z,.055,1.16,.062,'paint');
  }
  for(let j=0;j<zs.length;j++){
   const z=zs[j];
   for(let i=0;i<arc.length-1;i++){
    const a=roofLine(side,arc[i],z),b=roofLine(side,arc[i+1],z);
    w.bar(a,b,j===0||j===zs.length-1?.11:.075,.095,'paint');
   }
  }
  for(let j=0;j<zs.length-1;j++)for(let i=0;i<arc.length-1;i++){
   const a=roofLine(side,arc[i],zs[j]),b=roofLine(side,arc[i+1],zs[j]),c=roofLine(side,arc[i+1],zs[j+1]),d=roofLine(side,arc[i],zs[j+1]);
   w.quad(a,b,c,d,((i*3+j*7)%15===0)?'goldpane':'pane');
   if(j===0)w.bar(a,V(a.x,a.y,depth),.048,.058,'edge');
  }
 }
 w.box(0,4.73,0,.17,.17,6.05,'copper');
 for(const z of [-2.82,0,2.82]){
  w.disc(0,4.865,z,.085,.13,.17,'hammered');
  w.item(new T.SphereGeometry(.084,12,8),'copper',V(0,4.98,z),new T.Quaternion(),V(.68,1.32,.68));
 }
 for(const z of [-depth,depth]){
  for(const x of [-2.2,-1.1,0,1.1,2.2]){
   const top=roofLine(Math.sign(x),Math.abs(x)/3.45,z);
   w.box(x,.59,z,1.01,.78,.15,'oak');
   w.box(x,1.83,z,.088,2.12,.11,'paint');
   w.bar(V(x,2.65,z),V(x,top.y,z),.067,.086,'edge');
  }
  for(let i=0;i<10;i++){
   const x0=(i-5)*.66,x1=x0+.66,y0=roofLine(Math.sign(x0),Math.abs(x0)/3.45,z).y,y1=roofLine(Math.sign(x1),Math.abs(x1)/3.45,z).y;
   w.quad(V(x0,.94,z),V(x1,.94,z),V(x1,y1,z),V(x0,y0,z),i%4===0?'goldpane':'pane');
  }
  w.box(0,2.62,z,6.71,.14,.137,'paint');
  w.box(0,.97,z,6.71,.105,.154,'edge');
 }
 w.box(3.42,2.22,0,.11,.11,1.88,'hammered');
 w.box(3.49,2.374,0,.09,.23,1.53,'paint');
 // Simple brass floral crest over the open entrance.
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3;
  w.item(new T.SphereGeometry(.076,8,6),'hammered',V(3.545,2.376+Math.sin(a)*.081,Math.cos(a)*.081),new T.Quaternion(),V(.19,.39,.39));
 }
 // Interior crop trays and planters, part of the module rather than loose source donors.
 for(const [x,z,num] of [[-2.42,-.35,21],[-1.21,2.30,15],[-1.21,-2.28,14]]){
  const long=x===-2.42,wi=long?.72:2.52,di=long?2.85:.63;
  w.box(x,.385,z,wi,.43,di,'oak');w.box(x,.62,z,wi+.08,.065,di+.08,'edge');w.box(x,.66,z,wi-.04,.04,di-.04,'Soil');
  for(let k=0;k<num;k++){
   const X=x+(r()-.5)*(wi-.16),Z=z+(r()-.5)*(di-.16),h=.14+.32*r();
   w.rod(V(X,.68,Z),V(X+.04,.68+h,Z+.03),.011,'tall',6);
   for(let l=0;l<3;l++){
    const a=r()*6.28;const stem=V(X,.72+l*h*.25,Z),tip=stem.clone().add(V(.12*Math.cos(a),.06,.13*Math.sin(a)));
    w.quad(stem,stem.clone().lerp(tip,.45).add(V(.032,.026,-.015)),tip,stem.clone().lerp(tip,.55).add(V(-.03,.011,.024)),l%2?'tall':'leaf');
   }
   if(k%2===0)for(let l=0;l<6;l++){
    const a=l*Math.PI/3,p=V(X+.03+.061*Math.cos(a),.68+h+.013,Z+.025+.061*Math.sin(a));
    w.item(new T.SphereGeometry(.042,7,4),k%4?'flower':'pale',p,new T.Quaternion(),V(1,.42,.92));
   }
  }
 }
 return w.done('Marigold Glasshouse');
}
export function cabinet(){
 const w=new Work(),r=rand(840);
 for(const x of [-.86,.86])for(const z of [-.26,.26]){
  w.box(x,.09,z,.145,.18,.15,'seam');
  w.box(x,.81,z,.10,1.42,.125,'paint');
 }
 w.box(0,.27,0,1.91,.125,.69,'oak');
 w.box(0,.56,-.312,1.8,.51,.083,'darkoak');
 w.box(0,.86,0,1.96,.105,.74,'oak');
 for(let k=0;k<4;k++){
  const x=(k-1.5)*.44;
  w.box(x,.615,.323,.386,.319,.074,'edge');
  w.box(x,.637,.367,.222,.074,.022,'paper');
  for(let l=0;l<3;l++)w.box(x,.649-l*.014,.383,.135-l*.022,.007,.008,'mark');
  w.rod(V(x-.058,.531,.377),V(x+.058,.531,.377),.021,'hammered',9);
 }
 w.box(0,1.39,-.04,1.92,.072,.63,'oak');
 w.box(0,1.56,-.292,1.94,.40,.075,'paint');
 w.box(0,1.86,-.09,2.03,.11,.58,'oak');
 w.box(0,1.9,.209,2.03,.05,.067,'hammered');
 for(let i=0;i<9;i++){
  const x=(i-4)*.20,h=.13+r()*.17,rr=.071+r()*.02,m=['pear','sage','honey'][i%3];
  w.disc(x,.925+h*.18,-.13,rr*.8,rr*.69,h*.30,m);
  w.disc(x,.925+h*.52,-.13,rr,rr*.80,h*.44,m);
  w.disc(x,.925+h*.83,-.13,rr*.55,rr,h*.27,m);
  w.disc(x,.93+h,-.13,rr*.62,rr*.62,.04,'paper');
  w.box(x,1.0+h*.2,-.121+rr,.077,.061,.014,'paper');
 }
 for(let i=0;i<6;i++){
  w.box((i-2.5)*.27,1.475,-.10,.225,.112,.38,['oak','darkoak'][i%2],-.027);
  w.box((i-2.5)*.27,1.492,.098,.132,.039,.016,'paper');
 }
 return w.done('Seed exchange cabinet');
}
