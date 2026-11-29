import * as T from 'three';
import { box, beam, tube, seed } from '../paddock-tack/tack.mjs';
export {box,beam,tube,seed};
const newMat=(name,color,roughness,metalness=0)=>new T.MeshStandardMaterial({name,color,roughness,metalness});
const iron=newMat('Mottled forged iron','#333c42',.64,.72);
const oxide=newMat('Oxide-red channel','#743e2f',.77,.38);
const amber=newMat('Yellow enamel','#d3a343',.56,.23);
const trim=newMat('Fresh tread edges','#727b7b',.59,.68);
const dark=newMat('Black cast recess','#181f25',.78,.46);
const ash=newMat('Exposed aggregate concrete','#79736b',.95);
const cream=newMat('Gauge lettering','#e5d6aa',.72,.16);
const glass=newMat('Blued lens','#516a69',.22,.49);
export const deckAt=[35.7,.009,-27.8];
export const cabinetAt=[39.1,.002,-29.7];
export const deckSpec={width:3.6,length:8.4};
function rounded(w,h,rad){
 const a=w/2,b=h/2,r=rad,s=new T.Shape();
 s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);
 s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);
 s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);return s;
}
export function deck(){
 const g=new T.Group();g.name='WSC-MODULE-040 Freight weighbridge';
 const w=deckSpec.width,L=deckSpec.length;
 for(const x of [-1.75,1.75]){
  box(g,'granite and steel socket edge',x,-.063,0,.100,.126,L,ash);
  for(const z of [-3.85,-1.9,0,1.90,3.85]){
   box(g,'knife-edge bridge anchor',x,-.020,z,.07,.04,.13,trim);
  }
 }
 for(const z of [-4.13,4.13])box(g,'flush landing edge',0,-.038,z,w-.20,.076,.183,oxide);
 const plating=new T.Mesh(new T.ExtrudeGeometry(rounded(w-.25,L-.31,.115),
  {depth:.047,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:1,curveSegments:5}),iron);
 plating.rotation.x=-Math.PI/2;plating.position.y=-.061;plating.name='Recessed single continuous datum';g.add(plating);
 const parts=new T.BufferGeometry();
 const verts=[],ids=[];
 for(let i=0;i<45;i++)for(let j=0;j<16;j++){
  const x=(j-7.5)*.182,z=(i-22)*.171,k=(i+j)%2?1:-1,b=verts.length/3;
  verts.push(x-.035,.003,z-.003*k,x-.010,.008,z-.029*k,x+.038,.003,z+.007*k,x+.010,.008,z+.029*k);
  ids.push(b,b+1,b+2,b,b+2,b+3);
 }
 parts.setAttribute('position',new T.Float32BufferAttribute(verts,3));parts.setIndex(ids);parts.computeVertexNormals();
 g.add(new T.Mesh(parts,new T.MeshStandardMaterial({name:'Raised alternating slip diamonds',color:'#626971',roughness:.55,metalness:.68,side:T.DoubleSide})));
 for(const d of [-1,1])for(let i=0;i<13;i++){
  const x=(i-6)*.235,z=d*(3.92+.012*(i%2));
  if(i%5!==4)box(g,'Abraded yellow landing stripe',x,.003,z,.115,.006,.247,amber,0,d*.44);
 }
 return g;
}
function drum(g,name,x,y,z,r,h,mat){
 const m=new T.Mesh(new T.CylinderGeometry(r,r,h,20),mat);m.position.set(x,y,z);m.name=name;g.add(m);return m;
}
export function cabinet(){
 const g=new T.Group();g.name='WSC-PROP-086 Scale dial cabinet';
 box(g,'Tapered footing',0,.075,0,.70,.15,.59,ash);
 box(g,'Baked red base shoe',0,.173,0,.54,.053,.42,oxide);
 box(g,'Welded oil-dark stem',0,.633,0,.155,.92,.137,iron);
 for(const x of [-.25,.25])for(const z of [-.19,.19])drum(g,'Footing nut',x,.164,z,.024,.031,trim);
 const enclosure=new T.Mesh(new T.ExtrudeGeometry(rounded(.65,.61,.097),
  {depth:.23,bevelEnabled:true,bevelSize:.024,bevelThickness:.020,bevelSegments:2,curveSegments:6}),amber);
 enclosure.position.set(0,1.32,-.12);g.add(enclosure);
 const dial=drum(g,'Machined gauge bezel',0,1.393,.15,.209,.062,trim);dial.rotation.x=Math.PI/2;
 const lens=drum(g,'Recessed gauge surface',0,1.393,.186,.184,.01,dark);lens.rotation.x=Math.PI/2;
 for(let i=0;i<=10;i++){
  const a=-1.96+i*.392;
  box(g,'Raised radial index',Math.sin(a)*.145,1.393+Math.cos(a)*.145,.194,i%5===0?.013:.008,.028,.006,cream,-a);
 }
 box(g,'Amber indicator',-.035,1.421,.199,.012,.095,.007,amber,.88);
 const hub=drum(g,'Blue dial spindle',0,1.393,.201,.021,.011,glass);hub.rotation.x=Math.PI/2;
 box(g,'Stamped data label',0,1.087,.133,.246,.057,.014,iron);
 for(const x of [-.29,.29]){
  box(g,'Steel side latch',x,1.273,.138,.063,.124,.047,oxide);
  box(g,'Anchor tab',x,.159,0,.118,.039,.24,iron);
 }
 const canopy=new T.Mesh(new T.ExtrudeGeometry(rounded(.74,.119,.048),
  {depth:.340,bevelEnabled:true,bevelSize:.032,bevelThickness:.012,bevelSegments:2,curveSegments:5}),oxide);
 canopy.position.set(0,1.640,-.157);canopy.rotation.x=-.11;g.add(canopy);
 tube(g,'Cased wire conduit',[[.18,1.077,-.09],[.20,.96,-.11],[.14,.83,-.11],[.139,.32,-.11],[.19,.18,-.07]],.021,'iron');
 return g;
}
