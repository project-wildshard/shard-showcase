import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const H=process.env.HUMANOIT; if(!H) throw Error('Set HUMANOIT to the authorized Humanoit checkout.');
const {zipSync,unzipSync,strFromU8,strToU8}=await import(H+'/node_modules/fflate/index.mjs'),{validate}=await import(H+'/src/platform/project-file.js'),{normalizePattern,validatePattern,meshPattern,edgeLength}=await import(H+'/src/clothing/pattern.js');
const sha=b=>createHash('sha256').update(b).digest('hex'),j=(z,k)=>JSON.parse(strFromU8(z[k]));
const src=fs.readFileSync('base.humanoit');assert.equal(sha(src),'8cbf0a5b051584d53141bb811c0f9569904bc8402a41f2565cd38085f822f9ed');
const z=unzipSync(src),p=j(z,'project.json'),old=j(z,'wardrobe.json'),w=structuredClone(old),item=w.items.find(i=>i.id==='tifa-ivory-shell'),original=old.items.find(i=>i.id===item.id),t=item.pattern;
const sp=(panel,edge,start=0,end=1)=>({panel,edge,start,end}),pt=(x,y,cx,cy)=>({x,y,...(cx==null?{}:{cx,cy})});
const back=t.panels.find(q=>q.id==='back'),oldBack=original.pattern.panels.find(q=>q.id==='back'),P=back.points;
const sideReport=[];
assert.ok(t.seams.every(({a,b})=>![a,b].some(q=>q.panel==='back'&&q.edge===5)));
back.name='Contoured rear coat with shaped center waist relief';
back.points=[...P.slice(0,5),{...P[5],cx:416,cy:683},pt(318,674,289,639),pt(270,642,250,643),pt(223,674,153,683),...P.slice(6)];
for(const {a,b} of t.seams)for(const s of [a,b])if(s.panel==='back'&&s.edge>5)s.edge+=3;
const r=structuredClone(item.regions.back);
for(const [side,edge,d,x,y] of [['right',5,101,1260,764],['left',8,89,1540,766]]){
 const w=edgeLength(back,edge,.10,.91),id='dusk-black-peplum-'+side;
 const p={id,name:'Dark fitted rear peplum wing '+side,placement:'back',grain:side==='right'?17:-17,spacing:7,
  layout:{x:x+w/2+(side==='right'?-84:84),y:y-150},offsetZ:1,
  points:[pt(x,y),pt(x+w,y),pt(x+w+23,y+d*.52,x+w-12,y+d*.90),pt(x+62,y+d,x+13,y+d*.63)]};
 t.panels.push(p);const material=structuredClone(r);material.name=p.name;Object.assign(material.material,{color:'#201e26',roughness:.78,opacity:1});item.regions[id]=material;
 t.seams.push({a:sp('back',edge,.10,.91),b:sp(id,0,1,0)});
 sideReport.push({side,outerHipPeplumDepthMm:d,coveredArcMm:+w.toFixed(3)});
}
const same=q=>q.id!=='back'&&!q.id.startsWith('dusk-black-peplum');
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

const wd=strToU8(JSON.stringify(w)),np={...p,name:'Verena · Dusk Courier V12 / Nightfall V3',wardrobeHash:sha(wd)},pack=o=>zipSync(o,{level:1,mtime:new Date(2000,0,1)}),out=pack({...z,'project.json':strToU8(JSON.stringify(np)),'wardrobe.json':wd});await validate(out,sha);
const reopened=unzipSync(out),proj=j(reopened,'project.json');assert.deepEqual({...proj,name:p.name,wardrobeHash:p.wardrobeHash},p);assert.deepEqual(reopened['assets/'+p.attachments.groom.id],z['assets/'+p.attachments.groom.id]);assert.deepEqual(j(reopened,'wardrobe.json'),w);
await assert.rejects(validate(pack({...reopened,'wardrobe.json':z['wardrobe.json']}),sha));
const report={base:sha(src),native:sha(out),unchangedGroom:p.attachments.groom.id,sideReport,matched,geometry,source:'https://www.thewitcher.com/us/en/witcher3',scope:'Original tailcoat contour: a high 52mm rear hem inset and matched dark peplum flares on the hips, leaving middle waist open for the retained independent girdle. Exact collar, sleeves, ivory pointed cuffs and outside outfit preserved. Native draft/synthetic meshing only; no actual wearer, fit, drape or render.'};
fs.writeFileSync('Verena-Dusk-Courier-V12-Nightfall-V3.humanoit',out);fs.writeFileSync('verify-v12.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
