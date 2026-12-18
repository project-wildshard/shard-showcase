/** Procedural pose and world trajectory for Watcher's opening. +Y up, +Z forward.
 * actor is the instance from buildProtagonist, never the global player state.
 * Pass elapsed seconds for actions, a running phase clock and metres/sec for gait.
 * Root translation and yaw belong to the player controller, not poseAvatar.
 */
export const WAKE_DURATION=4.65;
export const INSPECT_DURATION=1.24;
export const MOUNT_DURATION=.94;
export const BIKE_DISMOUNT_DURATION=.79;
const PI=Math.PI,TAU=2*PI;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const mix=(a,b,w)=>a+(b-a)*w;
const ease=(x,a,b)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const fract=x=>x-Math.floor(x);
const envelope=(t,a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d));
const roots=[
 // time, world pelvis position before subtracting standing hip, yaw
 [0,-1.180,.552,-1.050,.055],
 [.67,-1.183,.549,-1.039,.055],
 [1.23,-1.108,.554,-.956,.340],
 [1.79,-.900,.530,-.815,.970],
 [2.45,-.731,.473,-.724,PI/2],
 [3.20,-.720,.468,-.722,PI/2],
 [3.61,-.636,.512,-.722,PI/2],
 [4.16,-.474,.813,-.720,PI/2],
 [WAKE_DURATION,-.430,.900,-.720,PI/2],
];
function keys(t,rows){
 const last=rows.at(-1);
 if(t<=rows[0][0])return rows[0].slice(1);
 if(t>=last[0])return last.slice(1);
 for(let i=1;i<rows.length;i++){
  const a=rows[i-1],b=rows[i];
  if(t<=b[0]){
   const w=ease(t,a[0],b[0]);return a.slice(1).map((v,j)=>mix(v,b[j+1],w));
  }
 }
}
export function sampleWake(seconds){
 const [x,pelvis,z,yaw]=keys(seconds,roots);
 return {x,y:pelvis-.900,z,yaw};
}
const states=new WeakMap();
const names=['hips','spine','head','leftArm','rightArm','leftForearm','rightForearm','leftThigh','rightThigh','leftShin','rightShin','leftFoot','rightFoot'];
function remember(actor){
 const data={};
 for(const n of names){
  const o=actor.joints[n];if(!o)continue;
  data[n]={x:o.rotation.x,y:o.rotation.y,z:o.rotation.z,py:o.position.y};
 }
 states.set(actor,data);return data;
}
function consistentReset(actor,data){
 for(const n of names){
  const o=actor.joints[n],v=data[n];if(!o||!v)continue;
  o.rotation.set(v.x,v.y,v.z,'YXZ');o.position.y=v.py;
 }
}
function turn(actor,n,x=0,y=0,z=0){
 const o=actor.joints[n];if(o){o.rotation.x+=x;o.rotation.y+=y;o.rotation.z+=z;}
}
function lower(actor,y){if(actor.joints.hips)actor.joints.hips.position.y+=y;}
function limb(actor,prefix,joints,length,df){
 const v=Number(joints?.[prefix]?.position?.[df]);
 return Number.isFinite(v)&&Math.abs(v)>.14?Math.abs(v):length;
}
// Leg in sagittal plane; knees always bend the right way and feet stay level.
function footAngles(actor,side,z,down,footPitch=0){
 const j=actor.joints,L1=limb(actor,side+'Shin',j,.41,'y'),L2=limb(actor,side+'Foot',j,.41,'y');
 let d=Math.hypot(z,down);
 d=clamp(d,Math.abs(L1-L2)+.005,L1+L2-.002);
 const bend=Math.acos(clamp((d*d-L1*L1-L2*L2)/(2*L1*L2),-1,1));
 const hip=-Math.atan2(z,down)-Math.atan2(L2*Math.sin(bend),L1+L2*Math.cos(bend));
 return [hip,bend,footPitch-hip-bend];
}
function placeFoot(actor,side,z,down,footPitch=0,w=1){
 const [a,b,c]=footAngles(actor,side,z,down,footPitch);
 turn(actor,side+'Thigh',a*w);turn(actor,side+'Shin',b*w);turn(actor,side+'Foot',c*w);
}
function wake(actor,t,data){
 // Align the authored path to the individual model's standing hip height.
 lower(actor,(.900-(data.hips?.py??.900))*(1-ease(t,4.18,4.65)));
 const [tilt,hipRoll,lean,headLift]=keys(t,[
  [0,-1.565,-.02,.035,-.01],
  [.48,-1.554,-.026,.061,-.13],
  [.89,-1.486,.15,.14,-.26],
  [1.29,-1.23,.27,.20,-.19],
  [1.69,-.77,.245,.16,-.17],
  [2.08,-.27,.10,.06,-.13],
  [2.54,-.031,.012,.073,-.03],
  [3.18,.068,-.014,.162,-.105],
  [3.66,.38,-.021,.218,-.18],
  [4.11,.121,.008,.111,-.073],
  [WAKE_DURATION,0,0,0,0],
 ]);
 turn(actor,'hips',tilt,0,hipRoll);
 turn(actor,'spine',lean,.035*envelope(t,.9,1.28,2.29,2.7),-.038*envelope(t,1.2,1.5,3,4.05));
 turn(actor,'head',headLift,-.26*envelope(t,.20,.82,1.68,2.47),.08*envelope(t,.33,.82,1.62,2.15));
 // First he rolls with his knees drawn, then shins drop over the bed edge.
 const [thigh,shin,foot]=keys(t,[
  [0,-.018,.048,-.03],
  [.68,-.094,.17,-.09],
  [1.14,-.37,.78,-.15],
  [1.59,-.62,1.29,-.27],
  [2.04,-1.28,1.42,-.08],
  [2.54,-1.55,1.55,0],
  [3.13,-1.52,1.61,-.085],
  [3.68,-.96,1.45,-.49],
  [4.16,-.24,.43,-.19],
  [WAKE_DURATION,-.018,.029,-.011],
 ]);
 const world=sampleWake(t),planted=ease(t,2.10,2.48);
 for(const [s,k] of [['left',1],['right',-1]]){
  const tuck=k*.08*envelope(t,.70,1.16,1.94,2.48);
  // Stagger the two ankles over the padded edge; the trailing one stays
  // elevated until it clears the mattress rather than passing through it.
  const edgeClear=s==='right'?.31*envelope(t,.98,1.13,1.38,1.58):.16*envelope(t,.73,.89,1.02,1.17);
  const hipY=actor.joints.hips?.position.y??.90;
  const len=limb(actor,s+'Shin',actor.joints,.41,'y')+limb(actor,s+'Foot',actor.joints,.41,'y');
  const thighPivot=actor.joints[s+'Thigh']?.position;
  const ankle=Math.max(.048,(data.hips?.py??.90)+(thighPivot?.y??0)-len);
  // Keep the ankles in world space during the forward weight shift and rise:
  // solve the inverse hip tilt, then keep sole pitch stable independently.
  const x=mix(-.374+k*.022,-.430,ease(t,4.15,4.59))-world.x;
  const h=world.y+hipY-ankle;
  const localZ=h*Math.sin(tilt)+x*Math.cos(tilt)-(thighPivot?.z??0);
  const localDown=h*Math.cos(tilt)-x*Math.sin(tilt)+(thighPivot?.y??0);
  const [a,b,c]=footAngles(actor,s,localZ,localDown,-tilt);
  turn(actor,s+'Thigh',mix(thigh+tuck-edgeClear,a,planted),0,k*.088*(1-planted)*envelope(t,.68,1.26,3.20,4.43));
  turn(actor,s+'Shin',mix(shin+tuck*.65,b,planted));
  turn(actor,s+'Foot',mix(foot,c,planted));
 }
 // Hand leaves blanket, plants on the mattress on the side he's rolling toward,
 // then opens away from the lower body as he shifts weight forward to stand.
 const b=envelope(t,.76,1.42,2.60,3.76),push=envelope(t,2.94,3.41,3.86,4.55);
 turn(actor,'rightArm',-.62*b-.39*push,0,-.32*b-.13*push);
 turn(actor,'rightForearm',-.83*b-.28*push,0,-.13*b);
 turn(actor,'leftArm',-.38*envelope(t,.45,.96,1.31,1.95)-.42*push,0,.18*b+.18*push);
 turn(actor,'leftForearm',-.74*envelope(t,.45,.96,1.31,1.95)-.38*push);
}
function gait(actor,t,speed,run){
 const s=clamp(Math.abs(speed),0,run?4.25:2.10),w=ease(s,.02,run?1.68:.95);
 if(w<.001)return idle(actor,t);
 const f=run?1.72+.11*s:.79+.31*s;
 const stance=run?.49:.625, step=Math.min(run?.465:.34,s*stance/(2*f));
 const phase=t*f,twist=Math.cos(TAU*phase),L=actor.joints;
 const lengths=limb(actor,'leftShin',L,.41,'y')+limb(actor,'leftFoot',L,.41,'y');
 const vertical=.014+.024*(.5+.5*Math.cos(TAU*phase*2));
 lower(actor,-vertical*w);
 turn(actor,'hips',.025*w,twist*.065*w,.022*w*Math.sin(TAU*phase));
 turn(actor,'spine',run?.16:.04,-.098*twist*w,-.028*Math.sin(TAU*phase)*w);
 turn(actor,'head',run?-.09:-.025,.044*twist*w,.012*w);
 for(const [name,offset,side] of [['left',0,1],['right',.5,-1]]){
  const p=fract(phase+offset),swing=clamp((p-stance)/(1-stance));
  const z=p<stance?mix(step,-step,p/stance):mix(-step,step,ease(swing,0,1));
  const lift=(run?.156:.092)*Math.sin(PI*swing)**1.45*w;
  const down=Math.max(.28,lengths-.006-vertical-lift);
  const footPitch=run?-.13*Math.sin(TAU*swing):-.10*Math.sin(TAU*swing);
  placeFoot(actor,name,z*w,down,footPitch*w,w);
  turn(actor,name+'Thigh',0,0,side*.019*w);
  const arm=Math.cos(TAU*(phase+offset-.07))*w;
  turn(actor,name+'Arm',(run?.59:.36)*arm,side*.03*w,side*.07*w);
  turn(actor,name+'Forearm',-(run?1.04:.25)*w-.16*Math.max(0,-arm),0,side*.02*w);
 }
}
function idle(actor,t){
 const b=Math.sin(t*TAU*.29),w=Math.sin(t*TAU*.16+.8);
 lower(actor,.0015*b);
 turn(actor,'spine',.015*b,0,.011*w);turn(actor,'head',-.012*b,.018*w,-.016*w);
 turn(actor,'leftArm',.015*b,0,.025);turn(actor,'rightArm',-.023*b,0,-.025);
 turn(actor,'leftForearm',-.05,0,-.018);turn(actor,'rightForearm',-.035,0,.018);
}
function inspect(actor,t){
 idle(actor,t);
 const w=envelope(t,.03,.32,.89,INSPECT_DURATION);
 turn(actor,'spine',.11*w,-.12*w,-.05*w);
 turn(actor,'head',.29*w,.13*w,-.07*w);
 turn(actor,'rightArm',-.60*w,-.28*w,.16*w);
 turn(actor,'rightForearm',-.93*w,-.18*w);
 turn(actor,'leftArm',-.19*w,.13*w,.05*w);
 turn(actor,'leftForearm',-.42*w);
}
function bike(actor,t,speed,mount=1,dismount=false){
 const w=clamp(mount), cadence=clamp(speed*.30,.36,1.72), phase=t*cadence*TAU;
 lower(actor,-.139*w+.014*(1-w)*Math.sin(w*PI));
 turn(actor,'hips',.085*w,0,.019*w*Math.sin(phase));
 turn(actor,'spine',.48*w,-.023*w*Math.sin(phase),-.019*w*Math.sin(phase));
 turn(actor,'head',-.35*w,0,.013*w*Math.cos(phase));
 for(const [s,offset,side] of [['left',0,1],['right',PI,-1]]){
  const a=phase+offset, z=.177+.125*Math.sin(a),d=.545-.125*Math.cos(a);
  placeFoot(actor,s,z,d,.13*Math.sin(a),w);
  // One leg clears the top tube before the final seated pose; reverse on dismount.
  if(side===-1&&w<1){
   const lift=Math.sin(PI*w)**1.28;
   turn(actor,s+'Thigh',-.86*lift,side*.37*lift,side*.53*lift*(dismount?1:.92));
   turn(actor,s+'Shin',.73*lift);turn(actor,s+'Foot',-.05*lift);
  }
  turn(actor,s+'Arm',-1.09*w,side*.16*w,side*.15*w);
  turn(actor,s+'Forearm',-.23*w,0,side*.06*w);
 }
}
export function poseAvatar(actor,mode,seconds,speed=1.30){
 if(!actor?.joints)throw new TypeError('poseAvatar: protagonist joint map required');
 const t=Math.max(0,Number.isFinite(seconds)?seconds:0), data=states.get(actor)??remember(actor);
 consistentReset(actor,data);
 switch(mode){
  case 'wake':case 'wakeUp':return wake(actor,Math.min(WAKE_DURATION,t),data);
  case 'walk':return gait(actor,t,speed,false);
  case 'run':return gait(actor,t,speed,true);
  case 'inspect':case 'interact':return inspect(actor,t);
  case 'bike':case 'pedal':case 'ride':return bike(actor,t,Math.max(.1,speed));
  case 'mount':return bike(actor,0,0,ease(t,0,MOUNT_DURATION));
  case 'dismount':return bike(actor,0,0,1-ease(t,0,BIKE_DISMOUNT_DURATION),true);
  default:return idle(actor,t);
 }
}
