// The walk and bike share these same streets and points of arrival, in metres.
export const commuteLayout={
 school:{x:-30,z:-36,y:0},
 bounds:{minX:-35,maxX:5,minZ:-40,maxZ:4},
 streets:[[-4.15,4.15,-17.5,3.72],[-34.25,-3.80,-14.37,-10.94],[-34.27,-25.73,-39,-10.54]],
 waypoints:[
  [0,-12.62,'Left at the corner shop'],
  [-30,-12.62,'Right at the little park'],
  [-30,-36,'Cross at the school gate']
 ]
};
export function addCommuteNeighborhood(T,root,{mat,box,tube,cylinder,seed,asphalt,pavement,paint,curb,bronze,steel,white,slate,soil}){
 const cream=mat('Commute | warm stucco',0xdfc193), sage=mat('Commute | green painted metal',0x607e62),
       brick=mat('Commute | earthen brick',0xb48b77), green=mat('Commute | trimmed greens',0x628648),
       cedar=mat('Commute | honey timber',0xac7952), ash=mat('Commute | darker cut joints',0x4e4744),
       navy=mat('Commute | dark teal awning',0x316565), stone=mat('Commute | terrace plaster',0xc4b694);
 // Solid terrain extends underneath both blocks rather than cutting to the sky.
 box('Continuous neighborhood terrain',-20,-.255,-19,63,.28,56,soil,false);
 box('West cross street',-15.47,-.023,-12.65,29.28,.045,3.55,asphalt,false);
 box('North school street',-30,-.021,-24.81,4.98,.042,29.0,asphalt,false);
 box('Paved dogleg corner',-30,-.016,-12.65,5.08,.032,4.20,asphalt,false);
 for(const side of [-1,1]){
  box('Cross street edge sidewalk',-15.4,-.002,-12.65+side*2.21,26.7,.046,.82,pavement,false);
  box('Sidewalk along the school lane',-30+side*3.26,-.002,-25.70,1.46,.046,24.4,pavement,false);
  for(let i=0;i<14;i++){
   box('School lane sidewalk stone joint',-30+side*3.26,.022,-14.5-i*1.67,1.40,.002,.010,ash,false);
  }
 }
 // Lane markings and directional cues are surface details, not barriers.
 for(let i=0;i<6;i++)box('Crosswalk stripe by the corner store',-4.9-i*.38,.007,-12.61,.19,.004,2.43,paint,false);
 for(let i=0;i<6;i++)box('Crosswalk stripe by the school',-31.86+i*.73,.008,-32.45,.41,.005,1.32,paint,false);
 box('School approach caution stop line',-30,.008,-30.95,4.31,.004,.12,paint,false);
 for(let i=0;i<4;i++)box('West lane worn line segment',-9-i*4,.004,-11.09,1.5,.005,.043,paint,false);
 function flatSign(text,sub,w,h,x,y,z,rotation=0,bg='#315952'){
  box('Enamel sign backing',x,y,z,w,h,.076,navy).rotation.y=rotation;
  if(typeof document==='undefined')return;
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=160;
  const c=canvas.getContext('2d');
  c.fillStyle=bg;c.fillRect(0,0,512,160);c.lineWidth=5;c.strokeStyle='#e7d6ac';c.strokeRect(10,10,492,140);
  c.fillStyle='#fbedd1';c.textAlign='center';c.font='bold 44px sans-serif';c.fillText(text,256,66);
  c.font='26px sans-serif';c.fillText(sub,256,119);
  const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;
  const o=new T.Mesh(new T.PlaneGeometry(w*.985,h*.985),new T.MeshBasicMaterial({map:t}));
  o.rotation.y=rotation;o.position.set(x+.041*Math.sin(rotation),y,z+.041*Math.cos(rotation));o.name=text+' enamel lettering';root.add(o);
 }
 // The corner store looks onto the neighborhood and calls out the first turn.
 box('Corner store stucco structure',-8.45,1.66,-15.90,6.5,3.30,2.7,cream);
 box('Corner store lower foundation',-8.45,.27,-14.49,6.5,.54,.14,brick);
 box('Corner store fascia',-8.45,3.24,-15.9,6.73,.20,2.91,slate);
 for(const x of [-9.74,-7.10]){
  box('Recessed store window timber surround',x,1.50,-14.515,1.92,1.42,.17,cedar);
  box('Store window dark pane',x,1.49,-14.412,1.72,1.21,.024,ash,false);
  for(const dx of [-.56,0,.56])box('Store window glazing bar',x+dx,1.49,-14.38,.034,1.23,.048,cedar,false);
  box('Broad angled display sill',x,.85,-14.42,1.98,.09,.23,stone);
 }
 box('Store doorway and glass',-8.45,1.19,-14.48,.76,2.23,.17,navy);
 for(let i=0;i<23;i++)box('Alternating green canvas awning rib',-11.23+i*.25,2.40,-14.05,.245,.064,.88,i%4===2?cream:navy).rotation.x=.14;
 box('Folded canvas awning skirt',-8.47,2.292,-13.62,5.72,.133,.038,navy);
 flatSign('朝日商店','ASAHI CORNER STORE',3.18,.53,-8.45,2.858,-14.505);
 flatSign('← 青葉高校','AOBA HIGH SCHOOL',1.26,.48,-3.42,1.60,-12.98,.95,'#466c68');
 // Vary massing along the connector: garden retaining edges and narrow homes.
 for(const [i,x,z,w,h,d,ySign] of [
  [0,-14.8,-17.46,4.0,4.8,3.9,1],[1,-19.9,-16.8,4.6,3.5,3.3,1],
  [2,-24.9,-17.7,4.1,5.10,4.7,1],[3,-9.5,-8.19,4.7,3.55,3.45,-1],
  [4,-15.6,-7.82,4.2,4.47,3.0,-1],[5,-21.25,-8.33,4.8,3.95,3.52,-1],
  [6,-24.18,-21.67,2.7,4.6,4.25,1],[7,-35.85,-23.38,3.53,4.8,4.50,1]
 ]){
  const m=[cream,stone,white,brick][i%4];
  box('Real cross-street residence',x,h*.5,z,w,h,d,m);
  const slope=.32;
  for(const s of [-1,1]){
   const o=box('Deep-tiled roof pitch',x,h+.33,z+s*d*.25,w+.37,.107,d*.56,slate);
   o.rotation.x=s*slope;
   for(let j=0;j<5;j++)box('Raised roof tile seams',x,h+.60-j*.126,z+s*(.16+d*.11*j),w+.34,.048,.056,steel,false).rotation.x=s*slope;
  }
  if(i>=6)continue;
  const face=z+ySign*d*.50;
  for(const hx of [-w*.24,w*.24])for(const hy of [1.40,h*.70]){
   box('High street window reveal',x+hx,hy,face+ySign*.040,1.12,1.10,.10,cedar,false);
   box('Inset windows overlooking the lane',x+hx,hy,face+ySign*.102,.922,.941,.025,navy,false);
   box('Residential sash crossbar',x+hx,hy,face+ySign*.122,.99,.031,.023,white,false);
  }
  box('Stucco side gate',x,1.27,face+ySign*.075,.70,2.23,.11,cedar);
 }
 // Small park built as a second recognizable turn, with gaps into the canopy.
 box('Pocket park gravel apron',-34.75,-.01,-14.36,4.0,.055,7.08,stone,false);
 for(const [i,x,z,H] of [[0,-12.2,-9.74,3.5],[1,-17.2,-14.94,3.8],[2,-22.5,-10.1,3.58],[3,-33.9,-9.60,4.5],[4,-35.1,-14.0,4.8],[5,-34.55,-17.55,3.72],[6,-26.67,-21.07,3.81],[7,-33.75,-27.40,4.15]]){
  cylinder('Neighborhood tree taper',x,H*.34,z,.055,.14,H*.68,cedar);
  const palette=[green,sage,mat('Commute | sunlit leaf clusters',0x90a454)];
  for(let j=0;j<5;j++){
   const a=j*2.3999+i,xx=x+Math.sin(a)*.72,zz=z+Math.cos(a)*.66,yy=H*(.63+.15*seed(i,j));
   tube('Park tree fork',[[x,H*.37,z],[x*.48+xx*.52,H*.55,z*.48+zz*.52],[xx,yy,zz]],cedar,.041,7);
   for(let k=0;k<7;k++){
    const g=new T.IcosahedronGeometry(.28+.24*seed(k,j+i),1);
    const o=new T.Mesh(g,palette[(j+k)%3]);o.name='Park crown | distinct lobe';
    o.scale.set(1.06,.70,1);
    o.position.set(xx+.51*Math.cos(k*2.399),yy+.56*seed(j,k+i+1),zz+.51*Math.sin(k*2.399));
    o.castShadow=true;o.receiveShadow=true;root.add(o);
   }
  }
 }
 for(let j=0;j<5;j++)box('Pocket park slatted bench',-33.55,.48,-13.26+j*.10,1.64,.055,.085,cedar);
 for(const x of [-34.15,-32.95])box('Pocket park bench support',x,.241,-13.05,.073,.473,.30,steel);
 flatSign('↑ 青葉高校','SCHOOL GATE',1.38,.46,-31.49,1.77,-15.56,0);
 for(const [x,z] of [[-7,-11.02],[-17.4,-11.02],[-28,-10.57],[-27.02,-20.88],[-27.02,-28.80]]){
  cylinder('School approach route lamppost',x,2.21,z,.046,.068,4.42,steel);
  box('School lane simple lamp blade',x+.24,4.39,z,.51,.063,.105,slate);
  box('School lane lamp diffuser',x+.38,4.336,z,.22,.026,.11,white,false);
 }
 // A planted retaining edge closes the western view beyond the dogleg.
 box('Park rear retaining slope',-37.97,.40,-13.09,1.72,.91,9.12,stone);
 box('Park low coping',-37.13,.883,-13.16,.24,.11,9.12,curb);
 for(let i=0;i<30;i++){
  const z=-17.47+i*.295, x=-37.43-.42*seed(i,43);
  const o=new T.Mesh(new T.IcosahedronGeometry(.31+.21*seed(i,40),1),i%3===0?green:sage);
  o.position.set(x,1.01+.28*seed(i,41),z);o.scale.set(1.1,.64,.94);
  o.name='Park retaining hedge';o.castShadow=true;o.receiveShadow=true;root.add(o);
 }
 for(let i=0;i<11;i++){
  const o=new T.Mesh(new T.IcosahedronGeometry(1,2),i%3===0?sage:green);
  o.position.set(-49.8+.70*seed(i,9),.8+.55*seed(i,3),-5.3-i*1.62);
  o.scale.set(6.5,3.6+2.4*seed(i,32),6.3);o.name='Wooded district edge';root.add(o);
 }
 // Schoolyard sports wing and entry steps extend the existing 3D campus.
 box('Schoolyard base gravel',-30,.021,-42.1,15.0,.045,10.6,stone,false);
 box('School foyer wide lower step',-30,.095,-42.5,6.48,.153,1.25,curb);
 box('School foyer upper step',-30,.196,-42.7,6.14,.125,1.12,curb);
 box('Deep blue school entry doors',-29.37,1.43,-43.175,2.93,2.44,.12,navy);
 for(const x of [-30.85,-29.37,-27.89])box('School entry stile',x,1.45,-43.088,.064,2.48,.086,white);
 box('School entrance proper projecting canopy',-29.36,2.78,-42.58,3.86,.226,1.41,steel);
 for(const x of [-31.04,-27.68])cylinder('School canopy support',x,1.42,-41.96,.071,.086,2.68,steel);
 flatSign('青葉高校','AOBA HIGH SCHOOL',3.48,.55,-29.36,3.10,-43.115,0,'#38566b');
 box('Gymnasium cream facade',-39,2.30,-43.3,9.6,4.6,5.3,cream);
 box('Gymnasium blue roof',-39,4.52,-43.3,10.0,.31,5.65,steel);
 for(let i=0;i<5;i++)box('Long gym window',-42.6+i*1.68,3.55,-40.62,1.42,.78,.047,navy,false);
}
