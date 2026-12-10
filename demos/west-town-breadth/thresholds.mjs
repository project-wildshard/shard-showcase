import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// The exact seed-31 door centers are on the north and south wall midpoints.
// Side bays are closed service shutters, not additional doors or paths.
const entries=[
 [13,'south','arch'],[14,'south','timber'],[20,'south','arch'],
 [27,'north','brick'],[35,'north','timber'],[36,'north','brick'],[37,'north','arch'],
 [28,'east','shutter'],[33,'east','shutter'],[43,'west','shutter']
];
const tones={
 arch:['#a19379','#5c5547','#3f473f','#a09579'],
 timber:['#766050','#514636','#4e625b','#917c63'],
 brick:['#9f7057','#624b42','#61544a','#ad9578'],
 shutter:['#9e957b','#514b3f','#50625b','#938a71']
};
const mod=(a)=>a-Math.floor(a);
function tintGeometry(geo,c,key){
 const points=geo.index?geo.toNonIndexed():geo;if(points!==geo)geo.dispose();
 const a=new Float32Array(points.attributes.position.count*3);
 for(let i=0;i<a.length;i+=3){
  const w=.89+.16*mod(Math.sin(key*83.234+Math.floor(i/18)*22.777)*17937.191);
  a[i]=c.r*w;a[i+1]=c.g*w;a[i+2]=c.b*w;
 }
 points.setAttribute('color',new T.BufferAttribute(a,3));return points;
}
const circ=(r,k,cy)=>[r*Math.cos(k),cy+r*Math.sin(k)];
function wedge(inner,outer,cy,low,high,depth){
 const s=new T.Shape();const p=[];
 for(let j=0;j<=3;j++)p.push(circ(outer,low+(high-low)*j/3,cy));
 for(let j=3;j>=0;j--)p.push(circ(inner,low+(high-low)*j/3,cy));
 p.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();
 return new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,steps:1});
}
function panel(radius,spring,half,Y,depth){
 const s=new T.Shape();
 s.moveTo(-half,Y);s.lineTo(half,Y);s.lineTo(half,spring);
 for(let j=0;j<=18;j++){
  const a=Math.PI*j/18;s.lineTo(half*Math.cos(a),spring+Math.sin(a)*radius);
 }
 s.lineTo(-half,Y);s.closePath();
 return new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,steps:1});
}
export function fitTownThresholds({scene,base,lots,floorY,excludeLots=new Set()}){
 const all=[], authored=[];
 const grab=new T.Raycaster(),n=new T.Vector3();
 base.traverse(o=>{if(o.isMesh)authored.push(o);});
 const seal={stone:[],wood:[],metal:[]};
 const tag=o=>{for(let p=o;p&&p!==base;p=p.parent){const m=p.name.match(/LOT[^0-9]*([0-9]+)/i);if(m)return Number(m[1]);}return null;};
 for(const [id,face,style] of entries){
  if(excludeLots.has(id))continue;
  const l=lots[id-1];if(l?.kind!=='house')throw Error('Unexpected threshold lot '+id);
  const dir={north:[0,-1],south:[0,1],east:[1,0],west:[-1,0]}[face];
  const [dx,dz]=dir; const side=dx!==0;
  const ix=side?(dx>0?l.x1-.40:l.x0+.40):(l.x0+l.x1)*.5;
  const iz=side?(l.z0+l.z1)*.5:(dz>0?l.z1-.40:l.z0+.40);
  const outline=new T.Box3();const origin=new T.Vector3(ix,0,iz);
  n.set(-dx,0,-dz);const proof=[];
  for(const y of [.84,1.42,2.05]){
   const eye=origin.clone().add(new T.Vector3(dx*.55,y,dz*.55));grab.set(eye,n);grab.far=.8;
   const hit=grab.intersectObjects(authored,false)[0];
   if(tag(hit?.object)!==id)throw Error('Threshold donor blocked for lot '+id+' at '+y);
   proof.push({y,donor:hit.object.name,recessBacking:+((.55-hit.distance).toFixed(4))});
  }
  const faceGround=floorY(ix+dx*.83,iz+dz*.83);
  if(faceGround===null||faceGround<-.08||faceGround>.20)throw Error('No original ground by lot '+id);
  const matrix=new T.Matrix4().makeRotationY(Math.atan2(dx,dz)).setPosition(ix,0,iz);
  const [surface,dark,oak,highlight]=tones[style].map(s=>new T.Color(s));
  let count=0;
  const put=(g,kind,c,x,y,z)=>{
   g.translate(x,y,z).applyMatrix4(matrix);g.computeBoundingBox();outline.union(g.boundingBox);
   seal[kind].push(tintGeometry(g,c,id+count++*.793));
  };
  const box=(kind,c,w,h,d,u,v,z)=>put(new T.BoxGeometry(w,h,d),kind,c,u,v,z);
  const opening=style==='shutter'?1.28:style==='timber'?1.19:style==='brick'?1.08:1.10;
  const spring=style==='shutter'?1.75:style==='brick'?1.97:2.00;
  const top=style==='shutter'?2.46:style==='timber'?2.77:spring+opening;
  const lower= style==='shutter'?.54:.04;
  // A deeply shaded inner panel sits in front of the old closed leaf, inside the new returns.
  if(style==='arch'||style==='brick')put(panel(opening,spring,opening,lower,.040),'wood',dark,0,0,.139);
  else box('wood',dark,opening*2,top-lower,.037,0,(top+lower)*.5,.17);
  const lip=style==='brick'?.28:style==='shutter'?.23:.29;
  if(style==='arch'||style==='brick'){
    for(let col=0;col<2;col++){
      const direction=col?1:-1;
      for(let j=0;j<6;j++){
        const band=spring/6;
        box('stone',surface.clone().lerp(highlight,(j%3)*.13),lip+(j===0?.11:0),band-.017,.269,
        direction*(opening+lip*.5),band*(j+.5),.23);
      }
    }
    for(let k=0;k<13;k++){
      const w=Math.PI/13,s=k*w+.013,e=(k+1)*w-.013;
      put(wedge(opening,opening+lip+(k===6?.07:0),spring,s,e,.264),'stone',surface.clone().lerp(highlight,(k%4)*.14),0,0,.102);
    }
  }else{
    for(const side of [-1,1])box(style==='timber'?'wood':'stone',surface,lip,top-lower,.272,side*(opening+lip*.5),(top+lower)*.5,.232);
    box(style==='timber'?'wood':'stone',surface,2*(opening+lip)+.18,.25,.273,0,top+.097,.233);
    box('wood',highlight,opening*2+.15,.090,.235,0,top-.075,.220);
  }
  if(style==='shutter'){
   for(let i=0;i<11;i++)box('wood',oak.clone().lerp(dark,.18*(i%3)),opening*2-.24,.104,.058,0,.71+i*.136,.235);
   for(const u of [-.76,0,.76])box('wood',dark,.058,1.59,.069,u,1.43,.249);
  }else{
   const leafW=1.57, planks=10;
   for(let i=0;i<planks;i++){
    const u=-leafW*.5+(i+.5)*leafW/planks;
    box('wood',oak.clone().lerp(dark,(i%3)*.14),leafW/planks-.013,2.02,.068,u,1.055,.229);
   }
   for(const y of [.59,1.68])box('wood',dark,leafW+.10,.114,.088,0,y,.252);
   for(const u of [-leafW*.32,leafW*.32])box('wood',surface,.047,1.80,.035,u,1.06,.267);
   box('metal',new T.Color('#524b38'),.18,.247,.08,.22,1.28,.271);
   if(style==='arch'||style==='brick')for(const x of [-.57,-.30,0,.30,.57]){
    const hh=spring+Math.sqrt(opening*opening-x*x)-2.30;
    box('wood',oak,.11,hh,.076,x,2.30+hh*.5,.247);
   }
  }
  box('stone',highlight,2*(opening+lip)+.17,.17,.27,0,style==='shutter'?.51:.115,.227);
  // Everything behind the registered exterior lot limit, even the foremost jamb.
  if(outline.min.x<l.x0-.0001||outline.max.x>l.x1+.0001||outline.min.z<l.z0-.0001||outline.max.z>l.z1+.0001)throw Error('Threshold overhang escaped lot '+id);
  all.push({id,face,style,originalSamples:proof,outsideGroundY:faceGround,addedFootprint:[outline.min.x,outline.max.x,outline.min.z,outline.max.z]});
 }
 let tris=0;const root=new T.Group();root.name='Closed street thresholds and service shutters';
 for(const [kind,list] of Object.entries(seal)){
  const geo=mergeGeometries(list);list.forEach(g=>g.dispose());
  tris+=geo.attributes.position.count/3;
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:kind==='stone'?.94:.82,metalness:kind==='metal'?.23:0});
  const mesh=new T.Mesh(geo,mat);mesh.name=kind+' thresholds';mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
 }
 scene.add(root);
 return {entries:all,addedMeshes:root.children.length,addedTriangles:tris,colliderChange:false,allPanelsClosed:true};
}
