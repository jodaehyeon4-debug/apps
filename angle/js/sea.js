// 밤바다를 그리는 WebGL: 물결, 섬, 안개, 등대 빛
const VS = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const TERR = `precision highp float;uniform vec2 uRes;uniform vec3 uCam;uniform vec4 uIsl[8];
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n(p);p=p*2.03+17.;a*=.5;}return s;}
void main(){vec2 w=(gl_FragCoord.xy-uCam.xy)/uCam.z;w.y=-w.y;float H=-1.;
for(int i=0;i<8;i++){vec4 I=uIsl[i];if(I.z<=0.)continue;vec2 d=(w-I.xy)/I.z;d.y*=1.18;float r=length(d);H=max(H,1.-r+(fb(w*.012+I.w)-.5)*1.05+(fb(w*.045+I.w)-.5)*.3);}
float tr=0.;if(H>.26){vec2 c=w*.075;vec2 ic=floor(c);float m=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=ic+vec2(x,y);vec2 o=vec2(h(g),h(g+7.7))*.8+.1;m=min(m,length(c-g-o)+h(g+3.)*.25);}tr=clamp(1.-m*1.25,0.,1.)*smoothstep(.26,.4,H)*step(.38,fb(w*.02+3.));}
gl_FragColor=vec4(clamp(H*.5+.5,0.,1.),tr,fb(w*.09),1.);}`;
const FS = `precision highp float;uniform vec2 uRes;uniform vec3 uCam;uniform float uT,uFog,uStorm,uRed,uBolt;uniform sampler2D uN,uTer;
uniform vec4 uB[8];uniform vec4 uP[8];
vec4 N(vec2 p){return texture2D(uN,p);}
void main(){vec2 uv=gl_FragCoord.xy/uRes;vec2 w=(gl_FragCoord.xy-uCam.xy)/uCam.z;w.y=-w.y;
vec4 T=texture2D(uTer,uv);float H=T.r*2.-1.;
vec2 e=1.5/uRes;vec2 dH=vec2(texture2D(uTer,uv+vec2(e.x,0)).r+texture2D(uTer,uv+vec2(e.x,0)).g*.12-T.r-T.g*.12,texture2D(uTer,uv-vec2(0,e.y)).r+texture2D(uTer,uv-vec2(0,e.y)).g*.12-T.r-T.g*.12);
float sp=1.+uStorm*1.4;
vec4 a=N(w*.0011+vec2(uT*.006,uT*.004)*sp),b=N(w*.0031+vec2(-uT*.011,uT*.008)*sp),c=N(w*.0083+vec2(uT*.02,-uT*.013));
vec2 nw=(a.xy-.5)*1.5+(b.xy-.5)*1.2+(c.xy-.5)*.8;
float land=smoothstep(-.015,.015,H);
vec3 nn=normalize(vec3(mix(nw*(.9+uStorm*.8),-dH*26.,land),1.));
float depth=clamp(-H*1.1,0.,1.);
vec3 sea=mix(vec3(.035,.17,.19),vec3(.012,.062,.085),smoothstep(0.,.75,depth));
sea=mix(sea,vec3(.075,.02,.05),uRed*.55);
sea*=.75+.7*a.z;
vec3 sand=vec3(.36,.31,.23),grass=vec3(.085,.15,.105),rock=vec3(.16,.17,.18);
vec3 ld=mix(sand,grass,smoothstep(.1,.24,H+T.b*.16-.06));ld=mix(ld,rock,smoothstep(.62,.8,H));ld=mix(ld,vec3(.04,.095,.075)*(1.+T.g*1.3),step(.05,T.g));ld*=.6+.75*T.b;
vec3 moon=normalize(vec3(-.45,-.6,.62));
float md=max(dot(nn,moon),0.);
vec3 col=mix(sea*(.55+md*.9),ld*(.12+md*.62),land);
float glint=pow(max(dot(nn,normalize(moon+vec3(0,0,1.))),0.),90.)*(1.-land);
col+=vec3(.55,.75,.8)*glint*.34*smoothstep(.45,.75,b.z);
float sh=-H;float fo=smoothstep(.16,.0,sh)*step(0.,sh)*smoothstep(.42,.62,.5+.5*sin(sh*60.+uT*1.1+b.z*7.)*.55+(c.z-.5)*.9);
col+=vec3(.42,.6,.58)*fo*.34;
float wc=smoothstep(.7-uStorm*.05,.86,b.z*.6+c.z*.45)*(1.-land);col+=vec3(.4,.55,.56)*wc*(.12+uStorm*.2);
vec3 lit=vec3(0.),vol=vec3(0.);
for(int i=0;i<8;i++){vec4 B=uB[i],P=uP[i];if(P.y<=0.)continue;vec2 d=w-B.xy;float r=length(d);vec2 dir=vec2(cos(B.z),-sin(B.z));float al=dot(d,dir),pe=abs(d.x*dir.y-d.y*dir.x);
float an=al>0.?pe/al:9.;float t=tan(B.w);float k=(1.-smoothstep(t*.72,t*1.08,an))*smoothstep(P.x,P.x*.55,r)*(1./(1.+r*.0016));k*=P.y;
vec3 lc=P.z>.5?vec3(1.,.74,.36):vec3(.42,.86,.95);if(P.z>1.5)lc=vec3(1.,.42,.34);
float gl=P.y*P.w*exp(-r*r/9000.);
vec3 L=normalize(vec3(-d/max(r,1.),.55));float df=.35+.9*max(dot(nn,L),0.);
lit+=lc*(k*df+gl*.5);vol+=lc*(k*.8+gl*.22);}
vec3 base=mix(sea*4.6+vec3(.015,.05,.055),ld*2.1,land);
col+=base*lit;col+=lit*pow(c.z,3.)*.35*(1.-land);
float f1=N(w*.00075+vec2(uT*.0035,.0)).w,f2=N(w*.0017+vec2(-uT*.005,uT*.002)+f1*.12).w;
float fog=smoothstep(.36,.78,f1*.62+f2*.48)*uFog;
vec3 fc=mix(vec3(.13,.21,.245),vec3(.24,.11,.16),uRed);
col=mix(col,fc,fog*.62);
col+=vol*(.10+fog*.55);
col+=(base*.55+vec3(.05,.08,.1))*uBolt*vec3(.8,.93,1.);vec2 q=uv-.5;col*=1.-dot(q,q)*.95;
col=col/(1.+col*.32);col=pow(col*1.28,vec3(.88));
col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;
gl_FragColor=vec4(col,1.);}`;

function noiseTex() { // 이어 붙는 무늬: rg=기울기, b=높이, a=안개
  const S = 256, H = new Float32Array(S * S), F = new Float32Array(S * S);
  const layer = (out, freq, amp, seed) => {
    const g = new Float32Array(freq * freq); let s = seed;
    for (let i = 0; i < g.length; i++) { s = (s * 16807) % 2147483647; g[i] = s / 2147483647; }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = x / S * freq, v = y / S * freq, i = u | 0, j = v | 0; let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
      const i1 = (i + 1) % freq, j1 = (j + 1) % freq;
      out[y * S + x] += amp * ((g[j * freq + i] * (1 - a) + g[j * freq + i1] * a) * (1 - b) + (g[j1 * freq + i] * (1 - a) + g[j1 * freq + i1] * a) * b);
    }
  };
  [[8, .5], [16, .26], [32, .14], [64, .1]].forEach(([f, a], i) => layer(H, f, a, 91 + i * 77));
  [[4, .5], [8, .27], [16, .14], [32, .09]].forEach(([f, a], i) => layer(F, f, a, 1234 + i * 55));
  const d = new Uint8Array(S * S * 4), c = v => Math.max(0, Math.min(255, v * 255));
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const k = y * S + x, r = y * S + (x + 1) % S, b = ((y + 1) % S) * S + x;
    d[k * 4] = c(.5 + (H[k] - H[r]) * 4); d[k * 4 + 1] = c(.5 + (H[k] - H[b]) * 4); d[k * 4 + 2] = c(H[k]); d[k * 4 + 3] = c(F[k]);
  }
  return [S, d];
}

export class Sea {
  constructor(cv) {
    this.cv = cv; this.q = 1; this.isl = []; this.beams = []; this.fog = .8; this.storm = 0; this.red = 0; this.slow = 0;
    const g = this.gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!g) { this.flat = cv.getContext('2d'); return; }
    const mk = (fs) => {
      const p = g.createProgram();
      for (const [t, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, fs]]) { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(o)); g.attachShader(p, o); }
      g.bindAttribLocation(p, 0, 'p'); g.linkProgram(p);
      const u = {}; for (let i = 0, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i < n; i++) { const a = g.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = g.getUniformLocation(p, a.name); }
      return { p, u };
    };
    this.init = () => {
      this.main = mk(FS); this.terr = mk(TERR);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
      const [S, d] = noiseTex();
      this.nt = g.createTexture(); g.bindTexture(g.TEXTURE_2D, this.nt); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, S, S, 0, g.RGBA, g.UNSIGNED_BYTE, d); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
      this.tt = g.createTexture(); this.fb = g.createFramebuffer(); this.dirty = true;
    };
    this.init();
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; });
    cv.addEventListener('webglcontextrestored', () => { this.init(); this.lost = false; });
  }
  size(w, h, cam) { // cam: 화면 중심(px)과 배율
    this.w = w; this.h = h; this.cam = cam;
    const k = this.k = Math.min(1, Math.sqrt(900000 / (w * h))) * this.q;
    this.cv.width = Math.max(2, Math.round(w * k)); this.cv.height = Math.max(2, Math.round(h * k)); this.dirty = true;
  }
  islands(a) { this.isl = a; this.dirty = true; }
  camU(u) { const g = this.gl, k = this.cv.width / this.w; g.uniform2f(u.uRes, this.cv.width, this.cv.height); g.uniform3f(u.uCam, this.cam.x * k, this.cv.height - this.cam.y * k, this.cam.s * k); }
  draw(t, dt) {
    if (this.lost) return;
    const g = this.gl;
    if (!g) { const c = this.flat; c.fillStyle = '#0a2c34'; c.fillRect(0, 0, this.cv.width, this.cv.height); return; }
    if (dt > .03) { if (++this.slow > 70 && this.q > .5) { this.q *= .8; this.slow = 0; this.size(this.w, this.h, this.cam); } } else this.slow = Math.max(0, this.slow - 1);
    g.viewport(0, 0, this.cv.width, this.cv.height);
    if (this.dirty) {
      this.dirty = false; g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.tt);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, this.cv.width, this.cv.height, 0, g.RGBA, g.UNSIGNED_BYTE, null);
      for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b);
      g.bindFramebuffer(g.FRAMEBUFFER, this.fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, this.tt, 0);
      g.useProgram(this.terr.p); this.camU(this.terr.u); const I = new Float32Array(32); this.isl.slice(0, 8).forEach((v, i) => I.set(v, i * 4)); g.uniform4fv(this.terr.u.uIsl, I);
      g.drawArrays(g.TRIANGLES, 0, 3); g.bindFramebuffer(g.FRAMEBUFFER, null);
    }
    const u = this.main.u; g.useProgram(this.main.p); this.camU(u);
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.nt); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.tt);
    g.uniform1i(u.uN, 0); g.uniform1i(u.uTer, 1); g.uniform1f(u.uT, t % 3000); g.uniform1f(u.uFog, this.fog); g.uniform1f(u.uStorm, this.storm); g.uniform1f(u.uRed, this.red); g.uniform1f(u.uBolt, this.bolt || 0);
    const B = new Float32Array(32), P = new Float32Array(32);
    this.beams.slice(0, 8).forEach((b, i) => { B.set([b.x, b.y, b.a * Math.PI / 180, b.hw * Math.PI / 180], i * 4); P.set([b.len || 900, b.i, b.warm === undefined ? 1 : b.warm, b.glow === undefined ? 1 : b.glow], i * 4); });
    g.uniform4fv(u.uB, B); g.uniform4fv(u.uP, P); g.drawArrays(g.TRIANGLES, 0, 3);
  }
}
