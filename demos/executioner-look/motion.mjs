import * as T from 'three';

export function setupMotionStudy(gltf,stage,render,kind='guard') {
 const turn=kind==='turn-left'?'L':kind==='turn-right'?'R':null;
 const stalk=kind==='stalk',closed=kind==='closed-guard',bellows=kind==='bellows',returning=kind==='return',strike=kind==='strike'||returning||bellows||closed||stalk||!!turn;
 const clip=gltf.animations.find(a=>a.name===(stalk?'Executioner Stalk':closed?'Executioner Closed Guard':turn?'Executioner Step Turn '+turn:bellows?'Executioner Bellows Break':returning?'Executioner Planted Strike and Return':strike?'Executioner Planted Strike':'Executioner Guard Study'));
 const attached=new Set(['Executioner Closed Guard','Executioner Stalk','Executioner Hit','Executioner Defeat','Executioner Step Turn L','Executioner Step Turn R','Executioner Bellows Break']);
 if(bellows||turn||closed||stalk)attached.add('Executioner Planted Strike and Return');
 if(!clip||gltf.animations.some(a=>a!==clip&&(!(returning||bellows||turn||closed||stalk)||!attached.has(a.name))))
  throw Error('Wrong motion study clip.');
 const skinned=[];
 gltf.scene.traverse(o=>{if(o.isSkinnedMesh)skinned.push(o);});
 if(![7,9,11,12].includes(skinned.length))throw Error('Unexpected skinned garment inventory.');
 const wrap=skinned.find(o=>o.name.includes('fireproof_cloth'));
 if(!wrap)throw Error('Weighted mantle missing.');
 const joints=wrap.geometry.attributes.skinIndex, weights=wrap.geometry.attributes.skinWeight;
 const shoulder=wrap.skeleton.bones.findIndex(x=>x.name.replace('.','')==='upper_armL');
 if(shoulder<0)throw Error('Left shoulder joint missing.');
 const indices=[];
 for(let i=0;i<joints.count;i++)for(let k=0;k<4;k++){
  if(joints.getComponent(i,k)===shoulder&&weights.getComponent(i,k)>.8){indices.push(i);break;}
 }
 if(!indices.length)throw Error('No weighted mantle probes.');
 const selection=indices.filter((_,i)=>i%Math.max(1,Math.floor(indices.length/12))===0).slice(0,16);
 const mixer=new T.AnimationMixer(gltf.scene);
 const action=mixer.clipAction(clip);action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true;
 const play=document.querySelector('#guard-play'),slider=document.querySelector('#guard-frame'),panel=document.querySelector('#guard-panel');
 panel.hidden=false;
 if(strike){
  play.textContent=stalk?'Play the stalk cycle':closed?'Play the closed guard':turn?'Play the two-step turn':bellows?'Play the special attack':returning?'Play strike and return':'Play step and strike';
  slider.setAttribute('aria-label',stalk?'Stalk cycle progression':closed?'Closed guard progression':turn?'Two-step turn progression':bellows?'Special attack progression':returning?'Strike and return progression':'Step and strike progression');
 }
 const vec=new T.Vector3(),baseline=[];
 const marks=['footL','footR','handR'].map(name=>wrap.skeleton.bones.find(b=>b.name.replace('.','')===name));
 if(marks.some(b=>!b))throw Error('Missing plant or strike joint.');
 function position(i){wrap.getVertexPosition(i,vec);return vec.applyMatrix4(wrap.matrixWorld);}
 let serial=0;
 function seek(v) {
  action.reset().play();mixer.setTime(clip.duration*v);gltf.scene.updateMatrixWorld(true);
  if(!baseline.length)for(const i of selection)baseline.push(position(i).clone());
  let max=0;selection.forEach((i,j)=>{max=Math.max(max,position(i).distanceTo(baseline[j]));});
  slider.value=String(Math.round(v*100));
  stage.dataset.motionProgress=v.toFixed(3);stage.dataset.clothTravel=max.toFixed(5);
  if(strike)stage.dataset.motionMark=marks.map(b=>b.getWorldPosition(vec).toArray().map(n=>n.toFixed(5)).join(',')).join(';');
  render();
 }
 slider.addEventListener('input',()=>{serial++;seek(+slider.value/100);});
 play.addEventListener('click',()=>{
  const tag=++serial,origin=performance.now();
  function step(now) {
   if(tag!==serial)return;
   const v=Math.min(1,(now-origin)/(clip.duration*1000));
   seek(v);
   if(v<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
 });
 stage.dataset.motion=stalk?'guarded-stalk':closed?'closed-guard':turn?kind:bellows?'bellows-break':returning?'strike-and-return':strike?'planted-strike':'guard-study';stage.dataset.motionSeconds=clip.duration.toFixed(4);
 stage.dataset.skinnedMeshes=String(skinned.length);
 stage.dataset.probeVertices=String(selection.length);seek(0);
}
