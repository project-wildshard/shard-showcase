import * as T from 'three';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';

const basalt=['#565550','#686359','#555b56','#6c655d','#625d55'].map(c=>mat(c,.95));
const grout=mat('#333a38',.96), iron=mat('#454943',.65,.45), steel=mat('#788781',.57,.45);
const green=['#477866','#527f6d','#5f8372','#6c8a77'].map(c=>mat(c,.74,.30));
const copper=mat('#987251',.55,.63), rubber=mat('#303734',.83), glow=mat('#e7b972',.44,.1);
glow.emissive.set('#ed9a40');glow.emissiveIntensity=.55;

function valve(g,y,z){
 const torus=mesh(g,new T.TorusGeometry(.33,.041,10,32),copper,2.14,y,z);torus.rotation.y=Math.PI/2;
 for(let i=0;i<5;i++){const a=i*2*Math.PI/5;rod(g,iron,[2.14,y,z],[2.14,y+Math.sin(a)*.32,z+Math.cos(a)*.32],.022,.022,8);}
 rod(g,steel,[1.67,y,z],[2.20,y,z],.065,.065,12);
}
export function siltlock(){
 const g=new T.Group();g.name='WSC-MODULE-088 Siltlock interceptor';
 for(const s of [-1,1]){
  box(g,grout,s*1.95,.35,0,.59,.84,10.6);
  for(let k=0;k<3;k++)for(let i=0;i<11;i++){
   const z=(i-5)*.935+(k===1?.164:0);
   const q=box(g,basalt[(i+2*k+(s===1?1:0))%5],s*1.98,.13+k*.272,z,.636,.258,.916);
   q.rotation.y=(seed(i*71+k+s)-.5)*.042;
  }
  for(let i=0;i<9;i++)box(g,basalt[(i+2)%5],s*1.975,.827,(i-4)*1.177,.70,.125,1.15);
 }
 for(const z of [-5.03,0,5.03]){
  box(g,basalt[1],0,.27,z,3.75,.67,.39);
  box(g,basalt[0],0,.626,z,3.7,.12,.45);
 }
 for(const z of [-2.54,2.54]){
  box(g,rubber,0,-.015,z,3.7,.27,4.58);
  const water=mat('#315b52',.255,.38);box(g,water,0,.128,z,3.64,.028,4.49);
  for(let i=0;i<9;i++){
   const w=.5+seed(i*14+13)*2.48;
   box(g,green[i%4],(seed(i*41)-.5)*(3.45-w),.145,z+(i-4)*.452,w,.002,.019);
  }
  // Raised cast-iron weir across each settling cell.
  box(g,iron,0,.435,z+.83,3.45,.31,.12);
  for(let i=0;i<11;i++)box(g,steel,(i-5)*.301,.548,z+.754,.05,.083,.037);
 }
 for(const s of [-1,1]){
  const z=s*3.24;
  const a=[[1.30,.24,z],[1.30,1.22,z],[1.52,1.87,z],[1.86,2.19,z],[2.26,2.30,z],[2.78,2.23,z],[3.10,1.96,z],[3.24,1.60,z],[3.24,.16,z]];
  const path=new T.CatmullRomCurve3(a.map(v=>new T.Vector3(...v)));
  mesh(g,new T.TubeGeometry(path,54,.178,18,false),green[s===1?1:3]);
  for(const t of [.04,.25,.45,.62,.79,.96]){
   const v=path.getPointAt(t),d=path.getTangentAt(t);
   rod(g,copper,v.clone().addScaledVector(d,-.041).toArray(),v.clone().addScaledVector(d,.041).toArray(),.206,.206,20);
  }
  box(g,basalt[1],3.24,.147,z,.73,.29,.76);
  valve(g,1.47,z);
 }
 for(const s of [-1,1]){
  for(const z of [-4.83,-.12,4.68]){
   box(g,iron,s*2.19,1.23,z,.094,.84,.092);
   box(g,copper,s*2.19,1.662,z,.126,.055,.121);
  }
  for(const h of [1.23,1.60])rod(g,h>1.5?steel:iron,[s*2.19,h,-4.84],[s*2.19,h,4.72],h>1.5?.032:.025,undefined,10);
 }
 return batch(g);
}
function signTexture(){
 const c=document.createElement('canvas');c.width=384;c.height=512;const p=c.getContext('2d');
 p.fillStyle='#315c54';p.fillRect(0,0,384,512);p.strokeStyle='#d8c291';p.lineWidth=7;p.strokeRect(19,19,346,474);
 p.fillStyle='#d8c291';p.textAlign='center';
 p.font='bold 33px sans-serif';p.fillText('TITAN ROAD',192,83);
 p.font='bold 114px sans-serif';p.fillText('07',192,228);
 p.font='29px sans-serif';p.fillText('SILTLOCK',192,290);
 p.lineWidth=10;p.beginPath();p.moveTo(114,389);p.lineTo(266,389);p.lineTo(222,348);p.moveTo(266,389);p.lineTo(222,431);p.stroke();
 for(let i=0;i<900;i++){p.globalAlpha=seed(i+15)*.15;p.fillStyle=i%2?'#121e1d':'#e3d8ab';p.fillRect(seed(i*13)*384,seed(i*57)*512,seed(i*27)*5,1);}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}
export function marker(){
 const g=new T.Group();g.name='WSC-PROP-143 Porcelain chainage';
 const foot=mesh(g,new T.CylinderGeometry(.31,.36,.19,8),basalt[0],0,.095,0);foot.rotation.y=.18;
 rod(g,iron,[0,.18,0],[0,1.79,0],.065,.049,12);
 box(g,copper,0,1.28,0,.75,.99,.111);
 box(g,green[2],0,1.28,-.069,.704,.939,.033);
 const face=mesh(g,new T.PlaneGeometry(.684,.912),new T.MeshStandardMaterial({map:signTexture(),roughness:.61,metalness:.13}),0,1.28,.064);
 for(const x of [-.315,.315])for(const y of [.83,1.728])rod(g,steel,[x,y,.065],[x,y,.085],.012,.012,12);
 box(g,glow,0,1.789,0,.26,.07,.121);
 box(g,copper,0,1.843,0,.32,.045,.16);
 return batch(g);
}
