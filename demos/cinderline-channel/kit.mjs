import * as T from 'three';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';

function enamel(){
 const c=document.createElement('canvas');c.width=680;c.height=420;const p=c.getContext('2d');
 p.fillStyle='#315452';p.fillRect(0,0,680,420);
 p.fillStyle='#263e3d';p.fillRect(19,19,642,382);
 p.strokeStyle='#b7a275';p.lineWidth=4;p.strokeRect(25,25,630,370);
 p.fillStyle='#dbbc84';p.textAlign='left';p.font='bold 29px sans-serif';p.fillText('HOVER PARK    /    W07',53,85);
 p.font='bold 55px sans-serif';p.fillText('LAUNCH CHANNEL',50,162);
 p.strokeStyle='#b4cebd';p.lineWidth=7;p.beginPath();p.moveTo(77,225);
 p.bezierCurveTo(107,277,159,317,242,323);p.lineTo(435,323);p.bezierCurveTo(529,317,563,267,607,225);p.stroke();
 p.strokeStyle='#6d8881';p.lineWidth=3;p.beginPath();p.moveTo(253,286);p.lineTo(425,286);p.stroke();
 p.fillStyle='#f1d095';p.font='bold 35px sans-serif';p.textAlign='center';p.fillText('45 m',340,261);
 p.font='22px sans-serif';p.fillText('OPPOSED LAUNCH WALLS',340,371);
 for(let i=0;i<1000;i++){p.globalAlpha=.03+seed(i*19)*.19;p.fillStyle=i%2?'#102121':'#dacf96';p.fillRect(seed(i*29+39)*680,seed(i*77+9)*420,seed(i*81+11)*2.87,.83);}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}

export function board(){
 const m=mat('#455650',.75,.38),brown=mat('#736d59',.78,.17),bronze=mat('#aa8253',.56,.45);
 const edge=mat('#655c49',.88),g=new T.Group();g.name='WSC-PROP-146 Hover channel board';
 for(const x of [-1.04,1.04]){
  box(g,edge,x,.083,0,.57,.166,.66);
  box(g,m,x,1.095,0,.104,2.04,.131);
  box(g,bronze,x,2.17,0,.151,.117,.175);
  rod(g,m,[x,.19,-.29],[x,1.28,0],.035,.032,8);
 }
 box(g,brown,0,1.538,0,2.20,1.34,.130);
 box(g,bronze,0,1.548,.073,2.112,1.262,.043);
 const face=mesh(g,new T.PlaneGeometry(2.041,1.193),new T.MeshStandardMaterial({map:enamel(),roughness:.60,metalness:.1}),0,1.55,.098);
 for(const x of [-1.002,1.002])for(const y of [.965,2.134])rod(g,m,[x,y,.095],[x,y,.119],.020,.019,8);
 return batch(g);
}
