import * as T from 'three';
import {buildWeaversGallery} from './park-lane-massing.mjs';
const C=s=>new T.Color(s);
const noise=n=>{const a=Math.sin(n*42.013+.699)*39751.441;return a-Math.floor(a);};
const shade=(c,n,v=.21)=>c.clone().multiplyScalar(1+v*(noise(n)-.58));

// Keep the upper lodgings, but cut away the original slab below the
// first sill. Larger shop openings face east, into the yard daylight.
export function dyersSide({d,t,w,h,s,frontWall,prism,surf,recessGallery=false}){
 const jointY=3.06,wood=C('#4e4638'),panel=C('#7b7961'),lime=C('#ad9a7c'),stone=C('#857961');
 const headers=[
  {u:-w*.235,span:2.37,sill:.64,top:2.65,use:'glazing'},
  {u:w*.176,span:3.42,sill:.69,top:2.59,use:'sample bench'},
 ];
 const outline=new T.Shape([[-w/2,0],[w/2,0],[w/2,jointY],[-w/2,jointY]].map(p=>new T.Vector2(...p)));
 const b=(m,a,y,k,x,H,z,c)=>d.box(m,a,y,k,x,H,z,c,t);
 const extrude=(m,p,lo,hi,c)=>d.add(m,prism(p,lo,hi),c,t,.018);
 const cuts=headers.map(q=>{
  const e=.10,l=q.u-q.span/2,r=q.u+q.span/2;
  const cut=[[l,q.sill],[r,q.sill],[r,q.top-e],[r-e,q.top],[l+e,q.top],[l,q.top-e]];
  outline.holes.push(new T.Path(cut.map(p=>new T.Vector2(...p))));
  return cut;
 });
 d.add('plaster',new T.ExtrudeGeometry(outline,{bevelEnabled:false,depth:.39}).translate(0,0,-.435),lime,t,.023);
 // Same original upper windows, edge heights, eave, and roof. The lower
 // shop is jointed behind the large spliced binding timber at this break.
 const originalUpper=q=>frontWall(q,w,h,t,s,{doors:false,short:true,baseY:jointY,foundation:()=>{}});
 const gallery=recessGallery?d.preserveShading(originalUpper,()=>buildWeaversGallery({d,t,w,h,s,jointY,frontWall,prism,surf})):null;
 if(!gallery)originalUpper(d);
 for(let j=0;j<3;j++){
  const y=.014+j*.219;
  for(let x=-w/2+.015,k=0;x<w/2-.125;k++){
   const right=Math.min(w/2-.016,x+.39+.63*noise(j*839+k*89+(k?11:j*153)));
   extrude('limestone',[[x+.026,y+.014],[right-.029,y+.018],[right,y+.071],[right-.017,y+.202],[x+.016,y+.206],[x,y+.155]],-.09,.046-.013*noise(k*97+j*18),shade(stone,k*41+j*59,.29));
   x=right+.019;
  }
 }
 const piers=[-w*.401,-w*.094,w*.356];
 for(const [i,x] of piers.entries()){
  b('limestone',.43,.33,.27,x,.804,.048,shade(stone,i+287));
  extrude('oak',[[x-.124,.959],[x+.135,.959],[x+.117,3.14],[x-.151,3.14]],-.08,.186,shade(wood,i+91));
  const dir=i===2?-1:1;
  extrude('oak',[[x+dir*.10,2.47],[x+dir*.13,2.69],[x+dir*.68,2.997],[x+dir*.60,2.79]],.020,.175,shade(wood,i+71));
 }
 extrude('oak',[[-w/2,2.945],[-.30,2.97],[.075,3.01],[w/2,2.965],[w/2,3.183],[.120,3.177],[-.34,3.132],[-w/2,3.157]],-.080,.217,shade(wood,153));
 let glazing=0;
 for(const [i,q] of headers.entries()){
  const center=(q.sill+q.top)/2,dy=q.top-q.sill;
  const backing=i===0?C('#41473e'):C('#514735');
  extrude(i===0?'glass':'oak',cuts[i],-.503,-.461,backing);
  for(const f of [-1,1]){
   b('oak',.151,dy-.12,.212,q.u+f*(q.span/2-.064),center-.029,-.050,shade(wood,911+i+f));
  }
  b('oak',q.span+.092,.183,.335,q.u,q.top-.052,.074,wood);
  b('oak',q.span+.261,.185,.406,q.u,q.sill-.027,.079,shade(wood,96+i));
  if(i===0){
   const count=4;
   for(let k=0;k<count;k++)for(let j=0;j<2;j++){
    const xx=q.u+(k-1.5)*(q.span-.21)/count,y=q.sill+.19+(j+.5)*(dy-.27)/2;
    b('glass',(q.span-.21)/4-.038,(dy-.27)/2-.062,.036,xx,y,-.314,shade(C('#747b60'),117+k*119+j*9,.34));
    glazing++;
   }
   for(let j=1;j<count;j++)b('oak',.06,dy-.24,.09,q.u+(j-2)*(q.span-.21)/count,center+.019,-.24,wood);
   b('oak',q.span-.13,.068,.12,q.u,center+.058,-.224,wood);
  }else{
   // Stocked sample counter in a true shallow shop recess; no new route
   // or usable opening. Hinges and battens visibly join the shutters.
   for(const f of [-1,1]){
    const u=q.u+f*(q.span/2-.342);
    for(let j=0;j<6;j++)b('oak',.098,dy-.239,.099,u+(j-2.5)*.106,center+.025,-.162,shade(panel,194+f*39+j*211,.36));
    for(const y of [q.sill+.44,q.top-.475])b('iron',.67,.048,.066,u,y,-.108,C('#434b44'));
   }
   for(const [n,item] of [[0,{u:-.45,w:.81,c:'#384c47'}],[1,{u:.60,w:.67,c:'#856345'}]]){
    const cloth=C(item.c);let yy=q.sill+.096;
    for(let j=0;j<3-n;j++){
     const a=item.w-.074*j,th=.076+.021*noise(j+n*61),x=q.u+item.u+.036*noise(j*91+n);
     extrude('oak',[[x-a/2,yy+.018],[x+a/2-.025,yy+.007],[x+a/2,yy+th*.68],[x+a/2-.036,yy+th],[x-a/2+.025,yy+th*.92]],-.367+j*.016,-.043-j*.021,shade(cloth,j*67+n*89,.27));
     yy+=th;
    }
   }
  }
 }
 return {lot:28,face:'east',replacedWidth:w,cutWallHeight:jointY,bays:headers,glazingPanes:glazing,maxWallProjection:.282,keptUpperLodgings:!gallery,...(gallery?{gallery}:{}),addedEntrances:0};
}

export function dyersApron({d,floorY,surf}){
 let paving=0,drains=0,verified=0,maxRaise=0;
 // Broken joint in the paving along the east elevation: a continuous
 // shoulder and a narrow rain line along the outside. Do not touch the
 // original road or the settled Fabric Walk cart tracks further west.
 const x0=-98.57,x1=-96.71,z0=20.04,z1=32.35,rows=5;
 for(let i=0;i<rows;i++){
  const cross=(x1-x0)/rows,x=x0+i*cross,run=i===rows-1;
  for(let z=z0+(i%2)*.19,j=0;z<z1-.11;j++){
   const seed=i*271+j*831,e=Math.min(z1,z+(run?.27:.47)+(run?.21:.33)*noise(seed));
   const x2=x+cross-(run?.024:.012),a=.022+.017*noise(seed+65);
   const pts=[[x+a,z],[x2-a,z],[x2,z+a],[x2,e-a],[x2-a,e],[x+a,e],[x,e-a],[x,z+a]];
   const support=pts.map(p=>floorY(...p));
   if(support.every(y=>y!=null&&y>.001&&y<.21)&&Math.max(...support)-Math.min(...support)<.028){
    const max=.022+.012*noise(seed+19),v=[],idx=[],cx=(x+x2)/2,cz=(z+e)/2;
    for(let n=0;n<2;n++)for(const [k,[X,Z]] of pts.entries())v.push(n?.962*X+.038*cx:X,support[k]+(n?max:-.004),n?.963*Z+.037*cz:Z);
    for(let j=1;j<7;j++)idx.push(8,9+j,8+j);
    for(let j=0;j<8;j++){const k=(j+1)%8;idx.push(j,j+8,k,k,j+8,k+8);}
    d.add('road',surf(v,idx),shade(C(run?'#716c57':'#9b917e'),seed*4,.24),null,.018);
    if(run)drains++;else paving++;
    verified+=8;maxRaise=Math.max(maxRaise,max);
   }
   z=e+.012;
  }
 }
 return {paving,drains,verified,maxRaise,bounds:[x0,x1,z0,z1],gradeUnchanged:true};
}
