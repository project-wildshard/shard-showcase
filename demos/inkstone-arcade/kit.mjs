import * as T from 'three';
import {batch,box,mat,mesh,rod,seed,extrude} from '../bracken-deck/kit.mjs';

const ash=['#84735b','#9b8569','#a7987a','#928469','#a18b6e'].map(c=>mat(c,.9));
const seam=mat('#4d483d',.97), cedar=mat('#78513c',.86), iron=mat('#414645',.67,.55), bronze=mat('#aa8050',.69,.40);
const glaze=['#416b64','#567869','#395e58','#719183','#ad9b70'].map(c=>mat(c,.53,.21));
const roof=['#654c3b','#72533f','#795843','#815c44','#68503b'].map(c=>mat(c,.82,.24));
const light=mat('#e5ad67',.49);light.emissive.set('#ffad57');light.emissiveIntensity=.30;
function segmentedArch(x,z,y,r,thick,depth,i,m){
 const start=i*Math.PI/15+.009,end=(i+1)*Math.PI/15-.009;
 const pts=[];
 for(let j=0;j<=3;j++){const a=start+(end-start)*j/3;pts.push([x+Math.cos(a)*(r+thick),y+Math.sin(a)*(r+thick)]);}
 for(let j=3;j>=0;j--){const a=start+(end-start)*j/3;pts.push([x+Math.cos(a)*r,y+Math.sin(a)*r]);}
 const o=extrude(new T.Group(),m,pts,depth,.012);o.position.z=z;return o;
}
export function arcade(){
 const g=new T.Group();g.name='WSC-MODULE-089 Inkstone arcade';
 for(const z of [-1.72,1.68]){
  for(let j=0;j<4;j++){
   const x=-6.9+j*4.6;
   box(g,ash[j%5],x,.126,z,.857,.252,.795);
   box(g,seam,x,1.428,z,.585,2.84,.557);
   for(let i=0;i<8;i++){
    const o=box(g,ash[(i+j+1)%5],x,.277+i*.322,z,.607,.299,.588);o.rotation.y=(seed(i*33+j)-.5)*.034;
   }
   box(g,ash[2],x,2.748,z,.76,.177,.685);
   box(g,glaze[j],x,2.528,z,.648,.117,.622);
  }
  for(let b=0;b<3;b++)for(let j=0;j<15;j++)g.add(segmentedArch(-4.6+b*4.6,z-.258,2.67,1.994,.30,.52,j,j===7?ash[2]:ash[(j+b)%5]));
  box(g,cedar,0,5.02,z,14.63,.22,.195);
  for(const h of [-1,1])rod(g,bronze,[-7.23,5.144,z+h*.12],[7.23,5.144,z+h*.12],.025,.025,12);
 }
 // Vary the height and overlap of individual standing-seam roof courses.
 for(const s of [-1,1]){
  const pitch=s*.35;
  for(let i=0;i<39;i++){
   const x=(i-19)*.388;
   box(g,roof[i%5],x,5.40,s*1.02,.401,.068,2.18).rotation.x=pitch;
   box(g,iron,x+.18,5.44,s*1.03,.023,.046,2.16).rotation.x=pitch;
  }
  box(g,cedar,0,5.09,s*2.02,15.34,.173,.223);
  for(let i=0;i<19;i++){
   const x=(i-9)*.784;
   box(g,cedar,x,5.256,s*1.28,.13,.127,1.31).rotation.x=pitch;
  }
  rod(g,bronze,[-7.62,5.114,s*2.15],[7.62,5.114,s*2.15],.062,.067,14);
 }
 box(g,bronze,0,5.819,0,15.41,.13,.36);
 for(const x of [-4.6,0,4.6]){
  rod(g,iron,[x,4.95,0],[x,4.11,0],.028,.022,9);
  for(const q of [[-.16,-.16],[-.16,.16],[.16,-.16],[.16,.16]])rod(g,bronze,[x+q[0],3.70,q[1]],[x+q[0]*.64,4.10,q[1]*.64],.024,.019,8);
  box(g,light,x,3.91,0,.263,.328,.263);
  box(g,bronze,x,3.71,0,.357,.072,.357);
  box(g,bronze,x,4.086,0,.276,.063,.276);
 }
 return batch(g);
}
function enamel(){
 const c=document.createElement('canvas');c.width=768;c.height=496;
 const p=c.getContext('2d');p.fillStyle='#3c685e';p.fillRect(0,0,768,496);
 p.strokeStyle='#d5b785';p.lineWidth=4;p.strokeRect(18,18,732,460);
 p.strokeStyle='#8eaa90';p.lineWidth=2;p.strokeRect(29,29,710,438);
 p.fillStyle='#ead5a6';p.textAlign='center';p.font='bold 49px Georgia';p.fillText('BRASSWICK',384,106);
 p.font='25px Georgia';p.fillText('S Q U A R E   D I R E C T O R Y',384,153);
 for(const [i,label] of ['01  MAIN STREET','02  TROPHY WALL','03  CONTRACTS'].entries()){
  const yy=225+74*i;p.fillStyle=i===1?'#617b67':'#31544f';p.fillRect(68,yy-39,632,56);
  p.fillStyle='#ebd4a0';p.font='bold 33px sans-serif';p.fillText(label,384,yy);
 }
 for(let i=0;i<1650;i++){
  p.globalAlpha=.04+seed(i*139)*.15;
  p.fillStyle=i%2?'#102d27':'#d2c8a4';p.fillRect(seed(i*39+13)*768,seed(i*73+9)*496,.41+seed(i)*2.12,.6);
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}
export function directory(){
 const g=new T.Group();g.name='WSC-PROP-145 Glazed civic directory';
 for(const x of [-.63,.63]){
  box(g,ash[2],x,.09,.045,.43,.18,.54);
  box(g,iron,x,.656,0,.083,1.12,.103);
  box(g,bronze,x,.27,0,.11,.09,.128);
 }
 const panel=new T.Group();panel.position.set(0,1.22,0);panel.rotation.x=-.27;g.add(panel);
 box(panel,iron,0,0,0,1.66,1.093,.122);
 box(panel,bronze,0,.014,.068,1.582,1.027,.042);
 mesh(panel,new T.PlaneGeometry(1.527,.973),new T.MeshStandardMaterial({map:enamel(),roughness:.60,metalness:.17}),0,.017,.092);
 for(const x of [-.778,.778])for(const y of [-.462,.493])rod(panel,bronze,[x,y,.091],[x,y,.108],.021,.021,10);
 return batch(g);
}
