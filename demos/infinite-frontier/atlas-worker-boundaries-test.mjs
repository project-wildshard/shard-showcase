import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const seen=new Set(),root=new URL('./frontier-atlas-worker.mjs',import.meta.url);
function follow(x){
 if(seen.has(x.href))return;seen.add(x.href);
 const source=readFileSync(x,'utf8');
 for(const m of source.matchAll(/(?:\bfrom\s*|^\s*import\s*)['"]([^'"]+)['"]/gm)){
  assert(m[1].startsWith('./'),`Atlas worker reached a bare import: ${x.href} imports ${m[1]}`);
  follow(new URL(m[1],x));
 }
}
follow(root);assert(seen.size>30);console.log({workerModules:seen.size,bareImports:0});
