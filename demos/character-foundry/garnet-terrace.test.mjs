import * as T from 'three';
import test from 'node:test';
import assert from 'node:assert/strict';
import {BODIES,CHARACTER_STYLES} from './appearance.mjs';
import {CATALOG,equip} from './catalog.mjs';
import {GARNET_TERRACE,fitGarnetTerrace} from './garnet-terrace.mjs';
import {terraceStride,strideTarget,uprightSupportHeight} from './gait.mjs';
import {hangPanel} from './panel-hang.mjs';
test('Garnet Terrace has a fitted base with distinct independently hanging front and back leaves',()=>{
 const s=CHARACTER_STYLES.IvaraTerrace;assert.equal(equip({},CATALOG.find(c=>c.id===s.ensemble)).robe,GARNET_TERRACE);
 assert.equal(s.face,CHARACTER_STYLES.Ivara.face);assert.notEqual(s.ensemble,CHARACTER_STYLES.Ivara.ensemble);
 const b=BODIES.Ivara,L=b.height/1.75,spine=new T.Group(),clothFrames=[],panels=[],wraps=[];
 const row=(y,x,z)=>[y*L,x,z,0,0];
 const legs=[-1,1].map(side=>{
  const upper=new T.Group(),lower=new T.Group();spine.add(upper);upper.add(lower);
  upper.position.x=side*b.hip*.48;lower.position.y=-.393*L;
  return {upper,lower,thigh:[row(-.397,.048,.049),row(.025,.083,.071)],shin:[row(-.394,.03,.032),row(.012,.050,.047)]};
 });
 const arms=[-1,1].map(()=>{const fore=new T.Group();spine.add(fore);return {fore,forearm:[row(-.22,.024,.028),row(.015,.042,.043)]};});
 const point=(a)=>1/Math.hypot(Math.sin(a)/.15,Math.cos(a)/.102);
 fitGarnetTerrace({spine,b,L,arms,legs,pattern:point,clothFrames},{
  surface(parent,mat,fn){
   const geo=new T.PlaneGeometry(1,1,8,8),pos=geo.attributes.position;
   for(let j=0;j<9;j++)for(let i=0;i<9;i++){
    const p=fn(i/8,j/8); assert(p.every(Number.isFinite));pos.setXYZ(j*9+i,...p);
   }
   geo.computeVertexNormals();const m=new T.Mesh(geo,mat);parent.add(m);panels.push(m);return m;
  },
  strip(p,m,pts){assert(pts.every(v=>v.every(Number.isFinite)));},
  ball(p,m,...vals){assert(vals.every(Number.isFinite));},
  fit(rows,x,z){return rows.map(([y,a,d,c,e])=>[y,a+x,d+z,c,e]);},
  follow(parent,side,rear,carry,rings,weighted){
   const wrap=new T.Group();wrap.position.copy(parent.position);parent.parent.add(wrap);
   wraps.push({side,rear,wrap});clothFrames.push(hangPanel(wrap,parent,L,side,rear,carry,rings,weighted));return wrap;
  }
 });
 assert.deepEqual(wraps.map(w=>[w.side,w.rear]),[[-1,false],[1,true]]);
 assert(panels.some(p=>p.name.includes('continuous trouser seat')));
 const getTip=()=>wraps.map(({wrap})=>wrap.children[0].geometry.attributes.position.getZ(79));
 const rest=getTip();legs[0].upper.rotation.x=.75;legs[1].upper.rotation.x=-.58;
 for(const fn of clothFrames)fn(5.1,true);
 const stride=getTip();
 for(const i of [0,1])assert(Math.abs(stride[i]-rest[i])>.007);
});

test('Terrace preview lifts transfer without losing a planted foot',()=>{
 const L=BODIES.Ivara.height/1.75,floor=.072;
 for(let i=0;i<64;i++){
  const phase=2*Math.PI*i/64;
  const targets=[0,1].map(j=>strideTarget(phase,j,L,floor,terraceStride));
  assert(targets.some(t=>t.stance&&t.y===floor));
  assert(uprightSupportHeight(phase,L,floor,1.071,.016,terraceStride)>floor+.845*L);
 }
});

test('the paired silk leaves share one opaque mipmapped copper thread map',async()=>{
 const {terraceEmbroidery}=await import('./terrace-embroidery.mjs');
 const a=terraceEmbroidery(),{data,width,height}=a.image;
 assert.equal(a,terraceEmbroidery());assert(a.generateMipmaps);assert.equal(a.minFilter,T.LinearMipmapLinearFilter);
 assert.equal(data.length,width*height*4);assert(data.every((x,i)=>i%4!==3||x===255));
 const glint=(y0,y1)=>data.filter((v,i)=>i%4===0&&i>=4*width*y0&&i<4*width*y1&&v>180).length;
 assert.equal(glint(0,height*.69),0);assert(glint(height*.75,height)>80);
});
