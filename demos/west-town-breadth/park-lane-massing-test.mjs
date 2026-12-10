import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {drafter,frontWall,prism,surf} from './rebuilt-block.mjs';
import {cutRenderCorner,laneChamfer,buildMasonryReturn,buildWeaversGallery,fitGalleryFooting} from './park-lane-massing.mjs';
const lots=JSON.parse(readFileSync(new URL('../baseline/town-lots.json',import.meta.url)));
const clip=laneChamfer(lots[29]), demo=new T.BoxGeometry(2,2,2).translate(clip.X-.49,4,clip.Z+.49);
const result=cutRenderCorner(demo,clip.signed);
assert(result&&result.index===null&&result.attributes.uv.count===result.attributes.position.count);
let onCut=0;
for(let i=0;i<result.attributes.position.count;i++){
 const p=new T.Vector3().fromBufferAttribute(result.attributes.position,i),c=clip.signed(...p.toArray());
 assert(c>-.000011);
 if(c<.000011)onCut++;
 const n=new T.Vector3().fromBufferAttribute(result.attributes.normal,i);
 assert(Math.abs(n.length()-1)<.00001)
}
assert(onCut>5);result.dispose();
const l=lots[29],m=drafter(),mRoot=new T.Group();
const receipt=buildMasonryReturn({d:m,l,surf,floorY:()=>.07});
const triangles=m.attach(mRoot),bound=new T.Box3().setFromObject(mRoot,true);
assert(receipt.trimAtEave>1.4&&receipt.trimAtFoot<.4);
assert(bound.max.x<l.x1&&bound.min.z>l.z0&&bound.max.y<l.h+.05);
assert(bound.min.y>=0&&bound.max.z<l.z1);
const q=lots[27],w=q.z1-q.z0-.80,d=drafter(),g=new T.Group(),t=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(q.x1-.4,0,(q.z1+q.z0)*.5);
const receipt28=buildWeaversGallery({d,t,w,h:q.h,jointY:3.06,s:{id:28,oak:'#494940',wall:'#ae9b80',base:'#8e8272',trim:'#9b9380',door:'#575848',sets:[4.12,6.62]},frontWall,prism,surf});
const triangles28=d.attach(g),b=new T.Box3().setFromObject(g,true);
assert(b.max.x<q.x1&&b.min.z>q.z0&&b.max.z<q.z1);
assert(b.min.y>=3.059&&receipt28.eastGalleryWidth>9&&receipt28.depth>.8);
const topNormals=[];const grade=fitGalleryFooting({l:q,surf,floorY:()=>.07,d:{add:(_tag,g)=>{for(let i=0;i<6;i++){const n=g.index.getX(i);topNormals.push(g.attributes.normal.getY(n));}g.dispose();}}});
assert(grade.tiles>55&&grade.maxRaise<.024&&topNormals.every(y=>y>0));
console.log(JSON.stringify({clipVerticesOnPlane:onCut,lot30:{...receipt,originalFloorSamples:undefined,triangles,min:bound.min.toArray(),max:bound.max.toArray()},lot28:{...receipt28,triangles:triangles28,min:b.min.toArray(),max:b.max.toArray()},note:'Synthetic node geometry bounds; original floor verified in browser.'},null,2));
