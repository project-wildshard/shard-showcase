import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const H=process.env.HUMANOIT; if(!H) throw Error('Set HUMANOIT to the authorized Humanoit checkout.');
const {zipSync,unzipSync,strFromU8,strToU8}=await import(H+'/node_modules/fflate/index.mjs'),{validate}=await import(H+'/src/platform/project-file.js'),{normalizePattern,validatePattern,meshPattern,edgeLength}=await import(H+'/src/clothing/pattern.js');
const sha=b=>createHash('sha256').update(b).digest('hex'),j=(z,k)=>JSON.parse(strFromU8(z[k]));
const src=fs.readFileSync('base.humanoit');assert.equal(sha(src),'0fd2891741f43679afd411d3b2dc34da76bde3081f1bcec44a6843fb9f74c60f');
const z=unzipSync(src),p=j(z,'project.json'),old=j(z,'wardrobe.json'),w=structuredClone(old),item=w.items.find(i=>i.id==='hani-red-willow-crossover'),original=old.items.find(i=>i.id===item.id),t=item.pattern;
const sp=(panel,edge,start=0,end=1)=>({panel,edge,start,end}),pt=(x,y,cx,cy)=>({x,y,...(cx==null?{}:{cx,cy})});
const sideReport=[];
for(const [side,profile] of [['left',{advance:73,depth:108,x:.53,at:1}],['right',{advance:38,depth:66,x:.58,at:-1}]]){
 const id='willow-wrap-collar-'+side,p=t.panels.find(q=>q.id===id),P=p.points,y=P[0].y,x=P[0].x,w=P[1].x-x;
 const tip={x:x+w*profile.x,y:y+profile.depth};
 p.name=(side==='left'?'High sweeping plum crossover':'Recessed tapering return')+' '+side;
 p.points=[P[0],P[1],{...P[2],cx:P[2].x-w*.17,cy:P[2].y+profile.advance*.72},{...tip,cx:x+w*.28,cy:y+profile.depth*1.03},P[3]];
 for(const {a,b} of t.seams)for(const s of [a,b])if(s.panel===id&&s.edge===3)s.edge=4;
 sideReport.push({side,depthMm:profile.depth,upperNewArcMm:+edgeLength(p,2).toFixed(3),lowerNewArcMm:+edgeLength(p,3).toFixed(3)});
 if(side==='left'){
  const len=edgeLength(p,3,.18,.91),X=2523,Y=484;
  const fold={id:'willow-oxblood-inner-neck-turn',name:'Deep oxblood inner collar fold',placement:'front',grain:24,spacing:7,offsetZ:-2,layout:{x:X+len*.5-124,y:Y-238},points:[pt(X,Y),pt(X+len,Y),pt(X+len-11,Y+25,X+len*.69,Y+39),pt(X+9,Y+41)]};
  t.panels.push(fold);const r=structuredClone(item.regions[id]);r.name=fold.name;Object.assign(r.material,{color:'#782f39',roughness:.71,opacity:1});item.regions[fold.id]=r;
  t.seams.push({a:sp(id,3,.18,.91),b:sp(fold.id,0,1,0)});sideReport[0].underFoldJoinMm=+len.toFixed(3);
 }
}
const same=q=>!['willow-wrap-collar-left','willow-wrap-collar-right','willow-oxblood-inner-neck-turn'].includes(q.id);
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

const wd=strToU8(JSON.stringify(w)),np={...p,name:'Hani · Red Willow V8 / Plum Coil V7',wardrobeHash:sha(wd)},pack=o=>zipSync(o,{level:1,mtime:new Date(2000,0,1)}),out=pack({...z,'project.json':strToU8(JSON.stringify(np)),'wardrobe.json':wd});await validate(out,sha);
const reopened=unzipSync(out),proj=j(reopened,'project.json');assert.deepEqual({...proj,name:p.name,wardrobeHash:p.wardrobeHash},p);assert.deepEqual(reopened['assets/'+p.attachments.groom.id],z['assets/'+p.attachments.groom.id]);assert.deepEqual(j(reopened,'wardrobe.json'),w);
await assert.rejects(validate(pack({...reopened,'wardrobe.json':z['wardrobe.json']}),sha));
const report={base:sha(src),native:sha(out),unchangedGroom:p.attachments.groom.id,sideReport,matched,geometry,source:'https://www.sa.playblackdesert.com/es-mx/GameInfo/Class?classType=15',scope:'New asymmetric cut on both native collar drafts: wide rising plum crossing with a sewn oxblood underfold and recessed tapered opposite low return. Original collar/neck body join seams, ivory tongue, sleeves, drapes, exact face/body and Plum Coil V7 retained. Synthetic mesher only and no wearer, fit, drape or photo.'};
fs.writeFileSync('Hani-Red-Willow-V8-Plum-Coil-V7.humanoit',out);fs.writeFileSync('verify-v8.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
