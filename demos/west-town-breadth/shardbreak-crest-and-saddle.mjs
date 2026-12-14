import * as T from 'three';
const S=T.MathUtils.smoothstep,cols=268,faceRows=79,capRows=19;
const plan=[
 // Deliberate one-sided heights, not a ridge repeated every few metres.
 {z:-90,left:18,right:14,high:5.6,flute:.64},
 {z:-52,left:11,right:18,high:7.25,flute:.84},
 {z:-18,left:16,right:10,high:10.25,flute:.82},
 {z:18,left:18,right:8,high:4.55,flute:.57},
 {z:30,left:8,right:14,high:15.25,flute:1.11},
 {z:60,left:13,right:20,high:7.95,flute:.83},
 {z:98,left:15,right:21,high:3.90,flute:.55},
];
const roll=(z,c,w)=>Math.exp(-(((z-c)/w)**2));
function spine(z){
 let y=0,shoulder=0;
 for(const q of plan){
  const d=z-q.z,u=d<0?d/q.left:d/q.right;
  const massif=Math.max(0,1.-Math.abs(u))**1.46;
  const spires=Math.max(0,1.-Math.abs((d+q.flute*1.8)/(6.3+q.flute)))**2.;
  let pulse=massif*(.73+.27*Math.sin(d*1.85+q.z)**2)+.21*spires;
  y+=q.high*pulse;
  shoulder+=pulse*(d<0?.72:-.59)*q.flute;
 }
 const gap=3.98*roll(z,46,9.2)+2.44*roll(z,-36,7.5)+3.22*roll(z,1.6,10.2);
 return [y-gap,shoulder];
}
export function ridgeTreatment(z,y,t,cap=0){
 const protection=S(y,41.2,47.8);
 const crown=S(t,.72,.986)*(1.-S(cap,.068,.669));
 const [peak,notch]=spine(z),weight=protection*crown;
 return [weight*(notch*.70+peak*.027),weight*peak];
}
export function buildShardbreakCrestAndSaddle(scene){
 const object=scene.getObjectByName('Stratified rock and vegetated cap');
 const galleries=scene.getObjectByName('Shardbreak Cistern · galleries and waterkeepers’ ledges');
 if(!object?.isMesh||!galleries?.isGroup)throw Error('Missing original Shardbreak lower shell and ledges');
 const original=object.geometry,pos=original.getAttribute('position'),colors=original.getAttribute('color');
 if(pos.count!==cols*(faceRows+capRows)||colors.count!==pos.count||!original.index)
  throw Error('The signed escarpment topology changed');
 const edit=original.clone(),xyz=edit.getAttribute('position'),paint=edit.getAttribute('color');
 const pale=new T.Color('#a59d85'),slate=new T.Color('#747667');
 let protectedVerts=0,moved=0,delta=0,maxY=-Infinity,join=0;
 for(let i=0;i<pos.count;i++){
  const j=Math.floor(i/cols),x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),t=Math.min(1,j/(faceRows-1)),
   q=j<faceRows?0:(j-faceRows)/(capRows-1),[sx,dy]=ridgeTreatment(z,y,t,q);
  if(y<=41.2){if(dy!==0||sx!==0)throw Error('A protected lower cliff, aperture, or runnel moved');protectedVerts++;}
  if(Math.abs(dy)+Math.abs(sx)>.00005){
   xyz.setXYZ(i,x+sx,y+dy,z);moved++;delta=Math.max(delta,Math.abs(dy));
   const c=new T.Color().fromBufferAttribute(colors,i);
   const lift=S(Math.abs(dy),.63,8.4),wave=.52+.48*Math.sin((y+dy)*.92-z*.19);
   c.lerp(dy>0?pale:slate,.20*lift).lerp(slate,dy>0?.14*wave*lift:.10*lift);
   paint.setXYZ(i,c.r,c.g,c.b);
  }
  maxY=Math.max(maxY,y+dy);
 }
 // The duplicated cap shoulder must share the exact same displaced line
 // with the top face; indexed geometry below it remains intact.
 for(let i=0;i<cols;i++){
  const a=(faceRows-1)*cols+i,b=faceRows*cols+i;
  const gap=Math.hypot(xyz.getX(a)-xyz.getX(b),xyz.getY(a)-xyz.getY(b),xyz.getZ(a)-xyz.getZ(b));
  join=Math.max(join,gap);
 }
 if(join>.001||protectedVerts<15500||moved<1800||delta<7||delta>17.4)
  throw Error('Crest shape outside the signed fixture tolerances '+[join,protectedVerts,moved,delta]);
 xyz.needsUpdate=true;paint.needsUpdate=true;edit.computeVertexNormals();edit.computeBoundingBox();edit.computeBoundingSphere();
 const baseMaterial=object.material;
 const toggle=on=>{
  if(object.material!==baseMaterial||object.geometry!==original&&object.geometry!==edit)
   throw Error('Original rock source changed');
  object.geometry=on?edit:original;
 };
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,lowerCliffAndGalleriesUnchanged:true,didNotModifyRoad:true,
  protectedVertexCount:protectedVerts,crestVerticesMoved:moved,largestCrestChangeMeters:+delta.toFixed(3),oldCapSeamExact:join<.001,
  highestPointMeters:+maxY.toFixed(3),crestProfiles:plan.length,addedDrawCalls:0,addedColliders:0}};
}
