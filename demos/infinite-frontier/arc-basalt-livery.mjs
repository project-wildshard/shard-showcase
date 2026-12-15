export function coatArcBasalt(m){
 const old=m.onBeforeCompile.bind(m),prior=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  old(s);const key='#include <normal_fragment_maps>';
  s.fragmentShader=s.fragmentShader.replace(key,key+`
  {
   vec3 p=pFrontier;vec2 w=p.xz-vec2(258280.,-168440.);
   vec2 q=vec2(dot(w,vec2(.9427547,.3334871)),dot(w,vec2(-.3334871,.9427547)));
   if(q.x>6700.&&q.x<71100.){
    float arcT=q.x-9700.;
    float axis=-5680.+.26*arcT+3480.*sin(arcT/20100.)+930.*sin(arcT/5510.+.2);
    float d=q.y-axis;
    float region=smoothstep(6700.,15200.,q.x)*(1.-smoothstep(59400.,71100.,q.x))*(1.-smoothstep(7600.,20700.,abs(d)));
    if(region>.001){
     vec3 R=frontierDerivativePosition(),n=normalize(cross(dFdx(R),dFdy(R))+vec3(0.,1e-12,0.));
     float slope=1.-smoothstep(.39,.85,abs(n.y));
     vec2 slab=planeProj(p,n);float grain=fBm(q*.105+vec2(86.,37.));
     float shelve=fBm(vec2(slab.x*.069,slab.y*.201)+15.)*.77+lsN(q*.019)*.23;
     float ochre=lsN(q*.0065+vec2(31.,61.))*lsN(q*.029-85.);
     float layers=.5+.5*sin(p.y*.30+q.x*.024+q.y*.0097+5.9*fBm(q*.024-13.));
     float edge=length(fwidth(pFrontierFrame.xz));
     float grit=(lsN(q*1.18)-.42)*(1.-smoothstep(.07,1.13,edge));
     vec3 basalt=mix(vec3(.067,.081,.085),vec3(.231,.219,.176),shelve*.66+layers*.18);
     vec3 scree=mix(vec3(.106,.091,.067),vec3(.296,.218,.133),grain*.58+ochre*.42);
     vec3 burnt=mix(scree,basalt,slope*.87);
     burnt=mix(burnt,vec3(.375,.262,.163),smoothstep(.32,.70,ochre)*(.40-.30*slope));
     burnt=mix(burnt,vec3(.199,.224,.217),smoothstep(450.,699.,p.y)*shelve*.56);
     diffuseColor.rgb=mix(diffuseColor.rgb,burnt*(.87+.21*grain+.37*grit),region*.98);
     roughnessFactor=mix(roughnessFactor,.88-.36*slope*smoothstep(.72,.97,layers),region*.84);
    }
   }
  }
  `);
 };
 m.customProgramCacheKey=()=>prior()+':arc-oxidized-basalt-r1';
}
