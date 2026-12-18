import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {choirSaddleWeld,choirSleeveEase,choirWristAxis} from './choir-saddle.mjs';

test('fabric remains restrained, cannot move the neckline and fades out before the hand',()=>{
 for(let i=0;i<48;i++)for(const phase of [-.20,-.12,-.038,.023,.042])for(const part of [0,1]){
  const angle=i/48*2*Math.PI,p=[.04*Math.sin(angle),phase,.04*Math.cos(angle)];
  assert.deepEqual(choirSleeveEase(p,[.2,.4,.4,0],0,1,part,1),[0,0,0]);
  assert.deepEqual(choirSleeveEase(p,[.99,.01,0,0],.052,1,part,1),[0,0,0]);
  assert.deepEqual(choirSleeveEase(p,[0,0,.28,.72],.090,1,part,1),[0,0,0]);
  const transformed=choirSleeveEase(p,[0,.61,.39,0],.09,1,part,1);
  assert(Math.hypot(...transformed)<.0054);assert.equal(transformed[1],0);
  const mirror=choirSleeveEase([-p[0],p[1],p[2]],[0,.61,.39,0],.09,1,part,-1);
  assert(Math.hypot(transformed[0]+mirror[0],transformed[2]-mirror[2])<.0012);
 }
 assert(choirSleeveEase([.046,.041,0],[.04,.92,.04,0],.051,1,0,1)[0]<0);
});

test('the fitted waistcoat and shoulder saddle share seam shading without moving their anchors',()=>{
 const C=12,R=7,N=(C+1)*(R+1);
 const setup=(isYoke)=>{
  const pos=[],nor=[];
  for(let k=0;k<=R;k++)for(let j=0;j<=C;j++){
   const a=j/C*2*Math.PI,x=.200*Math.sin(a),z=.107*Math.cos(a);
   pos.push(x,(isYoke?k:k-R)*.011,z);
   nor.push(.80*Math.sin(a),isYoke?.60:-.14,.80*Math.cos(a));
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  return new T.Mesh(g,new T.MeshBasicMaterial());
 };
 const a=setup(false),b=setup(true),get=(m,s)=>m.geometry.attributes[s].array;
 const origA=Array.from(get(a,'position')),origB=Array.from(get(b,'position'));
 const normalB=Float32Array.from(get(b,'normal'));
 const weld=choirSaddleWeld(a,b,C);weld();
 const v=new T.Vector3();
 for(let i=0;i<=C;i++){
  assert.deepEqual(a.geometry.attributes.normal.array.slice(3*(N-C-1+i),3*(N-C+i)),b.geometry.attributes.normal.array.slice(i*3,3*(i+1)));
  assert(Math.abs(v.fromBufferAttribute(b.geometry.attributes.normal,i).length()-1)<1e-6);
 }
 assert.deepEqual(Array.from(get(a,'position')),origA);
 assert.deepEqual(Array.from(get(b,'position')),origB);
 assert.deepEqual(get(b,'normal').slice(4*(C+1)*3),normalB.slice(4*(C+1)*3));
 const first=Float32Array.from(get(a,'normal'));
 get(b,'normal').set(normalB);weld();
 assert.deepEqual(get(a,'normal'),first,'same animated normal input will not accumulate a drift');
});

test('wrist cut measures forearm and hand rests in the same axial plane',()=>{
 const q=choirWristAxis(-.32,-.20,.011,[0,.012,.531,.457],1);
 const y=.012*(-.32+.237)+.531*(-.20)+.457*(.011-.213);
 assert(Math.abs(q-y)<1e-12);
 assert.equal(choirWristAxis(.045,.055,.17,[.94,.06,0,0],1),.055);
});
