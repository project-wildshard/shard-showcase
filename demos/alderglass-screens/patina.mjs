import * as T from 'three';

// Artwork in local metres so the artist can change color and repairs without
// unwrapping or replacing the exact archived screen.
const palettes={
 'Saffron dyed duck cloth':{color:0xffffff,roughness:.84,metalness:0,layer:1},
 'Slate-blue waxed canvas':{color:0xffffff,roughness:.76,metalness:0,layer:1},
 'Worn orange seam binding':{color:0x82735a,roughness:.86,metalness:0,layer:2},
 'Old amber powder coat':{color:0x9a7044,roughness:.70,metalness:.26,layer:3},
 'Warm graphite steel':{color:0x4c514f,roughness:.66,metalness:.59,layer:3},
 'Rain-brushed zinc joint collars':{color:0x77766d,roughness:.59,metalness:.63,layer:3},
 'Weathered deep basalt':{color:0x4b4d43,roughness:.93,metalness:.01,layer:4},
 'Oxidised hardware':{color:0x716759,roughness:.73,metalness:.53,layer:3}
};
const randSeed=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
export function canvasPattern(family=0){
 const c=document.createElement('canvas');c.width=2048;c.height=1024;
 const ctx=c.getContext('2d'),w=c.width,h=c.height,buf=ctx.createImageData(w,h),r=randSeed(301116+family*429);
 const clamp=T.MathUtils.clamp;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=(y*w+x)*4,u=x/w,v=y/h,lower=T.MathUtils.smoothstep(v,.495,.539);
  const broad=(Math.sin(u*16.6+v*7.1)*.33+Math.sin(u*35.5-v*18.7)*.14+Math.cos(u*76.4+v*19.4)*.07);
  const stain=T.MathUtils.smoothstep(Math.cos(u*37.2+Math.sin(u*14.1)*1.9),.27,.97)*(1-T.MathUtils.smoothstep(v,.035,.67));
  const damp=T.MathUtils.smoothstep(v,.79+.085*broad,.965)*(.38+.62*Math.sin(u*17.1+1.8)**2);
  const rect=Math.min(u,1-u)*2;
  const edge=1-T.MathUtils.smoothstep(rect,.025,.245);
  const wax=.48*Math.sin(u*282+Math.sin(v*12))+Math.sin(u*54+v*5)*.63;
  const stitch=(((x>>1)+(y>>1))%4<2?2.4:-1.8);
  const shade=1.04+.15*broad-.19*stain-.27*damp-.155*edge;
  const upper=[[133,136,106],[126,129,111],[117,126,110]][family],bottom=[[57,76,73],[65,77,68],[55,68,71]][family];
  for(let k=0;k<3;k++)buf.data[i+k]=clamp((upper[k]*(1-lower)+bottom[k]*lower)*shade + stitch + wax*4 + (r()-.5)*8,0,255);
  buf.data[i+3]=255;
 }
 ctx.putImageData(buf,0,0);
 function thread(x,y,w,h,tone){
  ctx.save();ctx.strokeStyle=tone;ctx.lineWidth=1.8;ctx.setLineDash([7,5]);
  ctx.strokeRect(x+7,y+7,w-14,h-14);ctx.restore();
 }
 const patches=[
  [[154,144,252,202,'#777b5b'],[1261,695,373,185,'#4e6661'],[1567,265,232,204,'#867e5d'],[451,707,197,193,'#415451']],
  [[101,473,294,334,'#627365'],[1467,137,343,233,'#777960'],[1011,775,176,170,'#445950']],
  [[522,195,332,240,'#778070'],[1810,135,180,247,'#777860'],[384,682,484,230,'#546458'],[1513,727,228,135,'#616b51']]
 ][family];
 for(const [x,y,w,h,fill] of patches){
  const fillGradient=ctx.createLinearGradient(x,y,x+w,y+h);fillGradient.addColorStop(0,fill);fillGradient.addColorStop(1,'#585744');
  ctx.fillStyle='#353f37';ctx.fillRect(x-3,y-3,w+6,h+6);ctx.fillStyle=fillGradient;ctx.fillRect(x,y,w,h);
  ctx.globalAlpha=.11;
  for(let j=3;j<h;j+=4){ctx.strokeStyle=j%8===3?'#e1d5aa':'#0d1d17';ctx.beginPath();ctx.moveTo(x,y+j);ctx.lineTo(x+w,y+j);ctx.stroke();}
  ctx.globalAlpha=1;thread(x,y,w,h,'#a5a484');
 }
 ctx.fillStyle='#454c3b44';for(const x of [118,702,1362,1931])ctx.fillRect(x-5,6,10,1010);
 for(const x of [118,702,1362,1931]){
  ctx.strokeStyle='#b3a98166';ctx.setLineDash([8,6]);ctx.lineWidth=1.6;
  for(const k of [-5,5]){ctx.beginPath();ctx.moveTo(x+k,7);ctx.lineTo(x+k,h-7);ctx.stroke();}
 }
 ctx.setLineDash([]);
 for(const y of [34,491,513,968,992]){
  ctx.fillStyle='#252b234c';ctx.fillRect(0,y-4,w,8);ctx.strokeStyle='#b8aa7969';ctx.lineWidth=1.7;ctx.setLineDash([9,6]);
  ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();
 }
 ctx.setLineDash([]);
 // Faded depot designation; orientation corrected separately for each side.
 if(family!==2){
 ctx.save();ctx.translate(family===0?928:507,family===0?232:352);ctx.rotate(family===0?-.035:.016);
 ctx.fillStyle='#303c32aa';ctx.fillRect(-18,-72,415,149);
 ctx.strokeStyle='#b7ad826b';ctx.lineWidth=3;ctx.strokeRect(-9,-63,397,131);
 ctx.fillStyle='#ded0a190';ctx.font='bold 65px monospace';ctx.fillText(family===0?'E 0 3':'D R A I N',15,0);
 ctx.font='22px monospace';ctx.fillText(family===0?'ALDERGLASS  /  INTAKE':'SERVICE  /  B3',15,34);
 for(let i=0;i<1300;i++){const x=r()*410-16,y=r()*146-72;ctx.fillStyle=i%4?'#69695225':'#21271c25';ctx.fillRect(x,y,1+r()*5,1+r()*3);}
 ctx.restore();
 }
 const result=document.createElement('canvas');result.width=1024;result.height=512;
 result.getContext('2d').drawImage(c,0,0,1024,512);
 const tex=new T.CanvasTexture(result);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 return tex;
}
function materialFor(original,spec,map){
 const m=original.clone();
 m.name=original.name+' · Alderglass refinish';
 m.color.setHex(spec.color);m.roughness=spec.roughness;m.metalness=spec.metalness;
 m.customProgramCacheKey=()=> 'alderglass-screen-'+spec.layer;
 m.onBeforeCompile=shader=>{
  shader.uniforms.screenThreads={value:map};
  const varying='varying vec3 screenP;varying vec2 screenSeed;\n';
  shader.vertexShader=varying+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nscreenP=position;screenSeed=modelMatrix[3].xz;');
  shader.fragmentShader=varying+'uniform sampler2D screenThreads;\n'+shader.fragmentShader;
  let body='';
  if(spec.layer===1){
   body=`
    float xu=clamp(screenP.x/7.125+.5,.002,.998);
    float yu=clamp((screenP.y-2.36)/3.72,.002,.998);
    if(!gl_FrontFacing)xu=1.-xu;
    vec3 canvas=texture2D(screenThreads,vec2(xu,yu)).rgb;
    float dye=sin(dot(screenSeed,vec2(.412,.374)))*.051;
    float ribs=sin(screenP.x*7.4+sin(screenP.y*1.53)*.72);
    float across=.905+.115*smoothstep(-1.,1.,ribs)+dye;
    diffuseColor.rgb*=canvas*across;
   `;
  }else{
   body=`
    float fleck=fract(sin(dot(floor(screenP*144.),vec3(27.113,321.154,18.176)))*4358.5145);
    float stripe=.5+.5*sin(28.*screenP.x+18.*abs(screenP.z)+sin(screenP.y*4.2));
    float residue=smoothstep(.39,.88,.49+.27*sin(dot(screenP,vec3(8.25,3.13,10.96)))+.24*sin(screenP.y*2.9+screenP.x*1.7));
    diffuseColor.rgb*=.78+.19*stripe+.13*fleck;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.094,.053,.029),residue*${spec.layer===3?'.30':'.12'});
   `;
  }
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+body);
 };
 return m;
}
export function refinishSource(model,activate){
 const seen=new Map(),shape=[];
 model.traverse(o=>{
  if(!o.isMesh)return;
  const before=o.material;
  if(Array.isArray(before)||!palettes[before.name])throw Error('Unexpected archive primitive material');
  const count=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;
  o.geometry.computeBoundingBox();
  shape.push({name:before.name,triangles:count,bounds:[o.geometry.boundingBox.min.toArray(),o.geometry.boundingBox.max.toArray()]});
  if(!seen.has(before.name))seen.set(before.name,before);
 });
 if(seen.size!==8)throw Error('Expected all eight archived screen materials');
 const finishSets=[];
 if(activate){
  const metal=new Map();
  for(const [name,original] of seen){
   const p=palettes[name];
   if(p.layer!==1)metal.set(name,materialFor(original,p,null));
  }
  for(let family=0;family<3;family++){
   const map=canvasPattern(family),set=new Map(metal);
   for(const [name,original] of seen){
    const p=palettes[name];
    if(p.layer===1)set.set(name,materialFor(original,p,map));
   }
   finishSets.push(set);
  }
 }
 return {shape,apply(screen,ordinal){
  if(!activate)return;
  const set=finishSets[Number(ordinal)%3];
  screen.traverse(o=>{if(o.isMesh)o.material=set.get(o.material.name);});
 }};

}
