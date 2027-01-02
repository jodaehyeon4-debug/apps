// 화면 위쪽의 하늘 띠. 남쪽을 바라본 하늘을 펴서 그린다(왼쪽 동쪽, 가운데 남쪽, 오른쪽 서쪽).
import*as THREE from'three';import{STAR,LINES}from'../data/stars.js';import{toWorld,alt,az,D2R}from'./astro.js';
export const AZ=115,H0=.2; // 띠의 가로 절반이 나타내는 각도, 지평선 높이
const KEYS=[[-90,'0b1026','1a2446'],[-14,'0d1430','222c54'],[-9,'1a2650','544c74'],[-5,'2f4470','a8697a'],[-1.5,'4a6684','dc8f6c'],[3,'6f93a4','efb987'],[10,'7fa9b0','f0d5a4'],[28,'7fb0b9','eedfbd'],[90,'74a9b6','ebe0c2']].map(([a,z,h])=>[a,new THREE.Color('#'+z),new THREE.Color('#'+h)]);
export function skyColors(a,zen,hor){let i=0;while(i<KEYS.length-2&&a>KEYS[i+1][0])i++;const[A,z0,h0]=KEYS[i],[B,z1,h1]=KEYS[i+1],t=Math.max(0,Math.min(1,(a-A)/(B-A)));zen.lerpColors(z0,z1,t);hor.lerpColors(h0,h1,t)}
export class SkyBand{
  constructor(moonTex){this.scene=new THREE.Scene;this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    const u=this.u={zen:{value:new THREE.Color},hor:{value:new THREE.Color},sun:{value:new THREE.Vector3},moon:{value:new THREE.Vector3},mr:{value:new THREE.Vector3},mu:{value:new THREE.Vector3},mTex:{value:moonTex},asp:{value:6},night:{value:0},illum:{value:0},time:{value:0},snow:{value:0},px:{value:2},cl:{value:1}};
    const m=new THREE.ShaderMaterial({uniforms:u,transparent:true,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`precision highp float;varying vec2 v;uniform vec3 zen,hor,sun,moon,mr,mu;uniform sampler2D mTex;uniform float asp,night,illum,time,snow,cl;
    #define PI 3.14159265
    float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+7.;a*=.5;}return s;}
    vec2 pos(vec3 d){return vec2(atan(d.x,-d.z)/PI*180./${AZ}.*.5+.5,${H0}+asin(clamp(d.y,-1.,1.))/PI*180./88.*(1.-${H0}));}
    void main(){float a=(v.x-.5)*2.*${AZ}./180.*PI,e=(v.y-${H0})/(1.-${H0})*88./180.*PI;vec3 d=vec3(cos(e)*sin(a),sin(e),-cos(e)*cos(a));
      float t=pow(clamp((v.y-${H0})/(1.-${H0}),0.,1.),.62);vec3 c=mix(hor,zen,t);vec2 q=vec2(asp,1.);
      float sa=asin(sun.y)/PI*180.;vec2 sp=pos(sun);float ds=length((v-sp)*q);float day=smoothstep(-8.,4.,sa);
      c+=vec3(1.,.62,.32)*exp(-ds*2.6)*.42*smoothstep(-13.,-1.,sa)*(1.-smoothstep(14.,40.,sa)*.75);
      c=mix(c,vec3(1.,.9,.66),exp(-max(ds-.08,0.)*9.)*.55*step(-3.,sa));
      // 구름: 둥근 덩이를 이어 붙이고 가는 선을 두른다
      for(int i=0;i<4;i++){float f=float(i);vec2 o=vec2(mod(f*1.73+time*(.008+.003*f),asp+1.6)-.8,.56+.32*fract(f*.618+.1));vec2 q2=vec2(v.x*asp,v.y)-o;float m=9.;for(int j=0;j<5;j++){float g=float(j)-2.;m=min(m,length((q2-vec2(g*.115,.014*(2.-abs(g))))*vec2(1.,1.25))-(.085-.018*abs(g)));}m=max(m,-(q2.y+.045));float in1=smoothstep(.004,-.004,m);vec3 cc=mix(mix(zen*1.5+.02,vec3(1.,.965,.88),day),hor,.15);c=mix(c,cc,in1*mix(.35,.92,day)*cl);c=mix(c,mix(zen*2.2+.03,vec3(.22,.36,.42),day),smoothstep(.009,.002,abs(m))*mix(.35,.6,day)*cl);}
      float r=.105;vec2 p=(v-pos(moon))*q/r;float l=length(p);
      if(l<1.&&moon.y>-.1){float z=sqrt(1.-l*l);vec3 n=normalize(mr*p.x+mu*p.y-moon*z);float lit=smoothstep(-.04,.16,dot(n,sun));vec3 tx=texture2D(mTex,vec2(.5+atan(p.x,z)/(2.*PI),.5+asin(p.y)/PI)).rgb;float ed=smoothstep(1.,.93,l);
        vec3 mc=tx*tx*1.5*vec3(1.,.97,.86)*(.35+.9*lit)+.12;float vis=mix(.0,1.,lit);c=mix(c,mix(mix(c*.8+tx*.05,c,day),mix(mc,mc*.45+c*.72,day),vis),ed);}
      c+=vec3(.75,.82,1.)*exp(-max(l-1.,0.)*1.5)*.3*illum*night*step(1.,l)*step(-.05,moon.y);
      float sd=smoothstep(.088,.08,ds)*step(-4.5,sa);c=mix(c,mix(vec3(.86,.17,.05),vec3(.8,.09,.035),smoothstep(0.,22.,sa)),sd);c=mix(c,vec3(.95,.62,.2),smoothstep(.006,.002,abs(ds-.094))*step(-4.5,sa));
      // 먼 산과 다섯 봉우리
      float lum=mix(.16,1.,day);vec3 warm=mix(vec3(1.),hor*1.25,smoothstep(16.,-2.,sa)*day*.7);
      float R1=${H0}-.04+fb(vec2(v.x*asp*1.1+3.,1.))*.12;vec3 far=mix(vec3(.2,.42,.45),hor,.45)*warm;far=mix(far*lum+vec3(.0,.004,.02)*(1.-day),vec3(.92,.95,1.)*lum,snow*.75);c=mix(c,far,smoothstep(R1+.004,R1-.004,v.y));
      float n=(v.x-.5)*asp/min(asp,5.7);for(int i=0;i<7;i++){float f=float(i),sg=mod(f,2.)*2.-1.;float gk=floor(f/2.);float ct=sg*(.205-.066*gk);float ht=.12+.05*gk;if(i==6){ct=0.;ht=.3;}float wx=.04+.006*gk;float x=(n-ct)/wx;x+=.05*sin(v.y*46.+f*2.);
        float top=.09+ht*(1.-pow(abs(x)*.74,1.75))+.003*sin(x*9.+f);float dd=top-v.y;if(dd>-.006){float t2=clamp(dd/ht,0.,1.);vec3 m=mix(vec3(.05,.2,.42),vec3(.09,.36,.29),smoothstep(.05,.5,t2));m=mix(m,vec3(.62,.6,.36),smoothstep(.55,1.05,t2)*.75);
          m=mix(m,vec3(.55,.72,.62),smoothstep(.016,.006,abs(dd-.02))*.55);float ln=abs(fract(dd*17.+.25*sin(x*4.))-.5);m*=1.-.28*smoothstep(.1,.02,ln)*smoothstep(.02,.06,dd);
          m=mix(m,vec3(.9,.94,1.),snow*smoothstep(.55,.0,t2)*.9);m=m*warm*lum+vec3(.002,.006,.022)*(1.-day);c=mix(c,m,smoothstep(-.002,.002,dd));c=mix(c,vec3(.02,.03,.05),smoothstep(.0065,.002,abs(dd))*.85);}}
      // 하늘과 마을을 나누는 구름 띠
      float al=1.;vec3 cb=mix(vec3(.012,.017,.05),vec3(.93,.83,.64),day)*mix(vec3(1.),warm,.6),ci=mix(vec3(.12,.15,.3),vec3(.2,.28,.33),day);
      for(int j=0;j<2;j++){float f=float(j),ww=.52-.13*f,X=v.x*asp/ww+f*.37+time*.01*(1.-2.*f),fx=(fract(X)-.5)*2.,id=floor(X);float bh=(.55+.45*h1(vec2(id,f)));float up=.115-.035*f+.05*bh*sqrt(max(0.,1.-fx*fx*.96));float e1=up-v.y;vec3 cc=mix(cb,cb*mix(1.5,1.06,day),f);cc=mix(cc,ci,smoothstep(.2,.0,abs(length(vec2(fx*ww*.5,(v.y-up+.036)*1.))-.026)/.012)*.35*step(v.y,up-.006));c=mix(c,cc,smoothstep(-.002,.002,e1));c=mix(c,ci,smoothstep(.0055,.0015,abs(e1))*.8);}
      {float ww=.6,X=v.x*asp/ww+.2,fx=(fract(X)-.5)*2.;float lo=.052-.045*(.6+.4*h1(vec2(floor(X),7.)))*sqrt(max(0.,1.-fx*fx*.96));float e2=v.y-lo;al=smoothstep(-.003,.003,e2);c=mix(c,ci,smoothstep(.007,.002,abs(e2))*.85);}
      c+=(h1(v*917.)-.5)/200.;gl_FragColor=vec4(c,al);
#include <colorspace_fragment>
}`});
    const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);quad.frustumCulled=false;this.scene.add(quad);
    const n=STAR.length/4,v3=new Float32Array(n*3),mg=new Float32Array(n*2);for(let i=0;i<n;i++){const a=STAR[i*4]*D2R,d=STAR[i*4+1]*D2R;v3.set([Math.cos(d)*Math.cos(a),Math.cos(d)*Math.sin(a),Math.sin(d)],i*3);mg.set([STAR[i*4+2],STAR[i*4+3]],i*2)}
    const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(v3,3));g.setAttribute('mg',new THREE.BufferAttribute(mg,2));this.mat3=new THREE.Matrix3;
    const sm=new THREE.ShaderMaterial({uniforms:{M:{value:this.mat3},night:u.night,px:u.px,time:u.time},transparent:true,depthTest:false,depthWrite:false,blending:THREE.AdditiveBlending,
      vertexShader:`attribute vec2 mg;uniform mat3 M;uniform float night,px,time;varying vec4 c;void main(){vec3 d=M*position;float e=degrees(asin(clamp(d.y,-1.,1.))),a=degrees(atan(d.x,-d.z));gl_Position=vec4(a/${AZ}.,(${H0}+e/88.*(1.-${H0}))*2.-1.,0.,1.);
       float b=pow(10.,-.17*mg.x);gl_PointSize=px*clamp(1.2+5.5*b,1.6,8.);c=vec4(mix(vec3(.72,.83,1.),vec3(1.,.82,.62),clamp(mg.y*.7,0.,1.)),night*clamp(.35+b*1.1,0.,1.)*smoothstep(0.,7.,e)*(.85+.15*sin(time*3.+position.x*900.)));}`,
      fragmentShader:'varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c.rgb,c.a*(smoothstep(1.,.1,r)));}'});
    const pts=new THREE.Points(g,sm);pts.frustumCulled=false;this.scene.add(pts);this.pts=pts;
    this.seg=[];for(const k in LINES)for(const l of LINES[k])for(let i=1;i<l.length;i++)this.seg.push([k,l[i-1],l[i]]);
    const lg=new THREE.BufferGeometry;this.lp=new Float32Array(this.seg.length*18);this.lc=new Float32Array(this.seg.length*24);lg.setAttribute('position',new THREE.BufferAttribute(this.lp,3));lg.setAttribute('color',new THREE.BufferAttribute(this.lc,4));
    this.lines=new THREE.Mesh(lg,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide}));this.lines.frustumCulled=false;this.scene.add(this.lines);quad.renderOrder=0;this.lines.renderOrder=1;pts.renderOrder=2;this.keyStars=[]}
  static pos(a,e){return[a/AZ*.5+.5,H0+e/88*(1-H0)]}
  update(N,s,w,h,dpr,snow){const u=this.u;skyColors(N.sunAlt,u.zen.value,u.hor.value);u.sun.value.set(...N.sun);u.moon.value.set(...N.moon);u.asp.value=w/h;u.px.value=dpr;u.night.value=Math.max(0,Math.min(1,(-N.sunAlt-3)/8));u.illum.value=N.illum;u.snow.value=snow;
    const a=N.moonAz*D2R,e=N.moonAlt*D2R;u.mr.value.set(Math.cos(a),0,Math.sin(a));u.mu.value.set(-Math.sin(e)*Math.sin(a),Math.cos(e),Math.sin(e)*Math.cos(a));
    const L=N.lst*D2R,p=N.lat*D2R,S=Math.sin,C=Math.cos; // 적도 좌표를 서·위·북 좌표로
    this.mat3.set(S(L),-C(L),0, C(p)*C(L),C(p)*S(L),S(p), -S(p)*C(L),-S(p)*S(L),C(p));
    const nt=u.night.value;this.lines.visible=nt>.05;if(nt>.05){const P=this.lp,K=this.lc,wd=1.1/h*2*Math.max(1,h/190),ar=w/h;this.seg.forEach(([k,A,B],i)=>{const f=q=>{const v=toWorld(q[0],q[1],N.lst,N.lat);return[az(v),alt(v)]};const a=f(A),b=f(B);let x0=a[0]/AZ,y0=(H0+a[1]/88*(1-H0))*2-1,x1=b[0]/AZ,y1=(H0+b[1]/88*(1-H0))*2-1;
        const bad=Math.abs(a[0]-b[0])>40||a[1]>84||b[1]>84||a[1]<1||b[1]<1;let dx=(x1-x0)*ar,dy=y1-y0,l=Math.hypot(dx,dy)||1;const nx=-dy/l*wd/ar,ny=dx/l*wd;if(bad)x0=x1=y0=y1=9;
        P.set([x0+nx,y0+ny,0,x0-nx,y0-ny,0,x1+nx,y1+ny,0,x1+nx,y1+ny,0,x0-nx,y0-ny,0,x1-nx,y1-ny,0],i*18);const key=this.keyStars.includes(k),c=key?[1,.86,.45,.95*nt]:[.62,.76,1,.3*nt];for(let j=0;j<6;j++)K.set(c,i*24+j*4)});
      this.lines.geometry.attributes.position.needsUpdate=true;this.lines.geometry.attributes.color.needsUpdate=true}}
}
