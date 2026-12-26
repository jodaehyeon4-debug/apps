// 마을 그림에 먹선과 종이 결을 입힌다. 장면을 먼저 따로 그린 뒤 깊이가 갑자기 바뀌는 곳에 선을 긋는다.
import*as THREE from'three';
export class Ink{
  constructor(){this.on=true;const cam=this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.scene=new THREE.Scene;
    this.u={c:{value:null},d:{value:null},px:{value:new THREE.Vector2},w:{value:1},nf:{value:new THREE.Vector2(1,160)},night:{value:0}};
    const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:this.u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`precision highp float;varying vec2 v;uniform sampler2D c;uniform highp sampler2D d;uniform vec2 px,nf;uniform float w,night;
    float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 k=texture2D(c,v).rgb;float r=texture2D(d,v).r;vec2 g=v/px;
      float wd=w*(.75+.7*ns(g/w/26.)); // 붓처럼 굵기가 조금씩 다르다
      vec2 a=vec2(wd,0.)*px,b=vec2(0.,wd)*px;
      float l=abs(texture2D(d,v+a).r+texture2D(d,v-a).r-2.*r)+abs(texture2D(d,v+b).r+texture2D(d,v-b).r-2.*r);
      float z=nf.x*nf.y/(nf.y-(nf.y-nf.x)*r);float e=l*z*z*(nf.y-nf.x)/(nf.x*nf.y);float s=smoothstep(.28,.7,e)*step(z,120.);
      float y=dot(k,vec3(.3,.59,.11));k=mix(vec3(y),k,.93);
      float gr=ns(g/w*vec2(.9,.22))*.5+ns(g/w*vec2(.25,.8)+9.)*.5;k*=.955+.09*gr; // 종이 결
      k=mix(k,mix(vec3(.03,.024,.04),vec3(.006,.008,.022),night),s*.82);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));q.frustumCulled=false;this.scene.add(q)}
  size(w,h){if(this.rt&&this.rt.width===w&&this.rt.height===h)return;this.rt?.depthTexture.dispose();this.rt?.dispose();const t=this.rt=new THREE.WebGLRenderTarget(w,h,{samples:4,colorSpace:THREE.SRGBColorSpace,depthTexture:new THREE.DepthTexture(w,h,THREE.UnsignedIntType)});this.u.c.value=t.texture;this.u.d.value=t.depthTexture;this.u.px.value.set(1/w,1/h)}
  render(R,scene,cam,w,h,dpr,night){if(!this.on){R.setRenderTarget(null);R.setViewport(0,0,w,h);R.clear();R.render(scene,cam);return}
    this.size(Math.round(w*dpr),Math.round(h*dpr));this.u.w.value=Math.max(1,dpr*1.05);this.u.night.value=night;this.u.nf.value.set(cam.near,cam.far);R.setRenderTarget(this.rt);R.clear();R.render(scene,cam);R.setRenderTarget(null);R.setViewport(0,0,w,h);R.clear();R.render(this.scene,this.cam)}
}
