import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {addOrinGroom,orinRootLine,orinGrowth} from './orin-groom.mjs';

test('temporal anchors, hair height, and nape remain anatomically distinct and continuous',()=>{
 assert(orinRootLine(.775)>orinRootLine(0));
 assert(orinRootLine(1.19)<orinRootLine(.775));
 assert(orinRootLine(Math.PI)<orinRootLine(1.60)-.25);
 for(let i=0;i<=720;i++){
  const a=i/360*Math.PI;
  assert(Math.abs(orinRootLine(a)-orinRootLine(a+.004))<.009);
  assert(Math.abs(orinRootLine(a)-orinRootLine(a+2*Math.PI))<1e-12);
  assert(orinGrowth(a,0)<.001);
  for(let j=0;j<=30;j++){
   const h=orinGrowth(a,j/30);
   assert(h>.0002&&h<.027);
  }
 }
});

test('groom roots attach to native ray depths, wraps cleanly, and owns only two render meshes',()=>{
 const p=new T.Group(),radius=.087,skull=new T.Mesh(new T.SphereGeometry(radius,64,48),new T.MeshBasicMaterial());
 skull.position.set(0,.044,-.011);skull.updateMatrixWorld();
 const draw=addOrinGroom(p,skull,new T.MeshStandardMaterial({color:0x393333}),'test-head');
 assert.equal(draw.missing,0);
 assert.deepEqual(p.children,[draw.skin,draw.crown]);
 const P=draw.skin.geometry.attributes.position,N=draw.skin.geometry.attributes.normal,root=draw.skin.geometry.attributes.rootLift;
 const v=new T.Vector3();for(let i=0;i<P.count;i++){
  assert(Math.abs(v.fromBufferAttribute(P,i).sub(skull.position).length()-(radius+root.getX(i)))<.0003);
  assert(Number.isFinite(v.fromBufferAttribute(N,i).lengthSq()));
 }
 const columns=112,width=columns+1;
 for(let j=0;j<P.count/width;j++){
  for(const data of [P,N]){
   const a=new T.Vector3().fromBufferAttribute(data,j*width),b=v.fromBufferAttribute(data,j*width+columns);
   assert(a.distanceTo(b)<1e-6);
  }
 }
 const repeated=addOrinGroom(new T.Group(),skull,new T.MeshStandardMaterial({color:0xa78660}),'test-head');
 assert.notEqual(repeated.skin.geometry,draw.skin.geometry);
 assert.notEqual(repeated.skin.material.color.getHex(),draw.skin.material.color.getHex());
 assert.equal(repeated.skin.geometry.attributes.rootLift.count,draw.skin.geometry.attributes.rootLift.count);
});

test('hairline has a distinct off-center frontal peak and rooted preauricular taper',()=>{
 assert(orinRootLine(.60)-orinRootLine(-.14)>.110);
 for(const sign of [-1,1]){
  const a=sign*1.41;
  const depth=orinRootLine(a);
  assert(depth>-.24 && depth<-.165,'temple is lifted but remains rooted before the ear');
  assert(orinRootLine(sign*1.85)-depth>.095);
  assert(Math.abs(orinRootLine(a-.06)+orinRootLine(a+.06)-2*depth)<.035);
 }
});
