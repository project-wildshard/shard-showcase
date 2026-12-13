import * as T from 'three';

const fr=x=>x-Math.floor(x);
const rnd=(a,b=0)=>fr(Math.sin(a*145.71+b*73.21+9.313)*41735.17);
const lerp=T.MathUtils.lerp;
const S=T.MathUtils.smoothstep;
const C=x=>new T.Color(x);
const dry=['#495544','#66764e','#7f8251','#ad9162'];
const fern=['#3f5948','#62805e','#6c8964','#939c69'];
const willow=['#76575b','#76647a','#748358','#ba886e'];
const meshName='East Verge · bluegrass, brake fern and rosebay';

function plantBody(type,key){
 const positions=[],colors=[],ix=[];
 function sheet(points,width,tones,left){
  const i0=positions.length/3;
  for(let j=0;j<points.length;j++){
   const [x,y,z]=points[j],w=width(j/(points.length-1));
   for(const s of [-1,1]){
    positions.push(x+left[0]*w*s,y,z+left[1]*w*s);
    const t=tones[Math.min(tones.length-1,Math.floor(j/points.length*tones.length))];
    colors.push(...t.clone().multiplyScalar(s===1?1.09:.85).toArray());
   }
   if(j){const i=i0+2*j;ix.push(i-2,i,i-1,i-1,i,i+1);}
  }
 }
 const palette=[dry,fern,willow][type].map(C);
 const count=[13,8,8][type];
 for(let j=0;j<count;j++){
  const s0=rnd(j,key*3.1+type),s1=rnd(j+2,key*24.7),s2=rnd(j+8,key*.42+type);
  const rot=j/count*Math.PI*2+.47*s0;
  const dir=[Math.cos(rot),Math.sin(rot)],nt=[-dir[1],dir[0]];
  const height=(.43+.56*s1)*(type===2?1.13:1),radius=(.23+.46*s0)*(type===1?.92:type===2?.45:.70);
  const p=(t,w=0,y=0)=>{
   const r=radius*(t**1.29)+.064*s2;
   const h=height*(type===1?Math.sin(t*Math.PI*.75)**.91:t-.18*t**3)+y;
   return [dir[0]*r+nt[0]*w,h,dir[1]*r+nt[1]*w];
  };
  const t=Array.from({length:10},(_,i)=>i/9);
  sheet(t.map(u=>p(u)),u=>(type===0?.042:.013)*(1-u**1.81),palette,nt);
  if(type===1||type===2){
   const levels=type===1?6:7;
   for(let k=1;k<=levels;k++)for(const side of [-1,1]){
    const f0=.23+.69*(k-1)/levels;
    const fold=(1-f0)**.84*(type===1?.244:.10),h=(type===1?.015:.043);
    const a=p(f0),b=p(f0+.036,fold*side*.44,h),c=p(f0+.13,fold*side,h*.23);
    const tangent=[.79*dir[0]+.21*nt[0],.79*dir[1]+.21*nt[1]];
    sheet([a,b,c],u=>(1-Math.abs(2*u-1))*(type===1?.035:.028)+(.002*(1-u)),[palette[1],palette[2],palette[3]],tangent);
   }
  }
  if(type===0&&j%3===0||type===2&&j%2===0){
   for(let k=0;k<4;k++){
    const u=.89+.022*k,a=p(u,.007*(k-1),-.017),b=p(u,.036*(k-1),.018),c=p(u,.013*(k-1),.048);
    sheet([a,b,c],t=>Math.sin(Math.PI*t)*(.011+.011*s0)+.0007,[palette[2],palette[3]],nt);
   }
  }
 }
 const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(ix);
 geom.computeVertexNormals();geom.computeBoundingBox();
 return geom;
}

export function buildEastEdgePlanting({scene,sampleEast}){
 const root=new T.Group();root.name=meshName;
 const patches=[{x:[13,36],width:11,kind:.36,count:126,i:20},
 {x:[35,60],width:18,kind:.51,count:162,i:71},{x:[60,89.5],width:22,kind:.69,count:136,i:311},
 {x:[89,100],width:20,kind:.71,count:94,i:451}];
 const positions=Array.from({length:6},()=>[]);
 let minimum=1000,checks=0;
 for(const q of patches){
  for(let j=0;j<q.count;j++){
   const k=q.i+j*11,side=j%2?1:-1;
   const x=lerp(...q.x,rnd(k,73)),grain=rnd(k,19);
   const z=side*(7.75+q.width*rnd(k,14)**2.26+.73*Math.sin(x*.14));
   // The aqueduct footings and portal jambs keep clear at native grade.
   if(Math.abs(x-64.6)<2.7||x>96.6&&Math.abs(z)<10.2||Math.abs(z)<7.32)continue;
   const y=sampleEast(x,z);checks++;
   if(!Number.isFinite(y)||y<-.41||y>4.85)continue;
   const size=.54+.89*rnd(k,41)**1.6+.33*(Math.abs(z)>12.15);
   const bank=(.5+.5*Math.sin(x*.183+z*.37));
   const type=grain<q.kind*.28+bank*.16?1:grain>.87&&Math.sin(x*.18+side)>.38?2:0;
   const edge=Math.abs(z)-size*.68;
   if(edge<6.46)continue;
   const pack=positions[type*2+((j+q.i)%2)];
   pack.push([x,y-.025,z,size,rnd(k,71)*Math.PI*2,rnd(k,58)]);
   minimum=Math.min(minimum,edge);
  }
 }
 const scale=new T.Vector3(),at=new T.Vector3(),turn=new T.Quaternion(),up=new T.Vector3(0,1,0);
 const transform=new T.Matrix4();
 for(const [i,p] of positions.entries()){
  if(!p.length)continue;
  const geo=plantBody(Math.floor(i/2),i);
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
  const batch=new T.InstancedMesh(geo,mat,p.length);batch.receiveShadow=true;
  batch.name=['Bluegrass seed heads','Brake fern fronds','Rosebay stems'][Math.floor(i/2)]+' / '+(i%2);
  for(const [j,[x,y,z,s,a,tone]] of p.entries()){
   at.set(x,y,z);scale.set(s*(.86+.22*tone),s,s*(.82+.26*tone));turn.setFromAxisAngle(up,a);
   transform.compose(at,turn,scale);batch.setMatrixAt(j,transform);
   batch.setColorAt(j,C('#a7ae97').lerp(C('#e2dcbe'),.28+.68*tone));
  }
  batch.instanceMatrix.needsUpdate=true;batch.computeBoundingSphere();root.add(batch);
 }
 const count=positions.reduce((n,p)=>n+p.length,0);
 if(count<320||minimum<6.46)throw Error('East verge species coverage or road setback failed');
 scene.add(root);
 return {count,clumpsPerSpecies:[0,1,2].map(i=>positions[2*i].length+positions[2*i+1].length),groundChecks:checks,minimumClear: +minimum.toFixed(3),centresOnly:false,sceneryOnly:true};
}
