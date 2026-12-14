import {clip} from './world.mjs';
const tau=Math.PI*2;
export function surveyorPose(pace,t,yaw,air=false,fast=false){
 const gain=clip(pace/(fast?19:7.6)),cycle=t*tau*(fast?2.14:1.68);
 const sine=Math.sin(cycle),quad=Math.cos(cycle);
 return {gain,cycle,sine,quad,faceYaw:yaw,
  armForward:gain*(.30+.18*+fast)*sine,
  elbowClose:.24+.14*gain,
  kneeLift:gain*(.36+.28*+fast),
  hipTurn:gain*.075*quad,
  spineLean:gain*(.047+.091*+fast),
  capeWind:gain*.22+.034*Math.sin(t*2.3),
  breathe:.018*Math.sin(t*3.21),
  hop:air?.47:0,
  kneePhase:Math.sin(cycle+Math.PI*.42)
 };
}
export function viewFor(mode,{tunnel=false,sail=false,skiff=false}={}){
 return mode==='third'&&!tunnel&&!sail&&!skiff?'third':'first';
}

// A horizontal travelling pose, with an alternating flutter kick. Stationary
// swimmers shift to upright treading without moving the camera or collider.
export function surveyorSwimPose(pace,t){
 const gain=clip(pace/6.6),cycle=t*tau*(.70+.35*gain),kick=t*tau*(1.55+.54*gain);
 return {gain,cycle,bodyPitch:.22+1.12*gain+Math.cos(cycle)*.070,
  bob:.038*Math.sin(cycle*2)+.022*Math.cos(cycle),flutter:Math.sin(kick)*(.14+.29*gain),
  sweep:(.31+.93*gain)*(.54+.46*Math.sin(cycle)),
  reach:(.51+1.11*gain)*(.63+.37*Math.cos(cycle)),
  bend:.54+.48*Math.sin(cycle-.98),headTilt:-.26-.84*gain};
}
