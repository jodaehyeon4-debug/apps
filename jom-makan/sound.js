// 효과음은 Kenney(CC0) 파일, 지글거림과 음악은 그 자리에서 만든다.
const Snd=(()=>{
  let ac,master,mus,siz,on=true,timer,next=0,beat=0;const buf={};
  try{on=localStorage.getItem('jm_snd')!=='0'}catch(e){}
  const files={click:'click_002',pick:'drop_002',ok:'confirmation_001',bad:'error_004',serve:'glass_001',coin:'confirmation_002',open:'open_001'};
  function start(){if(ac){ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();master=ac.createGain();master.gain.value=on?1:0;master.connect(ac.destination);
    mus=ac.createGain();mus.gain.value=.16;mus.connect(master);
    for(const k in files)fetch('sfx/'+files[k]+'.mp3').then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(b=>buf[k]=b).catch(()=>{});
    const n=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(Math.random()<.04?1:.25);
    const s=ac.createBufferSource();s.buffer=n;s.loop=true;const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=3200;siz=ac.createGain();siz.gain.value=0;s.connect(f).connect(siz).connect(master);s.start();
    next=ac.currentTime+.2;timer=setInterval(sched,120)}
  const hz=m=>440*2**((m-69)/12);
  function mallet(m,t,v){const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.001,t+.5);g.connect(mus);
    [[1,1],[3.98,.18]].forEach(([r,a])=>{const o=ac.createOscillator(),q=ac.createGain();q.gain.value=a;o.frequency.value=hz(m)*r;o.connect(q).connect(g);o.start(t);o.stop(t+.55)})}
  function drum(t,v,f){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.45,t+.1);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(mus);o.start(t);o.stop(t+.18)}
  const mel=[76,0,79,81,0,79,76,0, 74,0,76,79,0,76,74,0, 72,0,74,76,0,79,81,0, 79,76,74,0,72,0,0,0,
             81,0,84,81,0,79,76,0, 79,0,81,79,0,76,74,0, 76,0,74,72,0,69,72,0, 74,0,76,74,72,0,0,0],bas=[48,45,53,55,53,48,45,55];
  function sched(){if(!ac||ac.state!=='running')return;if(next<ac.currentTime)next=ac.currentTime+.05;const st=60/104/2;
    while(next<ac.currentTime+.35){const i=beat%64,m=mel[i],b=bas[i>>3];if(m)mallet(m,next,.5);if(i%4==0)mallet(b,next,.55);if(i%8==3||i%8==6)mallet(b+7,next,.3);
      if([0,3,6].includes(i%8))drum(next,.5,150);if(i%8==4||i%16==15)drum(next,.32,320);beat++;next+=st}}
  return{start,play(k,v=.5){if(!ac||!buf[k])return;const s=ac.createBufferSource(),g=ac.createGain();g.gain.value=v;s.buffer=buf[k];s.connect(g).connect(master);s.start()},
    sizzle(n){if(siz)siz.gain.setTargetAtTime(Math.min(n,3)*.028,ac.currentTime,.1)},
    toggle(){on=!on;if(master)master.gain.value=on?1:0;try{localStorage.setItem('jm_snd',on?'1':'0')}catch(e){}return on},
    hush(h){if(ac)h?ac.suspend():ac.resume()},get on(){return on}}
})();
