# 기후 원정대 실행본(app.js)에 땅·섬 그림을 넣는 덧대기. python3 -I patch.py 원본app.js 결과app.js
import sys
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# 땅 색: 형광 연두를 빼고 실제 풀빛 쪽으로
rep('g:"#6fb04a",g2:"#2f7a45"','g:"#64984a",g2:"#2c6a42"')
rep('g:"#9cc863",g2:"#6ca55a"','g:"#86a95a",g2:"#547f45"')
PAINT=r'''
function gRnd(g){return()=>(g=Math.imul(g^g>>>15,2246822519)+1013904223|0,(g>>>0)%4096/4096)}
/* 기후마다 다른 땅을 붓으로 그린다. (x0,y0,w,h) 안을 채우고 k는 1칸(모형 단위)의 픽셀 수 */
function gPaint(a,c,x0,y0,w,h,k,o){let n=Hn[c],X=()=>x0+o()*w,Y=()=>y0+o()*h,area=w*h/(k*k),mix=(p,q,t)=>"#"+Ni(p).lerp(Ni(q),t).getHexString();
a.save();a.beginPath();a.rect(x0,y0,w,h);a.clip();a.lineCap="round";
for(let i=0;i<area*1.1;i++){let x=X(),y=Y(),r=(.5+o()*1.5)*k,g=a.createRadialGradient(x,y,0,x,y,r),col=o()<.6?n.g2:mix(n.g,"#fff6d8",.45);g.addColorStop(0,col);g.addColorStop(1,col+"00");a.globalAlpha=.2;a.fillStyle=g;a.save();a.translate(0,y*.45);a.scale(1,.55);a.beginPath();a.arc(x,y,r,0,7);a.fill();a.restore()}
if(c==="arid"){a.globalAlpha=.3;for(let i=0;i<area*1.5;i++){let x=X(),y=Y(),L=(.5+o()*1.1)*k;for(let j=0;j<3;j++){a.strokeStyle=j%2?"#fbe2b2":mix(n.g,n.g2,.8);a.lineWidth=k*.035;a.beginPath();a.moveTo(x,y+j*k*.05);a.quadraticCurveTo(x+L*.5,y-k*.13+j*k*.05,x+L,y+j*k*.05);a.stroke()}}}
else if(c==="polar"){for(let i=0;i<area*.9;i++){let x=X(),y=Y(),L=(.5+o()*1.3)*k;a.globalAlpha=.32;a.strokeStyle="#8fb4d0";a.lineWidth=k*.05;a.beginPath();a.moveTo(x,y);a.quadraticCurveTo(x+L*.5,y-k*.16,x+L,y);a.stroke();a.globalAlpha=.8;a.strokeStyle="#fff";a.beginPath();a.moveTo(x,y-k*.05);a.quadraticCurveTo(x+L*.5,y-k*.21,x+L,y-k*.05);a.stroke()}}
else{let dk=mix(n.g,n.g2,.75),lt=mix(n.g,"#fbf2b8",.4);for(let i=0;i<area*13;i++){let x=X(),y=Y(),b=o()<.62;a.globalAlpha=b?.5:.6;a.strokeStyle=b?dk:lt;a.lineWidth=k*.026;a.beginPath();for(let j=-1;j<2;j++){a.moveTo(x+j*k*.035,y);a.lineTo(x+j*k*.075,y-(.07+o()*.08)*k)}a.stroke()}
let fl={tropic:["#f2d24a","#e8743c"],temperate:["#fbf6ea","#e79ab4"],taiga:["#a24a5a","#dfe3c8"],alpine:["#8f7bd0","#fbf6ea"]}[c];for(let i=0;i<area*.5;i++){let x=X(),y=Y();a.fillStyle=fl[o()*2|0];a.globalAlpha=.9;for(let j=0;j<3+o()*4;j++){a.beginPath();a.arc(x+(o()-.5)*k*.4,y+(o()-.5)*k*.22,k*.028,0,7);a.fill()}}}
a.globalAlpha=.8;for(let i=0;i<area*.35;i++){let x=X(),y=Y(),r=(.025+o()*.045)*k;a.fillStyle="#00000030";a.beginPath();a.ellipse(x+r*.4,y+r*.5,r*1.2,r*.8,0,0,7);a.fill();a.fillStyle=c==="polar"?"#cfe2ee":c==="arid"?"#c58f5c":"#a59c86";a.beginPath();a.ellipse(x,y,r*1.2,r*.8,0,0,7);a.fill()}
a.restore()}
/* 돌과 풀포기: 같은 모양을 한꺼번에 그려서 가볍다. L=[x,y,z,크기,색] */
function gBits(kind,L,o){let geo=kind==="rock"?new Ps(1,0):new Ki(0,.17,1,4),m=new ba(geo,new pn({flatShading:!0}),L.length),d=new Sn;L.forEach(([x,y,z,r,col],i)=>{d.position.set(x,y+(kind==="rock"?r*.25:r*.45),z);kind==="rock"?(d.rotation.set(o()*3,o()*3,o()*3),d.scale.set(r*(.9+o()*.5),r*(.55+o()*.25),r*(.9+o()*.3))):(d.rotation.set((o()-.5)*.8,o()*3,(o()-.5)*.8),d.scale.setScalar(r));d.updateMatrix();m.setMatrixAt(i,d.matrix);m.setColorAt(i,Ni(col))});m.castShadow=m.receiveShadow=!0;m.frustumCulled=!1;return m}
var gRock={tropic:["#8b8574","#a49b84"],arid:["#b9794a","#d29d68"],temperate:["#a09a8c","#beb7a6"],taiga:["#7f8580","#9ba19a"],polar:["#b4d3e6","#e8f4fb"],alpine:["#8d86a0","#aea6b4"]},gTuft={tropic:"#3f7d3c",arid:"#a98a45",temperate:"#5f8a42",taiga:"#5f7550",polar:"#b9c9c4",alpine:"#8c8f4c"};
'''
rep('var Hn={tropic:{sky:' if s.count('var Hn={tropic:{sky:')==1 else ',Hn={tropic:{sky:', (';'+PAINT+'var Hn={tropic:{sky:') if True else '')
# 대전 판
a=s.index('let r=document.createElement("canvas")') if 'let r=document.createElement("canvas");r.width=r.height=512;' in s else None
i0=s.index('r=document.createElement("canvas");r.width=r.height=512;let a=r.getContext("2d");')
i1=s.index('let l=(g,_)=>{a.strokeStyle=_,a.lineWidth=g,a.beginPath();for(let p=-1;p<=33',i0)
s=s[:i0]+r'''r=document.createElement("canvas"),gK=this.q>0?4:2;r.width=r.height=512*gK;let a=r.getContext("2d");a.scale(gK,gK);let o=gRnd(77),gE=()=>{for(let g=0;g<=32;g++)a.lineTo(g*16,256+Math.sin(g*.7)*5+Math.sin(g*1.9)*2)},gk=512/26;a.fillStyle=i.g;a.fillRect(0,0,512,512);gPaint(a,e,0,100,512,175,gk,o);a.save();a.beginPath();a.moveTo(0,512);a.lineTo(0,262);gE();a.lineTo(512,512);a.closePath();a.clip();a.fillStyle=n.g;a.fillRect(0,230,512,282);gPaint(a,t,0,236,512,190,gk,o);a.restore();
let gz=this.portrait?[2.0,.98,1.35]:[4.2,1.02,1.45];for(let[c,h]of[[e,-1],[t,1]]){let u=256*1,f=256+h*gz[2]*gk;a.save();a.translate(u,f);a.scale(gz[0]*gk,gz[1]*gk);let d=a.createRadialGradient(0,0,.2,0,0,1.05),g=c==="polar"?"#ffffff":c==="arid"?"#f6d9a2":"#d8c48e";d.addColorStop(0,g+"a0");d.addColorStop(.8,g+"70");d.addColorStop(1,g+"00");a.fillStyle=d;a.beginPath();a.arc(0,0,1.05,0,7);a.fill();a.restore()}
a.globalAlpha=1;a.lineCap="round";'''+s[i1:]
rep('l(15,"rgba(90,60,40,.28)"),l(11,"#5fb4d2"),l(5,"#8fd2e6");','l(19,"rgba(70,50,30,.22)"),l(15,"#d9c79a"),l(12.4,"#3f8fae"),l(9,"#4fa3c0");for(let g=0;g<150;g++){let _=o()*512,p=256+Math.sin(_/16*.7)*5+Math.sin(_/16*1.9)*2+(o()-.5)*8;a.strokeStyle=o()>.4?"#a9dcea":"#2f7f9f",a.globalAlpha=.7,a.lineWidth=.55,a.beginPath(),a.moveTo(_,p),a.quadraticCurveTo(_+3,p-.9,_+5+o()*5,p),a.stroke()}a.globalAlpha=1;')
rep('h.rotation.x=-Math.PI/2,h.receiveShadow=!0,this.env.add(h);','''h.rotation.x=-Math.PI/2,h.receiveShadow=!0,this.env.add(h);{let g=[],_=[],p=(m,M,S,y)=>g.push([m,0,M,S,gRock[y][o()*2|0]]);for(let[m,M]of[[e,-1],[t,1]]){let S=this.portrait?34:58;for(let y=0;y<S;y++){let C=y/S*6.283+o()*.06;p(Math.cos(C)*gz[0]*(1.02+o()*.03),M*gz[2]+Math.sin(C)*gz[1]*(1.02+o()*.06),.055+o()*.06,m)}for(let y=0;y<46;y++){let C=(o()-.5)*18,T=M*(.42+o()*.12)+Math.sin((C/26+.5)*32*.7)*.25;p(C,T,.05+o()*.08,m)}for(let y=0;y<(m==="polar"?26:m==="arid"?40:95);y++){let C=(o()-.5)*17,T=M*(.55+o()*4.4);if(((C/(gz[0]*1.12))**2+((T-M*gz[2])/(gz[1]*1.15))**2)<1)continue;for(let w=0;w<4;w++)_.push([C+(o()-.5)*.16,0,T+(o()-.5)*.12,.13+o()*.13,gTuft[m]]);o()<.22&&p(C+.15,T,.08+o()*.1,m)}}this.env.add(gBits("rock",g,o),gBits("tuft",_,o))}''')
# 첫 화면 섬
rep('i=new Qt(new Ki(1.62,1.5,.34,44),new pn({color:t})),r=','gc=Object.keys(Hn).find(l=>Hn[l].g===t),i=new Qt(new Ki(1.62,1.5,.34,44),gc?gTop(gc):new pn({color:t})),r=')
rep('i.receiveShadow=!0,n.add(i,r),n}','i.receiveShadow=!0,n.add(i,r);{let l=new Qt(new Is(1.36,1.78,44),new nn({color:"#ffffff",transparent:!0,opacity:.3,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=-.41,n.add(l)}if(gc){let o=gRnd(gc.length*91+7),l=[],c=[];for(let h=0;h<30;h++){let u=h/30*6.283+o()*.2,f=1.5+o()*.09;o()<.6?l.push([Math.sin(u)*f,0,Math.cos(u)*f,.035+o()*.05,gRock[gc][o()*2|0]]):[0,1,2].forEach(()=>c.push([Math.sin(u)*f+(o()-.5)*.09,0,Math.cos(u)*f+(o()-.5)*.09,.08+o()*.1,gTuft[gc]]))}n.add(gBits("rock",l,o),gBits("tuft",c,o))}return n}')
s=s.replace('var gRock=','''function gTop(c){let a=document.createElement("canvas");a.width=a.height=512;let x=a.getContext("2d"),n=Hn[c];x.fillStyle=n.g;x.fillRect(0,0,512,512);gPaint(x,c,0,0,512,512,158,gRnd(c.length*31+5));let m=new ui(a);m.colorSpace=qe;m.anisotropy=4;let side=new pn({color:Ni(n.g).lerp(Ni(n.g2),.45)});return[side,new pn({map:m}),side]}
var gRock=''',1)
open(sys.argv[2],'w',encoding='utf8').write(s)
