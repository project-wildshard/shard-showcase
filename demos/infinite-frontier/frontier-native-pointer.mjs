// Browser review helper: one held pointer across camera corrections, so the
// page receives ordinary mouse events without repeated press/release overhead.
export function nativeSteering(page,{x=415,y=225,low=92,high=720}={}){
 let active=false,current=x,vertical=y;
 async function start(){
  if(active)return;await page.mouse.move(x,y);await page.mouse.down();
  active=true;current=x;vertical=y;
 }
 async function stop(){if(active){await page.mouse.up();active=false;}}
 async function look(p,waypoint,pitch=0){
  const yaw=Math.atan2(waypoint.x-p.x,waypoint.z-p.z);
  let d=Math.round(-Math.atan2(Math.sin(yaw-p.yaw),Math.cos(yaw-p.yaw))/.005);
  if(Math.abs(d)<=3&&!pitch)return;
  await start();
  do{
   const step=Math.max(-375,Math.min(375,d));d-=step;
   if(current+step<low||current+step>high||vertical+pitch<65||vertical+pitch>410){
    await stop();await start();
   }
   current+=step;vertical+=pitch;pitch=0;await page.mouse.move(current,vertical);
  }while(Math.abs(d)>3);
 }
 return {look,stop};
}
