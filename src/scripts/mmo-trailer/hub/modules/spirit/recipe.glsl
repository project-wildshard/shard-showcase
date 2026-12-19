// The spirit's look, one recipe for every body: the hub's own figures and the
// zones' heroes in layers/. Plain GLSL, settings from recipe.json as S_*.
//
// Light on light vanishes, so the body is not only light. It first takes some
// of the day away, as deep blue water would, and gives its own light back into
// that dark: a pale line at the outline, a deeper band just inside it, the
// form modelled in blue, and a fire in the chest that colours all that is near.
// That reads on a white sky and in a black wood.
//
// nv     1 facing the lens, 0 at the outline
// form   0..1, how far a point turns to the key (above, a little to the right)
// mark   -1..1, the hero's own dark and light: eyes, lips, straps, folds
// heart  distance on the picture from the heart, in body heights
// face   the same from the middle of the face: the blood is near the skin there
// thin   1 where the body is thin (a finger, an ear), 0 in the trunk
// thread 0..1, the bright threads that run out from the heart
// near   1 on the outline itself, when the caller can tell; else 0
// returns light and how much of what lies behind is taken away (premultiplied)
vec4 spiritLight(float nv,float form,float mark,float heart,float face,float thin,float thread,float near){
  float out1=pow(1.-nv,S_rimPow), band=smoothstep(.25,.75,1.-nv)*(1.-out1);
  float heat=exp(-pow(heart/S_warmR,1.05)); heat=max(heat,S_faceHeat*exp(-face*face/(S_faceR*S_faceR))); float fire=exp(-heart*heart/(S_heartR*S_heartR));
  float l=clamp(form*exp2(mark*S_detail),0.,2.2), hi=smoothstep(.12,.95,l);
  vec3 c=mix(S_deep,S_body,hi); c=mix(c,S_pale,smoothstep(.70,1.5,l)*.8);
  // blue, then rose, then amber, then gold, as you come to the heart
  vec3 w=mix(S_rose,S_warm,smoothstep(.22,.55,heat)); w=mix(w,S_gold,smoothstep(.55,1.,heat)); w*=.25+1.1*hi;
  c=mix(c,w,smoothstep(.06,.50,heat)*.9)*S_fill;
  c*=1.-.42*band;
  c+=mix(S_pale,S_gold,smoothstep(.05,.3,heat))*thread*S_thread*(.25+l);
  c+=S_gold*fire*S_heart*(.6+.4*l);
  float lit=(.22+.78*smoothstep(.25,.85,form))*(1.-.85*exp(-face*face/(.045*.045))); // the outline is a lit edge, not a drawn line
  c+=mix(S_pale,S_gold,smoothstep(.04,.35,heat)*.8)*(out1*S_rim+near*S_line)*lit;
  c*=1.+S_faceLight*exp(-face*face/(.075*.075)); // a face is what you look for first
  float a=mix(S_solid,S_thinSolid,thin); a=mix(a,S_edgeSolid,max(band*.8,max(out1,near)*lit)); a=mix(a,.97,clamp(fire+1.3*heat,0.,1.));
  return vec4(c*a,a);
}
