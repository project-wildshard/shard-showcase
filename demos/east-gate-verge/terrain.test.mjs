import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Box3,Raycaster,Vector3} from 'three';
import {map,groundY,terrain,apron,verge} from './terrain.mjs';

test('The terrain datum in the 12.5 m road remains flat from plaza to outland',()=>{
  for(let z=map.depthFar;z<=map.depthNear;z+=1){
    for(const x of [-6.25,-5.8,0,5.8,6.25])assert.equal(Math.abs(groundY(x,z)),0);
  }
  assert.ok(groundY(27,-31)>2);
  assert.ok(groundY(-28,-74)>3);
});
test('Datum and apron reimport as walkable visual surfaces',()=>{
  const mesh=terrain(), flag=apron(), rc=new Raycaster();
  mesh.updateMatrixWorld(true);flag.updateMatrixWorld(true);
  const bounds=new Box3().setFromObject(mesh);
  assert.equal(bounds.min.z,map.depthFar);
  assert.equal(bounds.max.z,map.depthNear);
  for(const z of [-94,-46,-16,0,2,9,19,27])for(const x of [-5.3,0,5.3]){
    rc.set(new Vector3(x,10,z),new Vector3(0,-1,0));
    const hit=rc.intersectObjects([mesh,flag])[0];
    assert.ok(hit&&Math.abs(hit.point.y)<.027,JSON.stringify({x,z,y:hit?.point.y}));
  }
});
test('Raised verge triangles are completely outside the 12.5 m road datum',()=>{
 const v=verge(),p=v.geometry.attributes.position;
 let min=Infinity;
 for(let i=0;i<p.count;i++)min=Math.min(min,Math.abs(p.getX(i)));
 assert.ok(min>map.roadHalf+0.06,min);
});
