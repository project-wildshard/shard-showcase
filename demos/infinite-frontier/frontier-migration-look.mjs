import * as T from 'three';
import {buildFrontierUngulate} from './brasswater-oryx.mjs';
import {createMigrationStates,tickMigrant} from './frontier-migration-field.mjs';
const shades=['#b3b9bf','#e5caa3','#8c9782','#bcaa97'];
const proportions=[[.96,1.03,1.07],[.92,.99,1.02],[1.17,.88,1.01],[1.02,.92,1.09]];
export function buildMigrationHerd(site){
 const root=new T.Group();root.name='Far-field wild herd';
 let state=createMigrationStates(site);
 const actors=site.members.map((e)=>{
  const a=buildFrontierUngulate(e.type,e.scale);
  a.mesh.name='Migrating frontier ungulate';
  a.mesh.material=a.mesh.material.clone();a.mesh.material.color.set(shades[e.tone]);
  const [x,y,z]=proportions[e.tone];a.mesh.scale.multiply(new T.Vector3(x,y,z));
  a.mesh.castShadow=false;root.add(a.mesh);return a;
 });
 function frame(t,dt,player,active){
  state=state.map(s=>tickMigrant(s,player,t,dt,active));
  state.forEach((q,k)=>actors[k].pose(q,t));
 }
 frame(0,0,{x:0,y:0,z:0},false);
 return {root,site,frame,status:()=>({id:site.id,kind:site.kind,animals:actors.length,bones:actors[0].bones.length,
   alert:state.filter(x=>x.alert).length,maxDisplacement:Math.max(...state.map(x=>x.displacement)),first:state[0]}),
  dispose(){for(const a of actors){a.mesh.material.dispose();a.mesh.skeleton.dispose();}}};
}
