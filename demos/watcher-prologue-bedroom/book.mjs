import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
/** Shared quest prop. The same exported asset is used in the bookstore and bedroom. */
export function createThresholdBook(materials){
 const g=new T.Group();g.name='Watcher | The unmarked book';
 const piece=(name,w,h,d,x,y,z,mat,rad=.002)=>{
  const m=new T.Mesh(new RoundedBoxGeometry(w,h,d,3,rad),mat);
  m.name=name;m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;
 };
 piece('Sewn signature page block',.177,.029,.243,.004,.016,0,materials.pages);
 piece('Back cloth and board',.191,.0048,.26,0,.003,0,materials.cloth);
 piece('Front cloth and board',.191,.0054,.26,0,.0328,0,materials.cloth);
 piece('Rounded reinforced spine',.016,.034,.256,-.087,.018,0,materials.spine,.006);
 for(let j=0;j<14;j++)piece('False deckle leaf edge',.00051,.00030,.232,.0925,.005+j*.0018,0,j%4?materials.pages:materials.spine,.0001);
 const seal=new T.Mesh(new T.TorusGeometry(.029,.0009,8,48),materials.brass);
 seal.name='Broken-circle seal';seal.rotation.x=-Math.PI/2;seal.position.set(.009,.036,0);g.add(seal);
 const slash=piece('Stamped diagonal',.079,.0008,.0018,.009,.036,0,materials.brass,.0002);slash.rotation.y=-.73;
 for(const z of [-.095,.095])piece('Subtle ruled gilt border',.135,.0008,.001,.005,.036,z,materials.brass,.0002);
 piece('Red silk bookmark',.009,.0012,.071,-.048,.008,.145,materials.ribbon,.0005).rotation.y=.13;
 g.userData={assetId:'watcher.prologue.threshold-book',interactable:true};
 return g;
}
