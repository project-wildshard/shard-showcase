// Makes a same-origin-free HTML reviewer from the editable ESM project.
// All geometry is still generated and rendered at runtime; no scene images.
import fs from 'node:fs/promises';
import path from 'node:path';
const dest=process.argv[2]??'review/Watcher-playable.html';
const studies=process.argv.includes('--studies');
const root=process.cwd(),modules=new Map(),busy=new Set(),order=[];
const staticESM=/(^\s*(?:import|export)\s+[^;]*?\bfrom\s*['"])([^'"]+)(['"]\s*;)/gm;
function target(p,from){
 if(p==='three')return path.resolve(root,'node_modules/three/build/three.module.js');
 if(p.startsWith('three/addons/'))return path.resolve(root,'node_modules/three/examples/jsm',p.slice(13));
 if(p.startsWith('.'))return path.resolve(path.dirname(from),p);
 throw Error('External dependency: '+p);
}
async function module(id){
 if(modules.has(id))return;
 if(busy.has(id))throw Error('Dependency cycle: '+id);
 busy.add(id);
 const s=await fs.readFile(id,'utf8');
 for(const m of s.matchAll(staticESM))await module(target(m[2],id));
 const code=s.replace(staticESM,(_,pre,p,end)=>pre+'__WATCHER_MODULE_'+order.indexOf(target(p,id))+'__'+end);
 modules.set(id,code);order.push(id);busy.delete(id);
}
const entry=path.resolve(root,studies?'room-studies.mjs':'viewer.mjs');
await module(entry);
const content=JSON.stringify(order.map(i=>modules.get(i))).replace(/<\/script/gi,'<\\/script');
const license=(await fs.readFile('node_modules/three/LICENSE','utf8')).replace(/-->/g,'-- >');
let html=await fs.readFile(studies?'room-studies.html':'index.html','utf8');
const css=await fs.readFile('opening.css','utf8');
html=html.replace('<link rel="stylesheet" href="./opening.css">',()=>'<style>'+css+'</style>');
if(process.argv.includes('--commute'))html=html.replace('<body>','<body data-entry="commute">');
else if(process.argv.includes('--play'))html=html.replace('<body>','<body data-entry="play">');
html=html.replace(/<script type="importmap">[^<]*<\/script>/,'');
const bootstrap=`<!-- Three.js license\n${license}\n-->
<script>
(async () => {
 const sources=${content},urls=[];
 for (const src of sources) {
  const rewrite=src.replace(/__WATCHER_MODULE_(\\d+)__/g,(_,i)=>urls[Number(i)]);
  urls.push(URL.createObjectURL(new Blob([rewrite],{type:'text/javascript'})));
 }
 try { await import(urls.at(-1)); } catch (e) {
  const banner=document.getElementById('status');banner.hidden=false;
  banner.textContent='The 3D room needs a browser with WebGL. Try Safari, Chrome or Firefox.';
  console.error(e);
 }
})();
</script>`;
html=html.replace(studies?'<script type="module" src="./room-studies.mjs"></script>':'<script type="module" src="./viewer.mjs"></script>',()=>bootstrap);
await fs.writeFile(dest,html);
console.log('Bundled',order.length,'modules;',Buffer.byteLength(html),'bytes:',dest);
