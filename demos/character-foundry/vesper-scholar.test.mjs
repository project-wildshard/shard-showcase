import {test} from 'node:test';
import assert from 'node:assert/strict';
import {carveVesper} from './vesper-scholar.mjs';
import {BODIES,CHARACTER_STYLES,FACES,HAIR} from './appearance.mjs';
test('scholar shape is its own rig-compatible adult preset',()=>{
 assert.equal(CHARACTER_STYLES.Vesper.face,'Aster');
 assert(HAIR.includes(CHARACTER_STYLES.Vesper.hair)&&FACES.Aster);
 assert.notEqual(BODIES.Vesper.height,BODIES.Mira.height);
 assert(BODIES.Vesper.hip>BODIES.Mira.hip&&BODIES.Vesper.shoulder<BODIES.Sera.shoulder);
});
test('Aster morphs anatomy but leaves the editable rig neck boundary unchanged',()=>{
 const stored=(x,y,z)=>{const p=[x,y,z];carveVesper(p,0,x,y,z);return p;};
 const cheek=stored(.048,-.018,.09),jaw=stored(.060,-.064,.085);
 assert(cheek[1]>-.015&&cheek[2]>.091);
 assert(jaw[0]<.059);
 const neck=stored(0,-.132,0);assert.deepEqual(neck,[0,-.132,0]);
});
import {meridianFlesh} from './vesper-scholar.mjs';
test('Meridian facial reconstruction preserves cut depth, spares the neck, and remains finite across the full contour',()=>{
 const sample=(x,y,z,under=0)=>{const p=[x,y,z];carveVesper(p,0,x,y,z);meridianFlesh(p,0,x,y,z,under);return p;};
 for(const x of [-.066,-.023,0,.047,.070])for(const y of [-.12,-.08,-.046,.012,.063])assert(sample(x,y,.087).every(Number.isFinite));
 assert.deepEqual(sample(0,-.118,0),[0,-.118,0]);
 const surface=sample(.009,-.047,.090),inside=sample(.009,-.047,.090,-.004);
 assert(inside[2]<surface[2]-.002);
});
import * as T from 'three';
import {fitMeridianGroom} from './vesper-scholar.mjs';
test('Inkfall builds finite groom roots and a separate longer drape with a wrapped low gather',()=>{
 const cap=new T.BufferGeometry(),p=[],n=[];
 for(let j=0;j<=40;j++)for(let i=0;i<=64;i++){
  const a=2*Math.PI*i/64,e=(.08+1.485*j/40),x=Math.sin(a)*Math.cos(e),y=Math.sin(e),z=Math.cos(a)*Math.cos(e);
  p.push(.074*x,.037+.073*y,.076*z); n.push(x,y,z);
 }
 cap.setAttribute('position',new T.Float32BufferAttribute(p,3));cap.setAttribute('normal',new T.Float32BufferAttribute(n,3));
 const g0=new T.Group(),g1=new T.Group(),base=new T.MeshStandardMaterial({color:0x312832});
 fitMeridianGroom(g0,base,cap,()=>0);fitMeridianGroom(g1,base,cap,()=>0,true);
 const drape=g1.children[0],current=g0.children[0];drape.geometry.computeBoundingBox();current.geometry.computeBoundingBox();
 assert(drape.geometry.attributes.position.array.every(Number.isFinite));
 assert(drape.geometry.boundingBox.min.y<current.geometry.boundingBox.min.y-.03);
 assert.equal(g1.children.filter(o=>o.geometry?.type==='TubeGeometry').length,3);
});
