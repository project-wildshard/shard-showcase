import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const H=process.env.HUMANOIT; if(!H) throw Error('Set HUMANOIT to the authorized Humanoit checkout.');
const {zipSync,unzipSync,strFromU8,strToU8}=await import(H+'/node_modules/fflate/index.mjs'),{validate}=await import(H+'/src/platform/project-file.js'),{normalizePattern,validatePattern,meshPattern,edgeLength}=await import(H+'/src/clothing/pattern.js');
const sha=b=>createHash('sha256').update(b).digest('hex'),j=(z,k)=>JSON.parse(strFromU8(z[k]));
const src=fs.readFileSync('base.humanoit');assert.equal(sha(src),'69732842ed1c59dad5b71e04aae93be863a393eeacb6b5a1bf242fc834f78f9b');
const z=unzipSync(src),p=j(z,'project.json'),old=j(z,'wardrobe.json'),w=structuredClone(old),item=w.items.find(i=>i.id==='carys-ivory-cross-bodice'),original=old.items.find(i=>i.id===item.id),t=item.pattern;
const sp=(panel,edge,start=0,end=1)=>({panel,edge,start,end}),pt=(x,y,cx,cy)=>({x,y,...(cx==null?{}:{cx,cy})});
const front=t.panels.find(q=>q.id==='front'),lapel=t.panels.find(q=>q.id==='dark-hollow-lapel');
const A=edgeLength(front,0,.08,.96), B=edgeLength(lapel,2,.10,.95);
const add=(id,name,points,x,y,color,offsetZ)=>{
 const panel={id,name,placement:'front',grain:-17,spacing:7,points,layout:{x,y},offsetZ};t.panels.push(panel);
 const r=structuredClone(item.regions['dark-hollow-lapel']);r.name=name;
 Object.assign(r.material,{color,roughness:.72,opacity:1});item.regions[id]=r;return panel;
};
const x=1230,y=306,X=x+255,Y=y+125,S=93;
const a=add('ember-rising-crossover','Vermilion rising neckline stand with curved sweep',[pt(x,y),pt(x+A,y),pt(x+A-30,y+S),pt(x+A-53,y+112,x-21,y+80),pt(x-9,y+36,x-16,y+13)],x+134,y-238,'#993c37',4);
const b=add('ember-plum-cross-return','Deep plum lapel return across ivory front',[pt(X,Y),pt(X+B,Y),pt(X+B-30,Y+S),pt(X+B-49,Y+104,X-15,Y+82),pt(X-16,Y+47,X-19,Y+19)],X+79,Y-288,'#391f30',4);
const join=edgeLength(a,1);assert.ok(Math.abs(edgeLength(b,1)-join)<.001);
t.seams.push({a:sp(front.id,0,.08,.96),b:sp(a.id,0,1,0)},{a:sp(lapel.id,2,.10,.95),b:sp(b.id,0,1,0)},{a:sp(a.id,1),b:sp(b.id,1)});
for(const [id,edge] of [[front.id,0],[lapel.id,2]])assert.ok(original.pattern.seams.every(({a,b})=>![a,b].some(e=>e.panel===id&&e.edge===edge)));
assert.deepEqual(t.panels.slice(0,-2),original.pattern.panels);assert.deepEqual(t.seams.slice(0,-3),original.pattern.seams);assert.deepEqual(w.items.filter(i=>i.id!==item.id),old.items.filter(i=>i.id!==item.id));
const sideReport={necklineStandDraftDepthMm:112,lapelCrossingDraftDepthMm:104,freeNecklineMountMm:+A.toFixed(3),freeLapelMountMm:+B.toFixed(3),sharedDiagonalMm:+join.toFixed(3),existingYokeAndRawSeamsPreserved:true};
validatePattern(t);
const len=s=>edgeLength(t.panels.find(p=>p.id===s.panel),s.edge,s.start,s.end);
const matched=t.seams.map(({a,b})=>({a:a.panel,b:b.panel,mm:+len(a).toFixed(3),mismatchMm:Math.abs(len(a)-len(b))}));assert.ok(matched.every(q=>q.mismatchMm<.001));
const body={jointNames:['upperarm_l','upperarm_r','spine_03','lowerarm_l','hand_l','lowerarm_r','hand_r']};
const fixture={
 neutral:[.2,1.4,0,-.2,1.4,0,0,1.1,0,.45,1.4,0,.66,1.4,0,-.45,1.4,0,-.66,1.4,0],
 bent:[.2,1.4,0,-.2,1.4,0,0,1.1,0,.45,1.4,0,.45,1.4,.21,-.45,1.4,0,-.45,1.4,.21]
};
const geometry={};
for(const [name,joints] of Object.entries(fixture)){
 const m=meshPattern(t,{item,body,frame:{joints}});assert.ok(m.positions.every(Number.isFinite));assert.ok(m.seamPairs.every(q=>q.length>=2));
 let min=Infinity;for(let i=0;i<m.indices.length;i+=3){const [a,b,c]=[0,1,2].map(k=>m.indices[i+k]*3);const u=[0,1,2].map(k=>m.positions[b+k]-m.positions[a+k]),v=[0,1,2].map(k=>m.positions[c+k]-m.positions[a+k]);min=Math.min(min,Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])/2);}assert.ok(min>1e-9);
 geometry[name]={triangles:m.indices.length/3,minArea:m.indices.length&&min,matchedPairs:m.seamPairs.map(q=>q.length)};
}

const wd=strToU8(JSON.stringify(w)),np={...p,name:'Carys · Ember Ledger V8 / Emberfan V3',wardrobeHash:sha(wd)},pack=o=>zipSync(o,{level:1,mtime:new Date(2000,0,1)}),out=pack({...z,'project.json':strToU8(JSON.stringify(np)),'wardrobe.json':wd});await validate(out,sha);
const reopened=unzipSync(out),proj=j(reopened,'project.json');assert.deepEqual({...proj,name:p.name,wardrobeHash:p.wardrobeHash},p);assert.deepEqual(reopened['assets/'+p.attachments.groom.id],z['assets/'+p.attachments.groom.id]);assert.deepEqual(j(reopened,'wardrobe.json'),w);
await assert.rejects(validate(pack({...reopened,'wardrobe.json':z['wardrobe.json']}),sha));
const report={base:sha(src),native:sha(out),unchangedGroom:p.attachments.groom.id,sideReport,matched,geometry,source:'https://wutheringwaves.kurogames.com/en/main/news/detail/1061',scope:'Sewn asymmetric two-piece raised neckline crossing joins the original ivory front to the existing charcoal-wine lapel along free edges. Prior yoke, both sleeves, rear skirt, other outfit and exact Emberfan V3 preserved. Source only, no exact wearer or fit/render proof.'};
fs.writeFileSync('Carys-Ember-Ledger-V8-Emberfan-V3.humanoit',out);fs.writeFileSync('verify-v8.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
