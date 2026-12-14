import assert from 'node:assert/strict';
import {regionalRelief} from './regional-relief.mjs';
import {noise,height,riverX,TILE,NEAR} from './world.mjs';
import {makeRegionFormations} from './region-formations.mjs';
for(let x=-300;x<=220;x+=13)for(let z=-490;z<=-180;z+=12)assert.equal(regionalRelief(x,z,44,noise),44);
const variants=[['red mesas',-1005,17770],['glacial uplift',-400,-16680],['karst wetland',205,2930]];
for(const [k,x,z] of variants)assert(Math.abs(regionalRelief(x,z,45,noise)-45)>15,k);
const groups={hoodoos:0,moraines:0,karst:0};
for(const [,x,z] of variants)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
 const a=makeRegionFormations(Math.floor(x/TILE)+i,Math.floor(z/TILE)+j,NEAR);if(!a)continue;
 for(const k of Object.keys(groups))groups[k]+=a[k];a.mesh.geometry.dispose();
}
assert(groups.hoodoos>1&&groups.moraines>1&&groups.karst>1);
console.log(JSON.stringify({regions:variants,groups,existingWayfarerTerrainUnchanged:true,arbitraryHeightFinite:Number.isFinite(height(riverX(100000),100000))}));
