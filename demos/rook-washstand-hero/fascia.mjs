import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export function fittedFascia(){
 const g=new T.Group();
 g.name='Rook small painted fascia';
 const material=new T.MeshStandardMaterial({color:'#303c32',roughness:.89});
 const machined=new T.MeshStandardMaterial({color:'#76684c',roughness:.62,metalness:.28});
 const post=new T.MeshStandardMaterial({color:'#524535',roughness:.78});
 const pieces=[],pins=[];
 for(const [i,y] of [[0,-.255],[1,0],[2,.249]]){
  const shape=new T.Shape();
  const w=1.68+(i===1?.08:0),h=.119;
  [[-w+.038,-h],[-w,-h+.036],[-w-.006,h-.037],[-w+.036,h],
   [w-.038,h],[w+.006,h-.034],[w,-h+.031],[w-.036,-h]]
   .forEach(([x,y],j)=>shape[j?'lineTo':'moveTo'](x,y));
  shape.closePath();
  pieces.push(new T.ExtrudeGeometry(shape,{depth:.047,bevelThickness:.009,bevelSize:.008,bevelEnabled:true,bevelSegments:2}).translate(0,y,-.052));
  for(const x of [-1.53,1.53])pins.push(new T.CylinderGeometry(.018,.019,.008,8).rotateX(Math.PI/2).translate(x,y,-.001));
 }
 g.add(new T.Mesh(mergeGeometries(pieces),material),new T.Mesh(mergeGeometries(pins.map(p=>p.toNonIndexed())),machined));
 for(const x of [-1.13,1.13]){
  const s=new T.Mesh(new T.BoxGeometry(.118,.89,.244),post);s.position.set(x,0,-.166);g.add(s);
 }
 const paint=document.createElement('canvas');paint.width=1024;paint.height=256;
 const c=paint.getContext('2d');c.clearRect(0,0,1024,256);
 c.translate(512,128);
 c.fillStyle='#d3bf92';c.strokeStyle='#b2996d';c.lineJoin='round';
 // An original hook-and-feather shop mark, painted to the left of the type.
 c.beginPath();c.moveTo(-379,43);c.quadraticCurveTo(-400,5,-371,-42);c.quadraticCurveTo(-360,-51,-357,-25);
 c.quadraticCurveTo(-345,-12,-329,-13);c.quadraticCurveTo(-352,-1,-363,19);
 c.lineTo(-379,61);c.closePath();c.fill();
 c.lineWidth=3;c.beginPath();c.moveTo(-388,56);c.quadraticCurveTo(-355,45,-340,17);c.stroke();
 c.textAlign='center';c.font='700 89px Georgia, serif';c.fillText('TINKER ROOK',61,19,632);
 c.font='600 30px Georgia, serif';c.fillText('FORGE   •   MENDING',63,80);
 c.lineWidth=3;
 for(const y of [-93,94]){c.beginPath();c.moveTo(-441,y);c.lineTo(442,y);c.stroke();}
 // Scattered abrasion removes paint without whitening the wood.
 const pick=n=>{const a=Math.sin(n*82.523+.61)*13132.19;return a-Math.floor(a);};
 c.globalCompositeOperation='destination-out';
 for(let i=0;i<4000;i++){const x=pick(i*3)*1000-500,y=pick(i*7)*192-96;c.globalAlpha=.16+.5*pick(i*11);c.fillRect(x,y,.42+pick(i*13)*2.8,.35+pick(i*17)*2);}
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 for(const y of [85,170])c.clearRect(0,y-1.6,1024,3.2);
 const texture=new T.CanvasTexture(paint);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=6;
 const mark=new T.Mesh(new T.PlaneGeometry(3.36,.744),new T.MeshStandardMaterial({map:texture,alphaTest:.24,roughness:.87,polygonOffset:true,polygonOffsetFactor:-1}));
 mark.position.z=.005;g.add(mark);
 for(const m of g.children){m.receiveShadow=true;}
 return g;
}
