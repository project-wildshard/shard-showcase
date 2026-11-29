import * as T from 'three';
import { seed, box, mat, tube } from '../paddock-tack/tack.mjs';
export {seed,box};
export function stoneMap(style){
 const c=document.createElement('canvas');c.width=c.height=1024;
 const a=c.getContext('2d'), slate=style==='street', earth=style==='earth',dark=style==='wall';
 a.fillStyle=earth?'#9b855e':dark?'#78614a':'#615f52';a.fillRect(0,0,1024,1024);
 let index=0;
 if(!earth){
  const n=slate?16:8;
  const colors=dark?['#a29173','#b6a286','#987f60','#c5af90','#aa9374']:['#8c8069','#9c947f','#b5a88c','#8e8a7b','#b2a185','#9c8b77'];
  for(let j=0;j<n;j++){
   const h=1024/n,y=j*h;let x=-(j%2)*70;
   while(x<1024){
    const w=(slate?84:189)+seed(index*7)*68, v=seed(index*13);
    a.fillStyle=colors[index%colors.length];
    const g=5+(slate?2:4)*v, d=.6+5*v;
    a.beginPath();a.moveTo(x+g+d,y+g);a.lineTo(x+w-g-d,y+g+v*3);
    a.lineTo(x+w-g,y+g+d);a.lineTo(x+w-g-v*4,y+h-g-d);
    a.lineTo(x+w-g-d,y+h-g);a.lineTo(x+g+d,y+h-g-v*2);a.lineTo(x+g,y+h-g-d);a.lineTo(x+g,y+g+d);a.closePath();a.fill();
    a.strokeStyle='rgba(252,227,186,.19)';a.lineWidth=2;a.beginPath();a.moveTo(x+g+d,y+g+2);a.lineTo(x+w-g-d,y+g+v*3+2);a.stroke();
    x+=w;index++;
   }
  }
 }
 for(let i=0;i<34000;i++){
  const x=1024*seed(i*7+11),y=1024*seed(i*13+7),s=seed(i*13+12);
  a.globalAlpha=.05+s*.19;
  a.fillStyle=(i%3===0)?'#493d2c':i%3===1?'#cfb894':'#b0a682';
  a.fillRect(x,y,earth?1+8*s:1+4*s,earth?1+5*s:1+4*s);
 }
 for(let i=0;i<486;i++){
  const x=1024*seed(i*17+3),y=1024*seed(i*9+17),s=seed(i*11+12);
  a.fillStyle=i%3?'#d4b78c':'#504735';a.globalAlpha=.07+s*.05;
  a.beginPath();a.ellipse(x,y,3+s*(earth?31:14),2+s*5,s*6,0,2*Math.PI);a.fill();
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=12;return t;
}
const metal=new T.MeshStandardMaterial({color:'#434952',metalness:.67,roughness:.52});
const wet=new T.MeshStandardMaterial({color:'#455659',metalness:.21,roughness:.39});
const mortar=new T.MeshStandardMaterial({color:'#605346',roughness:.97});
export function runnel(){
 const g=new T.Group();g.name='WSC-MODULE-039 Chiseled runnel';
 for(const s of [-1,1]){
  const curb=box(g,'dressed coping',s*.164,.083,0,.147,.166,1.97,mat('stone',.80));curb.rotation.y=s*.006;
  for(const z of [-.64,0,.64])box(g,'inset course joint',s*.165,.166,z,.145,.004,.010,mortar);
 }
 const pts=[],ix=[],n=12;
 for(let i=0;i<=n;i++){
  const a=Math.PI*i/n,x=-.094*Math.cos(a),y=.086-.066*Math.sin(a);
  pts.push(x,y,-.993,x,y,.993);
  if(i){const j=i*2;ix.push(j-2,j-1,j,j-1,j+1,j);}
 }
 const shell=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3));
 shell.setIndex(ix);shell.computeVertexNormals();
 const liner=new T.Mesh(shell,new T.MeshStandardMaterial({color:'#625747',roughness:.95,side:T.DoubleSide}));
 g.add(liner);
 const water=box(g,'thin wet channel',0,.029,0,.083,.006,1.961,wet); water.castShadow=false;
 // Removable cross grate at one end, not a blocker above the coping.
 for(let i=0;i<10;i++)box(g,'removable iron grille bar',0,.112,-.95+i*.048,.226,.019,.016,metal,0,.14);
 for(const x of [-.105,.105])box(g,'grille frame',x,.113,-.736,.023,.023,.457,metal);
 return g;
}
const oldBrass=new T.MeshStandardMaterial({color:'#aa8950',metalness:.59,roughness:.45});
const darkStone=new T.MeshStandardMaterial({color:'#48575a',roughness:.91});
export function marker(){
 const g=new T.Group();g.name='WSC-PROP-085 Hoofway medallion';
 const disk=new T.Mesh(new T.CylinderGeometry(.46,.47,.032,36),darkStone);
 disk.position.y=.014;g.add(disk);
 const rim=new T.Mesh(new T.TorusGeometry(.421,.012,6,36),oldBrass);
 rim.rotation.x=-Math.PI/2;rim.position.y=.031;g.add(rim);
 const shape=new T.Shape(),point=(rx,rz,a)=>[rx*Math.cos(a),rz*Math.sin(a)];
 for(let i=0;i<=36;i++){const a=-.30+i/36*(Math.PI+.60),v=point(.206,.224,a);if(i===0)shape.moveTo(...v);else shape.lineTo(...v);}
 for(let i=36;i>=0;i--){const a=-.30+i/36*(Math.PI+.60),v=point(.143,.156,a);shape.lineTo(...v);}
 shape.closePath();
 const mark=new T.Mesh(new T.ShapeGeometry(shape),oldBrass);
 mark.rotation.x=-Math.PI/2;mark.position.set(0,.033,-.025);g.add(mark);
 for(const s of [-1,1])for(let k=0;k<3;k++)box(g,'inlaid nail notch',s*(.163+.012*k),.035,.006+k*.051,.024,.005,.016,metal,0,s*.3);
 tube(g,'north indexing notch',[[0,.033,-.282],[0,.033,-.339],[0,.033,-.365]],.011,'bronze');
 return g;
}
