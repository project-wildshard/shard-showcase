// `breath`: the shadow of a vast hand comes over the land, from the light over
// the village towards us, the fingers first. Every place goes dark once and
// stays dark, and the last of all is the rider's face. Drawn on the
// finished picture (border.js, LAP_AFTER) from the take's own depth, so it lies
// on every hill, tree and flower. Runs after
// border.js. The moving sky is the game's own: page/zones-b.js, `charge`.
(() => {
  const { line } = globalThis.LAP_PATH;
  // frames are the lap's own: 504 is the first of this shot. Metres from the rider, towards the light.
  const FRONT = [[516, 3400], [524, 2000], [532, 1150], [540, 660], [548, 370], [556, 200], [564, 106], [570, 66], [576, 46], [582, 27], [588, 2], [594, -40]], LIGHT = [-562.5, 0, 562.5]; // and where the light over the village stands, in the room
  const FRAG = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D tA,tZ,tMask; uniform mat3 uQ; uniform vec3 uEye,uHero; uniform vec2 uTan,uFrom; uniform float uFront,uOff,uTime,uOn,uColumn,uBlow,uFar;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
vec3 lin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }
vec3 srgb(vec3 c){ return mix(c*12.92,1.055*pow(max(c,vec3(1e-6)),vec3(1./2.4))-.055,step(.0031308,c)); }
float far(vec2 p){ vec4 d=texelFetch(tZ,ivec2(clamp(p,0.,.9999)*vec2(textureSize(tZ,0))),0)*255.; float v=floor(d.r+.5)*256.+floor(d.g+.5); return v<.5?4000.:exp2(v/65535.*12.)-1.; }
// five fingers reaching our way and the palm behind them; the long one lies over the rider and the lens
float lobe(float x,float at,float wide,float l){ return l*smoothstep(1.,.45,abs(x-at)/wide); }
float dark(vec3 P,float late){ vec2 q=P.xz-uHero.xz; float s=dot(q,uFrom), reach=1.+max(abs(s)-40.,0.)*.011, l=dot(q,vec2(-uFrom.y,uFrom.x))/reach, lean=l+1.5*sin(s/reach*.06);
  float hand=max(max(max(lobe(lean,0.,8.5,52.),lobe(lean,-14.5,6.6,43.)),max(lobe(lean,14.5,6.6,45.),lobe(lean,27.,5.6,28.))),lobe(lean,-33.,8.,14.)); hand-=.006*lean*lean+3.*noise(vec2(l*.12,3.));
  float soft=1.6+abs(s)*.07+max(abs(s)-300.,0.)*.16, e=s-uFront+hand*reach-late; return smoothstep(-soft,soft,e); }
void main(){
  vec4 a=texture(tA,vec2(uv.x,1.-uv.y)); vec3 c=lin(a.rgb), D=uQ*vec3((uv.x*2.-1.)*uTan.x,(1.-uv.y*2.)*uTan.y,-1.); float m=texture(tMask,uv).r, z=far(uv);
  float ground=z>3000.?0.:dark(uEye+D*z,0.), body=dark(uEye+D*uOff,max((uEye+D*uOff).y,0.)*11.5), k=mix(ground,body,smoothstep(.1,.9,m))*uOn;
  c*=mix(vec3(1.),vec3(.20,.25,.38),k); float g=dot(c,vec3(.3,.6,.1)); c=mix(c,vec3(g),.22*k);
  if(z>3000.){ float by=exp(-pow((uv.x-uColumn)/.11,2.)); vec3 storm=vec3(dot(c,vec3(.3,.6,.1)))*vec3(.40,.47,.78); c=mix(c,storm*mix(1.,1.9,by),uTime*.82*(1.-.35*by)*(1.-smoothstep(.1,.9,m))); } // the sky goes the colour of a bruise, all but round the light
  for(int i=0;i<4;i++){ float n=float(i), size=.085-.016*n; vec2 p=vec2(uv.x*1.7778,uv.y)/size+vec2(uFar*(1.+.35*(3.-n))/size,-uFar*.16/size+n*7.3), cell=floor(p); float h=hash(cell+n*31.); if(h<.20*uBlow){ // petals and seed, torn off and gone by
      vec2 d=p-cell-.5-(vec2(hash(cell+4.1),hash(cell+8.7))-.5)*.6; float a=6.28*hash(cell+2.2)+uFar*9.; d=vec2(d.x*.55,d.y); d=mat2(cos(a),-sin(a),sin(a),cos(a))*d; float R=.05+.07*hash(cell+6.), l=length(d*vec2(1.,1.7))/R; vec3 hue=h<.08*uBlow?vec3(1.,.42,.68):h<.13*uBlow?vec3(.98,.96,.86):vec3(1.,.72,.22); c=mix(c,lin(hue)*mix(1.,.34,k),smoothstep(1.,.75,l)*.95*(1.-smoothstep(.1,.5,m))); } }
  float rim=length((uv-.5)*vec2(1.,.8)); c*=1.-uTime*.55*smoothstep(.28,.72,rim); // the day closes in from the edges
  o=vec4(srgb(c)+(hash(uv*1913.)-.5)/255.,1.); }`;
  const VERT = '#version 300 es\nout vec2 uv; void main(){ vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.; uv=vec2(p.x,1.-p.y); gl_Position=vec4(p*2.-1.,0.,1.); }';
  let P = null, shot = null;
  globalThis.LAP_AFTER = ({ gl, f, S, cam, hero, any, worlds, onScreen, H, W }) => {
    if (!P) {
      const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error('breath: ' + gl.getShaderInfoLog(x)); return x; };
      P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P));
      shot = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, shot); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    }
    const lap = f + (S.startsAt - 1440), u = (n) => gl.getUniformLocation(P, n), tex = (i, t, n) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u(n), i); };
    const K = any.t, g = Math.hypot(...K.way), way = K.way.map((v) => v / g), o = K.frames[K.cross].world, foot = onScreen(cam, [(LIGHT[0] - o[0]) * way[0] + (LIGHT[2] - o[2]) * way[1], 0, -(LIGHT[0] - o[0]) * way[1] + (LIGHT[2] - o[2]) * way[0]]), across = foot[0], q = cam.q, sx = (across * 2 - 1) * cam.tan[0], dx = q[0] * sx - q[6], dz = q[2] * sx - q[8], long = Math.hypot(dx, dz), from = [dx / long, dz / long];
    gl.useProgram(P); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.disable(gl.BLEND);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shot); gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGB, 0, 0, W, H, 0);
    tex(0, shot, 'tA'); tex(1, worlds[worlds.length - 1].backZ, 'tZ'); tex(2, any.mask, 'tMask');
    gl.uniformMatrix3fv(u('uQ'), false, cam.q); gl.uniform3fv(u('uEye'), cam.eye); gl.uniform3fv(u('uHero'), [hero.at[0], 0, hero.at[2]]); gl.uniform2fv(u('uTan'), cam.tan); gl.uniform2fv(u('uFrom'), from);
    gl.uniform1f(u('uFront'), line(FRONT, lap)); gl.uniform1f(u('uOff'), hero.off); gl.uniform1f(u('uColumn'), across); gl.uniform1f(u('uTime'), line([[508, 0], [560, 0.35], [593, 1]], lap)); gl.uniform1f(u('uBlow'), line([[530, 0], [544, 1], [556, 0.75], [593, 1]], lap)); gl.uniform1f(u('uFar'), Math.max(0, lap - 526) / 30 * 1.5); gl.uniform1f(u('uOn'), line([[512, 0], [524, 1]], lap));
    gl.drawArrays(gl.TRIANGLES, 0, 3); const e = gl.getError(); if (e) throw new Error('breath: WebGL error ' + e);
  };
})();
