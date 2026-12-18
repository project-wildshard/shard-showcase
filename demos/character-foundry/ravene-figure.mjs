// Authored Ravene construction. Start from loaded stance: long femur,
// pelvis as a tilted bowl, rib cage carries the shoulders; not a corset.
// Joint coordinates remain compatible with the game's rig and wearables.
export const RAVENE_BODY=Object.freeze({label:'Ravene · Black Tides figure',height:1.778,
 shoulder:.172,chest:.176,hip:.183,waist:.137,arm:.046,leg:.091,depth:.993,
 legReach:1.066,feminine:true,bodyStudy:'ravene-figure'});
export const RAVENE_VIGIL=Object.freeze({...RAVENE_BODY,label:'Ravene · High Vigil figure',vigil:true,
 height:1.846,shoulder:.181,chest:.166,hip:.198,waist:.129,arm:.045,leg:.097,depth:.949,legReach:1.072});
export const VIGIL_STRIDE=Object.freeze({reach:.132,duty:.66,lift:.044});
// A deliberate long, low-lift stride supported on the planted foot.
export const TIDE_STRIDE=Object.freeze({reach:.139,duty:.62,lift:.052});
const G=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
const S=(x,a,b)=>{let t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const stations=[
 [.018,.000,.000,.000],[.058,.008,.004,.004],[.104,.005,.006,-.008],
 [.150,.002,.006,-.006],[.203,-.004,.003,.002],[.249,-.006,-.003,.002],
 [.300,-.007,-.002,.001],[.352,-.002,0,0],[.396,0,0,0],
];
function section(h){
 if(h<=stations[0][0]||h>=stations.at(-1)[0])return [0,0,0];
 const i=stations.findIndex(t=>t[0]>h),a=stations[i-1],b=stations[i],p=stations[Math.max(0,i-2)],q=stations[Math.min(stations.length-1,i+1)];
 const t=(h-a[0])/(b[0]-a[0]),d=b[0]-a[0],u=1-t;
 return [1,2,3].map(k=>{
  const l=(b[k]-p[k])/(b[0]-p[0]),r=(q[k]-a[k])/(q[0]-a[0]);
  return (1+2*t)*u*u*a[k]+t*u*u*d*l+t*t*(3-2*t)*b[k]-t*t*u*d*r;
 });
}
export function raveneTorso(x,h,z,covered,vigil=false){
 const a=Math.abs(x),sgn=Math.sign(x),front=S(z,.009,.075),back=1-S(z,-.076,-.018);
 const side=S(a,.043,.135),seam=S(h,.014,.045)*(1-S(h,.35,.394));
 const [width,forward,rear]=section(h);
 const shoulder=G(a,.151,.037)*G(h,.322-.09*(a-.12),.035),chest=G(a,.074,.036)*G(h,.211,.041);
 // Separate anterior rib arc from bust projection, merge into the upper
 // belly without carving an artificial waist pinch or shoulder ledge.
 const shapeZ=front*(forward*(.40+.60*G(a,.058,.092))+.0057*chest)-back*rear*(.47+.53*side);
 const pelvicSpan=vigil?.0089*G(h,.054,.055)*side:0;
 const oblique=vigil?.0054*G(h,.162,.059)*side:0;
 const leanVigil=vigil?front*(-.0066*G(h,.241,.079)*G(a,.069,.061)-.0037*G(h,.171,.048)*G(a,.021,.043)):0;
 const slope=vigil?G(a,.162,.050)*G(h,.307,.065):0;
 return [sgn*(seam*(width*side+pelvicSpan-oblique)-.0054*shoulder+.0019*slope),
  -.0105*shoulder-.0065*slope,
  seam*(shapeZ+leanVigil)*(covered?.78:1)-.0017*shoulder];
}
export function raveneThigh(p,side,L,vigil=false){
 const v=-p.y/(.393*L),edge=S(v,.027,.13)*(1-S(v,.80,.98));
 const outside=S(side*p.x,.003,.060),front=S(p.z,.005,.061),rear=1-S(p.z,-.058,-.007);
 p.x+=side*edge*(.0065*outside*G(v,.32,.25)-.0030*(1-outside)*G(v,.67,.23));
 p.z+=edge*(.0055*front*G(v,.39,.23)-.0074*rear*G(v,.25,.18));
 if(vigil){
  const hip=G(v,.23,.17),taper=G(v,.73,.22);
  p.x+=side*edge*((.0035+.0042*outside)*hip-(.0042+.0031*outside)*taper);
  p.z+=edge*(.003*rear*hip-.006*front*taper);
 }
 return p;
}
