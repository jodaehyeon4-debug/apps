// 효과음과 음악은 그때그때 만들어 낸다. 말은 녹음한 목소리(voice.js, vo/)
import{clip}from'./voice.js';
let C,mg,sg,noise,cur=null,tm=0,step=0,next=0;export const vol={m:.5,s:.8};
export function start(){if(C){C.resume();return}C=new(window.AudioContext||webkitAudioContext)();const cp=C.createDynamicsCompressor();cp.connect(C.destination);mg=C.createGain();sg=C.createGain();mg.connect(cp);sg.connect(cp);setVol();noise=C.createBuffer(1,C.sampleRate,C.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;setInterval(tick,60);document.addEventListener('visibilitychange',()=>document.hidden?C.suspend():C.resume())}
export function setVol(){if(C){mg.gain.value=vol.m*.42;sg.gain.value=vol.s*.6}}
function tone(o,f,t,d,v,type='sine',to,g=sg){const a=C.createOscillator(),e=C.createGain();a.type=type;a.frequency.setValueAtTime(f,t);if(to)a.frequency.exponentialRampToValueAtTime(to,t+d);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+.006);e.gain.exponentialRampToValueAtTime(.0008,t+d);a.connect(e).connect(g);a.start(t);a.stop(t+d+.02)}
function hiss(t,d,v,f,q=1,to,g=sg,type='bandpass'){const s=C.createBufferSource(),b=C.createBiquadFilter(),e=C.createGain();s.buffer=noise;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);b.Q.value=q;e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b).connect(e).connect(g);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
const mar=(f,t,v,g=mg)=>{tone(0,f,t,.5,v,'sine',0,g);tone(0,f*3.98,t,.12,v*.28,'sine',0,g);tone(0,f*2,t,.22,v*.2,'triangle',0,g)};
const n=(s,b=60)=>440*2**((b+s-69)/12);
export function sfx(k,x=0){if(!C||C.state!='running')return;const t=C.currentTime;switch(k){
 case'jump':tone(0,260,t,.17,.32,'triangle',560);break;case'flap':hiss(t,.16,.5,500,1.2,1500);tone(0,330,t,.12,.14,'triangle',520);break;case'land':hiss(t,.09,Math.min(.4,x*.025),280,.8);break;
 case'berry':{const p=[0,2,4,7,9,12,14,16][x%8];mar(n(p,79),t,.22,sg);break}case'shard':[0,4,7,12,16].forEach((s,i)=>mar(n(s,76),t+i*.07,.28,sg));break;case'heart':[0,5,9].forEach((s,i)=>mar(n(s,72),t+i*.09,.3,sg));break;
 case'pop':tone(0,190,t,.16,.5,'square',60);hiss(t,.18,.6,1800,.7,300);mar(n(7,72),t+.03,.25,sg);break;case'hurt':tone(0,420,t,.3,.35,'sawtooth',110);break;case'swap':[0,7,12].forEach((s,i)=>tone(0,n(s,67),t+i*.035,.14,.22,'triangle'));hiss(t,.14,.25,2600,1.5);break;
 case'dig':hiss(t,.12,.6,420+Math.random()*200,1.4,180);break;case'ice':[0,3,8].forEach(s=>tone(0,n(s+Math.random()*3,92),t+Math.random()*.05,.2,.12));hiss(t,.2,.45,4200,.8,1500);break;case'slam':tone(0,130,t,.35,.8,'sine',38);hiss(t,.25,.5,300,.6);break;
 case'splash':hiss(t,.35,.5,900,.6,350);tone(0,480,t+.03,.14,.13,'sine',900);break;case'dash':hiss(t,.18,.45,900,1.1,2600);break;case'tongue':tone(0,280,t,.11,.28,'square',900);break;case'listen':[0,.13].forEach(d=>tone(0,880,t+d,.3,.16,'sine',900));break;
 case'sonar':for(let i=0;i<3;i++)tone(0,2300-i*200,t+i*.16,.22,.13/(i+1),'sine',2900);break;case'spring':tone(0,170,t,.35,.4,'triangle',760);break;case'flag':[0,4,7,12].forEach((s,i)=>mar(n(s,67),t+i*.08,.3,sg));break;case'cage':tone(0,140,t,.12,.3,'square',120);tone(0,180,t+.13,.12,.3,'square',150);break;
 case'right':[0,4,7,12].forEach((s,i)=>mar(n(s,72),t+i*.06,.34,sg));break;case'wrong':tone(0,230,t,.18,.3,'triangle',190);tone(0,180,t+.17,.28,.3,'triangle',120);break;case'free':[0,4,7,11,14,19].forEach((s,i)=>mar(n(s,69),t+i*.075,.3,sg));break;case'alarm':[0,.22,.44].forEach(d=>tone(0,520,t+d,.18,.26,'square',400));break;
 case'stamp':tone(0,95,t,.4,.9,'sine',30);hiss(t,.2,.6,220,.6);break;case'tink':tone(0,1900,t,.15,.16,'square',1700);break;case'boss':tone(0,300,t,.5,.55,'sawtooth',50);hiss(t,.4,.7,900,.5,120);break;case'win':[0,4,7,12,7,12,16,19].forEach((s,i)=>mar(n(s,67),t+i*.12,.4,sg));break;case'click':mar(n(0,79),t,.16,sg);break;case'bell':[0,12,19].forEach(s=>tone(0,n(s,84),t,1.1,.16));break}}
// 판마다 다른 곡: 도 자리, 화음(근음), 가락(16칸 네 마디, -는 쉼), 빠르기
const S={forest:{k:60,bpm:122,m:[0,4,7],ch:[0,5,-3,-5],mel:'7-9-c-97-4-7---9-c-e-cg---e-c-9-7-4-0-2-4---2-0-2-4-7---------'},
 pond:{k:62,bpm:108,m:[0,4,7],ch:[0,-3,5,-5],mel:'c---7-9-4---7---9-7-4-2-0-----2-4-7---9-c-e---c-9-7-4-2-4-------'},
 desert:{k:62,bpm:128,m:[0,3,7],ch:[0,-2,-4,-5],mel:'7-8b8-7-3-2-0---3-5-7-8-7---5-3-2-3-5-3-2-0---2-3-2-b-7-8-7-----'},
 sea:{k:57,bpm:92,m:[0,4,11],ch:[0,-3,5,-7],mel:'4-7-b---c-b-7---9-----7-4---2---4-7-9---b-e---c---b-7-4---------'},
 ice:{k:65,bpm:116,m:[0,4,7],ch:[0,-5,-3,5],mel:'c-g-e-c-b-g-e---c-e-g-e-d-b-7---9-c-e-c-b-9-7---9-b-c-----------'},
 cave:{k:57,bpm:112,m:[0,3,7],ch:[0,-4,3,-2],mel:'0-3-7---a-7-5-3-8---7-5-3---5---7-a-c---f-c-a-7-8-7-5-3-0-------'},
 boss:{k:55,bpm:146,m:[0,3,7],ch:[0,0,-4,-5],mel:'0-0-c-0-b-0-a-7-0-0-c-0-f-e-c---8-8-c-8-b-8-7-5-7-7-b-7-e-c-b-a-'},
 chase:{k:57,bpm:158,m:[0,3,7],ch:[0,-2,-4,-5],mel:'c-c7c-e-f-e-c-7-a-a5a-c-e-c-a-5-8-838-a-c-a-8-3-7-727-b-e-b-7-2-'},
 menu:{k:60,bpm:100,m:[0,4,7],ch:[0,-3,5,-5],mel:'4-7-c-----b-7---9-c-e-----c-9---5-9-c---e-c-9-7---9-7-4-2-------'}};
export function song(k){if(cur==k)return;cur=k;step=0;if(C)next=C.currentTime+.08}
function tick(){if(!C||!cur||C.state!='running')return;const s=S[cur],d=60/s.bpm/4;if(next<C.currentTime)next=C.currentTime+.03;while(next<C.currentTime+.18){const i=step%64,bar=i>>4,q=i%16,r=s.ch[bar],sw=(i%2)*d*.12;const t=next+sw;const ro=(step>>6)%4;
  const c=s.mel[i];if(c&&c!='-'&&ro!=3){mar(n(parseInt(c,36),s.k+12),t,.3);if(ro==1)tone(0,n(parseInt(c,36),s.k+24),t,.2,.05,'triangle',0,mg)}
  if(q%8==0||q==6||q==11)tone(0,n(r,s.k-24),t,.3,.42,'triangle',0,mg);if(q%4==2)s.m.forEach((x,j)=>tone(0,n(r+x,s.k),t+j*.008,.2,.075,'triangle',0,mg));if(ro==3&&q%2==0)mar(n(r+s.m[(q>>1)%3]+(q>7?12:0),s.k+12),t,.17);
  if(q%8==0)tone(0,120,t,.13,.5,'sine',45,mg);if(q%8==4)hiss(t,.09,.2,1900,.8,0,mg);if(q%2==0)hiss(t,.03,q%4==2?.11:.05,7500,1,0,mg,'highpass');step++;next+=d}}
// 말하기. L은 이어서 말할 글들. 녹음이 다 있으면 녹음으로, 아니면 dev가 켜졌을 때만 기기 목소리로
let vq=[],vk=0,vg;const VB={},get=n=>VB[n]||=fetch(`vo/ab_${n}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>C.decodeAudioData(a)).catch(e=>{delete VB[n];throw e});
const duck=k=>C&&mg.gain.setTargetAtTime(vol.m*.42*k,C.currentTime,.08);
export async function say(L,dev=1){hush();L=[].concat(L);const N=L.map(clip),k=vk,d=()=>{if(k==vk&&dev)device(L.join(' '))};if(!C||N.some(n=>!n))return d();
  try{const B=await Promise.all(N.map(get));if(k!=vk)return;if(!vg){vg=C.createGain();vg.connect(C.destination)}vg.gain.value=vol.s*2;duck(.4);let t=C.currentTime+.02;B.forEach((b,i)=>{const s=C.createBufferSource();s.buffer=b;s.connect(vg);s.start(t);t+=b.duration+(/^no/.test(N[i])?.05:.28);vq.push(s);if(i==B.length-1)s.onended=()=>{if(k==vk){vq=[];duck(1)}}})}catch{d()}}
export function hush(){vk++;for(const s of vq)try{s.stop()}catch{}if(vq.length)duck(1);vq=[];try{speechSynthesis.cancel()}catch{}}
function device(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=.95;const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('ko'));if(v)u.voice=v;speechSynthesis.speak(u)}catch{}}
