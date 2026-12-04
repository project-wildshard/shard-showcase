import * as T from 'three';

// A bounded parallax interior. The archived collision and framing remain outside this pane.
const glsl=`
 varying vec3 vPane;
 uniform vec3 uEye;
 uniform float uBay;
 float hitBox(vec3 p,vec3 i,vec3 c,vec3 s) {
  vec3 a=(-s+c-p)*i,b=(s+c-p)*i;
  vec3 n=min(a,b),f=max(a,b);
  float t=max(max(n.x,n.y),n.z);
  return (min(min(f.x,f.y),f.z)>=max(0.,t) && t>=0.)?t:999.;
 }
 float grain(vec2 p) {return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){
  vec3 p=vPane,d=normalize(vPane-uEye);
  vec3 i=1./(d+vec3(.00001));
  float t;
  // The entry plane is in front of us. Find the forward EXIT of the room, not the entrance.
  vec3 side=vec3(d.x>0.?.808:-.808,d.y>0.?.767:-.724,-1.39);
  vec3 q=(side-p)*i;
  t=min(min(q.x,q.y),q.z);
  vec3 at=p+t*d;
  vec3 col=vec3(.083,.052,.031);
  if(q.y==t){
   float seam=step(.952,fract(at.x*6.+sin(floor(at.x*6.))*1.3));
   col*=.93-.23*seam;
  }else{
   float seam=smoothstep(.958,.997,fract(at.x*6.9+at.z*8.4));
   col*=.83-.25*seam;
  }
  if(uBay<1.5)for(int row=0;row<3;row++){
   float h=float(row)*(.329+.025*uBay)-.40+.041*uBay;
   float shelf=hitBox(p,i,vec3(0.,h,-.97),vec3(.78,.024,.33));
   if(shelf<t){
    t=shelf;at=p+t*d;
    col=vec3(.145,.085,.046)*(.91+.16*sin(at.x*46.+sin(at.z*17.)));
   }
   for(int k=0;k<5;k++){
    float n=float(k)+float(row)*5.+uBay*73.;
    if(grain(vec2(n,3.9))>.76)continue;
    float width=.037+.03*grain(vec2(n,2.));
    float z=-.96-.08*grain(vec2(n,3.));
    float x=-.65+.31*float(k)+.05*sin(n*33.);
    float y=.048+.083*grain(vec2(n,4.));
    // Rounded stoneware profiles intersected in XZ, capped at the shoulders.
    vec2 delta=p.xz-vec2(x,z);float a=dot(d.xz,d.xz),b=dot(delta,d.xz);
    float disc=b*b-a*(dot(delta,delta)-width*width);
    float u=(-b-sqrt(max(0.,disc)))/max(.0001,a);
    float yy=p.y+u*d.y-h-.026;
    if(disc>0.&&u>0.&&u<t&&yy>=0.&&yy<=y){
     t=u;float r=clamp((p.x+u*d.x-x)/width,-1.,1.);
     col=mix(vec3(.14,.075,.040),vec3(.050,.115,.082),step(.45,grain(vec2(n,8.))));
     col*=.76+.38*pow(max(0.,1.-abs(r+.30)),2.);
     col*=.65+.35*smoothstep(.0,.025,yy);
    }
    float neck=hitBox(p,i,vec3(x,h+.032+y,z),vec3(width*.54,.025,width*.54));
    if(neck<t){t=neck;col=vec3(.14,.097,.059);}
   }
  }
  // Linen offcut hanging under the left bay shelf and two rough storage boxes.
  if(uBay>.5&&uBay<1.5){
   float u=(-.625-p.z)*i.z;vec3 a=p+u*d;
   float cloth=a.x+.45+.012*sin(a.y*16.);
   if(u>0.&&u<t&&abs(cloth)<.152&&a.y<.308&&a.y>-.164+.015*sin(cloth*37.)){
    t=u;float folds=.69+.25*cos(cloth*72.)+.05*sin(a.y*415.);
    col=vec3(.227,.175,.118)*folds;
   }
   float box=hitBox(p,i,vec3(.34,-.568,-.82),vec3(.20,.155,.18));
   if(box<t){
    t=box;vec3 a=p+t*d;
    float gap=smoothstep(.86,.98,fract(a.y*23.));
    col=vec3(.122,.079,.047)*(.91+.09*sin(a.y*99.+a.x*6.)-.37*gap);
   }
  }
  if(uBay>=1.5){
   // Two ancillary bays are mostly closed, not copies of the shelf display.
   bool toolBay=uBay<2.5;
   float b=hitBox(p,i,vec3(0.,-.48,-.90),vec3(.793,.082,.295));
   if(b<t){t=b;col=vec3(.128,.088,.048);}
   if(toolBay){
    for(int j=0;j<6;j++){
     float ff=float(j),u=hitBox(p,i,vec3(-.51+ff*.199,.20+.03*sin(ff*2.),-.88),vec3(.011,.205,.018));
     if(u<t){t=u;col=mix(vec3(.065,.056,.043),vec3(.157,.085,.034),mod(ff,2.));}
     float cap=hitBox(p,i,vec3(-.51+ff*.199,.414+.03*sin(ff*2.),-.88),vec3(.046,.027,.027));
     if(cap<t){t=cap;col=vec3(.121,.112,.089);}
    }
   }else{
    float shutter=hitBox(p,i,vec3(.14,.16,-.57),vec3(.62,.54,.026));
    if(shutter<t){t=shutter;at=p+t*d;float slit=smoothstep(.80,.99,fract(15.*at.y));col=vec3(.104,.082,.054)*(.83-.43*slit);}
   }
  }
  at=p+t*d;
  // Outdoor light through the near window, not an emissive shelf display.
  col *= .54+.42*exp(-2.3*abs(at.x+.26)-.9*abs(at.y-.25))+.09*sin(8.*at.x+3.*at.y);
  vec3 refl=reflect(d,vec3(0.,0.,1.));
  float sky=smoothstep(.00,.49,refl.y+.15+.09*sin(refl.x*8.));
  float ledge=1.-smoothstep(.035,.09,abs(refl.y+.13+.10*sin(refl.x*3.)));
  float fres=(uBay>1.5?.22:.12)+.37*pow(1.-abs(d.z),3.);
  float streak=smoothstep(.95,1.,sin(p.x*410.+sin(p.y*8.)))*.09;
  vec3 glazing=vec3(.095,.123,.127)*sky+vec3(.125,.115,.10)*ledge;
  col=mix(col,glazing,fres)+glazing*.23+vec3(streak*.07);
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;
function workshopPane(x,yg,z,bay){
 const m=new T.ShaderMaterial({name:'Rook shelf behind aged glass',uniforms:{uEye:{value:new T.Vector3()},uBay:{value:bay}},vertexShader:`
 varying vec3 vPane;
 void main(){vPane=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:glsl});
 const o=new T.Mesh(new T.PlaneGeometry(1.629,1.48),m);
 o.position.set(x,yg,z);
 o.onBeforeRender=(r,s,c)=>m.uniforms.uEye.value.copy(c.position).sub(o.position);
 return o;
}
function drainage(x,y,z){
 const m=new T.ShaderMaterial({name:'Mineral residue, damp path and contact seat',
 transparent:true,depthWrite:false,uniforms:{},vertexShader:`
 varying vec2 vBed;
 void main(){vBed=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 vBed;
 float h(vec2 p){p=fract(p*vec2(.1031,.0939));p+=dot(p,p.yx+23.54);return fract((p.x+p.y)*p.x);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){
  vec2 p=vBed;float w=n(p*23.)*.65+n(p*68.)*.35;
  vec2 q=vec2(abs(p.x+.03)-.587,p.y+.09);
  float contact=exp(-pow(q.x/.198,4.)-pow(q.y/.231,4.));
  float damp=exp(-pow((p.x-.08+.16*p.y+(w-.5)*.119)/(.21+.09*w),2.));
  damp*=smoothstep(-.59,-.46,p.y)*(1.-smoothstep(.18,.67,p.y))*(.53+.47*w);
  float ring=exp(-pow((damp-.22)/.097,2.))*step(.18,damp)*.18*(.35+.65*w);
  float edge=(1.-smoothstep(.90,1.12,abs(p.x)))*(1.-smoothstep(.34,.66,abs(p.y)));
  gl_FragColor=vec4(mix(vec3(.125,.124,.089),vec3(.37,.34,.25),ring),edge*clamp(damp*.43+contact*.47,0.,.68));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});
 const o=new T.Mesh(new T.PlaneGeometry(2.24,1.32),m);
 o.rotation.x=-Math.PI/2;o.position.set(x,y,z);return o;
}
export function setCourt({scene,datum,opt,hero}){
 if(opt.get('context')==='legacy')return {paneCount:0,groundProjection:false};
 // The archived timber framing strips stay in front; the pane replaces only the opaque blue surface.
 const extras=opt.get('awning')!=='legacy';
 const trade=opt.get('workshop')==='depth'&&opt.get('recess')==='trade';
 const washArch=trade&&opt.get('washbay')==='arch';
 if(!washArch)scene.add(workshopPane(-2.70,1.746,-5.7945,0));
 if(!trade)scene.add(workshopPane(-4.73,1.746,-5.7945,1));
 const stores=washArch&&opt.get('outfit')==='cloth';
 if(extras){if(!stores)scene.add(workshopPane(-6.71,1.746,-5.7945,2));scene.add(workshopPane(3.73,1.746,-5.7945,3));}
 if(hero)scene.add(drainage(datum.x,.0638,datum.z+.09));
 return {paneCount:(extras?4:2)-(trade?1:0)-(washArch?1:0)-(stores&&extras?1:0),groundProjection:hero};
}
