import * as T from 'three';

const C=x=>new T.Color(x);
const R=i=>{const s=Math.sin(i*75.19+.83)*41251.71;return s-Math.floor(s);};
const timber=C('#594837'), inside=C('#332e24'), straw=C('#794e30'), stone=C('#98876e'), lime=C('#a69a80'), iron=C('#4b4840');
const plan={width:20.2,bays:[[-5.34,1.92,4.13,5.39,'vent'],[0,2.46,3.88,5.49,'hatch'],[5.34,1.92,4.13,5.39,'vent']]};
const cut=(u,w,b,h)=>[[u-w/2,b],[u+w/2,b],[u+w/2,h-.30],[u+w*.35,h],[u-w*.35,h],[u-w/2,h-.30]];

export function frameHayLoft(d,t,prism,width,side){
 if(side!=='north'||Math.abs(width-plan.width)>.001)throw Error('Stable loft envelope changed for '+side);
 const cuts=plan.bays.map(a=>cut(...a));
 return {cuts,fit(){
  const box=(name,w,h,z,x,y,off,c)=>d.box(name,w,h,z,x,y,off,c,t);
  const wood=(a,b,w,z,k)=>{
   d.bar('oak',a,b,w,z,timber.clone().multiplyScalar(.85+.21*R(k)),t);
  };
  const shape=(name,pts,a,b,c)=>d.add(name,prism(pts,a,b),c,t,.026);
  const bottom=3.63,top=5.82,half=width*.5;
  const beamEnds=[-10.03,-7.30,-3.68,-1.60,1.60,3.68,7.30,10.03];
  let braces=0,shutters=0;
  // A timber frame thick enough to carry the loft, with lime infill
  // planted inside it. Each diagonal terminates into a real member.
  for(const y of [bottom,top])box('oak',width+.02,.198,.285,0,y,.093,timber);
  for(const [j,x] of beamEnds.entries()){
   box('oak',.187,top-bottom,.235,x,(top+bottom)*.5,.067,timber.clone().multiplyScalar(.87+.19*R(j*67)));
   if(j%2===0&&Math.abs(x)>half-.11){
    shape('oak',[[x-.14,bottom-.50],[x+.14,bottom-.50],[x+.11,bottom],[x-.16,bottom]],-.033,.232,timber);
   }
  }
  for(let j=1;j<beamEnds.length;j++){
   const ends=[beamEnds[j-1],beamEnds[j]],lo=ends[0]+.095,hi=ends[1]-.095,mid=(lo+hi)*.5;
   const openings=plan.bays.filter(([x,w])=>lo<x+w/2&&hi>x-w/2);
   if(!openings.length){
    shape('plaster',[[lo,bottom+.078],[hi,bottom+.077],[hi,top-.087],[lo,top-.09]],-.044,.001,lime.clone().multiplyScalar(.84+.17*R(j*71)));
    wood([mid,bottom+.095,.081],[lo+.05,top-.097,.081],.122,.141,j*29);
    wood([mid,bottom+.095,.081],[hi-.05,top-.097,.081],.122,.141,j*32);
    braces+=2;
   }else{
    for(const [u,w,y,h] of openings){
     const l=u-w*.50-.112,r=u+w*.50+.112;
     for(const v of [l,r]){
      box('oak',.121,h-y+.314,.205,v,(y+h)*.5,.061,timber);
      const e=v<u?lo:hi;
      if(Math.abs(e-v)>.20){
       wood([e,bottom+.095,.074],[v,y+.05,.074],.101,.133,j*73+v);braces++;
      }
     }
    }
   }
  }
  for(const [i,[u,w,b,h,kind]] of plan.bays.entries()){
   const q=cuts[i],hatch=kind==='hatch';
   shape('oak',q,-.504,-.436,inside);
   const sill=hatch?timber:stone;
   box(hatch?'oak':'limestone',w+.34,.148,.363,u,b-.058,-.034,sill);
   for(const s of [-1,1]){
    const x=u+s*w*.435;
    wood([x,h-.324,.064],[u+s*w*.32,h+.063,.064],.123,.209,i*73+s*23);
   }
   box('oak',w*.71,.14,.232,u,h+.064,.072,timber);
   if(hatch){
    for(let j=0;j<18;j++){
     const x=u+((j+.5)/18-.5)*w*.947,edge=Math.max(0,(Math.abs(x-u)-w*.335)/(w*.15)),end=h-.026-.287*edge;
     box('oak',w*.947/18-.013,end-b-.041,.063,x,(b+.041+end)*.5,-.362,straw.clone().multiplyScalar(.68+.33*R(j*19)));
    }
    for(const e of [-1,1]){
     wood([u+e*w*.424,b+.248,-.301],[u+e*w*.06,h-.151,-.301],.083,.044,31+e);
     for(const yy of [b+.26,h-.38])box('iron',.411,.066,.037,u+e*w*.308,yy,-.304,iron);
    }
    box('iron',.082,.118,.061,u+.18,b+.86,-.296,iron);
   }else{
    // The ventilation is behind the face, with opaque laths and dark
    // internal backing to avoid see-through mesh silhouettes.
    for(let j=0;j<12;j++){
     const y=b+.105+j*.083,cutWidth=y>h-.31?w*(.70+.3*(h-y)/.31):w;
     const geo=new T.BoxGeometry(cutWidth*.943,.057,.209).rotateX(-.36).translate(u,y,-.274);
     d.add('oak',geo,timber.clone().lerp(straw,.40).multiplyScalar(.75+.26*R(j*17+i*31)),t,.018);
    }
    shutters++;
   }
  }
  return {side,width,hatch:true,ventCount:shutters,braces,cutOpenings:cuts.length,entryWidth:3.55,existingRoofKept:true,visualOnly:true};
 }};
}
