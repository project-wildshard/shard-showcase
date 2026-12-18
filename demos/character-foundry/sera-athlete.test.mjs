import assert from 'node:assert/strict';
import test from 'node:test';
import {seraAthlete as b,dancerTorso,dancerThigh,dancerCalf,dancerPelvis,dancerLegRings} from './sera-athlete.mjs';
import {solvePlantedLeg,strideTarget,soleHeight} from './gait.mjs';
test('Sera torso preserves seams, thigh preserves hip/knee boundaries; independent left/right fit',()=>{
 for(const y of [-.1,0,.016,.377])assert.deepEqual(dancerTorso(.09,y,.09,false).map(v=>v+0),[0,0,0]);
 for(const t of [0,1]){const v={x:.04,y:-t*.393,z:.045};assert.deepEqual(dancerThigh({...v},1,1),v);}
 const r=dancerTorso(.14,.108,.07,false),l=dancerTorso(-.14,.108,.07,false);
 assert(r[0]<-.005);assert.equal(r[0],-l[0]);assert.equal(r[1],l[1]);assert(b.waist<b.hip*.72);
});
test('lengthened leg reaches both bare and booted stance targets throughout gait',()=>{
 const h=b.height/1.8,q=b.legReach;
 for(const boots of [true,false])for(let i=0;i<128;i++)for(const side of [0,1]){
 const phase=2*Math.PI*i/128,floor=soleHeight(boots),tar=strideTarget(phase,side,h*q,floor);
 const base=(.803+.009*Math.cos(2*phase))*h,hip=floor+(base-.047*h)*q;
 const {thigh,shin}=solvePlantedLeg(0,(tar.y-hip)/q,tar.z/q,h),ss=thigh+shin;
 const yy=(-.393*h*Math.cos(thigh)-.009*Math.sin(thigh)-.394*h*Math.cos(ss)-.004*Math.sin(ss))*q+hip;
 const zz=(-.393*h*Math.sin(thigh)+.009*Math.cos(thigh)-.394*h*Math.sin(ss)+.004*Math.cos(ss))*q;
 assert(Math.abs(yy-tar.y)<1e-4);assert(Math.abs(zz-tar.z)<1e-4);
 }
});

test('contour differences move volume without moving the foot, knee, or upper body join',()=>{
 for(const y of [0,-.394]){const p={x:.036,y,z:-.044};assert.deepEqual(dancerCalf({...p},1,1),p);}
 const calf={x:.040,y:-.284,z:-.047};
 assert(dancerCalf({...calf},1,1).x<calf.x);
 const hip={x:.147,y:-.084,z:-.089},src={x:.142,y:-.554,z:-.103};
 assert(dancerPelvis({...hip},src,1).x>hip.x);
 assert(dancerPelvis({...hip},{...src,y:-.480},1).x===hip.x);
 assert(dancerTorso(.163,.322,.042,false)[2]<-.01);
 const tr=[[-.407,.05,.06,0,0],[-.306,.07,.07,0,0],[-.120,.089,.088,0,0],[.020,.096,.089,0,0]],sh=[[-.394,.033,.042,0,0],[-.272,.038,.053,0,0],[-.126,.054,.071,0,0],[.014,.054,.055,0,0]];
 const [a,c]=dancerLegRings(tr,sh,1);
 for(const [rows,old] of [[a,tr],[c,sh]]){assert.deepEqual(rows[0],old[0]);assert.deepEqual(rows.at(-1),old.at(-1));assert(rows.every((r,i)=>!i||r[0]>rows[i-1][0]));}
});
