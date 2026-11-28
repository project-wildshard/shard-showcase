import {readFile} from 'node:fs/promises';
const dep='../../forge-yard/node_modules/three';
const {AnimationMixer,Vector3}=await import(new URL(dep+'/build/three.module.js',import.meta.url));
const {GLTFLoader}=await import(new URL(dep+'/examples/jsm/loaders/GLTFLoader.js',import.meta.url));
for(const file of process.argv.slice(2)){
 const b=await readFile(file);
 const g=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
 const shoes=[];g.scene.traverse(o=>{
  if(o.isMesh&&(/Boot.*(ankle|toe|sole|last)/i).test(o.name))shoes.push(o);
 });
 if(shoes.length!==4)throw Error('Unexpected boot mesh count: '+shoes.map(o=>o.name));
 const mixer=new AnimationMixer(g.scene);
 const pt=new Vector3;
 const mins={};
 for(const c of g.animations.filter(a=>!/(Defeat|Hit)$/.test(a.name))){
  const act=mixer.clipAction(c).reset().play();let min=1;
  for(let t=0;t<=1.0001;t+=1/60){
   mixer.setTime(t*c.duration);g.scene.updateMatrixWorld(true);
   for(const o of shoes){
    const p=o.geometry.attributes.position;
    for(let i=0;i<p.count;i++){
     pt.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);
     min=Math.min(min,pt.y);
    }
   }
  }
  mins[c.name]=+min.toFixed(5);mixer.stopAllAction();
 }
 console.log(JSON.stringify({file,shoeMeshes:shoes.map(o=>o.name),mins},null,2));
}
