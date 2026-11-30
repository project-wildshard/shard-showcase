import * as T from 'three';
import {batch,box,mat,seed} from './kit.mjs';
import {makeFountain} from '../brasswick-plaza/fountain.mjs';

// Local X is original map X plus 64. The plan gives the plaza and monument
// centres; furnishing and fountain offset are editorial, not gameplay data.
export const plan=Object.freeze({
  street:[-128,-56], plaza:[-56,-16,-20,20], monument:[-34,0],
  fountain:[-41.4,-8.2], route:[[-67,0],[-57,0],[-49,1.05],[-42,2.35]]
});
export function positionAt(t,pts=plan.route){
  const ds=pts.slice(1).map(([x,z],i)=>Math.hypot(x-pts[i][0],z-pts[i][1]));
  const length=ds.reduce((a,b)=>a+b,0);
  let d=Math.max(0,Math.min(t,1))*length;
  for(let i=0;i<ds.length;i++){
    if(d<=ds[i]||i===ds.length-1){
      const f=d/ds[i];
      return {x:T.MathUtils.lerp(pts[i][0],pts[i+1][0],f)+64,z:T.MathUtils.lerp(pts[i][1],pts[i+1][1],f),length,dx:(pts[i+1][0]-pts[i][0])/ds[i],dz:(pts[i+1][1]-pts[i][1])/ds[i]};
    }
    d-=ds[i];
  }
}
const border=mat('#776855',.94), lime=mat('#9c967e',.90), copper=mat('#926342',.69,.48), ink=mat('#475954',.84,.25);
export function marketInlay(){
  const g=new T.Group();g.name='WSC-MODULE-049 Market threshold';
  box(g,border,0,-.095,0,1.56,.19,1.07);
  for(const x of [-.57,.57])box(g,lime,x,.005,0,.323,.010,1.02);
  for(const z of [-.48,.48])box(g,copper,0,.009,z,.72,.012,.041);
  box(g,ink,0,.005,0,.70,.010,.884);
  for(const side of [-1,1])for(let j=0;j<3;j++){
    const blade=box(g,copper,side*.116,.014,-.254+j*.244,.278,.012,.047);
    blade.rotation.y=side*.62;
  }
  return batch(g);
}
export async function buildWest({scene,floor,tile,pavers,stone,loader,placeAligned,instance,house,tree,east=false,commons=false}){
  // One labelled road surface, cropped at the original plaza edge. Existing
  // shopfront origins are untouched. Inset pavers leave a shallow mortar line.
  const block=(xmin,xmax,zmin,zmax,level,step)=>{
    for(let x=xmin+step*.5,i=0;x<xmax;x+=step,i++){
      for(let z=zmin+step*.5,j=0;z<zmax;z+=step,j++){
        const nx=Math.min(step,xmax+step*.5-x),nz=Math.min(step,zmax+step*.5-z);
        if(nx<.06||nz<.06)continue;
        tile(floor,pavers[Math.floor(seed(i*121+j*71)*8)],x-(step-nx)/2,level-.051,z-(step-nz)/2,nx-.024,.098,nz-.024);
      }
    }
  };
  tile(floor,stone,-28,-.143,0,72,.30,12);
  tile(floor,stone,28,-.143,0,40,.30,40);
  // Build an art backdrop only: no invented connection to another gate.
  if(!east){
    tile(floor,stone,57,-.153,0,18,.30,53);
    block(48,54,-10,10,.065,1.35);
  }
  block(-64,8,-6,6,.065,1.0);
  block(8,48,-20,20,.065,1.28);
  if(commons){
    tile(floor,stone,28,-.190,0,53,.30,61);
    for(const side of [-1,1]){
      for(let i=0;i<22;i++)for(let j=0;j<4;j++){
        const x=8.95+i*1.90,z=side*(20.6+j*1.29);
        tile(floor,pavers[(i*3+j*5)%8],x,-.067,z,1.84,.036,1.24);
      }
    }
  }
  for(const side of [-1,1]){
    tile(floor,lime,-28,.027,side*5.68,72,.067,.38);
    tile(floor,lime,28,.027,side*19.64,39.6,.067,.51);
    tile(floor,border,28,.023,side*8.40,39.5,.070,.19);
    tile(floor,border,27.4,.023,side*11.04,24,.070,.10);
  }
  const model=name=>loader.loadAsync('../../public/assets/wildshard-art/'+name+'.glb').then(x=>x.scene);
  const [obelisk,basin,lamps,awning]=await Promise.all([
    model('wsc-arch-004-obelisk'),model('wsc-prop-018-basin'),model('wsc-prop-004-lantern-post'),model('market-awning-stall')
  ]);
  const ob=placeAligned(obelisk,30,.065,0,0);
  const b=placeAligned(basin,22.6,.065,-8.2,0);
  // Replace only the existing static water with the tracked v404 animated donor.
  let hidden=0;
  b.traverse(o=>{if(o.isMesh&&/water/i.test(o.material?.name??'')){o.visible=false;hidden++;}});
  if(hidden!==1)throw Error('Expected one existing basin water mesh; got '+hidden);
  const f=makeFountain();f.group.position.set(22.6,.065,-8.2);f.setTime(2.4);scene.add(f.group);
  const obBox=new T.Box3().setFromObject(ob,true), height=obBox.max.y-obBox.min.y;
  instance(lamps,[[-42,.065,-4.96,0],[-27,.065,4.96,0],[-10.6,.065,-4.96,0],[6.1,.065,4.96,0],[12.7,.065,-7.98,0],[12.7,.065,7.98,0],[commons?43.9:37,.065,commons?-11.2:-11.8,0],[37,.065,11.8,0]]);
  instance(house,[-53,-40,-30,14,28,43].flatMap(x=>[-1,1].map(s=>[x,x>8?.065:.057,s*(x>8?24:10.1),s<0?0:Math.PI,x>8?1.10:1])).concat(east?[[49,.065,-16,-Math.PI/2,1.14],[49,.065,16,-Math.PI/2,1.14]]:[
    [54,.065,-15,-Math.PI/2,1.16],[56,.065,-4,-Math.PI/2,1.27],
    [52,.065,12,-Math.PI/2,1.12],[63,.065,16,-Math.PI/2,1.23]
  ]));
  instance(tree,[[13.8,.065,16,.17,1.04],[22,.065,17.7,.4,1.2],[38,.065,16,1.1,1.15],[commons?43.6:38,.065,commons?-14.9:-17,2,1.17],[17,.065,-17,1.67,.97],[47,.065,-12.5,.6,1.13],[44,.065,6,1.06,1.15],
    ...(east?[[49,.065,-13,.56,.94],[51,.065,13,.28,1.26]]:[[48,.065,-3,.56,.94],[59,.065,5,.28,1.26],[59,.065,-22,.4,1.42],[63,.065,23,1.55,1.35]])]);
  const backdrop = new T.Group();
  for(const side of [-1,1]){
    for(let i=0;i<7;i++){
      const z=side*(6.4+i*1.77);
      tile(backdrop,i%4===0?border:lime,47.52,.33,z,.59,.63,1.75);
      tile(backdrop,border,47.52,.686,z,.76,.086,1.74);
    }
  }
  scene.add(batch(backdrop));
  const obstacles=[ob,b];
  for(const [x,z,yaw] of (commons?[[40,7,.13],[40,-7,2.87],[16,-7,2.6]]:[[17,12.35,-.45],[26.4,14.12,3.06],[35,12.0,2.70]]))
    obstacles.push(placeAligned(awning,x,.065,z,yaw));
  instance(marketInlay(),Array.from({length:7},(_,i)=>[8.07,-.134,-4.59+i*1.53,Math.PI/2]),false);
  return {height,obstacles,hidden,renderWater:t=>f.setTime(t)};
}
