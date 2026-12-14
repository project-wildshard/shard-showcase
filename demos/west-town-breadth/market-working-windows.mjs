import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const R=(i,j)=>{const n=Math.sin(i*95.421+j*31.63+9.137)*43819.8;return n-Math.floor(n);};
const patterns=[
 [[0,0],[.58,0],[.74,.12],[.81,.28],[.78,.52],[.66,.63],[.50,.76],[.46,.81],[.47,.91],[.41,.96],[.34,.96],[.34,.90],[.36,.80],[.43,.71],[.57,.60],[.66,.49],[.65,.25],[.50,.12],[0,.12]],
 [[0,0],[.56,0],[.64,.15],[.61,.57],[.68,.75],[.73,.88],[.64,.951],[.52,.951],[.51,.89],[.52,.76],[.45,.58],[.44,.27],[.39,.107],[0,.107]],
 [[0,0],[.39,.0],[.58,.115],[.67,.29],[.67,.67],[.61,.83],[.63,.93],[.52,.95],[.44,.92],[.44,.76],[.52,.67],[.50,.28],[.37,.10],[0,.10]],
];
function layer(surface,rough,metal,emissive=null){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:rough,metalness:metal});
 if(emissive){m.emissive=C(emissive);m.emissiveIntensity=.70;}
 const all=[];
 function add(source,col){
  const a=new Float32Array(source.attributes.position.count*3);
  for(let i=0;i<a.length;i+=3)a.set(col.toArray(),i);
  source.setAttribute('color',new T.Float32BufferAttribute(a,3));source.deleteAttribute('uv');all.push(source.index?source.toNonIndexed():source);
 }
 return {m,add,get:()=>{const o=new T.Mesh(mergeGeometries(all),m);o.name=surface;o.receiveShadow=true;return o;}};
}
export function buildMarketWorkingWindows(scene,base){
 const source=scene.getObjectByName('West market signature roofs');
 if(!source?.isGroup)throw Error('Existing West Market shop shells are not staged');
 const names=['Tinker Rook revised shop shell','Weapons shop revised shop shell'];
 const world=names.map(n=>source.getObjectByName(n));if(world.some(a=>!a?.isGroup))throw Error('Missing original shop exterior geometry');
 scene.updateMatrixWorld(true);
 const wood=layer('Window backs and shelves in cedar and lime plaster',.91,0);
 const objects=layer('Working window displays · turned crockery, coils and labelled stock',.82,.06);
 const light=layer('Warm window-light panes, unlit by day',.54,.19,'#a35e2a');
 const copper=C('#9b7252'),terra=C('#a96549'),moss=C('#798477'),matte=C('#8e8f64'),bone=C('#c3a87a');
 const root=new T.Group();root.name='Main Street shop-window scene · contrasting working displays';
 function box(g,c,x,y,z,w,h,d){g.add(new T.BoxGeometry(w,h,d).translate(x,y,z),c);}
 const cov=[],refs=[];let clay=0,serving=0,lamps=0;
 for(const [side,donor] of world.entries()){
  const bounds=new T.Box3().setFromObject(donor,true),sign=side===0?-1:1;
  const wall0=sign===-1?bounds.max.z:bounds.min.z;
  if(Math.abs(wall0)<5.92||Math.abs(wall0)>6.19||Math.abs((bounds.min.x+bounds.max.x)*.5+64.5)>.20)throw Error('Measured market display line changed');
  const outline=donor.children.filter(o=>o.isMesh).map(o=>[o,o.geometry]);refs.push(...outline);
  const z=sign*5.98;
  for(let i=0;i<4;i++){
   const x=-64.5+(i-1.5)*2.12;
   // The outward-most prop is less than 0.31 m past the existing window.
   // Original mullions, sign, clearance and shop door all remain.
   box(wood,C(side===0?'#795538':'#715942'),x,1.64,sign*6.091,1.838,1.443,.045);
   for(const band of [.95,1.47,2.01]){
    box(wood,C('#63513e').multiplyScalar(.85+.23*R(i,band)),x,band,z,1.86,.041,.211);
    box(wood,C('#8c7253').multiplyScalar(.87+.21*R(i,band+6)),x,band+.009,z-sign*.109,1.867,.054,.042);
   }
   const lx=x+(i%2?-.66:.67),ly=2.18;
   box(light,C('#d4ac75'),lx,ly,z+.02*sign,.135,.244,.109);
   for(const yy of [ly-.126,ly+.126])box(objects,C('#81735c'),lx,yy,z+sign*.02,.164,.030,.135);
   box(objects,C('#635748'),lx,2.335,z+sign*.022,.018,.103,.025);lamps++;
   for(let j=0;j<3;j++){
    const ox=x-.59+j*.54+.075*(R(i,j)-.5);
    if(side===0&&j!==2||side===1&&j===1){
     const h=.19+.15*R(i,j+9),radius=.12+.052*R(j,i+1),species=(i+j+side)%patterns.length;
     const outline=patterns[species].map(q=>new T.Vector2(q[0]*radius,q[1]*h));
     const p=new T.LatheGeometry(outline,18).translate(ox,.977,z-sign*.027);
     const col=[moss,terra,bone,matte][(i+j+side)%4].clone().multiplyScalar(.87+.23*R(j,side+i));objects.add(p,col);
     objects.add(new T.TorusGeometry(radius*.47,.008,5,15).rotateX(Math.PI/2).translate(ox,.978+h*.88,z-sign*.027),col.clone().multiplyScalar(.74));
     clay++;
    }else{
     const d=.11+.05*R(i,j+17);
     const center=V(ox,1.50,z-sign*.037);
     const rings=side===0?2:3;
     for(let k=0;k<rings;k++)objects.add(new T.TorusGeometry(d-k*.022,.013,6,20).translate(center.x,center.y+.10,center.z+sign*k*.016),copper.clone().lerp(bone,k*.14));
     serving++;
    }
    if(j!==2||i%2===0){
     const x0=x-.60+j*.48,l=.19+.07*R(i,j+113),t=.087+.032*R(j,i+2);
     box(objects,C('#89775d').lerp(bone,R(i,j)*.39),x0,2.04+t*.5,z+sign*.017,l,t,.137);
     box(objects,C('#b1a078'),x0,2.05+t*.50,z-sign*.054,.087,.037,.016);
    }
   }
   cov.push([x,z]);
  }
 }
 const under=new T.PointLight('#ffcd87',5.05,7,2),second=under.clone();
 under.position.set(-65.44,2.11,-5.31);second.position.set(-62.38,2.09,5.19);
 const g1=wood.get(),g2=objects.get(),g3=light.get();
 root.add(g1,g2,g3,under,second);
 const a=new T.Box3().setFromObject(root,true);
 if(a.min.x< -69.0||a.max.x> -60.0||a.max.z>6.18||a.min.z<-6.18)throw Error('Market display escapes its exact wall');
 scene.add(root);
 const toggle=on=>{if(refs.some(([o,g])=>o.geometry!==g))throw Error('Original shop meshes changed');root.visible=!!on;};
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,originalShopFrontsAndSignsKept:true,originalNativeStreetUnchanged:true,pairedWorkingShopfronts:2,windowBays:cov.length,ceramicVessels:clay,turnedStockDisplays:serving,warmDisplayLights:lamps,emittingLocalPatches:2,addedColliders:0,drawBatches:3}};
}
