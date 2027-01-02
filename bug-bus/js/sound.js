// 소리: 목소리 묶음(voice.bin), 배경음악, 그때그때 만드는 효과음
import {VOICE} from './voice.js';
let ac,master,gM,gV,gS,duck,blob,cur=null,curEnd=0,mus=null,musName='';const buf={},mbuf={};
export const vol={m:.5,v:1,s:.7};
const LEN={town:68.5714,battle1:55.6522,battle2:51.8919,boss:49.2308};
export function init(){
  if(ac){if(ac.state!='running')ac.resume();return;}
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();master=ac.createDynamicsCompressor();master.connect(ac.destination);
  gM=ac.createGain();duck=ac.createGain();gM.connect(duck);duck.connect(master);gV=ac.createGain();gV.connect(master);gS=ac.createGain();gS.connect(master);setVol();ac.resume();
  if(musName){const n=musName;musName='';music(n);}
  for(const k of 'abcdefghijklmnopqrstuvwxyz')load('l/'+k);
}
export function setVol(){if(!ac)return;gM.gain.value=vol.m*.55;gV.gain.value=vol.v*1.35;gS.gain.value=vol.s*.6;}
export const ok=()=>!!blob&&!!(window.AudioContext||window.webkitAudioContext);
export async function preload(on){const r=await fetch('snd/voice.bin');if(!r.ok)throw Error('voice');const n=+r.headers.get('content-length')||1.1e6,rd=r.body.getReader(),a=[];let k=0;for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);k+=value.length;on&&on(Math.min(1,k/n));}const u=new Uint8Array(k);let q=0;for(const p of a){u.set(p,q);q+=p.length;}blob=u.buffer;}
function load(k){if(buf[k])return buf[k];const v=VOICE[k];if(!v||!blob||!ac)return Promise.resolve(null);
  return buf[k]=new Promise(ok=>ac.decodeAudioData(blob.slice(v[0],v[0]+v[1]),ok,()=>ok(null)));}
export const warm=l=>l.forEach(load);
// 여러 토막을 이어서 말한다. pri가 낮으면 다른 말이 끝났을 때만 말한다
export async function say(keys,{pri=1,vol:g=1,gap=.06}={}){
  if(!ac||!blob)return;keys=[].concat(keys);if(pri==0&&ac.currentTime<curEnd)return;
  const tk=cur&&cur.tk+1||1,me={tk,n:[]};if(cur)for(const n of cur.n){try{n.g.gain.setTargetAtTime(0,ac.currentTime,.015);n.s.stop(ac.currentTime+.08);}catch(e){}}cur=me;curEnd=ac.currentTime+.4;
  const bs=await Promise.all(keys.map(k=>typeof k=='number'?k:load(k)));if(cur!=me)return;let t=ac.currentTime+.01;
  for(const b of bs){if(typeof b=='number'){t+=b;continue;}if(!b)continue;const s=ac.createBufferSource(),q=ac.createGain();s.buffer=b;q.gain.value=g;s.connect(q);q.connect(gV);s.start(t);me.n.push({s,g:q});t+=b.duration+gap;}
  curEnd=t;duck.gain.cancelScheduledValues(0);duck.gain.setTargetAtTime(.45,ac.currentTime,.04);duck.gain.setTargetAtTime(1,t,.25);
}
export async function music(n){
  if(musName==n)return;musName=n;if(!ac)return;if(mus){const m=mus;mus=null;m.g.gain.setTargetAtTime(0,ac.currentTime,.25);m.s.stop(ac.currentTime+1.2);}
  if(!n)return;try{if(!mbuf[n]){const a=await(await fetch(`snd/${n}.mp3`)).arrayBuffer();mbuf[n]=await new Promise((o,x)=>ac.decodeAudioData(a,o,x));}}catch(e){return;}
  if(musName!=n)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=mbuf[n];s.loop=true;s.loopStart=.05;s.loopEnd=.05+LEN[n];g.gain.value=1;s.connect(g);g.connect(gM);s.start(0,.05);mus={s,g};
}
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume();});
function tone(f,t,d,{type='sine',to=f,g=.3,a=.005}={}){const o=ac.createOscillator(),q=ac.createGain(),n=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),n+d);q.gain.setValueAtTime(0,n);q.gain.linearRampToValueAtTime(g,n+a);q.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(q);q.connect(gS);o.start(n);o.stop(n+d+.05);}
let nb;function noise(t,d,{f=1000,to=f,q=1,g=.3,type='bandpass'}={}){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;}
  const s=ac.createBufferSource(),b=ac.createBiquadFilter(),h=ac.createGain(),n=ac.currentTime+t;s.buffer=nb;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(to,n+d);h.gain.setValueAtTime(0,n);h.gain.linearRampToValueAtTime(g,n+.01);h.gain.exponentialRampToValueAtTime(.001,n+d);s.connect(b);b.connect(h);h.connect(gS);s.start(n);s.stop(n+d+.05);}
const FX={
  pick:()=>tone(520,0,.09,{to:780,g:.16}),
  pop:c=>{tone(300,0,.14,{to:900,g:.3});noise(0,.12,{f:1800,to:600,g:.25});[0,4,7,12].forEach((s,i)=>tone(523*2**((s+Math.min(c||0,9))/12),.05+i*.05,.22,{type:'triangle',g:.16}));},
  miss:()=>{tone(220,0,.18,{to:150,type:'triangle',g:.35});tone(170,.13,.25,{to:110,type:'triangle',g:.35});},
  clank:()=>{tone(1700,0,.12,{type:'square',g:.05});tone(2430,0,.2,{g:.12});},
  armor:()=>{tone(1400,0,.3,{to:2100,g:.16});noise(0,.2,{f:3500,g:.3,q:3});tone(700,.05,.25,{type:'triangle',g:.2});},
  letter:()=>tone(900,0,.06,{to:1100,g:.05}),
  go:()=>{noise(0,1.5,{f:180,to:700,g:.55,q:.8});tone(70,0,1.4,{to:150,type:'sawtooth',g:.16});tone(420,.05,.14,{type:'square',g:.08});tone(420,.25,.2,{type:'square',g:.08});},
  thud:()=>{tone(180,0,.13,{to:70,g:.5});noise(0,.08,{f:700,g:.3});},
  wall:()=>{tone(130,0,.16,{to:70,g:.5});noise(0,.1,{f:350,g:.4});},
  stop:()=>[1320,1760,2217,2640].forEach((f,i)=>tone(f,i*.05,.5,{g:.08})),
  blow:()=>noise(0,1,{f:350,to:1600,g:.6,q:.7}),
  star:()=>[988,1319,1568].forEach((f,i)=>tone(f,i*.07,.28,{type:'triangle',g:.17})),
  heal:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.35,{g:.18})),
  hurt:()=>{tone(200,0,.35,{to:60,type:'sawtooth',g:.25});noise(0,.25,{f:300,g:.5});},
  boss:()=>{tone(90,0,.9,{to:50,type:'sawtooth',g:.3});noise(0,.8,{f:120,g:.8});},
  hit:()=>{tone(500,0,.3,{to:90,type:'square',g:.18});noise(0,.35,{f:900,to:200,g:.6});[659,784,988,1319].forEach((f,i)=>tone(f,.1+i*.06,.3,{type:'triangle',g:.16}));},
  click:()=>tone(660,0,.07,{to:880,g:.14}),
  win:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,i*.13,i==6?.9:.25,{type:'triangle',g:.24})),
  lose:()=>[392,349,311,262].forEach((f,i)=>tone(f,i*.22,.4,{type:'triangle',g:.24})),
  buy:()=>{tone(880,0,.1,{g:.2});tone(1319,.09,.4,{g:.2});}
};
export function fx(k,a){if(ac&&vol.s>0&&FX[k])try{FX[k](a);}catch(e){}}
