import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const H=process.env.HUMANOIT; if(!H) throw Error('Set HUMANOIT to the authorized Humanoit checkout.');
const {zipSync,unzipSync,strFromU8,strToU8}=await import(H+'/node_modules/fflate/index.mjs'),{validate}=await import(H+'/src/platform/project-file.js'),{normalizePattern,validatePattern,meshPattern,edgeLength}=await import(H+'/src/clothing/pattern.js');
const sha=b=>createHash('sha256').update(b).digest('hex'),j=(z,k)=>JSON.parse(strFromU8(z[k]));
const src=fs.readFileSync('base.humanoit');assert.equal(sha(src),'a9f2456ab166eaac17f28465fc5718d492c38ee1c5c21496c5c98dab605360ee');
const z=unzipSync(src),p=j(z,'project.json'),old=j(z,'wardrobe.json'),w=structuredClone(old),item=w.items.find(i=>i.id==='sorel-gilt-dusk-tail-wrap'),original=old.items.find(i=>i.id===item.id),t=item.pattern;
const sp=(panel,edge,start=0,end=1)=>({panel,edge,start,end}),pt=(x,y,cx,cy)=>({x,y,...(cx==null?{}:{cx,cy})});
const front=t.panels.find(q=>q.id==='front'),back=t.panels.find(q=>q.id==='back');
const A=edgeLength(front,2,.08,.81), B=edgeLength(back,2,.06,.59);
const add=(id,name,points,x,y,color,offsetZ,placement)=>{
 const panel={id,name,placement,grain:9,spacing:7,points,layout:{x,y},offsetZ};t.panels.push(panel);
 const r=structuredClone(item.regions[placement]??item.regions.whole);r.name=name;
 Object.assign(r.material,{color,roughness:.75,opacity:1});item.regions[id]=r;return panel;
};
const x=1210,y=560,X=x+318,Y=y+528,S=168;
const a=add('gilt-coat-sidebridge-forward','Contoured indigo flank wrap with turn',[pt(x,y),pt(x+A,y),pt(x+A-36,y+S),pt(x+A-77,y+190,x+24,y+177),pt(x-10,y+89,x-18,y+32)],x-125,y-436,'#292737',3,'front');
const b=add('gilt-coat-sidebridge-back','Leather dusk shaped flank return',[pt(X,Y),pt(X+B,Y),pt(X+B-36,Y+S),pt(X+B-114,Y+195,X-15,Y+179),pt(X-15,Y+85,X-17,Y+43)],X-173,Y-432,'#44382f',2,'back');
const join=edgeLength(a,1);assert.ok(Math.abs(edgeLength(b,1)-join)<.001);
t.seams.push({a:sp(front.id,2,.08,.81),b:sp(a.id,0,1,0)},{a:sp(back.id,2,.06,.59),b:sp(b.id,0,1,0)},{a:sp(a.id,1),b:sp(b.id,1)});
for(const [id,edge] of [[front.id,2],[back.id,2]])assert.ok(original.pattern.seams.every(({a,b})=>![a,b].some(e=>e.panel===id&&e.edge===edge)));
assert.deepEqual(t.panels.slice(0,-2),original.pattern.panels);assert.deepEqual(t.seams.slice(0,-3),original.pattern.seams);assert.deepEqual(w.items.filter(i=>i.id!==item.id),old.items.filter(i=>i.id!==item.id));
const sideReport={frontFlankDraftDepthMm:190,rearReturnDraftDepthMm:195,frontMountMm:+A.toFixed(3),rearMountMm:+B.toFixed(3),joinedReturnMm:+join.toFixed(3),oppositeSideStillOpen:true};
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

const wd=strToU8(JSON.stringify(w)),np={...p,name:'Sorel · Gilt Dusk V8 / Half-Twist V4',wardrobeHash:sha(wd)},pack=o=>zipSync(o,{level:1,mtime:new Date(2000,0,1)}),out=pack({...z,'project.json':strToU8(JSON.stringify(np)),'wardrobe.json':wd});await validate(out,sha);
const reopened=unzipSync(out),proj=j(reopened,'project.json');assert.deepEqual({...proj,name:p.name,wardrobeHash:p.wardrobeHash},p);assert.deepEqual(reopened['assets/'+p.attachments.groom.id],z['assets/'+p.attachments.groom.id]);assert.deepEqual(j(reopened,'wardrobe.json'),w);
await assert.rejects(validate(pack({...reopened,'wardrobe.json':z['wardrobe.json']}),sha));
const report={base:sha(src),native:sha(out),unchangedGroom:p.attachments.groom.id,sideReport,matched,geometry,source:'https://gmedia.playstation.com/is/image/SIEPDC/clair-obscur-lune-screenshot-05-en-15may25?$1200px$',scope:'Original asymmetric side construction: an indigo contour and antique leather return structurally close part of one open flank beneath the wrap, preserve other flank and the previous front/neckline. Source only; exact wearer/drape and fit/render not available.'};
fs.writeFileSync('Sorel-Gilt-Dusk-V8-Half-Twist-V4.humanoit',out);fs.writeFileSync('verify-v8.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
