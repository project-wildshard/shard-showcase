import * as T from 'three';
import {fernSeat,fernValleyCentre,fernWaterHalfWidth,fernWaterElevation} from './fernreach-fall-line.mjs';
const region=fernSeat(0,0);
export function buildFernreachWhitewater(){
 const root=new T.Group();root.name='Fernreach · continuous silver-run';root.position.set(region.x,0,region.z);
 const p=[],uv=[],idx=[],sectionCount=1360,crossCount=8,v0=-2060,v1=1940;
 for(let j=0;j<=sectionCount;j++){
  const v=v0+(v1-v0)*j/sectionCount,mid=fernValleyCentre(v),y=fernWaterElevation(v),w=fernWaterHalfWidth(v);
  for(let k=0;k<=crossCount;k++){
   const u=(2*k/crossCount-1)*w,x=fernSeat(mid+u,v);
   p.push(x.x-region.x,y+.015*Math.cos(k*2.51+j*.107),x.z-region.z);uv.push(u,v);
   if(j&&k){const q=j*(crossCount+1)+k,a=q-crossCount-1;idx.push(a-1,q-1,a,a,q-1,q);}
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(idx);
 g.computeBoundingSphere();
 const m=new T.ShaderMaterial({transparent:true,depthWrite:true,side:T.DoubleSide,uniforms:{flowClock:{value:0}},vertexShader:`
  varying vec2 river;varying vec3 riverPos;
  void main(){river=uv;vec4 P=modelMatrix*vec4(position,1.);riverPos=P.xyz;gl_Position=projectionMatrix*viewMatrix*P;}`,
 fragmentShader:`
  varying vec2 river;varying vec3 riverPos;
  uniform float flowClock;
  float h(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1183,.0923));q+=dot(q,q.yzx+28.39);return fract((q.x+q.y)*q.z);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1)),f.x),f.y);}
  void main(){
   vec2 q=river;vec3 p=riverPos;
   vec3 dx=dFdx(p),dy=dFdy(p);vec3 N=normalize(cross(dx,dy));
   float rapid=1.-smoothstep(.37,.93,abs(N.y));
   vec3 eye=normalize(cameraPosition-p);
   float u=abs(q.x),width=9.5+2.7*sin(q.y/180.+1.2)+1.08*cos(q.y/61.-1.1);
   float washes=smoothstep(.72,1.05,u/max(.1,width));
   float silhouette=(1.-smoothstep(.94,1.03,u/max(.1,width)))*smoothstep(-2060.,-1950.,q.y)*(1.-smoothstep(1850.,1940.,q.y));
   float riverFlow=q.y-flowClock*(1.9+rapid*5.1);
   float seam=n(vec2(q.x*1.14+sin(q.y*.24)*.16,riverFlow*.077));
   float drops=n(vec2(q.x*.36-rapid*.76,riverFlow*.48))*.63+.37*n(vec2(q.x*1.4,riverFlow*.91));
   float soft=1.-smoothstep(.5,2.8,length(fwidth(q)));
   float bubbles=smoothstep(.36,.8,seam*.32+drops*.54+rapid*.34+washes*.27);
   vec3 pool=mix(vec3(.080,.238,.223),vec3(.231,.453,.353),seam*.87);
   vec3 current=mix(pool,vec3(.67,.79,.76),clamp(bubbles*(.24+.69*rapid)+washes*.26,0.,.95));
   float fresnel=pow(max(0.,1.-abs(dot(N,eye))),3.);
   current=mix(current,vec3(.49,.64,.65),fresnel*.28);
   current+=vec3(.11,.15,.12)*drops*soft*.25;
   gl_FragColor=vec4(current,.95*silhouette);
  }
 `});
 const w=new T.Mesh(g,m);w.name='Terrain-seated flowing stream and sill rapids';root.add(w);
 // Airborne spray detaches at each stone sill. Intersecting tapered
 // sheets give the falling water a real world-space veil at the foot.
 const mistGeo=new T.PlaneGeometry(2,2), mistMat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  uniforms:{clock:{value:0}},
  vertexShader:`
    varying vec2 u;varying float phase;
    void main(){u=uv;phase=instanceMatrix[3].z*.091+instanceMatrix[3].x*.16;
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
  `,
  fragmentShader:`
    uniform float clock;varying vec2 u;varying float phase;
    float h(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.1183,.0923));a+=dot(a,a.yzx+23.91);return fract((a.x+a.y)*a.z);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
       return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.)),f.x),f.y);}
    void main(){
     vec2 p=u*2.-1.;p.x-=.24*p.y+.08*sin(clock*.53+phase);
     float mass=1.-smoothstep(.17,.98,length(p*vec2(.91,1.03)));
     float q=n(vec2(p.x*3.6+phase,p.y*2.8-clock*.38));
     float curl=q*.74+n(vec2(p.x*7.5+phase*1.4+clock*.14,p.y*6.1-clock*.47))*.26;
     float edge=smoothstep(.15,.70,curl)*mass*(1.-smoothstep(.29,.98,p.y));
     float a=edge*.28;
     gl_FragColor=vec4(mix(vec3(.50,.60,.58),vec3(.79,.83,.77),curl),a);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});
 const mist=new T.InstancedMesh(mistGeo,mistMat,24),dummy=new T.Object3D();
 for(const [i,t] of [-570,-1438].entries())for(let j=0;j<12;j++){
  const f=j/11,v=t+24*f,u=fernValleyCentre(v)+Math.sin(j*2.22)*8.+7*f,p=fernSeat(u,v);
  dummy.position.set(p.x-region.x,fernWaterElevation(v)+5.3+7.1*f,p.z-region.z);
  dummy.rotation.set(-.12+Math.cos(j)*.07,j*1.93,.18*Math.cos(j*1.64));
  dummy.scale.set(8+6.2*f,5.4+5.8*f,1);dummy.updateMatrix();mist.setMatrixAt(i*12+j,dummy.matrix);
 }
 mist.computeBoundingSphere();mist.renderOrder=3;mist.name='Spray plumes drifting below the two Fernreach drops';root.add(mist);
 return {root,receipt:{sections:sectionCount,swathMetres:v1-v0,meshCount:1,spraySources:2,sprayLayers:24},
  tick(t){m.uniforms.flowClock.value=t;mistMat.uniforms.clock.value=t;},get flowClock(){return m.uniforms.flowClock.value;},dispose(){g.dispose();m.dispose();mist.dispose();mistGeo.dispose();mistMat.dispose();}};
}
