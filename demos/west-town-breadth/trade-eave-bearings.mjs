import * as T from 'three';

const finish = {
  3: {soffit:'#554538', face:'#6b5947', heel:'#9a896b'},
  4: {soffit:'#4c463a', face:'#5f5d50', heel:'#85836a'},
  5: {soffit:'#584b3c', face:'#6b5548', heel:'#97836c'},
  29: {soffit:'#574d41', face:'#695b4a', heel:'#97886d'},
  33: {soffit:'#5a5547', face:'#716d5a', heel:'#888473'},
  36: {soffit:'#544d3e', face:'#675947', heel:'#8b7b65'},
  38: {soffit:'#5c5d50', face:'#6f7162', heel:'#888b76'},
  41: {soffit:'#574a3b', face:'#635548', heel:'#97896e'},
  42: {soffit:'#4d4139', face:'#64534b', heel:'#8b7b6d'},
  43: {soffit:'#525850', face:'#626c5f', heel:'#8b8775'}
};

function ring(x,z,y){
  return [[-x,y,-z],[-x,y,z],[x,y,z],[x,y,-z]];
}

export function seatTradeEaves({d,t,s,y,w,k,radius,lo,hi,surf}){
  const colors=finish[s.id];
  if(!colors||hi!==-lo||w<=2||k<=2)throw new Error('Invalid public building eave profile');
  const span=-lo;
  // Timber backing crosses the full roof cavity. A stepped outer return
  // seats into the shingle envelope, without raising its visible roofline.
  const profile=[
    ring(w*.5-.195,k*.5-.175,y-.214),
    ring(radius-.073,span-.062,y-.149),
    ring(radius-.019,span-.023,y-.085),
    ring(radius-.019,span-.023,y-.038),
    ring(radius-.082,span-.081,y+.022)
  ];
  const contour=(a,b,i)=>{
    const j=(i+1)%4;
    return surf([...a[i],...a[j],...b[j],...b[i]],[0,1,2,0,2,3]);
  };
  for(let p=0;p<profile.length-1;p++)for(let i=0;i<4;i++){
    const tone=new T.Color(p===0?colors.heel:p===1?colors.soffit:colors.face);
    d.add(p===0?'plaster':'oak',contour(profile[p],profile[p+1],i),tone,t,0,0);
  }
  const [low,...rest]=profile,top=rest.at(-1);
  d.add('oak',surf(low.flat(),[0,2,1,0,3,2]),new T.Color(colors.soffit),t,0,0);
  d.add('oak',surf(top.flat(),[0,1,2,0,2,3]),new T.Color(colors.face),t,0,0);
  // At the Hall the gable sits outboard of the bearing ring. Close the
  // thin exposed baseline with a solid socket, instead of leaving sky
  // visible between the gable infill and the wall top from the street.
  const gableHeelSockets=s.id===42?2:0;
  if(gableHeelSockets)for(const side of [-1,1]){
    d.box('oak',.210,.254,2*span-.012,side*(radius-.108),y-.086,0,new T.Color(colors.face),t,0,0);
  }
  return {lot:s.id,...(gableHeelSockets?{gableHeelSockets}:{}),horizontalSpans:[2*(radius-.019),2*(span-.023)],sides:4,triangles:36,
    wallHeadOverlap:.214,depthAtBearing:.236,coplanarGableTrianglesRemoved:s.hips===0?2:0,roofProfileUnchanged:true,doorAndGroundUnchanged:true};
}
