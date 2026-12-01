import * as T from 'three';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
const iron=mat('#424c50',.65,.66),patina=mat('#5c7976',.62,.52),aged=mat('#8d664c',.57,.62),copper=mat('#b5835d',.53,.66);
export const lip=4.348;
export function chain() {
 const g=new T.Group();g.name='WSC-PROP-122 Copper cup rain chain';
 box(g,iron,0,lip+.061,-.065,.28,.14,.265);
 for(const x of [-.084,.084])mesh(g,new T.SphereGeometry(.023,8,6),copper,x,lip+.125,.01);
 for(let i=0;i<13;i++){
  const y=lip-.20-i*.308;
  const seg=mesh(g,new T.TorusGeometry(.036,.011,5,12),i%3?iron:aged,0,y+.108,0);
  seg.scale.y=1.84;seg.rotation.y=i%2?Math.PI/2:0;
  const cup=mesh(g,new T.CylinderGeometry(.084,.037,.106,13,1,true),i%3?aged:patina,0,y-.03,0);
  cup.material=cup.material.clone();
  cup.material.side=T.DoubleSide;
  const top=mesh(g,new T.TorusGeometry(.083,.009,6,13),copper,0,y+.025,0);top.rotateX(Math.PI/2);
  const bottom=mesh(g,new T.TorusGeometry(.039,.006,5,11),iron,0,y-.079,0);bottom.rotateX(Math.PI/2);
  rod(g,iron,[0,y-.15,0],[0,y-.063,0],.011,.011,7);
 }
 return batch(g);
}
