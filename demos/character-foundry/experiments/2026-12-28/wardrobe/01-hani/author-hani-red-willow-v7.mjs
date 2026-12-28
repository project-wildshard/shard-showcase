import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const H=process.env.HUMANOIT; if(!H) throw Error('Set HUMANOIT to the authorized Humanoit checkout.');
const {zipSync,unzipSync,strFromU8,strToU8}=await import(H+'/node_modules/fflate/index.mjs'),{validate}=await import(H+'/src/platform/project-file.js'),{normalizePattern,validatePattern,meshPattern,edgeLength}=await import(H+'/src/clothing/pattern.js');
const sha=b=>createHash('sha256').update(b).digest('hex'),j=(z,k)=>JSON.parse(strFromU8(z[k]));
const src=fs.readFileSync('base.humanoit');assert.equal(sha(src),'57bcd26f1a2dbf2febe2431bcd0536079f8e47e3b6416b2decf78e8f6b065b86');
const z=unzipSync(src),p=j(z,'project.json'),old=j(z,'wardrobe.json'),w=structuredClone(old),item=w.items.find(i=>i.id==='b44f0d10-5131-4b2b-9ae8-62d2fcf19494'),original=old.items.find(i=>i.id===item.id),t=item.pattern;
const sp=(panel,edge,start=0,end=1)=>({panel,edge,start,end}),pt=(x,y,cx,cy)=>({x,y,...(cx==null?{}:{cx,cy})});
const front=t.panels.find(q=>q.id==='front'),waist=t.panels.find(q=>q.id==='willow-sash-front');
const W=edgeLength(waist,0,.11,.47), G=edgeLength(front,4,.10,.28);
const add=(id,name,points,x,y,color,offsetZ)=>{
 const panel={id,name,placement:'front',grain:13,spacing:7,points,layout:{x,y},offsetZ};t.panels.push(panel);
 const r=structuredClone(item.regions.front??item.regions.whole);r.name=name;
 Object.assign(r.material,{color,roughness:.71,opacity:1});item.regions[id]=r;return panel;
};
const x=1390,y=450,X=x+258,Y=y+103,J=232;
const drape=add('willow-side-cross-fall','Front oxblood bias-draped skirt fall',[pt(x,y),pt(x+W,y),pt(x+W+49,y+J),pt(x+W+6,y+265,x+W-61,y+223),pt(x-6,y+99,x-20,y+40)],x+W/2+112,y-61,'#76242e',5);
const fold=add('willow-shell-side-turn','Pale counter-fold with hooked side mount',[pt(X,Y),pt(X+G,Y),pt(X+G+49,Y+J),pt(X+G+21,Y+253,X-30,Y+199),pt(X-28,Y+101,X-16,Y+31)],X+G*.5+129,Y-201,'#eadbc5',3);
const join=edgeLength(drape,1);assert.ok(Math.abs(edgeLength(fold,1)-join)<.001);
t.seams.push({a:sp(waist.id,0,.11,.47),b:sp(drape.id,0,1,0)},{a:sp(front.id,4,.10,.28),b:sp(fold.id,0,1,0)},{a:sp(drape.id,1),b:sp(fold.id,1)});
assert.deepEqual(t.panels.slice(0,-2),original.pattern.panels);assert.deepEqual(t.seams.slice(0,-3),original.pattern.seams);assert.deepEqual(w.items.filter(i=>i.id!==item.id),old.items.filter(i=>i.id!==item.id));
const sideReport={oxbloodDraftDepthMm:265,ivoryDraftDepthMm:253,waistMountMm:+W.toFixed(3),sideMountMm:+G.toFixed(3),commonSeamMm:+join.toFixed(3),existingCrossoverAndBackTailsIntact:true};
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

const wd=strToU8(JSON.stringify(w)),np={...p,name:'Hani · Red Willow V7 / Plum Coil V7',wardrobeHash:sha(wd)},pack=o=>zipSync(o,{level:1,mtime:new Date(2000,0,1)}),out=pack({...z,'project.json':strToU8(JSON.stringify(np)),'wardrobe.json':wd});await validate(out,sha);
const reopened=unzipSync(out),proj=j(reopened,'project.json');assert.deepEqual({...proj,name:p.name,wardrobeHash:p.wardrobeHash},p);assert.deepEqual(reopened['assets/'+p.attachments.groom.id],z['assets/'+p.attachments.groom.id]);assert.deepEqual(j(reopened,'wardrobe.json'),w);
await assert.rejects(validate(pack({...reopened,'wardrobe.json':z['wardrobe.json']}),sha));
const report={base:sha(src),native:sha(out),unchangedGroom:p.attachments.groom.id,sideReport,matched,geometry,source:'https://www.sa.playblackdesert.com/es-mx/GameInfo/Class?classType=15',scope:'Original paired offset front-side overlay: long oxblood waist-mounted bias panel joined to shorter pale side-mounted counterfold. Existing sash ornaments and rear skirt tail preserved. Native draft only; no exact wearer, model fit, collision, drape, or render.'};
fs.writeFileSync('Hani-Red-Willow-V7-Plum-Coil-V7.humanoit',out);fs.writeFileSync('verify-v7.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
