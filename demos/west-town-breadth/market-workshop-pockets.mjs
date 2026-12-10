import * as T from 'three';
const C=x=>new T.Color(x);
const rand=k=>{const n=Math.sin(k*60.17+.81)*61339.27;return n-Math.floor(n);};

export function fitMarketWorkshopPocket({d,t,q,id,i,prism,surf}){
 const {x,width:w,foot,top,door}=q,H=top-foot;
 if(!(id===4||id===5)||q.path.length!==4||H<1.5)throw Error('Unexpected workshop aperture in Main Street lease');
 const join=id===4,oak=C(join?'#80664b':'#746650'),cross=C(join?'#574b36':'#575347'),
  slate=C(join?'#5f6a58':'#575d5a'),stone=C(join?'#9a8b70':'#a49781'),wheat=C('#bca782'),dark=C('#50473b');
 const b=(m,a,h,k,u,y,z,c)=>d.box(m,a,h,k,u,y,z,c,t);
 const panel=(m,a,z,c)=>d.add(m,prism(a,-1.225,z),c,t,.022);
 const closedZ=door?-.66:-1.152;
 panel(door?'oak':'plaster',q.path,closedZ,door?dark:stone);
 // Floor, lintel and returns connect the plaster cut to the stock recess.
 // The sealed door does not turn into a navigable opening.
 b('limestone',w+.055,.096,door?.763:1.285,x,foot-.043,door?-.365:-.656,stone);
 b('oak',w+.224,.167,.257,x,top+.060,.004,cross);
 for(const side of [-1,1]){
  const u=x+side*(w*.5-.049);
  b('oak',.097,H-.065,door?.44:.83,u,(foot+top)/2,door?-.36:-.69,oak.clone().multiplyScalar(.87+.20*rand(i*29+side)));
  b('limestone',.109,H+.102,.209,u+side*.09,(foot+top)/2,-.058,stone);
  if(!door){
   for(let k=0;k<5;k++){
    const y=foot+.224+k*(H-.34)/5;
    b('limestone',.104,.051,.398,u+side*.011,y,-.280,wheat.clone().multiplyScalar(.80+.10*rand(k+id*70)));
   }
  }
 }
 if(door){
  const n=join?11:13;
  for(let k=0;k<n;k++){
   const u=x+(k+.5-n/2)*w/n;
   b('oak',w/n-.008,H-.081,.077,u,(foot+top)/2,-.589,oak.clone().multiplyScalar(.78+.39*rand(id*17+k*89)));
  }
  for(const r of [.23,.72])b('iron',w-.127,.052,.068,x,foot+H*r,-.512,slate);
  for(const s of [-1,1])b('oak',.09,H-.18,.061,x+s*(w*.5-.074),(foot+top)/2,-.496,cross);
  b('iron',.052,.105,.087,x+w*.21,foot+H*.43,-.458,C('#b09354'));
  return {i,x,opening:w,foot,top,closed:true,depth:.458,shelves:0,pieces:0};
 }
 // Turn curtain and shutters into folded inset surfaces. These shallow
 // displays are kept behind the facade plane and out of the public walk.
 const k=i===0?1:-1, u0=x-k*(w*.5-.118),u1=x-k*(w*.5-.46);
 const y0=foot+.083,y1=top-.087;
 const leaves=join?7:6;
 for(let j=0;j<leaves;j++){
  const u=u0+(u1-u0)*j/leaves,v=u0+(u1-u0)*(j+1)/leaves;
  const d0=n=>-.174-(n/leaves)*.084+(n%2)*.027,a=d0(j),b=d0(j+1);
  const ps=[u,y0,a,v,y0,b,v,y1,b,u,y1,a];
  d.add('oak',surf([...ps,...ps],[0,1,2,0,2,3,6,5,4,7,6,4]),slate.clone().multiplyScalar(.86+.24*rand(j*313+i)),t,.025);
 }
 const baySpan=w-.27;
 for(const side of [-1,1])b('oak',.061,H-.09,.062,x+side*baySpan*.49,(top+foot)/2,-.094,cross);
 b('oak',baySpan,.069,.090,x,top-.12,-.109,oak);
 const sill=foot+H*(join?.34:.29);
 b('oak',baySpan+.082,.126,.603,x,sill,-.443,oak);
 b('oak',baySpan,.070,.078,x,sill-.087,-.115,cross);
 const back=foot+H*.62;
 b('oak',baySpan*.93,.083,.492,x,back,-.772,oak.clone().multiplyScalar(.94));
 const total=join?8:7;
 for(let j=0;j<total;j++){
  const slot=j/(total-1),u=x+baySpan*(slot-.5)*.87;
  const y=j%3===1?back+.069:sill+.077;
  const zz=j%3===1?-.809:-.485;
  if(join){
   const thick=.070+rand(j+91)*.067;
   for(let l=0;l<2+(j%2);l++){
    const local=.185+.097*rand(392+j*83+l);
    b('oak',local,thick,.23+(j%3)*.045,u+.023*(l-1),y+thick*l,zz,wheat.clone().lerp(oak,.21+.46*rand(j*41+l)));
   }
  }else{
   // Dressed stone test weights and sealed ledger boxes, not obstacles.
   const px=.17+.105*rand(j*17),ht=.105+.144*rand(i*34+j);
   const c=j%3===1?oak:C(j%2?'#a18d6d':'#8b957e');
   const g=new T.CylinderGeometry(px*.43,px*.56,ht,7,1,false);
   g.translate(u,y+ht*.5-.034,zz);
   d.add(j%3===1?'oak':'limestone',g,c,t,.040);
  }
 }
 // Small divided stationary panes at the back, not a black opaque fill.
 for(let j=0;j<5;j++){
  const u=x+(j-2)*baySpan*.169,y=foot+H*.79;
  b('glass',baySpan*.152,H*.28,.046,u,y,-1.071,C(join?'#67716a':'#747c6d'));
  b('oak',.035,H*.30,.067,u-baySpan*.08,y,-1.029,cross);
 }
 return {i,x,opening:w,foot,top,closed:false,depth:1.152,shelves:2,pieces:total,frontMax:.1325};
}

const finish=`
varying vec3 marketPocketP;
float mppZone(vec3 p){
 float lot=max(smoothstep(-89.,-87.9,p.x)*(1.-smoothstep(-76.,-75.,p.x)),
               smoothstep(-120.,-118.9,p.x)*(1.-smoothstep(-105.,-104.,p.x)));
 float inward=smoothstep(6.337,6.54,p.z)*(1.-smoothstep(7.51,7.78,p.z));
 return lot*inward*smoothstep(.13,.40,p.y)*(1.-smoothstep(2.71,3.00,p.y));
}`;
export function tintMarketPocketBounce(mesh){
 const old=mesh.material, mat=old.clone(),key=old.customProgramCacheKey();
 mat.customProgramCacheKey=()=> 'market-pocket-bounce-v1/'+key;
 mat.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  s.vertexShader='varying vec3 marketPocketP;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n marketPocketP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=finish+s.fragmentShader.replace('#include <lights_fragment_end>',`
   #include <lights_fragment_end>
   {
    float mpp=mppZone(marketPocketP);
    float lightness=dot(reflectedLight.directDiffuse,vec3(.21,.72,.07));
    float shade=1.-smoothstep(.025,.22,lightness);
    reflectedLight.indirectDiffuse+=material.diffuseColor*vec3(1.06,1.01,.89)*mpp*shade*.21;
   }
  `);
 };
 mesh.material=mat;
}
