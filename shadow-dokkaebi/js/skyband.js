// 화면 위쪽의 하늘 띠. 남쪽을 바라본 하늘을 펴서 그린다(왼쪽 동쪽, 가운데 남쪽, 오른쪽 서쪽).
import*as THREE from'three';import{STAR,LINES}from'../data/stars.js';import{toWorld,alt,az,D2R}from'./astro.js';
export const AZ=115,H0=.2; // 띠의 가로 절반이 나타내는 각도, 지평선 높이
const KEYS=[[-90,'070c22','141d3f'],[-14,'080e27','1b2649'],[-9,'121f4a','4b426f'],[-5,'22386f','a5617a'],[-1.5,'35558f','e98d6a'],[3,'4a7cb8','f6c48b'],[10,'4a8acb','dfe3cf'],[28,'3f8ad6','bfe0f2'],[90,'2f7ccf','b4dcf4']].map(([a,z,h])=>[a,new THREE.Color('#'+z),new THREE.Color('#'+h)]);
export function skyColors(a,zen,hor){let i=0;while(i<KEYS.length-2&&a>KEYS[i+1][0])i++;const[A,z0,h0]=KEYS[i],[B,z1,h1]=KEYS[i+1],t=Math.max(0,Math.min(1,(a-A)/(B-A)));zen.lerpColors(z0,z1,t);hor.lerpColors(h0,h1,t)}
export class SkyBand{
  constructor(moonTex){this.scene=new THREE.Scene;this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    const u=this.u={zen:{value:new THREE.Color},hor:{value:new THREE.Color},sun:{value:new THREE.Vector3},moon:{value:new THREE.Vector3},mr:{value:new THREE.Vector3},mu:{value:new THREE.Vector3},mTex:{value:moonTex},asp:{value:6},night:{value:0},illum:{value:0},time:{value:0},snow:{value:0},px:{value:2}};
    const m=new THREE.ShaderMaterial({uniforms:u,transparent:true,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`precision highp float;varying vec2 v;uniform vec3 zen,hor,sun,moon,mr,mu;uniform sampler2D mTex;uniform float asp,night,illum,time,snow;
    #define PI 3.14159265
    float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+7.;a*=.5;}return s;}
    vec2 pos(vec3 d){return vec2(atan(d.x,-d.z)/PI*180./${AZ}.*.5+.5,${H0}+asin(clamp(d.y,-1.,1.))/PI*180./88.*(1.-${H0}));}
    void main(){float a=(v.x-.5)*2.*${AZ}./180.*PI,e=(v.y-${H0})/(1.-${H0})*88./180.*PI;vec3 d=vec3(cos(e)*sin(a),sin(e),-cos(e)*cos(a));
      float t=pow(clamp((v.y-${H0})/(1.-${H0}),0.,1.),.62);vec3 c=mix(hor,zen,t);vec2 q=vec2(asp,1.);
      float sa=asin(sun.y)/PI*180.;vec2 sp=pos(sun);float ds=length((v-sp)*q);float day=smoothstep(-8.,4.,sa);
      c+=vec3(1.,.62,.32)*exp(-ds*2.6)*.42*smoothstep(-13.,-1.,sa)*(1.-smoothstep(14.,40.,sa)*.75);
      c+=vec3(1.,.95,.82)*exp(-ds*7.)*.5*step(-3.,sa);
      float cl=smoothstep(.5,.86,fb(vec2(v.x*asp*1.5+time*.006,v.y*5.)))*smoothstep(.1,.5,v.y);c=mix(c,mix(hor*1.12+.05,vec3(1.),.6*day),cl*(.1+.5*day));
      float r=.105;vec2 p=(v-pos(moon))*q/r;float l=length(p);
      if(l<1.&&moon.y>-.1){float z=sqrt(1.-l*l);vec3 n=normalize(mr*p.x+mu*p.y-moon*z);float lit=smoothstep(-.04,.16,dot(n,sun));vec3 tx=texture2D(mTex,vec2(.5+atan(p.x,z)/(2.*PI),.5+asin(p.y)/PI)).rgb;float ed=smoothstep(1.,.93,l);
        vec3 mc=tx*tx*1.5*vec3(1.,.97,.86)*(.35+.9*lit)+.12;float vis=mix(.0,1.,lit);c=mix(c,mix(mix(c*.8+tx*.05,c,day),mix(mc,mc*.45+c*.72,day),vis),ed);}
      c+=vec3(.75,.82,1.)*exp(-max(l-1.,0.)*1.5)*.3*illum*night*step(1.,l)*step(-.05,moon.y);
      float sd=smoothstep(.074,.066,ds)*step(-2.5,sa);c=mix(c,mix(vec3(1.,.72,.42),vec3(1.,.98,.88),smoothstep(0.,22.,sa)),sd);
      vec3 far=mix(hor*.72,zen,.35)*mix(vec3(1.),vec3(.8,.92,.86),day),near=mix(zen*.34+hor*.12,vec3(.2,.36,.3),day*.6);
      float R1=${H0}-.045+fb(vec2(v.x*asp*1.25+3.,1.))*.16,R2=${H0}-.13+fb(vec2(v.x*asp*2.3+11.,5.))*.15;
      far=mix(far,vec3(.92,.95,1.)*(.25+.75*day),snow*smoothstep(R1-.06,R1,v.y)*.7);
      c=mix(c,far,smoothstep(R1+.006,R1-.006,v.y));c=mix(c,mix(near,hor*.7,smoothstep(R2,R2-.2,v.y)*.6),smoothstep(R2+.005,R2-.005,v.y));
      c+=(h1(v*917.)-.5)/200.;gl_FragColor=vec4(c,smoothstep(0.,.085,v.y));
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
        const bad=Math.abs(a[0]-b[0])>75||a[1]<1||b[1]<1;let dx=(x1-x0)*ar,dy=y1-y0,l=Math.hypot(dx,dy)||1;const nx=-dy/l*wd/ar,ny=dx/l*wd;if(bad)x0=x1=y0=y1=9;
        P.set([x0+nx,y0+ny,0,x0-nx,y0-ny,0,x1+nx,y1+ny,0,x1+nx,y1+ny,0,x0-nx,y0-ny,0,x1-nx,y1-ny,0],i*18);const key=this.keyStars.includes(k),c=key?[1,.86,.45,.95*nt]:[.62,.76,1,.3*nt];for(let j=0;j<6;j++)K.set(c,i*24+j*4)});
      this.lines.geometry.attributes.position.needsUpdate=true;this.lines.geometry.attributes.color.needsUpdate=true}}
}
