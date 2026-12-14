import * as T from 'three';
const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp;
const cols=268, rows=79, gateZ=1.0;
const headwalls=[[-51,23,6.7,5.6],[-26,31.5,10.2,8.1],[9,28.2,5.3,5.4],[32,35.5,7.6,6.2]];
function H(i,j){const a=Math.sin(i*89.119+j*342.17+49.23)*43758.5453;return a-Math.floor(a);}
function F(x,y){const i=Math.floor(x),j=Math.floor(y),t=S(x-i,0,1),u=S(y-j,0,1);return L(L(H(i,j),H(i+1,j),t),L(H(i,j+1),H(i+1,j+1),t),u);}
const bells=[
 [-113,23,6.5,2.05,.10],[-86,22,8.25,2.25,-.09],[-64,27,7.5,2.29,.19],[-45,11,5.75,1.9,-.11],
 [-22,16,5.4,1.86,.13],[-4,36,7.8,2.16,-.18],[17,17,4.35,1.85,.12],[42,16,8.5,2.48,.21],
 [66,27,9.4,2.56,-.11],[85,20,5.7,2.11,-.19],[109,18,10.,3.05,.13]
];
function fixtureKeep(y,z){
 const gate=(1.-S(Math.abs(z-gateZ),10.4,15.4))*(1.-S(y,13.3,18.8));
 let dis=1.;
 for(const [k,kz] of [-38.1,20.9].entries()){
  const run=kz+.31*Math.sin(y*.45)+.21*Math.sin(y*.87+k);
  const protectedRun=S(Math.abs(z-run),1.85,5.8);
  dis=Math.min(dis,1.-(1.-protectedRun)*(1.-S(y,k===0?32.9:37.4,k===0?37.9:42.4)));
 }
 for(const [cz,fy,w,r] of headwalls){
  const nearZ=1.-S(Math.abs(z-cz),w*.5+1.9,w*.5+5.20);
  const low=S(y,fy-6.2,fy-3.3),high=1.-S(y,fy+r+5.0,fy+r+8.0);
  dis=Math.min(dis,1.-nearZ*low*high);
 }
 return Math.min(dis,1.-gate);
}
export function escarpmentOffset(y,z,t){
 if(t<=.080||t>=.948||y<=2.8)return 0;
 const m=fixtureKeep(y,z)*S(y,2.8,11.6)*S(t,.08,.20)*(1.-S(t,.84,.948))*S(z,-166,-126)*(1.-S(z,119,165));
 if(m===0)return 0;
 const layer=.42*Math.sin(z*.089)+.43*Math.cos(z*.172);
 const existingShelves=(2.7*Math.sin((y+6+layer)*.56)+.92*Math.sin((y+6+layer)*1.81))*.60*S(t,.08,.24)*(1-S(t,.83,1));
 let channel=0,spur=0;
 for(const [z0,center,span,depth,slope] of bells){
  const ridge=z0+slope*(y-center)+2.5*Math.sin(y*.115+z0*.13)+1.6*(F(y*.092,z0*.5)-.5);
  const f=(z-ridge)/span,ramp=S(y,2.5,7.4)*(1-S(y,center+11.,center+22.));
  channel+=depth*Math.exp(-f*f*1.56)*ramp;
  spur+=.55*Math.exp(-((Math.abs(f)-1.03)**2)*6.8)*ramp;
 }
 // Nonuniform strata stay strongest on exposed crests, rather than
 // wrapping the entire rock wall in evenly spaced sine rings.
 const s=F(z*.104,y*.067),b=F(z*.238,y*.190);
 const a=Math.sin(y*.475+z*.093+1.35*s);
 const laminae=.26*a*(.28+.72*b)+.31*(b-.5)+.43*(s-.5);
 return m*(-.85*existingShelves-.89*channel+spur+laminae);
}
export function buildShardbreakEscarpmentRelief(scene){
 const cliff=scene.getObjectByName('Stratified rock and vegetated cap'),cistern=scene.getObjectByName('Shardbreak Cistern · galleries and waterkeepers’ ledges');
 if(!cliff?.isMesh||!cistern?.isGroup)throw Error('Expected original Shardbreak rock and three-dimensional openings');
 const original=cliff.geometry,pos=original.getAttribute('position');
 if(pos.count!==26264)throw Error('Original Shardbreak terrain sampling changed');
 const alt=original.clone(),out=alt.getAttribute('position');
 let changed=0,fixtureVertices=0,biggest=0;
 for(let i=0;i<cols*rows;i++){
  const y=pos.getY(i),z=pos.getZ(i),t=Math.floor(i/cols)/(rows-1);
  const f=fixtureKeep(y,z);
  const n=escarpmentOffset(y,z,t);
  if(f===0){if(n!==0)throw Error('An opening or spillway bearing moved');fixtureVertices++;}
  if(Math.abs(n)<.0002)continue;
  if(y<2.8)throw Error('Native approach seam moved');
  out.setX(i,pos.getX(i)+n);changed++;biggest=Math.max(biggest,Math.abs(n));
 }
 if(changed<11000||fixtureVertices<1150||biggest<2.0)throw Error('Insufficient and unsafe Shardbreak scope');
 out.needsUpdate=true;alt.computeVertexNormals();alt.computeBoundingSphere();alt.computeBoundingBox();
 const toggle=on=>{cliff.geometry=on?alt:original;};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,changedCliffVertices:changed,protectedFixtureVertices:fixtureVertices,unchangedCapVertices:pos.count-cols*rows,largestReliefMeters:+biggest.toFixed(3),protectedGalleries:4,protectedSpillways:2,protectedEastRoad:true,addedMeshes:0}};
}
