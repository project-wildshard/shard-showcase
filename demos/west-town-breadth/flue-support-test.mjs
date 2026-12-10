import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {roof,drafter} from './rebuilt-block.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const setup=[[27,.13,2.56],[28,.27,2.92],[29,0,1.91],[30,.21,2.76],[32,.23,2.46],[33,0,2.13],[35,.11,2.39],[39,.24,3.32]];
const down=new T.Vector3(0,-1,0),source=new T.Vector3(),ray=new T.Raycaster();
const results=[];
for(const [id,hips,roofH] of setup){
 const l=lots[id-1],s={id,hips,roofH,wall:'#858575',roof:'#726555',oak:'#43392f',base:'#a79680'};
 const d=drafter(),g=new T.Group(),out=roof(d,s,l.h,l.x1-l.x0-.80,l.z1-l.z0-.80,new T.Matrix4());
 d.attach(g);g.updateMatrixWorld(true);
 const m=g.children.find(m=>m.name==='Rebuilt block tile');if(!m)throw Error('Missing actual roof tiles');
 const [cx,seat,cz]=out.seat,contacts=[];
 for(const x of [-.46,0,.46])for(const z of [-.382,0,.382]){
  ray.set(source.set(cx+x,l.h+roofH+2,cz+z),down);ray.far=8;
  const hit=ray.intersectObject(m,false)[0];
  if(!hit||hit.point.y-seat<.10)throw Error('Visible roof misses chimney '+id+': '+[x,z,seat,hit?.point?.y]);
  contacts.push(hit.point.y-seat);
 }
 results.push({id,tileRays:contacts.length,minSeatDepth:Number(Math.min(...contacts).toFixed(4)),priorGap:Number(out.priorUnseatedGap.toFixed(4))});
}
console.log(JSON.stringify(results,null,2));
