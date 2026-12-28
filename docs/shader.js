// Hush in liquid glass: one WebGL2 shader for the landing, the film and the icons. No dependencies.
const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 uRes; uniform float uT, uVol, uDark, uSpin, uWob, uAlpha, uShow, uZoom;
uniform vec4 uBody;            // x, y, radius (in half heights), squash
uniform vec2 uLook;            // where it looks, -1..1
uniform vec3 uFace;            // left eye open, right eye open, mouth (0 smile, 1 "o")
uniform vec4 uDrop[10]; uniform int uDrops;   // x, y, z, r in half heights

#define R(a) mat2(cos(a),-sin(a),sin(a),cos(a))
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float hash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }

// ---- the light behind the glass. uVol: 1 shouts (rings, contrast), 0 whispers.
vec3 back(vec2 u){
  float t=uT*.16;
  vec2 q=u; q+=.34*vec2(sin(q.y*1.7+t*2.1),cos(q.x*1.5-t*1.7)); q+=.2*vec2(sin(q.y*3.1-t*1.9),cos(q.x*2.7+t*2.3));
  float a=.5+.5*sin(q.x*1.35+q.y*.9+t), b=.5+.5*sin(q.y*1.8-q.x*.7-t*1.3), c=.5+.5*sin((q.x+q.y)*2.3+t*2.);
  vec3 L=mix(vec3(1.,.925,.915),vec3(1.,.77,.70),a*a); L=mix(L,vec3(1.,.60,.66),b*b*.62); L=mix(L,vec3(1.,.955,.90),c*c*c*.75);
  vec3 D=mix(vec3(.085,.018,.055),vec3(.34,.045,.13),a*a*.9); D=mix(D,vec3(.62,.13,.16),b*b*b*.62); D=mix(D,vec3(.05,.012,.045),c*c*.55);
  vec3 col=mix(L,D,uDark);
  // folds of silk: fine lines give the glass something to bend
  float f=sin((q.x*1.2+q.y*2.)*9.+sin(q.x*3.)*1.5); col+=(uDark>.5?vec3(.10,.03,.04):vec3(.05,.035,.03))*smoothstep(.55,1.,f)*(.35+.65*b);
  // noise as sound: rings that leave the middle
  float d=length(u-uBody.xy), w=.5+.5*sin(d*17.-uT*9.); vec3 hot=mix(vec3(1.,.24,.35),vec3(1.,.60,.38),.5+.5*sin(d*5.-uT*3.));
  col=mix(col,hot,uVol*smoothstep(.45,.95,w)*(.55+.45*sin(uT*7.))*smoothstep(2.6,.3,d)*.85);
  return col;
}

// ---- shape
mat3 M;
vec3 toObj(vec3 p){ return M*((p-vec3(uBody.xy,0.))/uBody.z); }
float body(vec3 p){
  vec3 q=p; q.y*=1.+uBody.w; q.xz*=1.-uBody.w*.5;
  q+=uWob*.05*sin(q.yzx*3.2+uT*vec3(3.1,2.6,3.7));
  vec3 a=pow(abs(q*vec3(1.,1.02,1.22)),vec3(2.55)); return (pow(a.x+a.y+a.z,1./2.55)-1.)*.8;
}
float glassMap(vec3 w){
  float d=body(toObj(w))*uBody.z;
  if(uShow<.5) d=1e3;
  for(int i=0;i<uDrops;i++) if(uDrop[i].w>.001) d=smin(d,length(w-uDrop[i].xyz)-uDrop[i].w,.13);
  return d;
}
float cap(vec3 p,vec3 a,vec3 b,float r){ vec3 pa=p-a,ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-r; }
float skin(vec2 e){ vec2 q=pow(abs(e*vec2(1.,1.02)),vec2(2.55)); return pow(max(1.-q.x-q.y,0.),1./2.55)/1.22; }
float eye(vec3 p,vec2 c,float open){
  // open: a password dot. closed: an arc.
  float z=skin(c); vec3 q=p-vec3(c,z);
  float dot_=length(q*vec3(1.,1.,1.9))-.165*mix(.2,1.,open);
  vec2 k=q.xy-vec2(0.,-.115); float ang=clamp(atan(k.x,k.y),-.98,.98); vec2 n=vec2(sin(ang),cos(ang))*.205;
  float zz=skin(c+vec2(0.,-.115)+n)-z; float arc=length(vec3(k-n,(q.z-zz)*1.25))-.072;
  return mix(arc,dot_,smoothstep(.12,.55,open));
}
float face(vec3 w){
  if(uShow<.5) return 1e3;
  vec3 p=toObj(w); p.y*=1.+uBody.w; vec2 l=uLook*.1;
  float d=min(eye(p,vec2(-.39,.10)+l,uFace.x),eye(p,vec2(.39,.10)+l,uFace.y));
  vec2 c=vec2(0.,-.30)+l*.8; float z=skin(c); vec3 q=p-vec3(c,z);
  vec2 k=q.xy-vec2(0.,.26); float ang=clamp(atan(k.x,-k.y),-.56,.56); vec2 n=vec2(sin(ang),-cos(ang))*.33;
  float sm=length(vec3(k-n,(q.z-(skin(c+vec2(0.,.26)+n)-z))*1.2))-.066;
  float oo=length(vec2(length(q.xy)-.062,q.z*1.2))-.045;
  return min(d,mix(sm,oo,uFace.z))*uBody.z*.8;
}
vec3 nrm(vec3 p){ vec2 e=vec2(.0025,0.); return normalize(vec3(glassMap(p+e.xyy)-glassMap(p-e.xyy),glassMap(p+e.yxy)-glassMap(p-e.yxy),glassMap(p+e.yyx)-glassMap(p-e.yyx))); }
vec3 nrmF(vec3 p){ vec2 e=vec2(.002,0.); return normalize(vec3(face(p+e.xyy)-face(p-e.xyy),face(p+e.yxy)-face(p-e.yxy),face(p+e.yyx)-face(p-e.yyx))); }
// studio: a big window top left, a strip on the right, a floor bounce
vec3 studio(vec3 r){
  float up=r.y*.5+.5; vec3 c=mix(vec3(1.,.42,.42),vec3(1.,.90,.86),up)*mix(.75,.30,uDark);
  vec2 w=vec2(dot(r,normalize(vec3(.8,.1,.55))),dot(r,vec3(0.,1.,0.)));
  vec3 k=normalize(vec3(-.42,.86,.30)); float box=smoothstep(.80,.93,dot(r,k))*(1.-.85*smoothstep(.965,.99,dot(r,normalize(vec3(-.10,.93,.36)))));
  float strip=smoothstep(.86,.95,w.x)*smoothstep(-.75,-.5,w.y)*smoothstep(.8,.55,w.y);
  float low=smoothstep(.72,.95,dot(r,normalize(vec3(.25,-.9,.3))));
  return c+vec3(1.75)*box+vec3(1.2,1.05,1.)*strip*.8+vec3(1.,.55,.38)*low*.6;
}
void main(){
  vec2 u=(gl_FragCoord.xy*2.-uRes)/uRes.y; u/=uZoom;
  vec3 col=back(u); float alpha=1.-uAlpha;
  float yaw=uLook.x*.42+uSpin, pit=-uLook.y*.34, rol=.105;
  mat3 X=mat3(1.,0.,0., 0.,cos(pit),-sin(pit), 0.,sin(pit),cos(pit)), Y=mat3(cos(yaw),0.,sin(yaw), 0.,1.,0., -sin(yaw),0.,cos(yaw)), Z=mat3(cos(rol),sin(rol),0., -sin(rol),cos(rol),0., 0.,0.,1.);
  M=transpose(Z*Y*X); M=X*Y*mat3(cos(rol),-sin(rol),0., sin(rol),cos(rol),0., 0.,0.,1.);
  // contact shadow
  if(uShow>.5){ float s=length((u-uBody.xy-vec2(.03,-.16)*uBody.z)/uBody.z*vec2(1.,1.06)); float k=smoothstep(1.32,.62,s)*.34; col*=mix(vec3(1.),vec3(.62,.16,.24),k*(1.-uAlpha)); }
  vec3 ro=vec3(u,2.2), rd=vec3(0.,0.,-1.);
  // skip empty pixels early
  float near=uShow>.5?length(u-uBody.xy)-uBody.z*1.32:1e3; for(int i=0;i<uDrops;i++) near=min(near,length(u-uDrop[i].xy)-uDrop[i].w-.12);
  if(near<0.){
    float t=0.,d=0.,edge=1e3; bool hit=false; vec3 p;
    for(int i=0;i<64;i++){ p=ro+rd*t; d=glassMap(p); edge=min(edge,d); if(d<.0012){hit=true;break;} t+=d*.92; if(t>4.2)break; }
    float px=2./uRes.y/uZoom;
    if(hit||edge<px){
      if(!hit){ p=ro+rd*t; }
      vec3 n=nrm(p); float fr=pow(1.-max(n.z,0.),4.2);
      vec3 refl=studio(reflect(rd,n));
      // travel inside: thickness gives the color, the exit bends the light behind (one index per channel)
      vec3 thr=vec3(0.); float th=0.;
      vec3 rr=refract(rd,n,1./1.30); float ti=.03; for(int i=0;i<26;i++){ float di=-glassMap(p+rr*ti); if(di<.002)break; ti+=max(di,.012); } th=ti;
      vec3 q=p+rr*ti, nq=-nrm(q);
      for(int c=0;c<3;c++){ float ior=1.25+.034*float(c); vec3 r1=refract(rd,n,1./ior), r2=refract(r1,nq,ior); if(dot(r2,r2)<.01) r2=reflect(r1,nq);
        vec2 at=q.xy+r2.xy/max(abs(r2.z),.35)*1.25; thr[c]=back(at)[c]; }
      float s=th/max(uBody.z,.2); vec3 absb=mix(vec3(.05,1.02,.86),vec3(.05,1.12,.80),uDark);
      vec3 tint=exp(-absb*s*mix(.62,.5,uDark)); vec3 glow=mix(mix(vec3(1.,.60,.38),vec3(1.,.36,.34),uDark),vec3(1.,.20,.36),smoothstep(.55,-.75,(p.y-uBody.y)/max(uBody.z,.2)));
      vec3 g=thr*tint; g=mix(g,glow,mix(.34,.66,uDark)*(1.-exp(-s*1.1))); g+=glow*pow(1.-abs(n.z),2.)*.18;
      // light gathered at the low side, as a real drop does
      g+=vec3(1.,.72,.52)*pow(max(dot(n,normalize(vec3(.35,-.86,.36))),0.),5.)*.55;
      g=mix(g,refl,clamp(.045+fr*.62,0.,1.)); g+=max(refl-1.,0.)*.52;
      // the face
      if(uShow>.5){ float tf=0.; bool hf=false; vec3 pf; for(int i=0;i<44;i++){ pf=ro+rd*tf; float df=face(pf); if(df<.0012){hf=true;break;} tf+=df; if(tf>3.4)break; }
        if(hf&&pf.z>uBody.y-9.){ vec3 nf=nrmF(pf); vec3 rf=studio(reflect(rd,nf)); if(pf.z>-.2*uBody.z) g=vec3(.115,.022,.062)+max(rf-.95,0.)*.5+rf*.05*(1.-nf.z); } }
      float cov=hit?1.:smoothstep(px,0.,edge); col=mix(uAlpha>.5?g:col,g,cov); alpha=max(alpha,cov);
    }
  }
  col+=(hash(gl_FragCoord.xy)-.5)/255.*1.6;
  o=vec4(clamp(col,0.,1.)*alpha,alpha);
}`;

export const REST = { t: 0, vol: 0, dark: 0, spin: 0, wob: .5, alpha: 0, show: 1, zoom: 1, body: [0, 0, .62, 0], look: [0, 0], face: [1, 0, 0], drops: [] };

export function glass(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  const parts = [make(gl.VERTEX_SHADER, VERT), make(gl.FRAGMENT_SHADER, FRAG)];
  parts.forEach(s => gl.attachShader(prog, s));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn('[hush glass]', parts.map(s => gl.getShaderInfoLog(s)).join('') || gl.getProgramInfoLog(prog)); return null; }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
  const u = n => gl.getUniformLocation(prog, n);
  const U = Object.fromEntries(['uRes', 'uT', 'uVol', 'uDark', 'uSpin', 'uWob', 'uAlpha', 'uShow', 'uZoom', 'uBody', 'uLook', 'uFace', 'uDrop', 'uDrops'].map(n => [n, u(n)]));
  const drops = new Float32Array(40);
  return function draw(state) {
    const s = { ...REST, ...state };
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    for (const [n, v] of [['uT', s.t], ['uVol', s.vol], ['uDark', s.dark], ['uSpin', s.spin], ['uWob', s.wob], ['uAlpha', s.alpha], ['uShow', s.show], ['uZoom', s.zoom]]) gl.uniform1f(U[n], v);
    gl.uniform4f(U.uBody, ...s.body); gl.uniform2f(U.uLook, ...s.look); gl.uniform3f(U.uFace, ...s.face);
    drops.fill(0); s.drops.slice(0, 10).forEach((d, i) => drops.set(d, i * 4));
    gl.uniform4fv(U.uDrop, drops); gl.uniform1i(U.uDrops, Math.min(10, s.drops.length));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
