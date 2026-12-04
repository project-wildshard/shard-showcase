import * as T from 'three';
import {batch,pipe,rod} from '../rook-parade/kit.mjs';

export function serviceLamp(){
 const group=new T.Group(),ironwork=new T.Group();
 const iron=new T.MeshStandardMaterial({color:'#323831',roughness:.61,metalness:.7});
 const brass=new T.MeshStandardMaterial({color:'#95643e',roughness:.55,metalness:.67});
 const amber=new T.MeshStandardMaterial({color:'#e2bc6a',emissive:'#f1a047',emissiveIntensity:.83,roughness:.42,metalness:.06});
 const z=-5.45,x=-3.695,y=2.234;
 pipe(ironwork,iron,[[x,y+.254,-5.747],[x,y+.254,-5.634],[x,y+.274,-5.552],[x,y+.268,z],[x,y+.234,z]],.0146,20);
 const cap=(z0,y0,a,b,h,mat,n=8)=>{
  const g=new T.CylinderGeometry(a,b,h,n);
  const m=new T.Mesh(g,mat);m.position.set(x,y0,z0);ironwork.add(m);
 };
 for(const yy of [y+.205,y+.307]){
  const m=new T.Mesh(new T.BoxGeometry(.086,.060,.019),iron);m.position.set(x,yy,-5.751);ironwork.add(m);
 }
 cap(z,y+.215,.044,.085,.049,iron);
 cap(z,y+.174,.084,.131,.038,brass);
 cap(z,y+.151,.133,.117,.019,iron);
 cap(z,y-.131,.080,.088,.017,brass);
 cap(z,y-.153,.083,.042,.033,iron);
 cap(z,y-.177,.023,.030,.021,brass);
 for(let k=0;k<8;k++){
  const q=k*Math.PI/4,c=Math.cos(q),s=Math.sin(q);
  rod(ironwork,iron,[x+.123*c,y+.149,z+.123*s],[x+.081*c,y-.136,z+.081*s],.007,.006,8);
 }
 // An inner opaque bulb and a thin translucent case: no halo sprite.
 const glass=new T.MeshPhysicalMaterial({color:'#b7a061',roughness:.22,metalness:.06,transmission:0,opacity:.27,transparent:true,depthWrite:false,side:T.FrontSide});
 const shield=new T.Mesh(new T.CylinderGeometry(.114,.077,.268,8,1,true),glass);shield.position.set(x,y+.008,z);group.add(shield);
 const flame=new T.Mesh(new T.SphereGeometry(.040,12,8),amber);
 flame.scale.set(.74,1.88,.74);flame.position.set(x,y-.012,z);group.add(flame);
 group.add(batch(ironwork));
 const light=new T.PointLight('#ffb368',5.1,3.6,2);light.position.set(x,y-.014,z+.076);group.add(light);
 const fill=new T.SpotLight('#ffc68c',5.7,3.7,Math.PI*.24,.63,2);
 fill.position.set(x,y+.02,z+.035);fill.target.position.set(-3.22,.64,-4.91);
 group.add(fill.target,fill);group.name='Rook municipal light above the washstand';
 return {root:group,bulb:amber,light,fill};
}

export function applyBlueHour({scene,sky,sun}){
 scene.fog.color.set('#6f7f91');
 sun.intensity*=.67;
 for(const q of scene.children){
  if(q.isHemisphereLight){q.color.set('#a3bbdc');q.groundColor.set('#626a69');q.intensity=.55;}
 }
 const localLights=[];
 scene.traverse(o=>{
  if(!o.isPointLight)return;
  const p=o.getWorldPosition(new T.Vector3());
  if(p.z< -4.4&&p.x> -2.1&&p.x<1.7){o.intensity*=.54;localLights.push(p.toArray());}
 });
 if(sky?.material.uniforms){
  sky.material.uniforms.horizon.value.set('#918e9f');
  sky.material.uniforms.zenith.value.set('#394d72');
 }
 return localLights.length;
}
