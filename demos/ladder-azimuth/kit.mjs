import * as T from 'three';
import {batch,box,mat,mesh,rod,extrude,seed} from '../bracken-deck/kit.mjs';
const shell=mat('#283739',.62,.55),black=mat('#152627',.77,.33),seal=mat('#465453',.83,.32),bronze=mat('#ac7742',.45,.66),rim=mat('#675a4b',.54,.71);
const chalk=mat('#e9c388',.74,.15),glass=new T.MeshStandardMaterial({color:'#ffcb7e',roughness:.34,emissive:'#ff9d53',emissiveIntensity:1.42});
const polygon=[[-.46,-.59],[.46,-.59],[.56,-.47],[.56,.46],[.42,.59],[-.42,.59],[-.56,.46],[-.56,-.47]];
function coat(g,sx,sy,z,depth,m,b=.014){
 const o=extrude(g,m,polygon.map(([x,y])=>[x*sx,y*sy]),depth,b);o.position.z=z;return o;
}
export function marker(){
 const g=new T.Group();g.name='WSC-PROP-118 Ladder Azimuth enamel route marker';
 coat(g,1,1,-.105,.077,shell,.021);
 coat(g,.94,.94,-.02,.023,bronze,.010);
 coat(g,.89,.89,.008,.009,black,.010);
 for(const x of [-.44,.44])for(const y of [-.455,.453]){
  rod(g,rim,[x,y,.016],[x,y,.051],.031,.031,8);
  rod(g,bronze,[x,y,.049],[x,y,.057],.014,.012,6);
 }
 for(const x of [-.455,.455]){box(g,seal,x,0,.026,.025,.54,.024);box(g,bronze,x,0,.041,.011,.47,.015);}
 return batch(g);
}
export function louver(){
 const g=new T.Group();g.name='WSC-MODULE-068 Shielded vault ledge light';
 const poly=[[-.58,-.073],[.58,-.073],[.68,-.025],[.64,.085],[.54,.133],[-.54,.133],[-.64,.085],[-.68,-.025]];
 const mount=extrude(g,shell,poly,.157,.016);mount.position.z=-.158;
 const inner=box(g,black,0,.025,.009,1.14,.143,.064);
 box(g,bronze,0,.103,.034,1.15,.023,.083);
 box(g,glass,0,.009,.046,.98,.054,.019);
 for(let i=0;i<12;i++){
  const x=(i-5.5)*.086;
  const fin=box(g,rim,x,.015,.055,.021,.076,.074);
  fin.rotation.x=-.37;
 }
 for(const x of [-.601,.601])rod(g,bronze,[x,.012,.018],[x,.012,.049],.025,.025,8);
 return batch(g);
}
export function enamel(number,label,arrows){
 const c=document.createElement('canvas');c.width=896;c.height=928;
 const d=c.getContext('2d');d.fillStyle='#24413f';d.fillRect(0,0,c.width,c.height);
 for(let i=0;i<6300;i++){
  const x=seed(i*11+4)*896,y=seed(i*53+12)*928;
  d.fillStyle=i%4===0?'rgba(10,18,18,.085)':'rgba(186,157,93,.065)';d.fillRect(x,y,1+seed(i+23)*4,1+seed(i*19)*2);
 }
 d.strokeStyle='#a07e51';d.lineWidth=3;d.strokeRect(24,23,848,878);
 d.textBaseline='middle';d.textAlign='center';d.fillStyle='#d6c9a0';d.font='36px sans-serif';
 d.fillText('TRAINING VAULT',448,106);
 d.font='900 262px sans-serif';d.fillStyle='#ecd49e';d.fillText(number,448,320);
 d.fillStyle='#c49463';d.fillRect(151,476,594,3);d.font='800 74px sans-serif';d.fillStyle='#e5d6ab';d.fillText(label,448,554);
 d.strokeStyle='#f2c686';d.lineWidth=23;d.lineJoin='round';
 for(let i=0;i<arrows;i++){
  const y=740+i*70-(arrows-1)*35;
  d.beginPath();d.moveTo(332,y+45);d.lineTo(448,y-49);d.lineTo(564,y+45);d.stroke();
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 return new T.Mesh(new T.PlaneGeometry(.829,.854),new T.MeshStandardMaterial({
   map:tex,color:'white',roughness:.77,emissiveMap:tex,emissive:'#9f8a60',emissiveIntensity:.17
 }));
}
