import {seatVatsWorkLoft} from "./vats-work-loft.mjs";
// Four trades sharing one dye court. Local x follows the shopfront, positive z
// faces the street. Ground-level fittings stay on either side of the door.
import * as T from 'three';

const oak = '#523b2d', endgrain = '#876347', chalk = '#d5ba91';
const lead = '#4d605d', iron = '#423d32', brass = '#ba9157';
const trades = [
  {lot:27, side:1, offset:-3.7, width:4.5, top:6.7, dye:'#963c31', wall:'#c5a278', work:'bolts'},
  {lot:28, side:1, offset:3.15, width:3.65, top:6.2, dye:'#365e69', wall:'#cdbaa0', work:'vats'},
  {lot:29, side:-1, offset:3.2, width:5.0, top:5.35, dye:'#b28a4c', wall:'#d1ae80', work:'vats'},
  {lot:30, side:-1, offset:-3.8, width:4.4, top:8.5, dye:'#456b62', wall:'#b58869', work:'bolts'},
];

export function shopOpening(id) {
  const trade=trades.find(t=>t.lot===id);
  return {center:trade.offset, width:trade.width-.38, sill:.92, head:2.65};
}

function workshopTools(d, matrix) {
  const add = (m,g,c) => d.add(m,g,new T.Color(c),matrix,.015);
  const box = (m,w,h,depth,x,y,z,c) => d.box(m,w,h,depth,x,y,z,new T.Color(c),matrix);
  const beam = (a,b,w,depth,c=oak) => d.bar('oak',a,b,w,depth,new T.Color(c),matrix);
  const cone = (m,rt,rb,h,n,x,y,z,c) =>
    add(m,new T.CylinderGeometry(rt,rb,h,n).translate(x,y,z),c);
  function sheet(m,points,c) {
    const shape = new T.BufferGeometry();
    // Double-sided triangles also give the underside of the cloth its own normal.
    const index = points.length===3 ? [0,1,2,2,1,0] : [0,1,2,0,2,3,2,1,0,3,2,0];
    shape.setAttribute('position',new T.Float32BufferAttribute(index.flatMap(i=>points[i]),3));
    shape.computeVertexNormals();
    add(m,shape,c);
  }
  return {add,box,beam,cone,sheet};
}

function loomLoft(g, t) {
  const {box,beam,sheet} = g;
  const half=t.width/2, bottom=2.95, sill=bottom+.57, head=t.top-.26;
  const depth=t.work==='vats'?.54:.78;
  box('plaster',t.width,head-bottom,depth,0,(head+bottom)/2,depth/2,t.wall);
  box('oak',t.width+.22,.22,depth+.26,0,bottom,depth*.48,oak);
  for(let x=-half+.12;x<=half;x+=.63){
    box('oak',.13,.21,depth+.34,x,bottom-.14,depth*.4,endgrain);
    beam([x,bottom-.97,.01],[x,bottom-.12,depth-.05],.115,.135);
  }
  // Continuous ribbon of leaded panes under a projecting eyebrow cornice.
  const panes=Math.ceil(t.width/.78), pitch=(t.width-.32)/panes;
  for(let i=0;i<panes;i++){
    const x=-half+.16+(i+.5)*pitch;
    box('glass',pitch-.085,head-sill,.06,x,(sill+head)/2,depth+.026,
      ['#49605c','#35494a','#566664','#6d6d57'][(i+t.lot)%4]);
    box('oak',.082,head-sill+.1,.13,x-pitch/2,(sill+head)/2,depth+.083,oak);
    box('iron',.024,head-sill,.035,x,(sill+head)/2,depth+.09,lead);
    for(let y=sill+.49;y<head;y+=.56)box('iron',pitch-.06,.026,.04,x,y,depth+.09,lead);
  }
  for(const y of [sill,head])box('oak',t.width+.12,.13,.24,0,y,depth+.08,endgrain);
  const peak=t.top+1.78, eave=t.top-.02, back=-2.5, nose=depth+.29;
  sheet('plaster',[[-half,eave,depth],[half,eave,depth],[0,peak,depth]],t.wall);
  beam([0,head,depth+.09],[0,peak,depth+.09],.15,.15);
  for(const sign of [-1,1]){
    beam([sign*half*.76,head+.12,depth+.08],[0,peak-.25,depth+.08],.115,.14);
    const edge=sign*(half+.20);
    sheet('tile',[[edge,eave,back],[0,peak+.13,back],[0,peak+.13,nose],[edge,eave,nose]],lead);
    // Individual slate courses, with overlapping lower lips casting thin shadows.
    for(let row=0;row<8;row++){
      const a=row/8,b=(row+1)/8;
      for(let j=0;j<9;j++){
        const z0=back+j*(nose-back)/9,z1=z0+(nose-back)/9-.012;
        const h=u=>eave+(peak+.13-eave)*u;
        sheet('tile',[[edge*(1-a),h(a)+.045,z0],[edge*(1-b),h(b)+.012,z0],
          [edge*(1-b),h(b)+.012,z1],[edge*(1-a),h(a)+.045,z1]],
          ['#5a6661','#62736c','#525f5e'][(row*7+j*5+t.lot)%3]);
      }
    }
    beam([edge,eave,nose],[0,peak+.15,nose],.16,.17,endgrain);
  }
}

function dyeAwning(g, width, dye) {
  const {sheet,beam} = g;
  const n=24, k=7;
  const point=(i,j)=>{
    const u=i/n,v=j/k;
    return [(u-.5)*width,2.85-.51*v-.13*Math.sin(v*Math.PI)
      -.052*Math.sin(u*Math.PI*8)**2*v,.08+v*1.03];
  };
  for(let i=0;i<n;i++){
    const color=i%6<2?'#cabc99':dye;
    for(let j=0;j<k;j++)sheet('linen',[point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1)],color);
    const a=point(i,k),b=point(i+1,k);
    const hem=p=>[p[0],p[1]-.12-.05*Math.cos(p[0]*4),p[2]];
    sheet('linen',[a,b,hem(b),hem(a)],color);
  }
  for(const s of [-1,1])beam([s*width*.46,1.96,.02],[s*width*.46,2.31,1.1],.067,.073);
  beam([-width*.5,2.29,1.1],[width*.5,2.29,1.1],.057,.07);
}

// Cut through the host wall into a shallow working shop. The far shelf
// carries bobbins and cloth; the open, chamfered jambs reveal its depth.
function openShop(g,t) {
  const {width,sill,head}=shopOpening(t.lot);
  const height=head-sill, mid=(head+sill)/2;
  g.box('oak',width,height,.09,0,mid,-.93,'#47372c');
  for (const s of [-1,1]) {
    g.box('plaster',.10,height,.94,s*(width/2-.025),mid,-.45,'#a68a67');
    g.box('oak',.125,height+.13,.15,s*width/2,mid,.036,oak);
  }
  g.box('oak',width+.21,.105,1.25,0,sill,-.29,endgrain);
  g.box('oak',width+.25,.18,1.12,0,head,-.40,oak);
  g.box('oak',width-.08,.08,.35,0,1.56,-.65,endgrain);
  for (let i=0;i<10;i++) {
    const x=width*(i-4.5)/11, y=i%3===0?sill+.055:1.60;
    const h=.25+.12*(i%4);
    g.cone('oak',.032,.032,h+.10,10,x,y+(h+.1)/2,-.62,endgrain);
    g.cone('linen',.07,.08,h,12,x,y+h/2,-.62,[t.dye,chalk,'#95855e'][i%3]);
  }
}

function tenterLine(d,x,z,dx,dz,height) {
  const g=workshopTools(d,new T.Matrix4().makeTranslation(x,0,z));
  const along=u=>[dx*u,height-.41*Math.sin(Math.PI*u),dz*u];
  for(let i=0;i<12;i++)g.beam(along(i/12),along((i+1)/12),.025,.025,'#7c674a');
  for(const [from,to,drop,col] of [[.08,.34,.77,'#bfa47a'],[.39,.60,.53,'#985644'],[.70,.89,.86,'#b6aca0']]) {
    const point=(i,j)=>{
      const u=from+(to-from)*i/12, [a,b,c]=along(u);
      const wave=Math.sin(i*1.22+j*.44)*.05;
      return [a+wave+j*j*.10,b-j*(drop+.036*Math.sin(i*.9)),c+wave];
    };
    for(let i=0;i<12;i++)for(let j=0;j<3;j++){
      g.sheet('linen',[point(i,j/3),point(i+1,j/3),point(i+1,(j+1)/3),point(i,(j+1)/3)],i===1||i===10?chalk:col);
    }
  }
}

function goods(g,t){
  const {box,cone,add}=g;
  if(t.work==='vats'){
    for(const [x,r,h] of [[-.73,.41,.84],[.19,.32,.70],[.89,.24,.55]]){
      cone('oak',r,r*.84,h,18,x,h/2+.11,.48,endgrain);
      for(const v of [.22,.72,.98])cone('iron',r*(.84+.16*v)+.013,r*(.84+.16*v)+.012,.041,18,x,h*v+.1,.48,iron);
      cone('glass',r*.94,r*.94,.015,24,x,h+.114,.48,t.dye);
    }
  }else{
    for(const x of [-1.07,1.07])for(const z of [.18,.77])box('oak',.10,.77,.10,x,.47,z,oak);
    box('oak',2.55,.11,.85,0,.91,.47,endgrain);
    for(let i=0;i<5;i++){
      const y=i>2?1.24:1.06, x=(i>2?i-3.5:i-1)*.48;
      add('plaster',new T.CylinderGeometry(.16,.16,.71,18).rotateX(Math.PI/2).translate(x,y,.52),
        [t.dye,chalk,'#86734e',t.dye,'#485c66'][i]);
      add('oak',new T.CylinderGeometry(.036,.036,.77,10).rotateX(Math.PI/2).translate(x,y,.52),endgrain);
    }
  }
}

// A folded, selvedged length hangs above each shop's second work space.
// Its alternating dyed lozenges are part of the fabric surface.
function dryingRack(g,t,width){
  const x=-Math.sign(t.offset)*width*.29-t.offset;
  const height=t.lot===30?6.95:t.lot===28?5.95:4.85;
  const length=t.lot===30?2.72:1.96;
  g.beam([x-.86,height-.69,.02],[x-.86,height,.62],.08,.09);
  g.beam([x+.86,height-.69,.02],[x+.86,height,.62],.08,.09);
  g.beam([x-.96,height,.60],[x+.96,height,.60],.08,.09,endgrain);
  const pt=(i,j)=>{
    const u=i/20,v=j/34;
    return [x+1.46*(u-.5)+.055*v*v*Math.sin(5*u),height-length*v-.03*Math.sin(u*Math.PI),
      .62+.095*Math.cos(u*23+v*.57)+.055*Math.sin(v*6+u*4)];
  };
  for(let i=0;i<20;i++)for(let j=0;j<34;j++){
    const lozenge=Math.abs(i-9.5)*1.45+Math.abs(j-15);
    const ink=i===1||i===18||j===29||j===31||(lozenge<9&&lozenge>6.9)||lozenge<2.5;
    g.sheet('linen',[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)],ink?'#d7c7a2':t.dye);
  }
}

// Jointed apron stones funnel wash water into a dark slot at the foundation.
// The eight entrance lines and original street centre remain open.
function apron(g,width,offset){
  for(const sign of [-1,1]){
    const start=1.20, length=width/2-start;
    const count=Math.ceil(length/.74);
    for(let j=0;j<count;j++){
      const x=sign*(start+length*(j+.5)/count)-offset;
      const z=.29+.045*Math.sin(j*3.8);
      g.box('limestone',length/count-.016,.097,2*z,x,.094,z,'#a69a80');
      g.box('bed',length/count-.017,.034,.09,x,.081,2*z+.047,'#6d6858');
    }
  }
}

// A public bell above the blind cistern gives the rail a terminus visible from both shop rows.
function waterBell(d) {
  const t=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(-127.23,0,34.04);
  const {box,cone,beam,add}=workshopTools(d,t);
  box('limestone',3.43,.22,1.9,0,4.23,-.38,chalk);
  box('limestone',2.68,1.38,1.49,0,4.99,-.42,'#a69170');
  for(const y of [4.46,5.59])box('limestone',3.02,.14,1.72,0,y,-.4,chalk);
  for(const x of [-1.08,1.08])for(const z of [-1,.23]){
    box('oak',.19,1.98,.19,x,6.61,z,oak);
    beam([x,6.85,z],[x*.46,7.52,z],.12,.15);
  }
  // Cast bell, including flared lip and visible clapper.
  const bell=new T.LatheGeometry([[.09,.84],[.27,.77],[.31,.51],[.39,.15],[.55,0],[.58,-.10],[.51,-.12],[.44,-.03],[.26,.42]]
    .map(([r,y])=>new T.Vector2(r,y)),32);
  add('iron',bell.translate(0,6.29,-.29),'#897044');
  cone('iron',.10,.14,.22,12,0,6.05,-.29,iron);
  box('oak',2.55,.17,.21,0,7.20,-.29,endgrain);
  box('oak',2.80,.19,1.85,0,7.57,-.39,oak);
  for(const [rb,rt,h,y] of [[1.93,1.17,.54,7.91],[1.19,.47,1.23,8.79],[.49,.09,.88,9.83]]){
    add('tile',new T.CylinderGeometry(rt,rb,h,4).rotateY(Math.PI/4).scale(1,1,.78).translate(0,y,-.4),'#53847a');
  }
  cone('iron',.018,.075,.8,8,0,10.64,-.4,brass);
  box('iron',.63,.065,.05,.19,10.77,-.4,brass);
}

export function buildClothCourt(d,lots,{seatedVatsLoft=false,serviceDyeCorners=false}={}) {
  let vatsLoft=null;
  for(const trade of trades){
    const l=lots[trade.lot-1],cx=(l.x0+l.x1)/2;
    const z=trade.side===1?l.z1-.4:l.z0+.4;
    const frame=new T.Matrix4().makeRotationY(trade.side===1?0:Math.PI)
      .setPosition(cx+trade.offset*trade.side,0,z);
    const g=workshopTools(d,frame);
    const width=l.x1-l.x0-.8;
    apron(g,width,trade.offset);
    if(serviceDyeCorners&&trade.lot===28){
      // The new fitted south loft carries its own fabric. Reserve the old
      // draws' shade indices, but do not stack external boards over its cuts.
      d.preserveShading(count=>{const old=workshopTools(count,frame);dryingRack(old,trade,width);loomLoft(old,trade);},()=>{});
    }else{
      dryingRack(g,trade,width);
      if(seatedVatsLoft&&trade.lot===29)vatsLoft=seatVatsWorkLoft({d,frame,trade});
      else loomLoft(g,trade);
    }
    dyeAwning(g,trade.width-.12,trade.dye);
    // Flared paving skirt beside the central entrance line, with an inset runnel.
    for(let k=0;k<8;k++){
      const w=trade.width/8;
      g.box('limestone',w-.012,.115,.96+(k%3)*.045,(k-3.5)*w,.093,.45,'#9b8f79');
      g.box('bed',w-.015,.032,.073,(k-3.5)*w,.099,1.02,'#665c4e');
    }
    openShop(g,trade);
    goods(g,trade);
  }
  tenterLine(d,-113.95,31.55,1.85,4.92,5.31);
  waterBell(d);
  return vatsLoft;
}
