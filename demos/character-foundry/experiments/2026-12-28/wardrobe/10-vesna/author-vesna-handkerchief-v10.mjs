import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const H=process.env.HUMANOIT; if(!H) throw Error('Set HUMANOIT to the authorized Humanoit checkout.');
const {zipSync,unzipSync,strFromU8,strToU8}=await import(H+'/node_modules/fflate/index.mjs'),{validate}=await import(H+'/src/platform/project-file.js'),{normalizePattern,validatePattern,meshPattern,edgeLength}=await import(H+'/src/clothing/pattern.js');
const sha=b=>createHash('sha256').update(b).digest('hex'),j=(z,k)=>JSON.parse(strFromU8(z[k]));
const src=fs.readFileSync('base.humanoit');assert.equal(sha(src),'4b9e7b3d8aa5264da06d630e82100e24a9189c3b36a188047af934e046d80200');
const z=unzipSync(src),p=j(z,'project.json'),old=j(z,'wardrobe.json'),w=structuredClone(old),item=w.items.find(i=>i.id==='vesna-handkerchief-shoulder-yoke'),original=old.items.find(i=>i.id===item.id),t=item.pattern;
const sp=(panel,edge,start=0,end=1)=>({panel,edge,start,end}),pt=(x,y,cx,cy)=>({x,y,...(cx==null?{}:{cx,cy})});
const sideReport=[];
for(const [where,delta] of [['front',-26],['back',25]]){
 const id='stand-'+where,q=t.panels.find(p=>p.id===id),P=q.points,
 x=(P[2].x+P[3].x)/2,y=P[2].y+delta,w=P[2].x-P[3].x;
 q.name=where==='front'?'Sculpted dipped front choker standalone shape':'Raised rounded occipital collar profile';
 q.points=[P[0],P[1],{...P[2],cx:x+w*.29,cy:P[2].y+delta*.83},pt(x,y,x-w*.29,P[3].y+delta*.83),P[3]];
 assert.deepEqual(q.points.slice(0,2),P.slice(0,2));
 assert.deepEqual(q.points.at(-1),P.at(-1));
 assert.ok(original.pattern.seams.every(({a,b})=>![a,b].some(s=>s.panel===id&&s.edge===2)));
 for(const {a,b} of t.seams)for(const s of [a,b])if(s.panel===id&&s.edge===3)s.edge=4;
 sideReport.push({where,centerDepthMm:y-P[0].y,baselineCenterDepthMm:52,upperBilateralArcMm:+(edgeLength(q,2)+edgeLength(q,3)).toFixed(3),originalSideDepthMm:46});
}
const same=q=>!q.id.startsWith('stand-');
assert.deepEqual(t.panels.filter(same),original.pattern.panels.filter(same));assert.deepEqual(w.items.filter(i=>i.id!==item.id),old.items.filter(i=>i.id!==item.id));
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

const wd=strToU8(JSON.stringify(w)),np={...p,name:'Vesna · Handkerchief V10 / Pale Bevel Bob V5',wardrobeHash:sha(wd)},pack=o=>zipSync(o,{level:1,mtime:new Date(2000,0,1)}),out=pack({...z,'project.json':strToU8(JSON.stringify(np)),'wardrobe.json':wd});await validate(out,sha);
const reopened=unzipSync(out),proj=j(reopened,'project.json');assert.deepEqual({...proj,name:p.name,wardrobeHash:p.wardrobeHash},p);assert.deepEqual(reopened['assets/'+p.attachments.groom.id],z['assets/'+p.attachments.groom.id]);assert.deepEqual(j(reopened,'wardrobe.json'),w);
await assert.rejects(validate(pack({...reopened,'wardrobe.json':z['wardrobe.json']}),sha));
const report={base:sha(src),native:sha(out),unchangedGroom:p.attachments.groom.id,sideReport,matched,geometry,source:'https://www.jp.square-enix.com/nierautomata/assets/img/character/id01_image.png',scope:'Original reshaped collar roll: lowered the center front and raised the center back, replacing the two free fabric boundary curves while preserving the original neckline and existing side seam endpoints. Same yoke, sleeves, V9 skirt and exact Pale Bevel V5. No actual wearer, fit or render.'};
fs.writeFileSync('Vesna-Handkerchief-V10-Pale-Bevel-Bob-V5.humanoit',out);fs.writeFileSync('verify-v10.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
