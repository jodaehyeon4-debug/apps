// 그림 규칙: 굵은 먹선 + 한 부분에 한 가지 색. 그림자와 번짐을 쓰지 않는다.
const K='#17131f';
const C={sea:'#00a7b5',pink:'#ff3d6e',yel:'#ffc52e',org:'#ff8a1f',grn:'#1f9d55',lime:'#9bd13c',blue:'#3558d6',pur:'#7b4bd8',red:'#d93a2b',wht:'#ffffff',cream:'#fff0c9',brn:'#8a4b22',dbrn:'#4f2b17',gray:'#b9bcc8',sky:'#5cc8f2'};
const P=(d,f='none',w=4)=>`<path d="${d}" fill="${f}" ${w?`stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`:''}/>`;
const E=(x,y,a,b,f='none',w=4)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${w?`stroke="${K}" stroke-width="${w}"`:''}/>`;
const R=(x,y,a,b,f='none',w=4)=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="${f}" ${w?`stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`:''}/>`;
const L=(d,w=4,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const at=(x,y,s,t,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${t}</g>`;
const svg=(w,h,t,c='')=>`<svg viewBox="0 0 ${w} ${h}" class="${c}" aria-hidden="true">${t}</svg>`;

/* ---------- 사람 ---------- */
const SKIN=['','#f6cfa4','#dc9a63','#9a5a34'],SKIN2=['','#d99a68','#b06c3b','#6b391e'];
function top_(o){
  const c=o.tc,s=SKIN[o.skin];const B='M12 236L22 190L72 166L128 166L178 190L188 236Z';
  const neck=P('M80 136L78 172L100 192L122 172L120 136Z',s);
  switch(o.top){
    case 'kurung':return P(B,c)+[[40,206],[66,218],[136,216],[160,202],[100,222]].map(([x,y])=>P(`M${x} ${y-8}L${x+7} ${y}L${x} ${y+8}L${x-7} ${y}Z`,o.pc||C.pink,2.5)).join('')+neck;
    case 'melayu':return P(B,c)+neck+P('M76 160L100 186L94 194L70 172Z',c)+P('M124 160L100 186L106 194L130 172Z',c)+P('M94 190L106 190L106 226L94 226Z',c)+E(100,200,2.5,2.5,C.yel,2)+E(100,214,2.5,2.5,C.yel,2);
    case 'batik':return P(B,c)+[[38,212],[62,196],[142,196],[164,214],[74,226],[128,226]].map(([x,y])=>P(`M${x} ${y-9}L${x+4} ${y-3}L${x+10} ${y}L${x+4} ${y+4}L${x} ${y+10}L${x-4} ${y+4}L${x-10} ${y}L${x-4} ${y-3}Z`,C.yel,2)).join('')+neck+P('M74 162L100 196L78 206L60 172Z',c)+P('M126 162L100 196L122 206L140 172Z',c);
    case 'shirt':case 'polo':return P(B,c)+neck+P('M74 162L100 194L76 204L60 172Z',o.top=='polo'?C.wht:c)+P('M126 162L100 194L124 204L140 172Z',o.top=='polo'?C.wht:c)+L('M100 196L100 234',3);
    case 'saree':return P(B,C.yel)+neck+P('M60 172L84 178L188 226L188 236L70 236Z',c)+L('M70 180L176 232',3);
    case 'school':return P(B,C.wht)+neck+P('M74 162L100 194L76 204L60 172Z',C.wht)+P('M126 162L100 194L124 204L140 172Z',C.wht)+P('M94 196L106 196L112 226L100 236L88 226Z',c);
    default:return P(B,c)+neck+L('M76 170Q100 206 124 170',5)
  }
}
const HEAD='M58 66L55 108L66 138L90 159L110 159L134 138L145 108L142 66L122 42L78 42Z';
function face(o,m){
  const s=SKIN[o.skin],s2=SKIN2[o.skin],hb=o.brow||(o.old?'#8d8d98':K),dx=3;let t='';
  // 눈썹: 화나면 안쪽이 내려간다
  const b=m=='mad'?[[-15,-5,-11,-11,12,2,12,8],[-12,8,-12,2,11,-11,15,-5]]:[[-14,2,-9,-6,11,-5,14,1],[-14,1,-11,-5,9,-6,14,2]];
  [[80+dx,86],[120+dx,86]].forEach(([x,y],i)=>{const q=b[i];t+=`<path d="M${x+q[0]} ${y+q[1]}L${x+q[2]} ${y+q[3]}L${x+q[4]} ${y+q[5]}L${x+q[6]} ${y+q[7]}Z" fill="${hb}"/>`});
  [[80+dx,102],[120+dx,102]].forEach(([x,y],i)=>{const f=i?-1:1;
    if(m=='joy')t+=L(`M${x-11} ${y+3}Q${x} ${y-10} ${x+11} ${y+3}`,4.5);
    else{t+=P(`M${x-12*f} ${y+1}L${x-6*f} ${y-7}L${x+8*f} ${y-6}L${x+12*f} ${y+2}L${x+4*f} ${y+6}L${x-7*f} ${y+5}Z`,'#fff',3)+`<circle cx="${x+2}" cy="${y}" r="5" fill="${K}"/>`;
      if(o.fem)t+=L(`M${x-12*f} ${y+1}L${x-17*f} ${y-4}`,3.5)}});
  t+=`<path d="M${100+dx} 102L${91+dx} 125L${109+dx} 127Z" fill="${s2}"/>`;
  const x=100+dx;
  t+=m=='joy'?P(`M${x-19} 135L${x+19} 133L${x+11} 149L${x-10} 149Z`,'#fff',3.5):m=='mad'?L(`M${x-14} 146Q${x} 134 ${x+14} 145`,4.5):m=='sad'?L(`M${x-11} 143L${x+11} 143`,4.5):L(`M${x-15} 138Q${x} 148 ${x+17} 135`,4.5);
  if(o.stache)t+=`<path d="M${x-20} 136L${x-6} 127L${x} 130L${x+6} 127L${x+20} 136L${x} 135Z" fill="${hb}"/>`;
  if(o.glass)t+=R(63+dx,92,33,22,'none',4.5)+R(105+dx,92,33,22,'none',4.5)+L(`M${96+dx} 100L${105+dx} 100`,4.5);
  if(o.bindi)t+=`<circle cx="${100+dx}" cy="78" r="3.5" fill="${C.red}"/>`;
  return t}
function hair(o){const c=o.hc;switch(o.h){
  case 'short':return ['',P('M54 92L50 60L66 32L104 22L138 34L150 62L146 92L138 74L120 62L84 66L64 74Z',c)];
  case 'spike':return ['',P('M54 92L46 62L58 52L56 30L78 34L90 14L106 30L128 16L130 36L150 40L144 58L152 68L146 92L138 74L112 70L98 60L86 74L64 74Z',c)];
  case 'curly':return ['',P('M54 96Q38 86 48 70Q38 52 56 44Q58 24 80 28Q94 12 112 24Q134 18 138 38Q158 44 150 64Q160 82 146 96L138 76L118 66L82 66L62 76Z',c)];
  case 'bob':return [P('M46 62L42 146L70 156L130 156L158 146L154 62Z',c),P('M54 100L48 60L66 30L104 20L138 32L152 60L146 100L140 80L62 80Z',c)];
  case 'long':return [P('M46 60L34 204L72 214L128 214L166 204L154 60Z',c),P('M54 104L48 60L66 30L104 20L138 32L152 60L146 104L138 74L108 54L74 78L62 82Z',c)];
  case 'bun':return [E(104,18,24,20,c),P('M54 96L50 60L66 34L104 26L138 36L150 62L146 96L136 70L100 60L68 70Z',c)];
  case 'braid':return [P('M140 80L172 100L164 126L174 150L162 174L168 206L150 200L144 170L148 140Z',c),P('M54 98L50 60L66 32L102 22L138 34L152 62L148 104L138 76L102 48L66 78Z',c)];
  case 'bald':return ['',P('M53 104L50 84L58 72L62 96Z',c)+P('M147 104L150 84L142 72L138 96Z',c)];
  case 'songkok':return ['',P('M54 94L54 66L146 66L146 94L138 76L62 76Z',c)+P('M52 68L60 24L140 24L148 68Z',c==K?'#2a2540':c)];
  case 'cap':return ['',P('M54 90L54 66L146 66L146 90L138 78L62 78Z',K)+P('M52 66L58 34L84 20L122 22L144 40L148 66Z',c)+P('M44 66L104 60L148 66L150 74L40 80Z',c)];
  case 'turban':return ['',P('M46 78L42 46L64 16L104 8L142 20L160 48L154 78L128 62L100 54L72 62Z',c)+L('M100 54L64 20M100 54L140 22M100 54L48 48M100 54L156 50',3)];
  case 'hat':return ['',P('M54 88L54 66L146 66L146 88L138 78L62 78Z',K)+P('M18 72L100 6L182 72Q100 88 18 72Z',c)+L('M52 58L100 6L148 58',3)];
  default:return ['','']}}
function person(o,m='ok',cls=''){
  const s=SKIN[o.skin];
  if(o.h=='tudung'){
    const c=o.hc;
    return svg(200,236,top_(o)+P('M100 12L62 24L42 58L38 112L46 150L26 196L60 220L100 228L140 220L174 196L154 150L162 112L158 58L138 24Z',c)
     +P('M62 74L59 108L69 136L90 157L112 157L133 136L143 108L140 74L122 54L80 54Z',s)+L('M46 150Q100 206 154 150',3.5)+L('M60 176Q92 204 128 218',3.5)+face(o,m),cls)}
  const [bk,fr]=hair(o);
  return svg(200,236,bk+top_(o)+P('M56 94L44 90L42 106L50 122L58 118Z',s)+P('M144 94L156 90L158 106L150 122L142 118Z',s)+(o.fem?E(48,126,4,5,C.yel,2.5)+E(152,126,4,5,C.yel,2.5):'')+P(HEAD,s)+face(o,m)+fr,cls)}
const PEOPLE=[
 {h:'tudung',hc:C.pur,skin:2,top:'kurung',tc:C.yel,fem:1},{h:'short',hc:K,skin:1,top:'polo',tc:C.blue},{h:'songkok',hc:K,skin:2,top:'melayu',tc:C.pink,stache:1},
 {h:'braid',hc:K,skin:3,top:'saree',tc:C.grn,fem:1,bindi:1},{h:'bald',hc:'#8d8d98',skin:1,top:'batik',tc:C.red,old:1,glass:1},{h:'cap',hc:C.yel,skin:2,top:'tee',tc:C.sea},
 {h:'bob',hc:'#5b2a86',skin:1,top:'tee',tc:C.org,fem:1,glass:1},{h:'turban',hc:C.org,skin:3,top:'shirt',tc:C.wht,stache:1},{h:'tudung',hc:C.org,skin:2,top:'school',tc:C.blue,fem:1,kid:1},
 {h:'spike',hc:K,skin:1,top:'school',tc:C.red,kid:1},{h:'curly',hc:K,skin:3,top:'batik',tc:C.pur},{h:'bun',hc:'#8d8d98',skin:1,top:'kurung',tc:C.sea,fem:1,old:1},
 {h:'hat',hc:'#e8c069',skin:2,top:'shirt',tc:C.lime,stache:1},{h:'long',hc:'#3a2418',skin:2,top:'tee',tc:C.pink,fem:1},{h:'tudung',hc:C.sky,skin:1,top:'kurung',tc:C.red,fem:1,glass:1},
 {h:'short',hc:K,skin:3,top:'school',tc:C.grn,kid:1}];
const HERO={h:'cap',hc:C.pink,skin:1,top:'tee',tc:C.yel},TEACH={h:'short',hc:K,skin:1,top:'shirt',tc:C.sea,glass:1};

/* ---------- 재료(64x64) ---------- */
const leaf=(f=C.grn)=>P('M8 44Q12 14 54 10Q54 46 18 54Z',f)+L('M12 52L42 22',3);
const pile=f=>P('M6 52L16 30L30 18L46 28L58 52Z',f);
const bowl=(f,b=C.wht)=>P('M6 30Q8 56 32 56Q56 56 58 30Z',b)+E(32,30,26,9,f);
const IC={
 rice:()=>P('M12 26L8 54L18 60L46 60L56 54L52 26Z',C.cream)+E(32,26,20,8,C.wht)+L('M24 26L26 24M32 28L34 25M40 26L41 23',3)+R(20,38,24,12,C.red,3),
 coco:()=>P('M6 28Q6 58 32 58Q58 58 58 28Z',C.brn)+E(32,28,26,11,C.wht)+E(32,29,17,6,'#e7f3ff',3),
 sambal:()=>bowl(C.red)+[[24,29],[36,31],[42,27]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="2.5" fill="${C.yel}"/>`).join(''),
 dough:()=>P('M8 44Q6 22 30 18Q56 16 58 40Q56 56 32 56Q10 56 8 44Z',C.cream)+L('M22 32Q32 24 44 32',3),
 ghee:()=>P('M8 34L30 22L56 30L56 46L34 58L8 48Z',C.yel)+L('M8 34L34 43L56 30M34 43L34 58',3.5),
 dal:()=>bowl(C.org)+[[22,30],[32,27],[42,31]].map(a=>E(a[0],a[1],4,2.5,C.yel,2)).join(''),
 spice:()=>P('M8 34Q10 58 32 58Q54 58 56 34Z',C.gray)+P('M12 34L22 20L34 14L44 22L52 34Z',C.org)+L('M42 20L56 6',6)+L('M42 20L56 6',2,C.wht),
 chicken:()=>P('M8 22Q12 6 32 10Q52 14 48 32Q44 46 30 44Q8 42 8 22Z',C.brn)+P('M38 38L50 48L58 46L56 54L60 60L50 60L46 52L34 44Z',C.wht),
 peanut:()=>P('M14 12Q28 4 32 18Q34 26 42 28Q60 34 52 50Q42 62 28 52Q22 46 20 36Q4 24 14 12Z','#e0a050')+L('M18 18L24 16M24 28L30 26M34 42L42 40M36 50L44 48',3),
 bamboo:()=>P('M16 8L40 8L40 58L16 58Z',C.lime)+L('M16 26L40 26M16 42L40 42',4)+E(28,8,12,4.5,C.cream)+P('M40 26L58 14L54 28Z',C.grn),
 bleaf:()=>P('M4 40Q14 10 60 10Q58 44 14 56Z',C.grn)+L('M8 52L56 14',3.5)+L('M22 26L28 36M34 17L42 26M22 50L20 42M38 42L34 32',2.5),
 sticky:()=>pile(C.wht)+L('M20 44L24 42M30 32L34 30M36 46L40 44M26 38L29 36M42 38L45 37',3),
 jelly:()=>bowl(C.cream)+L('M14 24Q20 12 26 24T40 22T50 26',6,K)+L('M14 24Q20 12 26 24T40 22T50 26',3,'#3fc96b')+L('M20 32Q28 24 34 32T46 32',6,K)+L('M20 32Q28 24 34 32T46 32',3,'#3fc96b'),
 ice:()=>P('M10 26L30 18L36 34L16 44Z','#d8f4ff')+P('M34 22L52 20L56 38L38 40Z',C.wht)+P('M20 44L42 40L48 56L26 60Z','#a9e4fb'),
 gula:()=>P('M10 26L10 44Q10 54 32 54Q54 54 54 44L54 26Z',C.brn)+E(32,26,22,9,'#b56a34'),
 fish:()=>P('M4 34Q20 10 44 26L60 14L56 34L60 52L44 42Q20 58 4 34Z',C.sky)+`<circle cx="17" cy="31" r="3.5" fill="${K}"/>`+L('M28 24Q34 34 28 44',3.5),
 spaghetti:()=>P('M18 6L30 6L36 58L28 60L20 58Z',C.yel)+P('M34 6L46 6L42 58L34 60Z',C.yel)+R(16,28,30,10,C.red),
 chili:()=>P('M44 14Q58 30 40 46Q26 58 6 54Q26 46 32 34Q34 22 44 14Z',C.red)+P('M40 18L46 4L52 8L52 20Z',C.grn),
 tempoyak:()=>P('M6 34L10 28L8 20L18 20L20 12L28 16L34 8L40 16L50 13L50 22L59 26L54 34L60 42L50 46L48 55L38 51L32 58L25 51L15 54L14 45L5 42Z',C.lime)+P('M20 24Q32 16 44 28Q50 42 34 44Q18 40 20 24Z',C.yel),
 patin:()=>P('M4 38Q14 22 42 30L58 18L56 36L60 50L42 44Q16 56 4 38Z',C.gray)+`<circle cx="15" cy="35" r="3" fill="${K}"/>`+L('M6 40L0 48M9 43L6 54M24 30L30 20L36 29',3.5),
 sago:()=>P('M14 18Q32 26 50 18L56 54Q32 64 8 54Z',C.cream)+P('M16 18L22 8L42 8L48 18Q32 26 16 18Z',C.wht)+L('M20 40L44 40',5,C.brn),
 bluepea:()=>P('M32 58Q4 48 8 22Q14 4 32 12Q50 4 56 22Q60 48 32 58Z',C.blue)+P('M32 50Q20 40 24 26Q32 16 40 26Q44 40 32 50Z',C.wht)+P('M32 46Q26 38 32 28Q38 38 32 46Z',C.yel,3),
 herb:()=>P('M32 60Q28 40 10 34Q12 18 28 26Q24 8 38 6Q48 14 40 28Q56 22 58 36Q42 42 36 60Z',C.lime)+L('M34 56Q34 36 36 18M34 44Q24 34 18 30M36 42Q44 34 50 32',3),
 tamarind:()=>P('M6 22Q10 12 20 18Q28 24 36 18Q48 10 58 22Q60 36 48 36Q42 34 36 40Q26 48 14 40Q2 34 6 22Z',C.brn)+E(48,26,5,4,C.org,3)+P('M22 48L34 46L38 56L26 60Z',C.dbrn),
 noodle:()=>bowl(C.wht)+L('M14 28Q20 18 26 28T38 28T50 28',7,K)+L('M14 28Q20 18 26 28T38 28T50 28',3.5,C.cream)+L('M44 6L30 30M52 8L36 30',4),
 beef:()=>P('M6 34Q8 12 32 12Q58 12 58 32Q56 54 34 52Q24 50 20 54Q6 52 6 34Z',C.red)+P('M20 30Q28 20 36 28Q46 26 46 34Q36 42 30 36Q22 40 20 30Z',C.cream,3),
 kerisik:()=>P('M6 30Q8 56 32 56Q56 56 58 30Z',C.sea)+P('M8 30L18 20L32 14L46 20L56 30Z',C.brn)+L('M22 24L26 22M34 20L38 22M30 27L34 27M42 26L45 25',3,C.yel),
 flour:()=>P('M14 20L10 54L20 60L44 60L54 54L50 20L42 12L22 12Z',C.wht)+L('M14 20Q32 28 50 20',3.5)+P('M32 30L38 40L32 50L26 40Z',C.org,3),
 egg:()=>P('M32 6Q52 22 50 42Q46 58 32 58Q18 58 14 42Q12 22 32 6Z','#f3c99a'),
 gcoco:()=>pile(C.wht)+P('M34 14Q38 2 56 6Q60 22 48 28Z',C.brn)+L('M20 42L26 38M32 34L36 40M42 44L46 40M28 48L34 47',3),
 mango:()=>P('M8 38Q8 14 34 12Q58 12 56 32Q54 54 30 56Q10 56 8 38Z',C.yel)+P('M34 12Q36 2 52 2Q50 12 38 14Z',C.grn),
 tapleaf:()=>['-60','-25','10','45'].map(a=>`<g transform="translate(32 56) rotate(${a})">${P('M0 0Q-9 -24 0 -48Q9 -24 0 0Z',C.grn)}</g>`).join('')+L('M32 56L32 62',5),
 ginger:()=>P('M6 40Q4 28 16 28Q16 14 28 18Q36 8 42 20Q40 28 34 32Q34 46 20 46Q8 50 6 40Z','#e0b070')+P('M44 34Q58 36 56 48Q52 58 42 58Q32 56 32 46Q34 38 44 34L46 24',C.pink),
 lime:()=>E(26,30,20,20,C.grn)+E(40,40,18,18,C.lime)+L('M40 26L40 54M28 33L52 47M28 47L52 33',3)
};
const ing=i=>svg(64,64,IC[i]());

/* ---------- 음식(140x100) ---------- */
const plate=(f=C.wht)=>E(70,64,64,30,f)+E(70,61,46,19,f,2.5);
const deep=(f,b)=>P('M8 44Q12 92 48 94L92 94Q128 92 132 44Z',b)+E(70,44,62,22,C.wht)+E(70,45,52,16,f);
const lf=P('M10 66L34 36L118 32L132 60L104 90L30 90Z',C.grn)+L('M12 66L130 58',2.5);
const FD={
 lemak:()=>lf+P('M42 62Q44 28 70 28Q96 28 98 62Q70 74 42 62Z',C.wht)+P('M58 34Q70 20 84 34Q84 44 70 44Q58 44 58 34Z',C.red)+E(110,58,13,10,C.wht)+E(110,58,6,5,C.yel,3)+[[28,62],[34,72],[24,74]].map(a=>E(a[0],a[1],6,4,'#e0a050',2.5)).join('')+E(98,78,9,6,C.lime,3)+E(84,82,9,6,C.lime,3),
 roti:()=>plate()+P('M16 58L44 36L92 38L104 58L72 80L28 76Z','#f0b04e')+L('M30 58Q48 44 66 56T96 56M40 70Q56 60 76 70',3.5)+E(112,44,22,12,C.gray)+E(112,42,16,8,C.org),
 satay:()=>plate()+[0,1,2].map(i=>at(0,i*15-2,1,L('M8 72L134 38',5)+L('M8 72L134 38',2,C.cream)+[[44,62],[62,57],[80,52],[98,47]].map(a=>P(`M${a[0]-9} ${a[1]-5}L${a[0]+7} ${a[1]-10}L${a[0]+10} ${a[1]+5}L${a[0]-6} ${a[1]+9}Z`,'#c4621f',3)).join(''))).join('')+E(26,42,20,11,C.wht)+E(26,40,14,7,C.brn),
 lemang:()=>lf+[0,1].map(i=>at(i*8,i*24-6,1,P('M20 40L112 28L114 52L24 62Z',C.lime)+E(113,40,8,12,C.wht)+E(113,40,4,7,C.grn,2)+L('M50 37L52 59M80 33L82 56',3.5))).join(''),
 cendol:()=>P('M22 40Q26 86 52 92L88 92Q114 86 118 40Z',C.sky)+P('M20 42L38 20L58 8L84 8L104 20L120 42Q70 58 20 42Z',C.wht)+P('M50 12L88 10L98 24L88 40L78 26L68 44L60 26L48 32L42 22Z',C.brn)+[[34,40],[52,46],[94,44],[108,38]].map(a=>L(`M${a[0]-6} ${a[1]}q6 -8 12 0`,8)+L(`M${a[0]-6} ${a[1]}q6 -8 12 0`,4,'#3fc96b')).join(''),
 johor:()=>plate(C.sky)+P('M30 60Q28 34 70 32Q112 34 110 60Q70 78 30 60Z',C.yel)+L('M36 56Q50 40 66 54T104 52M44 64Q62 52 82 64',3)+P('M46 44Q56 26 74 30Q98 30 98 46Q86 58 70 52Q56 58 46 44Z',C.org)+R(56,30,8,14,C.lime,3)+R(68,27,8,14,C.wht,3)+R(80,30,8,14,C.lime,3)+E(114,70,10,8,C.lime,3),
 tempoyak:()=>deep(C.yel,C.red)+P('M34 44Q48 30 84 38L102 30L100 46L104 56L86 50Q48 60 34 44Z',C.gray)+`<circle cx="46" cy="43" r="3" fill="${K}"/>`+P('M60 50L74 47L72 54Z',C.red,3)+P('M76 34L90 32L86 40Z',C.grn,3),
 keropok:()=>plate()+[[18,46,-6],[24,58,4],[36,70,-3],[46,38,3]].map(a=>at(a[0],a[1],1,P('M0 0Q2 -8 10 -7L62 -7Q70 -6 70 1Q68 8 60 7L8 7Q0 7 0 0Z','#d98a3a')+L('M16 -2L22 2M34 -2L40 2',3),a[2])).join('')+E(114,42,18,11,C.wht)+E(114,40,12,7,C.red),
 kerabu:()=>plate()+P('M38 60Q40 22 70 22Q100 22 102 60Q70 74 38 60Z',C.blue)+L('M54 42L60 40M70 34L76 36M84 46L90 44M64 54L70 53M50 54L55 55',3,C.sky)+P('M14 58Q24 42 40 50L36 70Q20 72 14 58Z',C.lime)+P('M100 50Q116 40 126 56Q118 72 102 68Z',C.pink)+P('M46 78Q70 66 94 76L104 70L102 86L92 82Q66 92 46 78Z','#d98a3a')+E(108,42,10,8,C.wht,3)+E(108,42,4.5,4,C.org,2.5),
 asam:()=>deep(C.brn,C.blue)+L('M30 44Q42 32 54 44T78 44T104 44',10,K)+L('M30 44Q42 32 54 44T78 44T104 44',5.5,C.wht)+P('M62 34L78 30L82 38L68 42Z',C.pink,3)+P('M84 36Q96 28 102 38Q94 46 84 36Z',C.grn,3)+P('M42 52L58 50L56 58L44 58Z',C.lime,3)+P('M80 50L94 48L92 56Z',C.yel,3),
 rendang:()=>plate(C.yel)+[[44,60,-8],[74,62,6],[96,56,0],[58,46,10],[82,44,-10]].map(a=>at(a[0],a[1],1,P('M-17 2L-12 -10L6 -12L17 -4L14 9L-6 12Z',C.dbrn),a[2])).join('')+P('M64 34Q72 22 86 30Q78 40 64 34Z',C.grn,3)+P('M98 38L112 34L108 42Z',C.red,3),
 peknga:()=>plate(C.sea)+[12,2,-8].map(y=>P(`M24 ${56+y}Q28 ${38+y} 70 ${38+y}Q112 ${38+y} 116 ${56+y}Q112 ${70+y} 70 ${70+y}Q28 ${70+y} 24 ${56+y}Z`,'#f0b04e')).join('')+[[50,44],[72,40],[90,48],[64,54]].map(a=>E(a[0],a[1],5,3,C.brn,0)).join(''),
 pulut:()=>lf+P('M20 62Q22 34 46 34Q70 34 72 62Q46 74 20 62Z',C.wht)+L('M36 48L40 46M48 54L52 52M54 44L58 45M32 58L36 57',3)+[0,1,2,3].map(i=>P(`M${72+i*11} ${72-i*3}Q${70+i*11} ${44-i*3} ${84+i*11} ${36-i*2}Q${94+i*10} ${52-i*2} ${84+i*11} ${72-i*3}Z`,C.yel)).join(''),
 pansuh:()=>lf+P('M10 46L96 26L104 54L18 76Z',C.lime)+E(101,40,12,15,C.cream)+L('M40 39L46 68M66 33L74 62',3.5)+P('M92 44L108 30L124 38L130 56L114 66L98 60Z',C.brn)+P('M112 34Q122 18 134 26Q130 40 112 34Z',C.grn,3)+P('M100 72L118 68L122 80L106 84Z',C.brn),
 hinava:()=>plate(C.yel)+[[46,54,-10],[66,46,8],[88,50,-4],[56,66,6],[80,66,-8]].map(a=>at(a[0],a[1],1,P('M-15 0L-6 -9L14 -7L15 4L-2 9Z','#ffd3c4'),a[2])).join('')+L('M50 42q8 -10 16 0M78 58q8 -8 16 0M62 58q6 -8 12 0',6)+L('M50 42q8 -10 16 0M78 58q8 -8 16 0M62 58q6 -8 12 0',3,C.pink)+E(110,62,13,11,C.lime)+L('M110 52L110 72M101 57L119 67M101 67L119 57',2.5)+P('M70 34L82 30L80 38Z',C.red,3)
};
const food=d=>svg(140,100,FD[d]());

/* ---------- 거리(1280x400). 바닥은 y=330 ---------- */
const palm=(x,y,s=1)=>at(x,y,s,P('M-8 0L-4 -90L2 -170L14 -168L10 -90L12 0Z',C.brn)+[[-150,-190,-70,-250],[-120,-130,-80,-210],[130,-130,90,-215],[160,-200,80,-255],[30,-260,10,-250]].map(q=>P(`M8 -168Q${q[2]} ${q[3]} ${q[0]} ${q[1]}Q${q[2]*.6} ${q[3]+50} 8 -168Z`,C.grn)).join('')+E(0,-160,9,9,C.org)+E(16,-158,9,9,C.org));
const cloud=(x,y,s=1)=>at(x,y,s,P('M0 0L14 -20L44 -26L64 -46L104 -42L124 -20L160 -16L176 0Z',C.wht));
function shopRow(cs,x0=0){let t='';const w=160;cs.forEach((c,i)=>{const x=x0+i*w,h=196+(i%3)*22,y=330-h,c2=[C.wht,C.yel,C.sea,C.pink][(i*3+1)%4]==c?C.wht:[C.wht,C.yel,C.sea,C.pink][(i*3+1)%4];
  t+=R(x,y,w,h,c)+P(`M${x} ${y}L${x+20} ${y-22}L${x+w-20} ${y-22}L${x+w} ${y}Z`,c2)
  +[24,66,108].map(q=>P(`M${x+q} ${y+72}L${x+q} ${y+34}Q${x+q+14} ${y+16} ${x+q+28} ${y+34}L${x+q+28} ${y+72}Z`,K)+R(x+q+3,y+38,10,30,c2,3)+R(x+q+15,y+38,10,30,c2,3)).join('')
  +P(`M${x} ${y+92}L${x+w} ${y+92}L${x+w} ${y+110}L${x} ${y+110}Z`,c2)
  +P(`M${x+8} 330L${x+8} ${y+142}Q${x+80} ${y+100} ${x+152} ${y+142}L${x+152} 330Z`,K)
  +R(x+30,y+140,44,190-(196-h>0?0:0),[C.org,C.yel,C.cream][i%3],3)+R(x+84,y+146,48,34,C.cream,3)});return t}
const stilt=(x,y,s,c,rf)=>at(x,y,s,[20,90,160,230].map(q=>R(q,-50,12,50,C.dbrn)).join('')+R(6,-140,250,92,c)+P('M-20 -138L40 -220L222 -220L282 -138Z',rf)+R(106,-122,46,74,K)+R(30,-116,46,38,C.cream)+R(182,-116,46,38,C.cream)+L('M53 -116L53 -78M205 -116L205 -78',3)+P('M104 -48L96 0L162 0L154 -48Z',C.brn)+L('M100 -32L158 -32M98 -16L160 -16',3));
const paddyF=(c1,c2)=>P('M0 230L1280 214L1280 336L0 336Z',c1)+L('M0 262L1280 240M0 300L1280 276',5)+L('M180 226L90 330M460 222L420 330M760 220L800 330M1050 216L1160 330',5)+[...Array(26)].map((_,i)=>L(`M${20+i*50} ${322-(i%3)*26}l-6 -14m6 14l0 -18m0 18l6 -14`,4,c2)).join('');
const hill=(d,f)=>P(d,f);
const tower=(x,s)=>at(x,330,s,P('M-34 0L-34 -150L-28 -152L-28 -210L-20 -212L-20 -250L-11 -252L-11 -276L-3 -292L0 -340L3 -292L11 -276L11 -252L20 -250L20 -212L28 -210L28 -152L34 -150L34 0Z',C.gray)+[-30,-60,-90,-120,-150,-180,-210].map(y=>L(`M${y<-150?-26:-32} ${y}L${y<-150?26:32} ${y}`,3)).join(''));
const boat=(x,y,s,c)=>at(x,y,s,P('M-90 -20L-120 -54L-60 -30L60 -30L124 -62L92 -8Q0 14 -90 -20Z',c)+P('M-30 -30L-30 -74L36 -74L36 -30Z',C.wht)+R(-18,-64,18,16,C.sky,3)+R(10,-64,18,16,C.sky,3)+L('M-104 -40L104 -36',4,C.yel));
const SC={
 city:()=>R(-9,-9,1300,360,C.org)+E(1010,120,64,64,C.yel)+[[30,150],[120,210],[230,130],[1000,170],[1100,230],[1200,150],[820,190]].map(([x,h],i)=>R(x,330-h,88,h,[C.pur,C.pink,C.blue][i%3])+[0,1,2,3].map(r=>L(`M${x+14} ${350-h+r*28}L${x+74} ${350-h+r*28}`,8,C.yel)).join('')).join('')+tower(560,.98)+tower(680,.98)+R(594,180,52,14,C.gray)+P('M594 194L620 230L646 194Z',C.gray)+palm(400,334,.8)+palm(930,334,.7),
 city2:()=>R(-9,-9,1300,360,C.sky)+cloud(120,110)+cloud(860,90,1.2)+[[20,190],[130,120],[1060,210],[1170,130]].map(([x,h],i)=>R(x,330-h,96,h,[C.pink,C.yel,C.pur][i%3])+[0,1,2].map(r=>L(`M${x+16} ${352-h+r*30}L${x+80} ${352-h+r*30}`,8,C.wht)).join('')).join('')+at(640,330,1,R(-230,-130,460,130,C.wht)+R(-60,-170,120,170,C.wht)+P('M-60 -170Q0 -240 60 -170Z',C.blue)+R(-10,-262,20,40,C.yel)+[-200,-150,-100,84,134,184].map(x=>P(`M${x} 0L${x} -70Q${x+16} -96 ${x+32} -70L${x+32} 0Z`,C.blue)).join('')+P('M-26 0L-26 -86Q0 -120 26 -86L26 0Z',K)+R(-230,-150,40,150,C.wht)+R(190,-150,40,150,C.wht)+P('M-230 -150Q-210 -186 -190 -150Z',C.blue)+P('M190 -150Q210 -186 230 -150Z',C.blue))+palm(330,334,.8)+palm(960,334,.8),
 shop:()=>R(-9,-9,1300,360,C.sky)+cloud(180,70)+cloud(900,60)+shopRow([C.yel,C.sea,C.pink,C.wht,C.org,C.lime,C.yel,C.pur]),
 shop2:()=>R(-9,-9,1300,360,C.yel)+E(640,84,54,54,C.org)+shopRow([C.red,C.wht,C.red,C.pink,C.red,C.org,C.red,C.wht]),
 shop3:()=>R(-9,-9,1300,360,C.pink)+cloud(120,70)+cloud(980,80)+shopRow([C.sea,C.blue,C.wht,C.sky,C.lime,C.wht,C.sea,C.yel]),
 kampung:()=>R(-9,-9,1300,360,C.sky)+cloud(700,90,1.2)+hill('M-10 250L180 150L420 220L700 130L980 210L1300 140L1300 340L-10 340Z',C.lime)+stilt(140,332,1,C.brn,C.red)+stilt(820,332,1,C.org,C.pur)+palm(90,334,.95)+palm(560,334,1.1)+palm(1200,334,1),
 kampung2:()=>R(-9,-9,1300,360,C.org)+E(300,130,70,70,C.yel)+hill('M-10 270L300 220L640 260L1000 210L1300 250L1300 340L-10 340Z',C.grn)+stilt(520,332,1.1,C.sea,C.pink)+palm(140,334,1.1)+palm(420,334,.9)+palm(960,334,1.15)+palm(1160,334,.85)+at(330,150,1,P('M0 -56L44 0L0 40L-44 0Z',C.pink)+P('M0 -56L16 0L0 40L-16 0Z',C.wht)+P('M-34 58Q0 20 34 58Q0 44 -34 58Z',C.yel)+L('M0 40L0 58M-200 180Q-80 60 0 0',2.5)),
 kampung3:()=>R(-9,-9,1300,360,C.yel)+hill('M-10 260L120 90L220 110L300 60L420 180L620 230L860 120L960 60L1080 110L1180 90L1300 200L1300 340L-10 340Z',C.sea)+hill('M-10 300L400 250L800 290L1300 240L1300 340L-10 340Z',C.grn)+stilt(480,332,1.05,C.wht,C.brn)+palm(240,334,.9)+palm(980,334,1.05),
 paddy:()=>R(-9,-9,1300,360,C.sky)+cloud(160,80,1.1)+cloud(860,110)+hill('M560 230L760 90L840 60L920 100L1180 230Z',C.blue)+paddyF(C.lime,C.grn)+stilt(90,250,.55,C.org,C.red)+palm(300,250,.55)+palm(1190,300,.9),
 paddy2:()=>R(-9,-9,1300,360,C.pink)+E(980,140,66,66,C.yel)+hill('M-10 232L80 130L160 150L230 90L330 232Z',C.pur)+paddyF(C.yel,C.org)+stilt(560,262,.6,C.sea,C.grn)+palm(470,262,.55)+palm(1120,310,.95),
 beach:()=>R(-9,-9,1300,360,C.yel)+E(620,150,80,80,C.org)+R(-9,190,1300,90,C.sea)+L('M60 220L160 220M320 244L440 244M560 214L660 214M820 250L920 250M1060 222L1180 222',5,C.wht)+boat(330,226,.9,C.pink)+boat(900,214,.7,C.blue)+P('M-10 270Q300 250 640 276T1300 262L1300 340L-10 340Z',C.cream)+palm(120,336,1.15)+palm(1130,336,1.2)+palm(1220,336,.9),
 river:()=>R(-9,-9,1300,360,C.lime)+hill('M-10 200L60 120L130 170L220 90L320 160L420 100L520 170L640 110L760 170L880 90L980 160L1090 100L1190 160L1300 110L1300 260L-10 260Z',C.grn)+R(-9,244,1300,100,C.sea)+L('M40 280L160 280M300 304L420 304M700 276L820 276M1010 300L1130 300',5,C.wht)+boat(720,286,.9,C.yel)+stilt(120,320,.95,C.brn,C.org)+palm(1090,326,1.1)+palm(70,332,.9),
 river2:()=>R(-9,-9,1300,360,C.org)+hill('M-10 190L100 100L210 160L340 70L470 160L620 100L780 170L920 80L1060 160L1190 90L1300 150L1300 340L-10 340Z',C.grn)+at(150,332,1,[...Array(13)].map((_,i)=>R(i*80,-56,12,56,C.dbrn)).join('')+R(-6,-134,990,80,C.brn)+P('M-30 -132L20 -204L956 -204L1008 -132Z',C.yel)+[...Array(8)].map((_,i)=>R(30+i*120,-118,40,64,K)+R(84+i*120,-112,34,28,C.cream,3)).join('')+P('M460 -54L448 0L524 0L512 -54Z',C.dbrn))+palm(70,334,1),
 mount:()=>R(-9,-9,1300,360,C.sky)+hill('M180 340L380 170L470 110L520 60L548 76L580 34L612 70L650 26L690 62L724 44L760 100L860 150L1100 340Z',C.pur)+cloud(300,190,1.1)+cloud(800,170,1.3)+hill('M-10 270L200 210L460 270L760 230L1020 260L1300 200L1300 340L-10 340Z',C.grn)+stilt(130,332,.85,C.yel,C.red)+palm(1010,334,1)+palm(1170,334,.85)
};
const scene=k=>`<svg viewBox="0 0 1280 400" class="scene" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${SC[k]()}${R(-9,330,1300,80,'#5a5470')}${L('M40 366L160 366M280 366L400 366M520 366L640 366M760 366L880 366M1000 366L1120 366',7,C.wht)}</svg>`;

/* ---------- 작은 표시 ---------- */
const IK={
 star:P('M24 3L30 17L45 18L33 28L37 43L24 35L11 43L15 28L3 18L18 17Z',C.yel,3.5),
 heart:P('M24 43L5 24Q1 8 14 7Q21 7 24 15Q27 7 34 7Q47 8 43 24Z',C.pink,3.5),
 heart0:P('M24 43L5 24Q1 8 14 7Q21 7 24 15Q27 7 34 7Q47 8 43 24Z','#4a4460',3.5),
 pin:P('M24 46L10 24Q6 4 24 3Q42 4 38 24Z',C.pink,3.5)+E(24,18,6,6,C.wht,3),
 fire:P('M24 45Q6 42 9 25Q12 16 19 13Q18 6 24 2Q28 10 34 15Q42 24 38 33Q34 44 24 45Z',C.org,3.5)+P('M24 43Q15 40 18 30L24 20Q34 30 30 38Q28 43 24 43Z',C.yel,3),
 bus:P('M4 34L4 12L12 6L42 6L45 20L45 34Z',C.pink,3.5)+R(9,12,10,9,C.wht,3)+R(23,12,10,9,C.wht,3)+E(14,36,5,5,C.wht,3)+E(35,36,5,5,C.wht,3),
 plane:P('M3 28L18 24L12 8L18 7L30 21L42 18Q47 19 44 24L30 29L22 42L16 42L19 31L7 33Z',C.yel,3.5),
 snd:P('M5 18L14 18L26 7L26 41L14 30L5 30Z',C.wht,3.5)+L('M33 16Q39 24 33 32M39 10Q48 24 39 38',4,C.wht),
 mute:P('M5 18L14 18L26 7L26 41L14 30L5 30Z',C.wht,3.5)+L('M33 17L45 31M45 17L33 31',4,C.wht),
 spicy:IC.chili(),lock:R(9,21,30,23,C.yel,3.5)+L('M15 21L15 14Q24 2 33 14L33 21',5)
};
const ic=(k,c='ic')=>svg(k=='spicy'?64:48,k=='spicy'?64:48,IK[k],c);
const van=(f=C.pink)=>P('M6 96L6 30L20 16L128 16L150 52L172 60L176 96Z',f)+R(22,34,74,34,C.cream)+P('M14 34L104 34L112 48L8 48Z',C.yel)+L('M34 34L30 48M56 34L55 48M78 34L82 48',3)+P('M112 28L126 28L140 52L112 52Z',C.sky)+E(44,96,17,17,C.gray)+E(140,96,17,17,C.gray)+E(44,96,6,6,C.wht,3)+E(140,96,6,6,C.wht,3)+R(10,74,60,8,C.wht,3);
if(typeof module!='undefined')module.exports={};
