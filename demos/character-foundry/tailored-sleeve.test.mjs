import {articulatedSleeveFold} from './tailored-sleeve.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {crownSlope,elbowFold,sleeveCuffPlan,sleevePanels,sewnSleeveOwnsVertex} from './tailored-sleeve.mjs';
test('elbow compression builds localized cloth folds while cuffs stay anchored',()=>{
 const f=(t,a,b)=>Math.abs(elbowFold(t,a,b));
 assert(f(.53,0,.3)>f(.53,0,.05));
 assert(f(.53,0,.3)>.001);
 assert(f(.53,Math.PI,.3)<1e-9);
 assert(f(.04,0,.3)<1e-7&&f(.98,0,.3)<1e-7);
});

test('only the verified full-liner gauntlet owns the Whitepass wrist seam',()=>{
 assert.deepEqual(sleeveCuffPlan('ironward-gloves-1'),{rings:25,ownsWrist:true});
 assert.deepEqual(sleeveCuffPlan('sun-exile-gloves-1'),{rings:34,ownsWrist:false});
 assert.deepEqual(sleeveCuffPlan(),{rings:34,ownsWrist:false});
});

test('sewn sleeve follows different forearm sizes without moving either cuff anchor',()=>{
 const narrow={bicep:[[-.246,.025,.033,0,0],[.043,.025,.029,0,0]],forearm:[[-.226,.022,.025,0,0],[.013,.036,.036,0,0]]};
 const broad={...narrow,forearm:[[-.226,.030,.032,0,0],[.013,.046,.046,0,0]]};
 const fit=(arm,t)=>sleevePanels(t,{arm:.065},1,arm);
 assert.equal(fit(narrow,0).yu,fit(broad,0).yu);
 assert.equal(fit(narrow,1).yd,fit(broad,1).yd);
 assert(fit(broad,.85).lx>fit(narrow,.85).lx+.006);
 assert.equal(fit(narrow,0).weight,0);
 assert.equal(fit(broad,1).weight,1);
});

test('whitepass sleeve only owns the enclosed upper arm and forearm, not skin at the hand or shoulder blend',()=>{
 assert(sewnSleeveOwnsVertex([0,.54,.46,0],-.122,1));
 assert(!sewnSleeveOwnsVertex([.16,.79,.05,0],.10,1));
 assert(!sewnSleeveOwnsVertex([0,.01,.92,.07],-.206,1));
 assert(!sewnSleeveOwnsVertex([0,0,.18,.82],-.168,1));
});

test('the Moon close cut removes shoulder bulk without shortening the sleeve or narrowing the wrist',()=>{
 const arm={bicep:[[-.246,.031,.033,0,0],[.043,.033,.034,0,0]],forearm:[[-.226,.022,.025,0,0],[.013,.036,.036,0,0]]};
 const fit=(t,close)=>sleevePanels(t,{arm:.058},1,arm,close);
 assert(fit(.07,true).ux<fit(.07,false).ux-.005);
 assert(fit(.11,true).uz>.025);
 assert.equal(fit(.95,true).yd,fit(.95,false).yd);
 assert.equal(fit(.95,true).lx,fit(.95,false).lx);
 assert.equal(fit(.52,true).weight,fit(.52,false).weight);
});

test('close sleeve crown slopes down over outer deltoid without changing elbow or standard cuts',()=>{
 assert(crownSlope(.01,1,1,true)<-.02);
 assert(crownSlope(.01,-1,1,true)>.008);
 assert(Math.abs(crownSlope(.52,1,1,true))<.00001);
 assert.equal(crownSlope(.01,1,1,false),0);
});

test('workwear removes elbow ease without changing cuff anchors or crossing the arm rings',()=>{
 const arm={bicep:[[-.246,.034,.038,0,0],[.043,.032,.033,0,0]],forearm:[[-.226,.026,.030,0,0],[.013,.041,.044,0,0]]};
 const fit=(t,cut)=>sleevePanels(t,{arm:.065},1,arm,cut);
 const shirt=fit(.46,'workwear'),coat=fit(.46,true);
 assert(shirt.ux<coat.ux-.003);
 assert(shirt.lx<coat.lx-.003);
 assert(shirt.ux>=.036 && shirt.lx>=.043);
 assert.equal(fit(1,'workwear').yd,fit(1,true).yd);
 assert.equal(shirt.weight,coat.weight);
});

test('fitted linen keeps a measured positive allowance and leaves the wrist anchor fixed',()=>{
 const rings=[[-.40,.042,.039,0,0],[.06,.042,.039,0,0]];
 const arm={bicep:rings,forearm:rings};
 for(const t of [0,.33,.55,1]){
  const sample=sleevePanels(t,{arm:.067},1,arm,'fitted-linen');
  assert(sample.ux>.043 && sample.ux<.046);
  assert(sample.lz>.040 && sample.lz<.043);
  assert.equal(sample.yd,sleevePanels(t,{arm:.067},1,arm,true).yd);
 }
});

test('the armhole return adds three tapered rings without altering the sleeve or wrist',async()=>{
 const T=await import('three');
 const {fitTailoredSleeve}=await import('./tailored-sleeve.mjs');
 const rings=[[-.40,.042,.039,0,0],[.06,.042,.039,0,0]];
 const arm={bicep:rings,forearm:rings,arm:new T.Group(),fore:new T.Group(),s:1};
 const mat=new T.MeshStandardMaterial();
 const plain=new T.Group(),returned=new T.Group();
 const a=fitTailoredSleeve(plain,mat,{arm:.065},1,arm,undefined,'workwear');
 const b=fitTailoredSleeve(returned,mat,{arm:.065},1,arm,undefined,'workwear',{armholeReturn:true});
 for(const phase of [0,.37,-.34]){
  arm.arm.rotation.x=phase;arm.fore.rotation.x=.22-1.2*phase;
  a();b();
  const x=plain.children[0].geometry.attributes.position,y=returned.children[0].geometry.attributes.position;
  assert.equal(y.count-x.count,3*23);
  assert.deepEqual(y.array.slice(3*3*23),x.array);
  assert(y.array.every(Number.isFinite));
 }
});

test('flexion folds stay at the elbow and stronger on the compression side',()=>{
 const area=(theta,flex)=>Array.from({length:101},(_,i)=>Math.abs(articulatedSleeveFold(.35+.36*i/100,theta,flex,1))).reduce((a,b)=>a+b,0);
 assert(area(.14,.34)>area(.14,.08)*2.3);
 assert(area(.14,.34)>area(Math.PI,.34)*3);
 for(const t of [0,1])assert(Math.abs(articulatedSleeveFold(t,.18,.38,-1))<1e-5);
});

test('the raised binding follows the sewn surface as the elbow rotates',async()=>{
 const T=await import('three'),{fitTailoredSleeve}=await import('./tailored-sleeve.mjs');
 const rings=[[-.40,.042,.039,0,0],[.06,.042,.039,0,0]];
 const arm={bicep:rings,forearm:rings,arm:new T.Group(),fore:new T.Group(),s:1};
 arm.fore.position.y=-.237;
 const parent=new T.Group();
 const update=fitTailoredSleeve(parent,new T.MeshStandardMaterial(),{arm:.065},1,arm,undefined,'fitted-linen',{armholeReturn:true,compression:true});
 assert.equal(parent.children.length,2);
 update();
 const cloth=parent.children[0].geometry.attributes.position.array,seam=parent.children[1].geometry.attributes.position.array;
 const rest=seam.slice();
 arm.fore.rotation.x=.37;update();
 assert(seam.every(Number.isFinite));
 assert(seam.some((c,k)=>Math.abs(c-rest[k])>.020));
 const P=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3();
 const nor=parent.children[0].geometry.attributes.normal.array,C=new T.Vector3(),N=new T.Vector3();
 let maxDistance=0;
 for(let i=0;i<seam.length/6;i++){
  const t=i/(seam.length/6-1),col=29*(.328-.044*t),col0=Math.floor(col),offset=((7+i)*30+col0)*3;
  a.fromArray(cloth,offset);b.fromArray(cloth,offset+3);
  for(let k=0;k<2;k++){
   P.fromArray(seam,(2*i+k)*3);
   maxDistance=Math.max(maxDistance,P.distanceTo(a.clone().lerp(b,col-col0)));
   const spread=.36*Math.max(.11,Math.sin(Math.PI*t)**.44),rail=col+(k?spread:-spread);
   const rail0=Math.floor(rail),idx=((7+i)*30+rail0)*3,w=rail-rail0;
   C.fromArray(cloth,idx).lerp(new T.Vector3().fromArray(cloth,idx+3),w);
   N.fromArray(nor,idx).lerp(new T.Vector3().fromArray(nor,idx+3),w);
   assert(P.clone().sub(C).dot(N)<-.00025);

  }
 }
 assert(maxDistance<.005);
});

test('a bound opening follows the arm without changing the sleeve silhouette',async()=>{
 const T=await import('three');
 const {fitTailoredSleeve}=await import('./tailored-sleeve.mjs');
 const rings=[[-.40,.042,.039,0,0],[.06,.042,.039,0,0]];
 const arm={bicep:rings,forearm:rings,arm:new T.Group(),fore:new T.Group(),s:1};
 const mat=new T.MeshStandardMaterial(),band=new T.MeshStandardMaterial();
 const plain=new T.Group(),bound=new T.Group();
 const a=fitTailoredSleeve(plain,mat,{arm:.065},1,arm,undefined,'fitted-linen',{armholeReturn:true});
 const b=fitTailoredSleeve(bound,mat,{arm:.065},1,arm,undefined,'fitted-linen',{armholeReturn:true,armholeBinding:band});
 a();b();
 const opening=bound.getObjectByName('bound edge of sleeve opening');
 const positions=opening.geometry.attributes.position;
 const rest=positions.array.slice();
 arm.arm.rotation.x=.42;arm.fore.rotation.x=-.27;
 a();b();
 assert.deepEqual(plain.children[0].geometry.attributes.position.array,bound.children[0].geometry.attributes.position.array);
 assert(positions.array.every(Number.isFinite));
 assert(positions.array.some((d,i)=>Math.abs(d-rest[i])>.006));
 assert.equal(opening.material,band);
});

test('lifted Ravene sleeve crown keeps the wrist unchanged while covering the shoulder',async()=>{
 const T=await import('three'),{fitTailoredSleeve}=await import('./tailored-sleeve.mjs');
 const rings=[[-.40,.042,.039,0,0],[.06,.042,.039,0,0]];
 const arm={bicep:rings,forearm:rings,arm:new T.Group(),fore:new T.Group(),s:1};
 const mat=new T.MeshStandardMaterial(),plain=new T.Group(),lifted=new T.Group();
 const options={armholeReturn:true,compression:true};
 const a=fitTailoredSleeve(plain,mat,{arm:.046},1,arm,undefined,'fitted-linen',options);
 const b=fitTailoredSleeve(lifted,mat,{arm:.046},1,arm,undefined,'fitted-linen',{...options,liftCrown:true});
 for(const swing of [0,.25,-.35]){
  arm.arm.rotation.x=swing;arm.fore.rotation.x=-.35;
  a();b();
  const before=plain.children[0].geometry.attributes.position.array;
  const after=lifted.children[0].geometry.attributes.position.array;
  assert(after.every(Number.isFinite));
  assert(after[3*(3*30+7)+1]-before[3*(3*30+7)+1]>.033);
  assert.deepEqual(after.slice(-90),before.slice(-90));
 }
});
