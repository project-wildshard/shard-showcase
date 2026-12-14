import * as T from 'three';
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),lerp=T.MathUtils.lerp;
const rnd=(i,j)=>{const z=Math.sin((i+.5)*75.57+(j-.1)*127.33)*42711.42;return z-Math.floor(z);};
const plinth=['#857b65','#a09478','#b0a083','#7b806b','#826f5b','#a8987e'].map(C);
const beams=['#524b3d','#6e5e48','#796951','#675742'].map(C);
const weather=['#63716b','#52665d','#817455','#98916e'].map(C);
const routePlan=[
 {name:'Bell Loft ascent',P:[[135.56,-33.50],[138.27,-35.23],[145.38,-34.42],[149.88,-31.95],[147.90,-28.84],[143.82,-27.67],[140.2,-26.18]],
   span:1.57,from:'Bell Loft',to:'Sluice Ledger House',elev:[0,0]},
 {name:'Ledger crossing',P:[[140.2,-14.91],[141.06,-13.88],[142.84,-12.56],[144.44,-12.10]],
   span:1.76,from:'Sluice Ledger House',to:'Gutter Hall',elev:[0,0]},
 {name:'South Watch switchback',P:[[147.8,-8.97],[151.90,-8.4],[153.28,-5.88],[158.11,-2.46],[157.84,1.01],[158.77,4.50],[158.23,8.50],[157.87,13.06],[159.33,16.60],[162.03,21.22]],
   grade:[[0,0],[.14,-2.7],[.34,-4.1],[.47,-3.5],[.66,-.2],[.82,4.70],[1,11.44]],span:1.51,from:'Gutter Hall',to:'South Watch Shelter',elev:[0,0]},
];
function batch(name){
 const positions=[],colors=[],ids=[];
 return {
  add(g,t){
   const a=g.attributes.position,n=positions.length/3;
   for(let k=0;k<a.count;k++){positions.push(a.getX(k),a.getY(k),a.getZ(k));colors.push(...t.clone().multiplyScalar(.88+.23*rnd(k,61)).toArray());}
   for(const k of g.index?.array??Array.from({length:a.count},(_,j)=>j))ids.push(n+k);
   g.dispose();
  },
  output(roughness,metalness=0){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(ids);
   g.computeVertexNormals();g.computeBoundingSphere();
   const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness,metalness,side:T.DoubleSide}));m.name=name;
   m.castShadow=true;m.receiveShadow=true;return m;
  }
 };
}
const up=v(0,1,0);
function beam(out,a,b,w,d,t){
 const vector=b.clone().sub(a);const span=vector.length();
 if(span<.018)return;
 const m=new T.Matrix4().compose(a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(up,vector.normalize()),v(w,span,d));
 out.add(new T.BoxGeometry(1,1,1).applyMatrix4(m),t);
}
function tread(out,[a,b,c,d],depth,palette){
 const xyz=[a,b,c,d,...[a,b,c,d].map(x=>x.clone().add(v(0,-depth,0)))];
 const ids=[0,1,2,0,2,3,4,6,5,4,7,6,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,0,3,7,0,7,4];
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz.flatMap(q=>q.toArray()),3)).setIndex(ids);
 out.add(g,palette);
}
function layout(route,hamlet){
 const start=hamlet[route.from],end=hamlet[route.to];
 if(!start||!end)throw Error('Switchbacks need the signed ridge lodges');
 const curve=new T.CatmullRomCurve3(route.P.map(([x,z])=>v(x,0,z)),false,'centripetal');curve.arcLengthDivisions=230;
 return {curve,low:start.center[1]+route.elev[0],high:end.center[1]+route.elev[1]};
}
const bendLines=routePlan.map(r=>{
 const p=new T.CatmullRomCurve3(r.P.map(([x,z])=>v(x,0,z)),false,"centripetal");
 return Array.from({length:139},(_,i)=>p.getPoint(i/138));
});
export function isNearShardbreakKeeperSwitchback(x,z,clearance=2.65){
 const radius=clearance**2;
 return bendLines.some(points=>points.some(p=>(p.x-x)**2+(p.z-z)**2<radius));
}

export function buildShardbreakKeeperSwitchbacks(scene,hamletReceipt){
 const rock=scene.getObjectByName('Stratified rock and vegetated cap');
 const hamlet=scene.getObjectByName('Shardbreak’s ridge hamlet · four weather stations above the cistern');
 if(!rock?.isMesh||!hamlet?.isGroup||hamletReceipt?.buildings.length!==4)throw Error('A complete ridge hamlet precedes the switchbacks');
 const original=rock.geometry,plan=Object.fromEntries(hamletReceipt.buildings.map(a=>[a.name,a]));
 scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(v(0,116,0),v(0,-1,0),0,111);
 let rayProbes=0;
 function support(q){ray.ray.origin.set(q.x,116,q.z);const y=ray.intersectObject(rock,false)[0]?.point.y;rayProbes++;
  if(!Number.isFinite(y)||y<32||y>77)throw Error('No rock bearing beneath stepped route at '+[q.x,q.z]);return y;}
 const root=new T.Group();root.name='Shardbreak · stone stairs and timber skybridges joining the waterkeepers’ lodges';
 const steps=batch('Hand-dressed stair treads, wider landings and footing blocks'),
 guard=batch('Split ash rails and stepped trestles'),metal=batch('Weathered tie ropes, saddles and hooded route lamps');
 const receipts=[];
 for(const [id,entry] of routePlan.entries()){
  const {curve,low,high}=layout(entry,plan),length=curve.getLength(),count=Math.ceil(length/(id===1?.36:.34)),anchors=[];
  let maxGap=0,stairs=0,poles=0,rails=0;
  const coords=(t,side,y)=>{
   const base=curve.getPointAt(t),vector=curve.getTangentAt(t);
   return base.add(v(-vector.z*side,y,vector.x*side));
  };
  for(let i=0;i<=count;i++){
   const t=i/count,k=entry.grade?.findIndex(q=>q[0]>=t);
   const a=entry.grade?.[Math.max(0,(k??1)-1)],b=entry.grade?.[Math.max(1,k??1)];
   const h0=a?low+lerp(a[1],b[1],(t-a[0])/(b[0]-a[0])):lerp(low,high,t);
   const chosen=[-.50,0,.50].map(f=>support(coords(t,entry.span*f,0)));
   const lifted=Math.max(...chosen)+.16;
   anchors.push({y:Math.max(h0,lifted),seat:Math.min(...chosen)});
  }
  // Smooth one-sample native glitches upward, never pull a tread through
  // the actual rock. Cap each flight's steepest grade; roofs remain untouched.
  const maxRise=id===1?.22:.303;
  for(let j=0;j<6;j++){
   for(let i=1;i<anchors.length;i++)anchors[i].y=Math.max(anchors[i].y,anchors[i-1].y-maxRise);
   for(let i=anchors.length-2;i>=0;i--)anchors[i].y=Math.max(anchors[i].y,anchors[i+1].y-maxRise);
  }
  if(Math.abs(anchors[0].y-low)>.41||Math.abs(anchors.at(-1).y-high)>.41)throw Error([entry.name,'the first and last landings must meet their plinths',low,high,anchors[0].y,anchors.at(-1).y]);
  for(let i=0;i<count;i++){
   const a=i/count,b=(i+1)/count,y=anchors[i].y,
    pop=.025*(rnd(i,id)-.50),left=-entry.span*.5+pop,right=entry.span*.5-pop;
   const ab=[coords(a,left,y),coords(a,right,y),coords(b,right,y),coords(b,left,y)];
   const clearance=y-anchors[i].seat;maxGap=Math.max(maxGap,clearance);
   tread(steps,ab,.18+Math.min(clearance*.025,.34),plinth[(i+id*3)%6]);stairs++;
   if(i%Math.max(5,id===1?7:9)===0||i===count-1){
    const q=coords(a,0,y),p=coords(a,0,0),floor=support(p);
    if(y-floor>.58){
     for(const s of [-1,1]){
      const pos=coords(a,s*entry.span*.44,0),foot=support(pos),top=coords(a,s*entry.span*.38,y-.11);
      tread(steps,[v(pos.x-.32,foot+.24,pos.z-.29),v(pos.x+.32,foot+.24,pos.z-.29),v(pos.x+.32,foot+.24,pos.z+.29),v(pos.x-.32,foot+.24,pos.z+.29)],.34,plinth[(poles+s+7)%6]);
      beam(guard,v(pos.x,foot-.02,pos.z),top,.16+.019*clearance,.18+.021*clearance,beams[(poles+id)%4]);
      const br=coords(Math.min(.99,a+2.8/count),s*entry.span*.35,y-.12);
      beam(guard,v(pos.x,foot+.17,pos.z),br,.109,.123,beams[(poles+id+1)%4]);poles++;
     }
     beam(guard,coords(a,-entry.span*.55,y-.23),coords(a,entry.span*.55,y-.23),.238,.221,beams[id]);
    }
   }
   if(i%3===0){
    for(const s of [-1,1]){
     const side=s*(entry.span*.475),p=coords(a,side,y),head=p.clone().add(v(0,.88,0)),u=Math.min(1,(i+3)/count),
      end=coords(u,side,anchors[Math.min(count,i+3)].y+.88);
     beam(guard,p,head,.087,.088,beams[(id+i+s+5)%4]);
     beam(guard,head,end,.089,.099,beams[(id+i+s+7)%4]);rails++;
     if(i%15===0)beam(metal,head.clone().add(v(0,-.09,0)),head.clone().add(v(0,.075,0)),.137,.138,weather[(id+i)%4]);
    }
   }
  }
  if(maxGap>9||maxGap<.4||poles<3)throw Error('Switchback foundation height out of visual support range '+entry.name+' '+maxGap);
  receipts.push({name:entry.name,meters:+length.toFixed(2),treads:stairs,signedSupports:poles,railRuns:rails,
   highestVisibleSupport:+maxGap.toFixed(2),from:entry.from,to:entry.to,width:entry.span});
 }
 root.add(steps.output(.91),guard.output(.88),metal.output(.73,.36));scene.add(root);
 const toggle=on=>{if(rock.geometry!==original)throw Error('Ridge paths may not change native rock');root.visible=!!on;};
 toggle(true);
 return {toggle,root,receipt:{sceneryOnly:true,originalRockAndRoadUnchanged:true,nativeLodgeLandings:4,sections:receipts,rayProbes,addedColliders:0,drawBatches:root.children.length}};
}
