import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const H=process.env.HUMANOIT; if(!H) throw Error('Set HUMANOIT to the authorized Humanoit checkout.');
const {zipSync,unzipSync,strFromU8,strToU8}=await import(H+'/node_modules/fflate/index.mjs'),{validate}=await import(H+'/src/platform/project-file.js'),{normalizePattern,validatePattern,meshPattern,edgeLength}=await import(H+'/src/clothing/pattern.js');
const sha=b=>createHash('sha256').update(b).digest('hex'),j=(z,k)=>JSON.parse(strFromU8(z[k]));
const src=fs.readFileSync('base.humanoit');assert.equal(sha(src),'4c728330b9eb411444a7a5aa92de8561fb1214e608bcb227e57bb060938b8c9a');
const z=unzipSync(src),p=j(z,'project.json'),old=j(z,'wardrobe.json'),w=structuredClone(old),item=w.items.find(i=>i.id==='vesna-handkerchief-offset-falls'),original=old.items.find(i=>i.id===item.id),t=item.pattern;
const sp=(panel,edge,start=0,end=1)=>({panel,edge,start,end}),pt=(x,y,cx,cy)=>({x,y,...(cx==null?{}:{cx,cy})});
const front=t.panels.find(q=>q.id==='front'),back=t.panels.find(q=>q.id==='back');
const A=edgeLength(front,2,.12,.87), B=edgeLength(back,4,.14,.91);
const add=(id,name,points,x,y,color,offsetZ,placement)=>{
 const panel={id,name,placement,grain:19,spacing:7,points,layout:{x,y},offsetZ};t.panels.push(panel);
 const r=structuredClone(item.regions[placement]??item.regions.whole);r.name=name;
 Object.assign(r.material,{color,roughness:.82,opacity:1});item.regions[id]=r;return panel;
};
const x=1230,y=358,X=x+391,Y=y+558,S=171;
const a=add('handkerchief-mobility-godet-front','Wide shadow godet front with flared return',[pt(x,y),pt(x+A,y),pt(x+A-72,y+S),pt(x+A-23,y+233,x-35,y+213),pt(x-14,y+139,x-23,y+69)],x-210,y-210,'#221f2a',-4,'front');
const b=add('handkerchief-mobility-godet-back','Concave graphite rear godet with shorter point',[pt(X,Y),pt(X+B,Y),pt(X+B-72,Y+S),pt(X+B-46,Y+203,X-20,Y+172),pt(X-28,Y+103,X-21,Y+40)],X-253,Y-210,'#151520',-4,'back');
const join=edgeLength(a,1);assert.ok(Math.abs(edgeLength(b,1)-join)<.001);
t.seams.push({a:sp(front.id,2,.12,.87),b:sp(a.id,0,1,0)},{a:sp(back.id,4,.14,.91),b:sp(b.id,0,1,0)},{a:sp(a.id,1),b:sp(b.id,1)});
for(const [id,edge] of [[front.id,2],[back.id,4]])assert.ok(original.pattern.seams.every(({a,b})=>![a,b].some(e=>e.panel===id&&e.edge===edge)));
assert.deepEqual(t.panels.slice(0,-2),original.pattern.panels);assert.deepEqual(t.seams.slice(0,-3),original.pattern.seams);assert.deepEqual(w.items.filter(i=>i.id!==item.id),old.items.filter(i=>i.id!==item.id));
const sideReport={frontDraftDepthMm:233,backDraftDepthMm:203,frontFreeMountMm:+A.toFixed(3),backFreeMountMm:+B.toFixed(3),sharedDiagonalMm:+join.toFixed(3),existingSilverHemPreserved:true};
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

const wd=strToU8(JSON.stringify(w)),np={...p,name:'Vesna · Handkerchief V9 / Pale Bevel Bob V5',wardrobeHash:sha(wd)},pack=o=>zipSync(o,{level:1,mtime:new Date(2000,0,1)}),out=pack({...z,'project.json':strToU8(JSON.stringify(np)),'wardrobe.json':wd});await validate(out,sha);
const reopened=unzipSync(out),proj=j(reopened,'project.json');assert.deepEqual({...proj,name:p.name,wardrobeHash:p.wardrobeHash},p);assert.deepEqual(reopened['assets/'+p.attachments.groom.id],z['assets/'+p.attachments.groom.id]);assert.deepEqual(j(reopened,'wardrobe.json'),w);
await assert.rejects(validate(pack({...reopened,'wardrobe.json':z['wardrobe.json']}),sha));
const report={base:sha(src),native:sha(out),unchangedGroom:p.attachments.groom.id,sideReport,matched,geometry,source:'https://www.jp.square-enix.com/nierautomata/assets/img/character/id01_image.png',scope:'Original pair of charcoal gusset pieces supplies extra cut fabric from free upper-facing hem arcs while preserving the original skirt point, pale trim, yoke, and exact wearer. Intended movement allowance is an untested design goal. No exact wearer, fit, drape, or render.'};
fs.writeFileSync('Vesna-Handkerchief-V9-Pale-Bevel-Bob-V5.humanoit',out);fs.writeFileSync('verify-v9.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
