const smooth=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
const bell=(v,c,w)=>Math.exp(-(((v-c)/w)**2));

// Shape only the visible dorsal/medial foot. Ground contact and ankle
// sockets stay intact, including when the same rig is wearing boots.
export function sculptBareFoot(point,side,scale=1){
 const x=point.x*side,y=point.y,z=point.z,dorsal=smooth(y,-.054,-.024);
 if(dorsal<=0||z<-.025||z>.158)return {plate:0,flush:0};
 const fore=smooth(z,.038,.071),toe=smooth(z,.088,.130);
 const arch=bell(x,-.022,.019)*bell(z,.045,.031)*dorsal;
 const first=bell(x,-.025+.15*z,.0062);
 const second=bell(x,-.006+.10*z,.0053);
 const third=bell(x,.013+.08*z,.0057);
 const lift=dorsal*(.00275*arch+.00155*fore*(1-toe)*(first+.75*second+.57*third));
 point.y+=lift*scale;
 const ridge=bell(z,.117,.022)*dorsal;
 const nailCenters=[[-.027,.133,.011,.011],[-.007,.136,.007,.009],[.009,.129,.006,.008],[.024,.119,.0057,.007],[.037,.109,.005,.006]];
 let plate=0;
 for(const [cx,cz,rx,rz] of nailCenters){
  const delta=Math.hypot((x-cx)/rx,(z-cz)/rz);
  plate=Math.max(plate,(1-smooth(delta,.68,1.10))*smooth(y,-.059,-.035));
 }
 return {plate,flush:ridge*(.67+.33*bell(x,-.024,.024))};
}
