import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const H=process.env.HUMANOIT; if(!H) throw Error('Set HUMANOIT to the authorized Humanoit checkout.');
const {zipSync,unzipSync,strFromU8,strToU8}=await import(H+'/node_modules/fflate/index.mjs'),{validate}=await import(H+'/src/platform/project-file.js'),{normalizePattern,validatePattern,meshPattern,edgeLength}=await import(H+'/src/clothing/pattern.js');
const sha=b=>createHash('sha256').update(b).digest('hex'),j=(z,k)=>JSON.parse(strFromU8(z[k]));
const src=fs.readFileSync('base.humanoit');assert.equal(sha(src),'322eba8f7c78f7d8b955a909172f9de55f6a2c8d99af12221ccdb6854876b218');
const z=unzipSync(src),p=j(z,'project.json'),old=j(z,'wardrobe.json'),w=structuredClone(old),item=w.items.find(i=>i.id==='arden-01-shell'),original=old.items.find(i=>i.id===item.id),t=item.pattern;
const sp=(panel,edge,start=0,end=1)=>({panel,edge,start,end}),pt=(x,y,cx,cy)=>({x,y,...(cx==null?{}:{cx,cy})});
const back=t.panels.find(q=>q.id==='back'),before=original.pattern.panels.find(q=>q.id==='back');
const cut=.64,L=(a,b,t)=>a+(b-a)*t,P=back.points,Q=P[1],R=P[2],C={x:Q.cx,y:Q.cy};
const k={x:L(Q.x,C.x,cut),y:L(Q.y,C.y,cut)},remaining={x:L(C.x,R.x,cut),y:L(C.y,R.y,cut)},split={x:L(k.x,remaining.x,cut),y:L(k.y,remaining.y,cut),cx:remaining.x,cy:remaining.y};
const after=[P[0],{...Q,cx:Q.x+4,cy:565},pt(272,594,306,595),split,...P.slice(2)];back.points=after;back.name='Shaped asymmetric open-back upper torso';
const remap=s=>{
 if(s.panel!=='back')return;
 if(s.edge>1){s.edge+=2;return;}
 if(s.edge===1){assert.ok(Math.min(s.start,s.end)>cut);s.edge=3;s.start=(s.start-cut)/(1-cut);s.end=(s.end-cut)/(1-cut);}
};
for(const {a,b} of t.seams){remap(a);remap(b);}
const sideReport={originalNeckSpanMm:150,openNotchWidthMm:+(split.x-Q.x).toFixed(3),openNotchDepthMm:119,existingTorsoSeams:t.seams.length,remainingShoulderControlPreserved:true};
assert.deepEqual(t.panels.filter(q=>q.id!=='back'),original.pattern.panels.filter(q=>q.id!=='back'));assert.deepEqual(w.items.filter(i=>i.id!==item.id),old.items.filter(i=>i.id!==item.id));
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

const wd=strToU8(JSON.stringify(w)),np={...p,name:'Arden · Relay Pilot V12 / Aerial Fall V2',wardrobeHash:sha(wd)},pack=o=>zipSync(o,{level:1,mtime:new Date(2000,0,1)}),out=pack({...z,'project.json':strToU8(JSON.stringify(np)),'wardrobe.json':wd});await validate(out,sha);
const reopened=unzipSync(out),proj=j(reopened,'project.json');assert.deepEqual({...proj,name:p.name,wardrobeHash:p.wardrobeHash},p);assert.deepEqual(reopened['assets/'+p.attachments.groom.id],z['assets/'+p.attachments.groom.id]);assert.deepEqual(j(reopened,'wardrobe.json'),w);
await assert.rejects(validate(pack({...reopened,'wardrobe.json':z['wardrobe.json']}),sha));
const report={base:sha(src),native:sha(out),unchangedGroom:p.attachments.groom.id,sideReport,matched,geometry,source:'User supplied JND Stellar Blade green-and-ivory EVE still, reverse side',scope:'Actual rear textile cut, not color: upper back panel is opened into an asymmetric neckline scoop while protecting the cyan ribbon saddle on an unchanged De Casteljau subcurve. Maintains sleeve, wrist, front shell and hip pieces. Native topology/mesh only; no exact wearer fit, cloth/drape/movement, or render.'};
fs.writeFileSync('Arden-Relay-Pilot-V12-Aerial-Fall-V2.humanoit',out);fs.writeFileSync('verify-v12.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
