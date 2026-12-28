import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const H=process.env.HUMANOIT; if(!H) throw Error('Set HUMANOIT to the authorized Humanoit checkout.');
const {zipSync,unzipSync,strFromU8,strToU8}=await import(H+'/node_modules/fflate/index.mjs'),{validate}=await import(H+'/src/platform/project-file.js'),{normalizePattern,validatePattern,meshPattern,edgeLength}=await import(H+'/src/clothing/pattern.js');
const sha=b=>createHash('sha256').update(b).digest('hex'),j=(z,k)=>JSON.parse(strFromU8(z[k]));
const src=fs.readFileSync('base.humanoit');assert.equal(sha(src),'196ad20ded1a9130ab76604ddc734e36f2240216fc221b17d81d302dd4e12438');
const z=unzipSync(src),p=j(z,'project.json'),old=j(z,'wardrobe.json'),w=structuredClone(old),item=w.items.find(i=>i.id==='ren-oxblood-forearm-wrap'),original=old.items.find(i=>i.id===item.id),t=item.pattern;
const sp=(panel,edge,start=0,end=1)=>({panel,edge,start,end}),pt=(x,y,cx,cy)=>({x,y,...(cx==null?{}:{cx,cy})});
const sideReport=[];
for(const [side,depth] of [['L',67],['R',62]]){
 const id='oxblood-bind-'+side, cuff=t.panels.find(q=>q.id===id),P=cuff.points,y=P[0].y,x=P[0].x,w=P[1].x-x;
 cuff.name='Curved fitted oxblood gauntlet closure '+side;
 cuff.points=[P[0],P[1],{...P[2],cx:x+w*.80,cy:y+43},pt(x+w*.59,y+depth,x+w*.31,y+depth+5),P[3]];
 assert.ok(original.pattern.seams.every(({a,b})=>![a,b].some(e=>e.panel===id&&e.edge===2)));
 for(const {a,b} of t.seams)for(const edge of [a,b])if(edge.panel===id&&edge.edge===3)edge.edge=4;
 const len=edgeLength(cuff,3,.20,.84),X=x+89,Y=y+119;
 const fold={id:'ren-curved-gauntlet-facing-'+side,name:'Charcoal sewn gauntlet-underturn '+side,placement:cuff.placement,grain:18,spacing:6,offsetZ:-2,layout:{x:X+len*.5-32,y:Y-623},points:[pt(X,Y),pt(X+len,Y),pt(X+len-13,Y+27,X+len*.62,Y+38),pt(X+11,Y+33)]};
 t.panels.push(fold);const r=structuredClone(item.regions[id]);r.name=fold.name;Object.assign(r.material,{color:'#25242a',roughness:.74,opacity:1});item.regions[fold.id]=r;
 t.seams.push({a:sp(id,3,.20,.84),b:sp(fold.id,0,1,0)});
 sideReport.push({side,formerDepthMm:41,newAsymPeakMm:depth,forearmJoinMm:168,sewnUnderturnMm:+len.toFixed(3)});
}
const same=q=>!q.id.startsWith('oxblood-bind')&&!q.id.startsWith('ren-curved-gauntlet');
assert.deepEqual(t.panels.filter(same),original.pattern.panels.filter(same));assert.deepEqual(t.tacks,original.pattern.tacks);assert.deepEqual(w.items.filter(i=>i.id!==item.id),old.items.filter(i=>i.id!==item.id));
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

const wd=strToU8(JSON.stringify(w)),np={...p,name:'Ren · Knuckle Relay V14',wardrobeHash:sha(wd)},pack=o=>zipSync(o,{level:1,mtime:new Date(2000,0,1)}),out=pack({...z,'project.json':strToU8(JSON.stringify(np)),'wardrobe.json':wd});await validate(out,sha);
const reopened=unzipSync(out),proj=j(reopened,'project.json');assert.deepEqual({...proj,name:p.name,wardrobeHash:p.wardrobeHash},p);assert.deepEqual(reopened['assets/'+p.attachments.groom.id],z['assets/'+p.attachments.groom.id]);assert.deepEqual(j(reopened,'wardrobe.json'),w);
await assert.rejects(validate(pack({...reopened,'wardrobe.json':z['wardrobe.json']}),sha));
const report={base:sha(src),native:sha(out),unchangedGroom:p.attachments.groom.id,sideReport,matched,geometry,source:'https://blog.playstation.com/2020/02/13/new-final-fantasy-vii-remake-screenshots-show-red-xiii-side-quests-and-more',scope:'Re-cut cuff closure shape using curved asymmetric free edges and two charcoal interior cloth underturns attached to them. Whole forearm body, guards, previous skirt/pleats/suspenders, exact face/body and Night Ribbon retained. No wearable fit/photo verified.'};
fs.writeFileSync('Ren-Knuckle-Relay-V14.humanoit',out);fs.writeFileSync('verify-v14.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
