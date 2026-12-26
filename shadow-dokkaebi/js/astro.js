// 하늘 계산: 날짜(1월 1일부터 며칠째), 달의 나이(0=삭, 약 14.8=보름), 시각(해가 정남이면 12)으로 해·달·별의 방향을 구한다.
export const D2R=Math.PI/180, EPS=23.44*D2R, MONTH=29.53;
export const mod=(a,n)=>((a%n)+n)%n;
export const sunLon=doy=>mod((doy-80)*360/365.25,360);
export const moonLon=(doy,age)=>mod(sunLon(doy)+age/MONTH*360,360);
export function eclToEq(lon,lat=0){const l=lon*D2R,b=lat*D2R,x=Math.cos(b)*Math.cos(l),y=Math.cos(b)*Math.sin(l),z=Math.sin(b);
  const Y=y*Math.cos(EPS)-z*Math.sin(EPS),Z=y*Math.sin(EPS)+z*Math.cos(EPS);return{ra:mod(Math.atan2(Y,x)/D2R,360),dec:Math.asin(Z)/D2R}}
// 별의 시각(도). 해의 적경을 써서 12시에 해가 꼭 정남에 오게 한다.
export const sidereal=(doy,hour)=>mod(eclToEq(sunLon(doy)).ra+(hour-12)*15,360);
// 화면 좌표: +x 서쪽, +y 위, +z 북쪽 (남쪽을 바라보고 서므로 왼쪽이 동쪽)
export function toWorld(ra,dec,lst,lat){const H=(lst-ra)*D2R,d=dec*D2R,p=lat*D2R;
  return[Math.cos(d)*Math.sin(H),Math.sin(p)*Math.sin(d)+Math.cos(p)*Math.cos(d)*Math.cos(H),Math.cos(p)*Math.sin(d)-Math.sin(p)*Math.cos(d)*Math.cos(H)]}
export const alt=v=>Math.asin(Math.max(-1,Math.min(1,v[1])))/D2R;
// 남쪽이 0, 동쪽이 -90, 서쪽이 +90
export const az=v=>Math.atan2(v[0],-v[2])/D2R;
export function sky(s,lat=35.4){const lst=sidereal(s.doy,s.hour),S=eclToEq(sunLon(s.doy)),M=eclToEq(moonLon(s.doy,s.age));
  const sun=toWorld(S.ra,S.dec,lst,lat),moon=toWorld(M.ra,M.dec,lst,lat);
  return{lst,lat,sun,moon,sunAlt:alt(sun),moonAlt:alt(moon),sunAz:az(sun),moonAz:az(moon),illum:(1-Math.cos(s.age/MONTH*2*Math.PI))/2}}
export const STARS={ // 문에 새긴 별자리의 가운데 자리
  Ori:{name:'오리온자리',season:'겨울',ra:83,dec:0},Leo:{name:'사자자리',season:'봄',ra:160,dec:17},
  Aql:{name:'독수리자리',season:'여름',ra:297,dec:8},Peg:{name:'페가수스자리',season:'가을',ra:350,dec:22}};
export function moonName(age){const d=mod(age,MONTH);
  if(d<1.2||d>28.3)return'달이 안 보이는 날';if(d<5.5)return'초승달';if(d<9.6)return'상현달';if(d<13.2)return'차오르는 달';if(d<16.4)return'보름달';if(d<20.2)return'기우는 달';if(d<24.2)return'하현달';return'그믐달'}
const ML=[31,28,31,30,31,30,31,31,30,31,30,31];
export function dateName(doy){let d=mod(doy,365)+1,m=0;while(d>ML[m]){d-=ML[m];m++}return`${m+1}월 ${d<=10?'초':d<=20?'중순':'말'}`}
export function hourName(h){h=mod(h,24);let H=Math.floor(h),M=Math.floor((h-H)*6+1e-6)*10;const n=H<1?'밤':H<6?'새벽':H<11?'아침':H<13?'낮':H<18?'오후':H<21?'저녁':'밤';const k=H%12===0?12:H%12;return`${n} ${k}시${M?` ${M}분`:''}`}
export const seasonName=doy=>{const m=mod(doy,365);return m<59||m>=334?'겨울':m<151?'봄':m<243?'여름':'가을'};
