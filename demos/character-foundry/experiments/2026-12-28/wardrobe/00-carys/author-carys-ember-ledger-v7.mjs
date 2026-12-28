import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const H=process.env.HUMANOIT; if(!H) throw Error('Set HUMANOIT to the authorized Humanoit checkout.');
const {zipSync,unzipSync,strFromU8,strToU8}=await import(H+'/node_modules/fflate/index.mjs'),{validate}=await import(H+'/src/platform/project-file.js'),{normalizePattern,validatePattern,meshPattern,edgeLength}=await import(H+'/src/clothing/pattern.js');
const sha=b=>createHash('sha256').update(b).digest('hex'),j=(z,k)=>JSON.parse(strFromU8(z[k]));
const src=fs.readFileSync('base.humanoit');assert.equal(sha(src),'2493e41f7a6098a706c232b9fd3e66dec9d4dd3a7f617dc0b925669977eb84ca');
const z=unzipSync(src),p=j(z,'project.json'),old=j(z,'wardrobe.json'),w=structuredClone(old),item=w.items.find(i=>i.id==='carys-06-native'),original=old.items.find(i=>i.id===item.id),t=item.pattern;
const sp=(panel,edge,start=0,end=1)=>({panel,edge,start,end}),pt=(x,y,cx,cy)=>({x,y,...(cx==null?{}:{cx,cy})});
const back=t.panels.find(q=>q.id==='back'), mounts=[edgeLength(back,3,.42,.93),edgeLength(back,4,.03,.59)];
const add=(id,name,points,x,y,color,offsetZ)=>{
 const panel={id,name,placement:'back',grain:9,spacing:7,points,layout:{x,y},offsetZ};t.panels.push(panel);
 const r=structuredClone(item.regions.back??item.regions.whole);r.name=name;
 Object.assign(r.material,{color,roughness:.73,opacity:1});item.regions[id]=r;return panel;
};
const x=1400,y=1380,A=mounts[0],B=mounts[1],C=117;
const petal=add('ember-vermilion-rear-flight','Long vermilion rear phoenix taper',[pt(x,y),pt(x+A,y),pt(x+A-24,y+C),pt(x+A-84,y+184,x+A-120,y+161),pt(x-9,y+96,x-13,y+34)],x-224,y-556,'#a94035',2);
const X=x-333,Y=y+62;
const lining=add('ember-wine-rear-flight','Short plum rear underwing at split',[pt(X,Y),pt(X+B,Y),pt(X+B-24,Y+C),pt(X+B-50,Y+141,X+B-92,Y+125),pt(X-12,Y+83,X-19,Y+35)],X-176,Y-556,'#472331',-2);
const join=edgeLength(petal,1);assert.ok(Math.abs(edgeLength(lining,1)-join)<.001);
t.seams.push({a:sp('back',3,.42,.93),b:sp(petal.id,0,1,0)},{a:sp('back',4,.03,.59),b:sp(lining.id,0,1,0)},{a:sp(petal.id,1),b:sp(lining.id,1)});
assert.deepEqual(t.panels.slice(0,-2),original.pattern.panels);assert.deepEqual(t.seams.slice(0,-3),original.pattern.seams);assert.deepEqual(w.items.filter(i=>i.id!==item.id),old.items.filter(i=>i.id!==item.id));
const sideReport={vermilionDraftDepthMm:184,plumDraftDepthMm:141,existingHemMountArcsMm:mounts.map(m=>+m.toFixed(3)),joinedEdgeMm:+join.toFixed(3),originalCrossoverAndSkirtIntact:true};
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

const wd=strToU8(JSON.stringify(w)),np={...p,name:'Carys · Ember Ledger V7 / Emberfan V3',wardrobeHash:sha(wd)},pack=o=>zipSync(o,{level:1,mtime:new Date(2000,0,1)}),out=pack({...z,'project.json':strToU8(JSON.stringify(np)),'wardrobe.json':wd});await validate(out,sha);
const reopened=unzipSync(out),proj=j(reopened,'project.json');assert.deepEqual({...proj,name:p.name,wardrobeHash:p.wardrobeHash},p);assert.deepEqual(reopened['assets/'+p.attachments.groom.id],z['assets/'+p.attachments.groom.id]);assert.deepEqual(j(reopened,'wardrobe.json'),w);
await assert.rejects(validate(pack({...reopened,'wardrobe.json':z['wardrobe.json']}),sha));
const report={base:sha(src),native:sha(out),unchangedGroom:p.attachments.groom.id,sideReport,matched,geometry,source:'https://wutheringwaves.kurogames.com/en/main/news/detail/1061',scope:'Original asymmetrical phoenix-tail color blocking and cut: separate tapered vermilion and plum panels stitched to different existing rear skirt hem arcs and joined to each other, not a color tweak. Native draft only; no exact wearer, fit, drape, motion or render. Original crossover, sleeves, yoke, face/body and Emberfan V3 unchanged.'};
fs.writeFileSync('Carys-Ember-Ledger-V7-Emberfan-V3.humanoit',out);fs.writeFileSync('verify-v7.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
