import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const H=process.env.HUMANOIT; if(!H) throw Error('Set HUMANOIT to the authorized Humanoit checkout.');
const {zipSync,unzipSync,strFromU8,strToU8}=await import(H+'/node_modules/fflate/index.mjs'),{validate}=await import(H+'/src/platform/project-file.js'),{normalizePattern,validatePattern,meshPattern,edgeLength}=await import(H+'/src/clothing/pattern.js');
const sha=b=>createHash('sha256').update(b).digest('hex'),j=(z,k)=>JSON.parse(strFromU8(z[k]));
const src=fs.readFileSync('base.humanoit');assert.equal(sha(src),'9955707eb31e6c6feef5e1eb0baec4dd76b37adb1aa2a47c6216fbe27ad1b086');
const z=unzipSync(src),p=j(z,'project.json'),old=j(z,'wardrobe.json'),w=structuredClone(old),item=w.items.find(i=>i.id==='ren-knife-pleated-overskirt'),original=old.items.find(i=>i.id===item.id),t=item.pattern;
const sp=(panel,edge,start=0,end=1)=>({panel,edge,start,end}),pt=(x,y,cx,cy)=>({x,y,...(cx==null?{}:{cx,cy})});
const front=t.panels.find(q=>q.id==='front'),back=t.panels.find(q=>q.id==='back'),sideReport=[];
for(const [side,edge,start,end,w,x,y] of [['right',2,.38,1,66,1140,342],['left',4,0,.58,54,1370,448]]){
 const ix=t.seams.findIndex(({a,b})=>a.panel==='front'&&b.panel==='back'&&a.edge===edge&&b.edge===edge);
 assert.ok(ix>=0);const old=t.seams[ix];assert.equal(old.a.start,0);assert.equal(old.a.end,1);
 const s=side==='right'?sp('front',edge,0,start):sp('front',edge,end,1),r=side==='right'?sp('back',edge,0,start):sp('back',edge,end,1);
 t.seams[ix]={a:s,b:r};
 const A=edgeLength(front,edge,start,end),B=edgeLength(back,edge,start,end);assert.ok(Math.abs(A-B)<.001);
 const d=Math.sqrt(A*A-w*w/4);
 const id='knuckle-swing-godet-'+side, panel={id,name:'Contrast charcoal vent godet '+side,placement:'front',grain:0,spacing:6,points:[pt(x,y),pt(x+w/2,y+d,x,y+d+5),pt(x-w/2,y+d)],layout:{x:x+(side==='right'?-290:290),y:y-d+42},offsetZ:-2};
 t.panels.push(panel);const rgn=structuredClone(item.regions.front??item.regions.whole);rgn.name=panel.name;Object.assign(rgn.material,{color:'#25252e',roughness:.76});item.regions[id]=rgn;
 t.seams.push({a:sp(front.id,edge,start,end),b:sp(id,0,side==='right'?0:1,side==='right'?1:0)},{a:sp(back.id,edge,start,end),b:sp(id,2,side==='right'?1:0,side==='right'?0:1)});
 assert.equal(side==='right'?s.end:s.start,side==='right'?start:end);
 sideReport.push({side,rawHemSpreadMm:w,slantedSideJoinMm:+A.toFixed(3),apexToHemMm:+d.toFixed(3)});
}
assert.deepEqual(t.panels.slice(0,-2),original.pattern.panels);assert.deepEqual(t.pleats,original.pattern.pleats);assert.deepEqual(w.items.filter(i=>i.id!==item.id),old.items.filter(i=>i.id!==item.id));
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

const wd=strToU8(JSON.stringify(w)),np={...p,name:'Ren · Knuckle Relay V13',wardrobeHash:sha(wd)},pack=o=>zipSync(o,{level:1,mtime:new Date(2000,0,1)}),out=pack({...z,'project.json':strToU8(JSON.stringify(np)),'wardrobe.json':wd});await validate(out,sha);
const reopened=unzipSync(out),proj=j(reopened,'project.json');assert.deepEqual({...proj,name:p.name,wardrobeHash:p.wardrobeHash},p);assert.deepEqual(reopened['assets/'+p.attachments.groom.id],z['assets/'+p.attachments.groom.id]);assert.deepEqual(j(reopened,'wardrobe.json'),w);
await assert.rejects(validate(pack({...reopened,'wardrobe.json':z['wardrobe.json']}),sha));
const report={base:sha(src),native:sha(out),unchangedGroom:p.attachments.groom.id,sideReport,matched,geometry,source:'https://blog.playstation.com/2020/02/13/new-final-fantasy-vii-remake-screenshots-show-red-xiii-side-quests-and-more',scope:'Original integral skirt-godet cut: lower side stitch intervals replaced by two genuinely sewn graphite fabric inserts, leaving upper join and all knife pleats unchanged. Adds cut hem allowance only; movement, exact wearer fit, cloth simulation and render remain unverified.'};
fs.writeFileSync('Ren-Knuckle-Relay-V13.humanoit',out);fs.writeFileSync('verify-v13.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
