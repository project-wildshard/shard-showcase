import {LIGHT_PRESETS} from './lighting-presets.mjs';
import * as T from 'three';
import {installStudioLight} from './studio-light.mjs';
import {makeFootContact} from './stage-contact.mjs';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {CLASSES,CATALOG,SLOTS,equip,fieldLoadout,gradeLoadout} from './catalog.mjs';
import {BODIES,FACES,HAIR,SKIN,FACIAL_HAIR,EYE_TONES,buildAvatar} from './avatar.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {DEFAULT_LOADOUT,encodeLoadout,decodeLoadout} from './loadout.mjs';
const q=s=>document.querySelector(s),mount=q('#view'),status=q('#status');
const state={...DEFAULT_LOADOUT,kit:{},walk:false};
const scene=new T.Scene(),renderer=new T.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
renderer.outputColorSpace=T.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.07;
mount.prepend(renderer.domElement);
scene.background=new T.Color(0x22282b);scene.fog=new T.Fog(0x22282b,4.2,14);
const camera=new T.PerspectiveCamera(34,1,.045,40);
camera.position.set(1.35,1.20,3.68);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,.78,0);controls.enableDamping=true;controls.minDistance=1.60;controls.maxDistance=8;controls.maxPolarAngle=Math.PI*.57;controls.update();
const hemi=new T.HemisphereLight(0xe8eff3,0x635750,.81);scene.add(hemi);
const key=new T.DirectionalLight(0xffede2,2.55);key.position.set(2.5,4,3);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.camera.left=-2;key.shadow.camera.right=2;key.shadow.camera.top=2;key.shadow.camera.bottom=-2;key.shadow.normalBias=.005;key.shadow.radius=2;scene.add(key);
const rim=new T.DirectionalLight(0xc3d9ed,1.25);rim.position.set(-2.7,2.8,-3.7);scene.add(rim);
installStudioLight(scene,renderer);
const floor=new T.Mesh(new T.PlaneGeometry(25,25),new T.MeshStandardMaterial({color:0x191e20,roughness:.94}));floor.rotation.x=-Math.PI/2;floor.position.y=-.02;floor.receiveShadow=true;scene.add(floor);
const pedestal=new T.Mesh(new T.CylinderGeometry(.53,.56,.068,96),new T.MeshStandardMaterial({color:0x353e41,roughness:.72,metalness:.08}));pedestal.position.y=-.034;pedestal.receiveShadow=true;scene.add(pedestal);

const lightSelect=q('#lighting');
function applyLight(name){
 const look=LIGHT_PRESETS[name];if(!look)return;
 key.color.setHex(look.key[0]);key.intensity=look.key[1];key.position.fromArray(look.key,2);
 rim.color.setHex(look.rim[0]);rim.intensity=look.rim[1];rim.position.fromArray(look.rim,2);
 hemi.color.setHex(look.hemi[0]);hemi.groundColor.setHex(look.hemi[1]);hemi.intensity=look.hemi[2];
 scene.background.setHex(look.bg);scene.fog.color.setHex(look.bg);scene.environmentIntensity=look.env;
 floor.material.color.setHex(look.floor);pedestal.material.color.setHex(look.pedestal);
 renderer.toneMappingExposure=look.exposure;document.body.dataset.lighting=name;
}
lightSelect.onchange=()=>applyLight(lightSelect.value);
applyLight(lightSelect.value);
const contact=makeFootContact(scene);
let avatar,framing='body',previewHead;
const headAt=new T.Vector3(),lookupTarget=new T.Vector3(),oldTarget=new T.Vector3(),headBounds=new T.Box3(),heading=new T.Vector3();
const framingModes=['body','gear','face'];
function setFraming(shot,reframe=true){
 if(!avatar)return;
 const head=avatar.root.getObjectByName('head');
 if(!head||!framingModes.includes(shot))return;
 head.getWorldPosition(headAt);
 oldTarget.copy(controls.target);
 framing=shot;
 if(shot==='face'){
  controls.minDistance=.28;controls.maxDistance=2.00;
  headBounds.setFromObject(head);
  const top=Math.max(headAt.y+.131,headBounds.max.y);
  const center=headAt.y+.013+.43*Math.max(0,top-headAt.y-.131);
  lookupTarget.set(headAt.x,center,headAt.z+.009);
  const narrow=Math.max(1,Math.min(1.35,.72/camera.aspect));
  if(reframe)camera.position.copy(lookupTarget).add(heading.set(.245,.040,.51).multiplyScalar(narrow));
  else camera.position.add(lookupTarget).sub(oldTarget);
 }else if(shot==='gear'){
  controls.minDistance=.64;controls.maxDistance=6.50;
  lookupTarget.set(headAt.x*.35,headAt.y*.782,.035);
  const narrow=Math.max(1,Math.min(1.55,.87/camera.aspect));
  if(reframe)camera.position.copy(lookupTarget).add(heading.set(.52,.15,1.27).multiplyScalar(narrow));
  else camera.position.add(lookupTarget).sub(oldTarget);
 }else{
  controls.minDistance=1.60;controls.maxDistance=8;
  lookupTarget.set(0,headAt.y*.50,0);
  if(reframe)camera.position.set(1.35,headAt.y*.73,3.68);
 }
 if(reframe||shot!=='body'){controls.target.copy(lookupTarget);controls.update();}
 document.body.dataset.framing=shot;
 for(const mode of framingModes)q('#frame-'+mode).setAttribute('aria-pressed',String(shot===mode));
}
const available=CATALOG.filter(x=>x.status==='prototype');
function label(text,id,values,node,callback){
 const l=document.createElement('label'),s=document.createElement('select');const mark=document.createElement('span');mark.textContent=text;l.append(mark,s);s.id=id;
 for(const [value,display] of values){const o=document.createElement('option');o.value=value;o.textContent=display;s.append(o);}
 s.addEventListener('change',()=>callback(s.value));node.append(l);return s;
}
function refresh(){
 if(avatar){scene.remove(avatar.root);const mats=new Set();avatar.root.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(const m of (Array.isArray(o.material)?o.material:[o.material]))mats.add(m);}});for(const m of mats)m.dispose();}
 avatar=buildAvatar(state,CATALOG,CLASSES);previewHead=avatar.root.getObjectByName('head');scene.add(avatar.root);contact.bind(avatar.root);setFraming(framing,false);
 for(const k of ['body','face','hair','facialHair','eyes','tone','hue'])q('#'+k).value=String(state[k]);
 for(const slot of SLOTS)q('#slot-'+slot).value=state.kit[slot]??'';
 status.textContent='Drag to rotate · Scroll or pinch to zoom';
 document.body.dataset.ready='true';document.body.dataset.body=state.body;
 document.body.dataset.kit=JSON.stringify(state.kit);
}
const char=q('#character');
function useStyle(style,dress=false){
 const {label,ensemble,boots,...values}=style;Object.assign(state,values);
 if(dress){const item=available.find(i=>i.id===ensemble);if(item){const requested=boots??item.classId+'-boots-1';const boot=available.find(i=>i.id===requested&&i.slot==='boots');state.kit={[item.slot]:item.id,...(boot?{boots:boot.id}:{})};}}
 refresh();
}
label('Body preset','body',Object.entries(BODIES).map(([id,shape])=>[id,shape.label]),char,v=>{
 const before=CHARACTER_STYLES[state.body]??DEFAULT_LOADOUT;
 const untouched=state.face===before.face&&state.hair===before.hair&&state.hue===before.hue;
 state.body=v;
 if(untouched&&CHARACTER_STYLES[v])useStyle(CHARACTER_STYLES[v]);else refresh();
});
const featured=document.createElement('div');featured.setAttribute('role','group');featured.setAttribute('aria-label','Featured characters');
for(const style of Object.values(CHARACTER_STYLES)){
 const button=document.createElement('button');button.type='button';button.textContent=style.label;
 button.onclick=()=>useStyle(style,true);featured.append(button);
}
char.append(featured);
label('Face','face',Object.keys(FACES).map(x=>[x,x]),char,v=>{state.face=v;refresh();});
label('Hair','hair',HAIR.map(x=>[x,x]),char,v=>{state.hair=v;refresh();}).value=state.hair;
label('Facial hair','facialHair',FACIAL_HAIR.map(x=>[x,x]),char,v=>{state.facialHair=v;refresh();});
label('Skin','tone',SKIN.map((_,i)=>[i,'Tone '+(i+1)]),char,v=>{state.tone=+v;refresh();}).value=String(state.tone);
label('Eye color','eyes',Object.keys(EYE_TONES).map(x=>[x,x]),char,v=>{state.eyes=v;refresh();});
label('Hair color','hue',['Black','Brown','Copper','Blond','Silver'].map((x,i)=>[i,x]),char,v=>{state.hue=+v;refresh();});
for(const slot of SLOTS)label(slot[0].toUpperCase()+slot.slice(1),'slot-'+slot,[['','None'],...available.filter(x=>x.slot===slot).map(x=>[x.id,x.name])],q('#slots'),v=>{
 if(v)state.kit=equip(state.kit,available.find(x=>x.id===v));else delete state.kit[slot];refresh();
});
q('#reset').onclick=()=>{state.kit={};refresh();};
q('#save').onclick=()=>{q('#loadout').value=encodeLoadout(state);q('#loadout').focus();q('#loadout').select();q('#saveStatus').textContent='Outfit JSON is ready to copy.';};
q('#restore').onclick=()=>{const n=decodeLoadout(q('#loadout').value);if(!n){q('#saveStatus').textContent='That is not a supported Character Foundry loadout.';return;}Object.assign(state,n);refresh();q('#saveStatus').textContent='Outfit applied.';};

q('#frame-body').onclick=()=>setFraming('body');
q('#frame-face').onclick=()=>setFraming('face');
q('#frame-gear').onclick=()=>setFraming('gear');
q('#move').onclick=()=>{state.walk=!state.walk;q('#move').textContent=state.walk?'Stop walk preview':'Preview walk';};
const cl=q('#class');for(const c of CLASSES){const o=document.createElement('option');o.value=c.id;o.textContent=c.name;cl.append(o);}
const line=()=>{
 const c=CLASSES.find(x=>x.id===cl.value);const catalog=CATALOG.filter(x=>x.classId===c.id);
 for(const mode of ['armor','robe']){
  const outfit=fieldLoadout(c.id,mode),button=q('#field-'+mode);
  button.disabled=!outfit||!Object.keys(outfit).length;
  button.onclick=()=>{if(!button.disabled){state.kit={...outfit};refresh();q('#field-status').textContent=c.name+' outfit applied.';}};
 }
 const hasMasterwork=SLOTS.every(slot=>catalog.some(i=>i.tier===1&&i.slot===slot&&i.status==='prototype'));
 q('#masterwork-actions').hidden=!hasMasterwork;
 for(const mode of ['armor','robe']){
  const outfit=hasMasterwork?gradeLoadout(c.id,1,mode):null,button=q('#masterwork-'+mode);
  button.disabled=!outfit;
  button.onclick=()=>{if(outfit){state.kit={...outfit};refresh();q('#field-status').textContent=c.name+' Masterwork outfit applied.';}};
 }
 q('#field-status').textContent='';
 q('#line').textContent=c.style+' · '+catalog.filter(x=>x.status==='prototype').length+' of '+catalog.length+' items have playable geometry';
 const list=q('#catalogList');list.replaceChildren();
 for(const item of catalog){
  const li=document.createElement('li'),name=document.createElement('span');name.textContent=item.name;li.append(name);
  if(item.status==='prototype'){const b=document.createElement('button');b.type='button';b.textContent='Try on';b.setAttribute('aria-label','Try on '+item.name);b.onclick=()=>{state.kit=equip(state.kit,item);refresh();};li.append(b);}
  else{const l=document.createElement('small');l.textContent='Planned';li.append(l);}
  list.append(li);
 }
};cl.onchange=line;line();
q('#count').textContent=CLASSES.length+' styles · '+CATALOG.length+' catalog entries · '+available.length+' try-on pieces';
new ResizeObserver(()=>{const w=mount.clientWidth,h=mount.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}).observe(mount);
refresh();const start=performance.now();
let visibleFrame=true,lastRender=-Infinity,dragging=false,needsPaint=true;
new IntersectionObserver(entries=>{
 visibleFrame=entries.some(e=>e.isIntersecting);needsPaint=true;
},{threshold:0}).observe(mount);
document.addEventListener('visibilitychange',()=>{needsPaint=true;});
controls.addEventListener('start',()=>{dragging=true;needsPaint=true;});
controls.addEventListener('end',()=>{dragging=false;});
controls.addEventListener('change',()=>{needsPaint=true;});
renderer.setAnimationLoop(now=>{
 if(!visibleFrame||document.hidden)return;
 // The undecorated idle and cloth spring previews don't need 120Hz on
 // a small phone. Interacting with the camera bypasses the idle cap.
 const interval=dragging?0:state.walk?1000/48:1000/30;
 if(!needsPaint&&now-lastRender<interval)return;
 avatar.pose((now-start)*.0045,state.walk);contact.update();controls.update();
 if(framing==='face'&&!state.walk)previewHead?.userData.focusViewer?.(camera.position);
 renderer.render(scene,camera);needsPaint=false;lastRender=now;
});
