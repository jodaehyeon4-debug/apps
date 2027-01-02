// 규칙과 물리. 화면과 떨어져 있어서 시험 봇이 그대로 돌린다. 길이 단위는 칸, 시간은 초, 위쪽이 +y.
export const G=42;
// run 달리기, jump 뛰는 힘, swim 헤엄 빠르기, air 물속에서 숨 참는 시간, push 물살에 밀리는 정도
export const BODY=[
 {id:0,key:'말랑 발',run:6.4,jump:15,swim:2.5,air:9,push:1},
 {id:1,key:'빨판 발',run:6,jump:17.4,swim:3.8,air:12,push:.9,climb:4.4},
 {id:2,key:'물갈퀴 발',run:5.6,jump:14.6,swim:7,air:18,push:.22,float:1},
 {id:3,key:'삽 발',run:5,jump:13.8,swim:2.2,air:9,push:1,dig:1},
 {id:4,key:'큰 귀와 털 난 발',run:7.8,jump:15.8,swim:2.2,air:9,push:1,sand:1},
 {id:5,key:'두꺼운 털',run:6,jump:14.2,swim:3.4,air:14,push:.6,warm:1,grip:1},
 {id:6,key:'지느러미와 아가미',run:2.2,jump:9,swim:8,air:1e9,push:.3,fish:1},
 {id:7,key:'얇은 막 날개',run:5.6,jump:14,swim:1.6,air:7,push:1,flaps:5,flapV:9.2,fall:7},
 {id:8,key:'깃털 날개',run:6,jump:14.4,swim:1.6,air:7,push:1,flaps:3,flapV:11.4,fall:2.9,fly:8.4},
];
const SOLID={'#':1,s:1,d:1,i:1,I:1,h:1,'C':1};
export class World{
  constructor(L){this.L=L;this.W=L.W;this.H=L.H;this.g=L.g.map(r=>r.slice());this.ents=L.ents.map((e,i)=>({...e,i,x0:e.x,y0:e.y,t:e.ph||0,dir:e.dir||-1,vx:0,vy:0,on:true}));
    this.zones=L.zones;this.time=0;this.ev=[];this.bodies=L.bodies.slice();this.freed=[];this.berries=0;this.shards=0;this.deaths=0;this.hits=0;this.done=false;this.reveal=0;this.revealAt=[0,0];this.changed=[];
    this.p={x:L.start[0],y:L.start[1],vx:0,vy:0,face:1,body:L.first||0,w:.7,h:.95,ground:false,coyote:0,buf:0,flaps:0,climb:0,water:false,tunnel:false,hp:5,inv:0,act:0,actCd:0,air:1,heat:0,cold:0,gaugeT:0,safe:[...L.start],stun:0,dash:0,dx:0,dy:0,squash:0,digT:0,sink:0};
    this.cp=[...L.start];this.chase=null;this.prev={};if(L.boss)this.boss=L.boss(this)}
  emit(t,o){this.ev.push({t,...o})}
  tile(x,y){x=Math.floor(x);y=Math.floor(y);if(x<0||x>=this.W)return'#';if(y<0)return'.';if(y>=this.H)return this.g[this.H-1][x]=='#'?'#':'.';return this.g[y][x]}
  set(x,y,c){if(this.g[y]?.[x]===undefined)return;if(this.cow){this.g=this.g.slice();this.g[y]=this.g[y].slice()}this.g[y][x]=c;this.changed.push([x,y,c])}
  solid(x,y){return SOLID[this.tile(x,y)]===1}
  zone(k,x,y){for(const z of this.zones)if(z.k==k&&x>=z.x0&&x<z.x1&&y>=z.y0&&y<z.y1)return z;return null}
  hitBox(x,y,w,h){for(let j=Math.floor(y);j<=Math.floor(y+h-1e-6);j++)for(let i=Math.floor(x-w/2);i<=Math.floor(x+w/2-1e-6);i++)if(this.solid(i,j))return true;return false}
  swap(id){const p=this.p;if(id===p.body||!this.bodies.includes(id)||this.done)return;p.body=id;p.climb=0;p.dash=0;p.act=0;p.actCd=0;p.flaps=Math.min(p.flaps,BODY[id].flaps||0);if(!p.ground&&BODY[id].flaps)p.flaps=Math.max(p.flaps,1);this.emit('swap',{id})}
  hurt(n=1,why='',kx=0){const p=this.p;if(p.inv>0||this.done||this.god)return;p.hp-=n;p.inv=p.easy?2.4:1.3;p.stun=.22;p.dash=0;p.vx=kx*7;p.vy=p.water?2:8;p.climb=0;this.hits++;this.emit('hurt',{why});if(p.hp<=0)this.die(why)}
  die(why){const p=this.p;this.deaths++;this.emit('die',{why});p.hp=5;this.toCp()}
  toCp(){const p=this.p;p.x=this.cp[0];p.y=this.cp[1];p.vx=p.vy=0;p.inv=1.5;p.air=1;p.heat=p.cold=0;p.dash=0;p.stun=0;p.safe=[...this.cp];if(this.chase&&!this.chase.end){this.chase.pos=this.chase.d.from;this.chase.wait=.9;this.chase.hold=1}if(this.boss)this.boss.reset?.(this)}
  fall(){const p=this.p;p.hp--;this.hits++;this.emit('hurt',{why:'fall'});if(p.hp<=0){this.die('fall');return}if(this.chase&&!this.chase.end){this.toCp();return}p.x=p.safe[0];p.y=p.safe[1]+.05;p.vx=p.vy=0;p.inv=1.5;p.dash=0;p.air=1}
  step(I,dt){
    const p=this.p,b=BODY[p.body],pr=this.prev;this.time+=dt;
    const jp=I.jump&&!pr.jump,ap=I.act&&!pr.act;this.prev={jump:I.jump,act:I.act};
    for(const k of['inv','stun','actCd','coyote','buf','digT','act'])p[k]=Math.max(0,p[k]-dt);this.reveal=Math.max(0,this.reveal-dt);
    if(jp)p.buf=.13;let ix=(I.r?1:0)-(I.l?1:0),iy=(I.u?1:0)-(I.d?1:0);if(p.stun>0){ix=iy=0}
    if(ix)p.face=ix;
    const cx=p.x,cy=p.y+p.h/2;const ct=this.tile(cx,cy);const wasW=p.water;p.water=ct=='~';if(p.water!=wasW)this.emit('splash',{x:p.x,y:p.y,in:p.water,v:Math.abs(p.vy)});
    p.tunnel=ct=='t';
    // 땅 파기
    if(b.dig&&(ix||iy)&&p.digT<=0){const ex=.16;let dug=0;for(const oy of[.12,p.h*.5,p.h-.12]){if(ix){const X=p.x+ix*(p.w/2+ex);if(this.tile(X,p.y+oy)=='d')dug+=this.dig(X,p.y+oy)}}
      for(const ox of[-.27,.27]){if(iy){const Y=iy>0?p.y+p.h+ex:p.y-ex;if(this.tile(p.x+ox,Y)=='d')dug+=this.dig(p.x+ox,Y)}}if(dug)p.digT=.05}
    const cur=this.zone('cur',cx,cy),wind=this.zone('wind',cx,cy);const chilly=this.zone('cold',cx,cy),hot=this.zone('heat',cx,cy)&&!this.zone('shade',cx,cy);
    const under=[p.x-.28,p.x+.28].map(x=>this.tile(x,p.y-.06));const onSand=p.ground&&under.some(t=>t=='s')&&!b.sand;const onIce=p.ground&&under.every(t=>t=='I'||t=='.')&&under.includes('I')&&!b.grip;p.sink+=((onSand?1:0)-p.sink)*Math.min(1,dt*6);
    let g=G;
    if(p.dash>0){p.dash-=dt;const dg=cur&&b.push>.5?.3:1;p.vx=p.dx*dg+(dg<1?cur.fx*b.push:0);p.vy=p.dy*dg;g=0}
    else if(p.water){
      const s=b.swim,k=Math.min(1,dt*(b.fish?9:5));let tx=ix*s,ty;const top=this.tile(cx,p.y+p.h*.95)!='~';
      if(b.fish)ty=iy*s+(I.jump&&!iy?s:0);
      else if(b.float)ty=iy<0?-5:(top?0:(iy>0||I.jump?6:3.4));
      else ty=(iy>0||I.jump)?(top?0:s+1.2):iy<0?-s-1:-1.3;
      if(b.fish){const l=Math.hypot(tx,ty);if(l>s){tx*=s/l;ty*=s/l}}
      if(cur){tx+=cur.fx*b.push;ty+=(cur.fy||0)*b.push}
      p.vx+=(tx-p.vx)*k;p.vy+=(ty-p.vy)*k;g=0;
      if(top&&p.buf>0&&(p.vy>-3)){p.vy=b.fish?15.5:b.float?14:cur&&b.push>.5?5.5:12.4;p.buf=0;this.emit('jump')}
      p.flaps=0;p.climb=0}
    else if(p.tunnel&&b.dig){const k=Math.min(1,dt*14);p.vx+=(ix*5.2-p.vx)*k;p.vy+=((iy||(I.jump?1:0))*5.2-p.vy)*k;g=0;p.buf=0}
    else{
      let run=b.run;if(b.fly&&!p.ground)run=b.fly;if(onSand)run*=.38;if(b.fish&&p.ground&&ix&&p.vy<=0)p.vy=5;
      const ac=p.ground?(onIce?1.6:14):9;let tx=ix*run;if(cur&&!p.ground&&b.push>.5)tx+=cur.fx*b.push;if(wind&&b.flaps)tx+=wind.fx||0;else if(wind)tx+=(wind.fx||0)*(b.warm?.25:.8);
      p.vx+=(tx-p.vx)*Math.min(1,dt*(ix||p.ground?ac:4));
      // 벽 타기
      // 땅에 서 있어도 두 칸 넘는 벽을 밀면 바로 올라간다
      const grab=t=>SOLID[t]&&t!='I'&&t!='i',wx=p.x+ix*(p.w/2+.08),tall=grab(this.tile(wx,p.y+.1))&&grab(this.tile(wx,p.y+1.1));
      p.climb=0;if(b.climb&&(!p.ground||tall)&&ix&&p.stun<=0){const X=p.x+ix*(p.w/2+.08);const a=this.tile(X,p.y+.1),c=this.tile(X,p.y+p.h*.7);const ok=t=>SOLID[t]&&t!='I'&&t!='i';if(ok(a)||ok(c)){p.climb=ix;g=0;p.vy+=((iy<0?-5:b.climb)-p.vy)*Math.min(1,dt*16);
          if(p.buf>0&&this.solid(p.x,p.y-.7)){p.vy=b.jump;p.buf=0;this.emit('jump')}else if(p.buf>0){p.vx=-ix*7.5;p.vy=14.5;p.climb=0;p.stun=.13;p.buf=0;p.face=-ix;this.emit('jump')}}}
      if(p.ground){p.chain=0;p.coyote=.1;p.flaps=b.flaps||0}
      if(p.buf>0&&p.coyote>0){p.vy=b.jump*(onSand?.62:1);p.coyote=0;p.buf=0;p.ground=false;p.squash=-.25;this.emit('jump')}
      else if(jp&&!p.climb&&p.flaps>0&&p.coyote<=0){p.vy=b.flapV;p.flaps--;p.buf=0;this.emit('flap')}
      if(!I.jump&&p.vy>5&&!p.climb&&p.coyote<=0&&!p.spr)p.vy-=dt*46;if(p.vy<=0)p.spr=0;
      if(wind&&wind.fy&&b.flaps&&(I.jump||iy>0)){p.vy+=(wind.fy-p.vy)*Math.min(1,dt*4);g=0}
    }
    p.vy-=g*dt;const vm=b.fall&&I.jump&&!p.water&&p.vy<0?b.fall:19;if(p.vy<-vm)p.vy=b.fall&&vm<19?Math.max(-19,p.vy+(-vm-p.vy)*Math.min(1,dt*14)):-vm;
    // 기술
    if(ap&&p.actCd<=0&&p.stun<=0)this.action(b,ix,iy);
    // 움직이기
    let nx=p.x+p.vx*dt;if(this.hitBox(nx,p.y+.001,p.w,p.h-.002)){
      // 낮은 턱은 저절로 오르지 않고, 벽에 딱 붙는다
      const d=Math.sign(p.vx);const edge=d>0?Math.floor(nx+p.w/2)-p.w/2-1e-4:Math.ceil(nx-p.w/2)+p.w/2+1e-4;if(!this.hitBox(edge,p.y+.001,p.w,p.h-.002))nx=edge;else nx=p.x;if(p.dash>0&&b.fish)p.dash=0;p.vx=0}
    p.x=nx;let ny=p.y+p.vy*dt;const wasG=p.ground,fv=p.vy;p.ground=false;
    if(p.vy<=0){let land=null;if(this.hitBox(p.x,ny,p.w,.1))land=Math.floor(ny+1e-6)+1;
      const ty=Math.floor(ny);if(land===null&&!(I.d&&I.jump)&&p.y>=ty+1-1e-3&&ny<ty+1&&[p.x-.3,p.x+.3].some(x=>this.tile(x,ty)=='='))land=ty+1;
      for(const e of this.ents)if(e.k=='lift'&&e.on){const top=e.y+.18;if(Math.abs(p.x-e.x)<e.w/2+.3&&p.y>=top-.2-Math.max(0,e.vy*dt)&&ny<=top+.02&&p.vy<=Math.max(0,e.vy)+.1){land=top;p.x+=e.vx*dt;this.lift=e}}
      if(land!==null&&land<=p.y+.4){ny=land;p.vy=0;p.ground=true;if(!wasG&&!p.water){p.squash=Math.min(.35,-fv*.02);this.emit('land',{v:-fv,t:this.tile(p.x,ny-.1)})}}
      else if(land!==null){ny=p.y;p.vy=0;p.ground=true}}
    else if(this.hitBox(p.x,ny+p.h-.1,p.w,.1)){ny=Math.floor(ny+p.h)-p.h-1e-4;if(ny<p.y-.3)ny=p.y;p.vy=0}
    p.y=ny;p.squash*=Math.max(0,1-dt*9);
    if(p.ground&&!p.water){const t=this.tile(p.x,p.y-.1);if((t=='#'||t=='s'||t=='I')&&this.tile(p.x-.6,p.y-.1)!='.'&&this.tile(p.x+.6,p.y-.1)!='.')p.safe=[p.x,p.y]}
    // 가시
    for(const[ox,oy]of[[-.25,.12],[.25,.12],[0,.8]])if(this.tile(p.x+ox,p.y+oy)=='x'){this.hurt(1,'thorn',-p.face);break}
    if(p.y<-2.5)this.fall();
    // 숨, 더위, 추위
    const head=this.tile(p.x,p.y+p.h*.8)=='~';
    if(b.fish)p.air+=p.water?dt*2:-dt/9;else p.air+=head?-dt/b.air:dt*1.2;p.air=Math.min(1,Math.max(0,p.air));
    p.heat=Math.min(1,Math.max(0,p.heat+(hot&&!p.water&&!p.tunnel?(b.sand?.012:1/13)*(p.easy?.6:1):-.45)*dt));
    p.cold=Math.min(1,Math.max(0,p.cold+(chilly&&!(b.warm)&&!(b.fish&&p.water)?(p.easy?.6:1)/12:-.5)*dt));
    if(p.air<=0||p.heat>=1||p.cold>=1){p.gaugeT+=dt;if(p.gaugeT>.05&&p.inv<=0){const why=p.air<=0?(b.fish?'dry':'breath'):p.heat>=1?'heat':'cold';p.gaugeT=0;this.hurt(1,why);if(why=='breath')p.air=.35;if(why=='dry')p.air=.4;if(why=='heat')p.heat=.6;if(why=='cold')p.cold=.6}}
    this.entities(dt);this.chaseStep(dt);if(this.boss)this.boss.step(this,dt)}
  dig(x,y){this.set(Math.floor(x),Math.floor(y),'t');this.emit('dig',{x:Math.floor(x)+.5,y:Math.floor(y)+.5});return 1}
  // 앞쪽 네모 안에 든 적을 물리친다
  strike(x0,y0,x1,y1,o={}){let n=0;for(const e of this.ents)if(e.on&&e.foe&&e.x>x0-.4&&e.x<x1+.4&&e.y+.45>y0-.4&&e.y+.45<y1+.4){this.pop(e);n++}
    if(this.boss)n+=this.boss.struck(this,x0,y0,x1,y1)?1:0;return n}
  pop(e,chain=0){e.on=false;e.back=0;this.emit('pop',{chain,x:e.x,y:e.y+.45,k:e.k})}
  action(b,ix,iy){const p=this.p,f=p.face,cy=p.y+p.h/2;p.act=.28;p.actCd=.45;const R=(a,c)=>this.strike(Math.min(p.x,p.x+f*a),cy-c,Math.max(p.x,p.x+f*a),cy+c);
    this.emit('act',{b:b.id});
    switch(b.id){
      case 0:p.dash=.16;p.dx=f*12;p.dy=0;p.hitDash=1;break;
      case 1:{R(3.8,.55);for(const e of this.ents)if(e.on&&(e.k=='berry'||e.k=='heart')&&Math.abs(e.y-cy)<.9&&(e.x-p.x)*f>0&&(e.x-p.x)*f<4.2)e.pull=1;p.actCd=.4;break}
      case 2:p.dash=p.water?.24:.18;p.dx=f*(p.water?14:11);p.dy=0;p.hitDash=1;p.actCd=p.water?.6:.5;break;
      case 3:R(1.35,.8);p.actCd=.3;break;
      case 4:{this.reveal=5;this.revealAt=[p.x,p.y];p.actCd=.9;let n=0;for(const e of this.ents)if(e.hid&&e.on&&Math.hypot(e.x-p.x,e.y-p.y)<7.5){e.hid=0;e.pop=1;e.ty=Math.floor(e.y)+1;while(this.solid(e.x,e.ty)&&e.ty<this.H)e.ty++;e.ty+=.55;n++}this.emit('listen',{x:p.x,y:p.y+.9,n});break}
      case 5:{p.vy=p.ground?0:-18;p.slam=1;p.actCd=.6;if(p.ground||p.water)this.slam();break}
      case 6:{let a=ix,c=iy;if(!a&&!c)a=f;const l=Math.hypot(a,c);if(p.water){p.dash=.22;p.dx=a/l*15;p.dy=c/l*15;p.hitDash=1;p.actCd=.55}break}
      case 7:{this.reveal=5.5;this.revealAt=[p.x,cy];p.actCd=1;for(const e of this.ents)if(e.k=='flyer'&&Math.hypot(e.x-p.x,e.y-p.y)<6)e.stun=2.5;this.emit('sonar',{x:p.x,y:cy});break}
      case 8:p.dash=.22;p.dx=f*14.5;p.dy=0;p.hitDash=1;p.actCd=.6;break}}
  slam(){const p=this.p;p.slam=0;this.strike(p.x-2.3,p.y-.8,p.x+2.3,p.y+1.6);let n=0;for(let y=Math.floor(p.y-1.3);y<=Math.floor(p.y+1.7);y++)for(let x=Math.floor(p.x-1.9);x<=Math.floor(p.x+1.9);x++)if(this.tile(x,y)=='i'){this.set(x,y,'.');this.emit('ice',{x:x+.5,y:y+.5});n++}this.emit('slam',{x:p.x,y:p.y,n})}
  entities(dt){const p=this.p,cy=p.y+p.h/2;if(p.slam&&(p.ground||p.water))this.slam();
    if(p.dash>0&&p.hitDash){this.strike(p.x-.6,cy-.5,p.x+.6,cy+.5);if(BODY[p.body].fish||p.body==2){}}else p.hitDash=0;
    this.ents.some(e=>e.tmp&&!e.on)&&(this.ents=this.ents.filter(e=>!e.tmp||e.on));for(const e of this.ents){if(!e.on){continue}e.t+=dt;const dx=e.x-p.x,dy=e.y-cy;
      switch(e.k){
        case'berry':case'shard':case'heart':{if(e.hid)break;if(e.pop){e.y+=(e.ty-e.y)*Math.min(1,dt*7)}const D=Math.hypot(dx,dy);if(e.pull){const s=dt*18/Math.max(.3,D);e.x-=dx*s;e.y-=dy*s}else if(D<1.15&&e.k=='berry'){e.x-=dx*dt*9;e.y-=dy*dt*9}
          if(D<.72){e.on=false;if(e.k=='berry'){this.berries++;if(this.berries%30==0&&p.hp<5)p.hp++}else if(e.k=='shard')this.shards++;else p.hp=Math.min(5,p.hp+1);this.emit(e.k,{x:e.x,y:e.y,i:e.i})}break}
        case'flag':if(!e.up&&Math.abs(dx)<1&&Math.abs(e.y-p.y)<2.4){e.up=1;this.cp=[e.x,e.y+.05];p.hp=Math.min(5,p.hp+1);this.emit('flag',{x:e.x,y:e.y})}break;
        case'cage':if(Math.abs(dx)<1.05&&Math.abs(e.y+.5-cy)<1.25){if(!e.ask){e.ask=1;this.emit('cage',{e})}}else if(Math.hypot(dx,dy)>2.4)e.ask=0;break;
        case'spring':if(Math.abs(dx)<.75&&p.vy<=0&&p.y>e.y+.2&&p.y<e.y+.75){p.vy=e.v||23;p.spr=1;p.ground=false;p.coyote=0;e.sq=1;p.flaps=BODY[p.body].flaps||0;this.emit('spring',{x:e.x,y:e.y})}e.sq=(e.sq||0)*Math.max(0,1-dt*6);break;
        case'lift':{const w=Math.sin((e.t/e.per)*Math.PI*2),nx=e.x0+w*(e.ax||0),ny=e.y0+w*(e.ay||0);e.vx=(nx-e.x)/dt;e.vy=(ny-e.y)/dt;e.x=nx;e.y=ny;break}
        case'shot':{e.life-=dt;e.x+=e.vx*dt;if(e.life<=0||this.solid(e.x,e.y)){e.on=false;this.emit('puff',{x:e.x,y:e.y})}else if(p.inv<=0&&Math.abs(dx)<.55&&Math.abs(dy)<.65){if(p.dash>0)this.pop(e);else{e.on=false;this.hurt(1,'shot',Math.sign(e.vx))}}break}
        case'door':if(Math.abs(dx)<.9&&p.y>=e.y-.3&&p.y<e.y+2.2&&!this.done){this.done=true;this.emit('door',{x:e.x,y:e.y})}break;
        default:if(e.foe)this.foe(e,dt)}}}
  foe(e,dt){const p=this.p;if(this.chase?.hold)return;if(Math.abs(e.x-p.x)>18)return;if(e.stun>0)e.stun-=dt;
    if(e.k=='cube'||e.k=='spike'){const s=e.k=='cube'?1.7:1.3;const nx=e.x+e.dir*s*dt;const front=nx+e.dir*.45;if(this.solid(front,e.y+.4)||!(this.solid(front,e.y-.3)||this.tile(front,e.y-.3)=='='))e.dir*=-1;else e.x=nx;if(!this.solid(e.x,e.y-.05)&&this.tile(e.x,e.y-.05)!='='&&this.tile(e.x,e.y-.05)!='~'){e.vy-=30*dt;e.y+=e.vy*dt;if(this.solid(e.x,e.y)){e.y=Math.floor(e.y)+1;e.vy=0}if(e.y<-4)e.on=false}}
    else if(e.k=='hopper'){e.rest=(e.rest??.6+e.x0%1)-dt;const f=e.vy===0;if(f){e.dir=p.x>e.x?1:-1;if(e.rest<=0&&Math.abs(p.x-e.x)<10){e.vy=11.5;e.rest=1.15}}if(e.vy!==0){e.vy-=30*dt;const nx=e.x+e.dir*3*dt;if(!this.solid(nx+e.dir*.4,e.y+.4)&&Math.abs(nx-e.x0)<4)e.x=nx;e.y+=e.vy*dt;if(e.vy<0&&(this.solid(e.x,e.y)||this.tile(e.x,e.y)=='=')){e.y=Math.floor(e.y)+1;e.vy=0;this.emit('hop',{x:e.x,y:e.y})}if(e.y<-4)e.on=false}}
    else if(e.k=='cannon'){e.dir=p.x>e.x?1:-1;e.cd=(e.cd??1.4)-dt;if(e.cd<=0&&Math.abs(p.x-e.x)<13&&Math.abs(p.y-e.y)<5){e.cd=2.8;e.kick=1;this.ents.push({k:'shot',foe:1,tmp:1,x:e.x+e.dir*.9,y:e.y+.5,x0:e.x,y0:e.y,vx:e.dir*5.2,vy:0,life:3.2,t:0,on:true,dir:e.dir,i:800});this.emit('fire',{x:e.x+e.dir,y:e.y+.5})}e.kick=Math.max(0,(e.kick||0)-dt*3)}
    else if(e.k=='chaser'){const X=p.x-e.x,Y=p.y+.4-e.y,D=Math.hypot(X,Y);const go=D<8&&p.water&&!(e.stun>0);const tx=go?X/D*2.9:(e.x0-e.x)*.6,ty=go?Y/D*2.9:(e.y0-e.y)*.6+Math.sin(e.t*2)*.3;e.vx+=(tx-e.vx)*Math.min(1,dt*2);e.vy+=(ty-e.vy)*Math.min(1,dt*2);if(this.tile(e.x+e.vx*dt+Math.sign(e.vx)*.4,e.y)=='~')e.x+=e.vx*dt;if(this.tile(e.x,e.y+e.vy*dt+Math.sign(e.vy)*.4)=='~')e.y+=e.vy*dt;if(Math.abs(X)>.2)e.dir=X>0?1:-1}
    else if(!(e.stun>0)){e.x=e.x0+Math.sin(e.t*(e.sp||1))*(e.ax||0);e.y=e.y0+Math.cos(e.t*(e.sp||1)*1.3)*(e.ay||.4);e.dir=Math.cos(e.t*(e.sp||1))>0?1:-1}
    const oy=['cube','spike','hopper','cannon'].includes(e.k)?.45:0;const ddx=Math.abs(e.x-p.x),top=e.y+oy+.4;if(ddx<.72&&p.y<top&&p.y+p.h>e.y+oy-.4&&p.inv<=0){
      if(['cube','flyer','hopper','cannon'].includes(e.k)&&p.vy<-.5+(e.vy||0)*.5&&p.y>e.y+oy-.05&&!p.water){p.chain=(p.chain||0)+1;this.pop(e,p.chain);this.berries+=p.chain-1;p.vy=this.prev.jump?16:11;p.spr=1;p.flaps=BODY[p.body].flaps||0;p.squash=-.2}
      else if(p.dash>0)this.pop(e);else this.hurt(1,e.k,Math.sign(p.x-e.x)||1)}}
  chaseStep(dt){const c=this.chase,p=this.p;
    if(!c){for(const d of this.L.chases||[])if(!d.used&&!this.cdone?.includes(d)&&p.x>=d.at[0]&&p.x<d.at[0]+3&&p.y>=d.at[1]-1&&p.y<d.at[1]+5){this.chase={d,pos:d.from,wait:1.4,end:0};this.cp=[...d.cp];this.emit('chase',{d})}return}
    if(c.end)return;const v=c.d.ax=='y'?p.y:p.x;if(v>=c.d.to){c.end=1;(this.cdone??=[]).push(c.d);this.chase=null;this.emit('escaped',{d:c.d,pos:c.pos});return}
    // 붙잡힌 뒤에는 다시 출발할 때까지 기다려 준다
    if(c.hold){if(p.x>=c.d.at[0]&&Math.abs(p.vx)+Math.abs(p.vy)>1&&Math.hypot(p.x-this.cp[0],p.y-this.cp[1])>.8)c.hold=0;else return}
    if(c.wait>0){c.wait-=dt;return}
    c.pos+=c.d.v*(p.easy?.78:1)*dt;const gap=v-c.pos;if(gap>c.d.max)c.pos=v-c.d.max;if(gap<(c.d.ax=='y'?.6:1)){this.emit('caught',{});p.hp--;this.hits++;if(p.hp<=0){this.die('press');return}this.emit('hurt',{why:'press'});this.toCp()}}
  free(e,grant){e.on=false;this.freed.push(e.a);this.emit('free',{x:e.x,y:e.y,a:e.a});if(grant!=null&&!this.bodies.includes(grant)){this.bodies.push(grant);this.swap(grant)}for(let i=0;i<5;i++)this.berries++}
}
/* ───── 똑같이 대왕 ───── */
export function makeBoss(w0){const F=4;
  const b={x:20,y:F,hp:8,phase:0,t:0,inv:0,fists:[],fistT:2.5,revealed:0,dir:-1,msg:0,flood:0,intro:2.2,
    reset(w){this.fists=[];this.fistT=3;w.p.air=1},
    start(w,n){this.phase=n;this.t=0;this.fists=[];this.fistT=2.4;const W=w.W;
      for(let y=F;y<w.H;y++)for(let x=1;x<W-1;x++)if(w.g[y][x]!='.')w.set(x,y,'.');w.zones=[];w.ents=w.ents.filter(e=>!e.foe);
      if(n==1){for(let y=F;y<13;y++)for(let x=1;x<W-1;x++)w.set(x,y,'~');for(let i=0;i<3;i++)w.ents.push({k:'urchin',foe:1,x:8+i*6,y:7+i%2*3,x0:8+i*6,y0:7+i%2*3,ax:1.5,ay:1.8,t:i*2,dir:1,on:true,sp:1,vx:0,vy:0,i:900+i})}
      if(n==2){this.clearOf(w,14.5,3.4);for(let y=F;y<12;y++)for(let x=12;x<17;x++)w.set(x,y,'#');w.set(17,9,'x')}
      if(n==3){w.zones.push({k:'dark',x0:0,y0:0,x1:W,y1:w.H})}
      if(n==4){w.zones.push({k:'cold',x0:0,y0:0,x1:W,y1:w.H});this.ice(w)}
      w.boss=this;w.emit('phase',{n})},
    // 돌이나 얼음이 생길 자리에 서 있으면 옆으로 비켜 준다
    clearOf(w,x,r){const p=w.p;if(Math.abs(p.x-x)<r){p.x=x+(p.x<x?-1:1)*(r+.8);p.y=F+.02;p.vx=p.vy=0;p.dash=0;p.inv=Math.max(p.inv,1)}},
    ice(w){const X=14;this.clearOf(w,X+.5,4);this.x=X+.5;this.y=F;for(let y=F;y<F+5;y++)for(const x of[X-3,X-2,X+2,X+3])w.set(x,y,'i');for(let x=X-3;x<=X+3;x++)w.set(x,F+4,'i');this.iceT=0},
    vulnerable(w){if(this.inv>0||this.intro>0||this.hp<=0)return false;if(this.phase==3)return w.reveal>0&&Math.hypot(w.revealAt[0]-this.x,w.revealAt[1]-this.y)<13;return true},
    box(){return[this.x-1.15,this.y+.2,this.x+1.15,this.y+2.9]},
    struck(w,x0,y0,x1,y1){const[a,c,d,e]=this.box();if(x1<a||x0>d||y1<c||y0>e)return false;return this.hit(w)},
    hit(w){if(this.inv>0)return false;if(!this.vulnerable(w)){w.emit('tink',{x:this.x,y:this.y+1.5});this.inv=.4;return false}
      this.hp--;this.inv=1.6;w.emit('bosshit',{hp:this.hp,x:this.x,y:this.y+1.5});this.fists=[];this.fistT=2;
      if(this.hp<=0){w.done=true;w.emit('win',{x:this.x,y:this.y})}else if(this.hp%2==0){this.next=1.5}else if(this.phase==4)this.refreeze=1.2;return true},
    step(w,dt){const p=w.p;this.t+=dt;this.inv=Math.max(0,this.inv-dt);if(w.done)return;
      if(this.intro>0){this.intro-=dt;if(this.intro<=0)this.start(w,1);return}
      if(this.next>0){this.next-=dt;if(this.next<=0){this.next=0;this.start(w,this.phase+1)}return}
      if(this.refreeze>0){this.refreeze-=dt;if(this.refreeze<=0){this.refreeze=0;this.ice(w)}}
      const W=w.W;
      if(this.phase==1){this.x=W/2+Math.sin(this.t*.55)*8.5;this.y=6.6+Math.sin(this.t*1.1)*2.6;this.dir=Math.cos(this.t*.55)>0?1:-1}
      if(this.phase==2){this.x=14.5;this.y+=(12-this.y)*Math.min(1,dt*4);this.dir=Math.sign(p.x-this.x)||1}
      if(this.phase==3){this.y+=(F-this.y)*Math.min(1,dt*5);const s=2.6;this.x+=this.dir*s*dt;if(this.x<4)this.dir=1;if(this.x>W-4)this.dir=-1}
      if(this.phase==4)this.dir=Math.sign(p.x-this.x)||1;
      // 주먹 찍기: 그림자로 알려 주고 떨어진다
      this.fistT-=dt;if(this.fistT<=0){const n=this.hp<=4?2:1;for(let i=0;i<n;i++){let x=Math.max(2,Math.min(W-2,p.x+(i?(Math.sin(this.t*7)>0?5:-5):0)));this.fists.push({x,t:0,y:20,gy:this.groundY(w,x)})}this.fistT=[0,2.6,2.7,3,2.3][this.phase]}
      for(const f of this.fists){f.t+=dt;if(f.t>1.05&&f.t<2){f.y=Math.max(f.gy,f.y-dt*34);if(f.y<=f.gy&&!f.hit){f.hit=1;w.emit('stamp',{x:f.x,y:f.gy})}}else if(f.t>=2)f.y+=dt*16;else f.y=f.gy+7+Math.sin(f.t*30)*.05;
        if(f.t>1.05&&f.t<2&&Math.abs(p.x-f.x)<1.05&&p.y+p.h>f.y&&p.y<f.y+1.3)w.hurt(1,'fist',Math.sign(p.x-f.x)||1)}this.fists=this.fists.filter(f=>f.t<2.7);
      // 몸이 닿았을 때
      const[a,c,d,e]=this.box();if(p.x+.3>a&&p.x-.3<d&&p.y<e&&p.y+p.h>c){if(p.dash>0&&p.hitDash)this.hit(w);else if(p.vy<-.5&&p.y>e-1.1&&!p.water){this.hit(w);p.vy=14;p.vx=(p.x<this.x?-1:1)*7;p.spr=1;p.stun=.2}else if(this.inv<=0)w.hurt(1,'boss',Math.sign(p.x-this.x)||1)}},
    groundY(w,x){let y=w.H-1;while(y>0&&!w.solid(x,y))y--;return y+1}};
  return b}
