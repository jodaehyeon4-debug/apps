// 소리는 모두 그 자리에서 만들어 낸다(녹음 파일 없음).
let A,out,bed,noise;const B={};
export const Snd={vol:.8,
 start(){if(A){A.resume();return}
  A=new (window.AudioContext||webkitAudioContext)();out=A.createGain();out.gain.value=Snd.vol;out.connect(A.destination);
  const n=A.sampleRate*4,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;noise=b;
  bed=A.createGain();bed.connect(out);
  const mk=(name,type,f,q)=>{const s=A.createBufferSource();s.buffer=noise;s.loop=true;const fl=A.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=A.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(bed);s.start(0,Math.random()*3);B[name]=g};
  mk('rain','highpass',2600,.3);mk('cloth','bandpass',480,.5);mk('river','lowpass',420,.4);mk('wind','bandpass',230,1.2);mk('fire','bandpass',1500,3)},
 set(v){Snd.vol=v;if(A)out.gain.setTargetAtTime(v,A.currentTime,.05)},
 amb(o){if(!A)return;for(const k in B)B[k].gain.setTargetAtTime(o[k]||0,A.currentTime,.6)},
 duck(x){if(A)bed.gain.setTargetAtTime(x,A.currentTime,.3)},
 n(t,dur,f,q,g,type='bandpass',f2){const s=A.createBufferSource();s.buffer=noise;const fl=A.createBiquadFilter();fl.type=type;fl.Q.value=q;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);const a=A.createGain();a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+Math.min(.012,dur/4));a.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(fl);fl.connect(a);a.connect(out);s.start(t,Math.random()*3,dur+.05)},
 o(t,dur,f,g,f2,type='sine'){const s=A.createOscillator();s.type=type;s.frequency.setValueAtTime(f,t);if(f2)s.frequency.exponentialRampToValueAtTime(f2,t+dur);const a=A.createGain();a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.008);a.gain.exponentialRampToValueAtTime(.0006,t+dur);s.connect(a);a.connect(out);s.start(t);s.stop(t+dur+.05)},
 play(k,g=1){if(!A)return;const t=A.currentTime+.01,r=Math.random();
  if(k=='mud'){Snd.n(t,.16,420+r*160,1.1,.34*g,'lowpass',160);Snd.n(t+.09,.12,1300+r*500,2,.05*g)}
  if(k=='wood'){Snd.o(t,.13,120+r*22,.25*g,70);Snd.n(t,.07,900,2,.12*g)}
  if(k=='creak'){for(let i=0;i<9;i++)Snd.o(t+i*.055+r*.03,.05,300+i*24+r*50,.045*g,250,'sawtooth')}
  if(k=='drum'){Snd.o(t,1.3,92,.75*g,48);Snd.n(t,.12,260,.8,.35*g,'lowpass')}
  if(k=='cough'){Snd.n(t,.13,620,1.6,.3*g);Snd.n(t+.2,.17,520,1.6,.24*g)}
  if(k=='paper'){for(let i=0;i<4;i++)Snd.n(t+i*.05,.07,3000+Math.random()*2500,1,.09*g)}
  if(k=='stamp'){Snd.o(t,.1,150,.32*g,80);Snd.n(t,.05,700,1,.18*g)}
  if(k=='hoof'){for(let i=0;i<3;i++){Snd.o(t+[0,.1,.21][i],.09,105,.3*g,62);Snd.n(t+[0,.1,.21][i],.08,520,1,.16*g,'lowpass')}}
  if(k=='murmur'){for(let i=0;i<10;i++)Snd.n(t+i*.13+Math.random()*.08,.16,300+Math.random()*420,5,.13*g)}
  if(k=='heart'){Snd.o(t,.16,58,.5*g,40);Snd.o(t+.24,.15,52,.34*g,38)}
  if(k=='tick'){Snd.o(t,.03,1900,.05*g,1200);Snd.n(t,.02,3200,3,.06*g)}
  if(k=='pen'){for(let i=0;i<7;i++)Snd.n(t+i*.09+Math.random()*.03,.06,2600+Math.random()*900,3,.06*g)}
  if(k=='shot'){Snd.n(t,.05,2400,.5,.8*g,'highpass');Snd.n(t,.42,1100,.6,.9*g,'lowpass',120);Snd.o(t,.22,130,.6*g,45);Snd.n(t+.09,.7,500,.7,.16*g,'lowpass',110)}
  if(k=='breath')Snd.n(t,.75,900,.8,.12*g,'bandpass',420)}};
