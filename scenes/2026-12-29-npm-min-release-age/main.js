// «Одна строка в .npmrc»: плоский формат «код». Сквозной приём: шкала возраста версии внизу кадра.
const c=document.getElementById('o'),x=c.getContext('2d');await Promise.all(['900 50px Sofia','500 50px JB','700 50px JB'].map(f=>document.fonts.load(f,'Aя→−')));
const W=1080,H=1920,OR='#FF6A1A',INK='#12161F',CR='#FFEBDA',RED='#FF3B30',GR='#1FA463',MINT='#7DF0B0',DUR=18;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),p=(t,a,b)=>cl((t-a)/(b-a)),lerp=(a,b,k)=>a+(b-a)*k;
const out=k=>1-Math.pow(1-k,4),io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,back=k=>1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);
const D=s=>`900 ${s}px Sofia`,M=(s,w=500)=>`${w} ${s}px JB`;
function rr(a,b,w,h,r,f){x.beginPath();x.roundRect(a,b,Math.max(0,w),Math.max(0,h),r);x.fillStyle=f;x.fill()}
function tx(s,a,b,font,f,al='left'){x.font=font;x.fillStyle=f;x.textAlign=al;x.fillText(s,a,b)}
// заголовок: две строки, выезжают из-под маски
function head(L,t,a,f,f2,still){const Z=L.map(s=>{x.font=D(290);return Math.min(290,290*920/x.measureText(s).width)});L.forEach((s,i)=>{const z=Z[i],y=i?645:645-Z[1]*.98,k=still?1:out(p(t,a+i*.1,a+.4+i*.1));if(k<=0)return;
 x.save();x.beginPath();x.rect(0,y-250,W,300);x.clip();tx(s,80,y+(1-k)*300,D(z),i&&f2?f2:f);x.restore()})}
const TY=715;
function win(title,h,k=1,dy=0){x.save();x.translate(0,dy);x.globalAlpha=k;rr(60,TY,960,h,22,'#1B2130');x.strokeStyle='#39435A';x.lineWidth=3;x.stroke();tx(title,100,TY+54,M(30),'#A9B5CE');x.fillStyle='#39435A';x.fillRect(60,TY+78,960,3);x.restore()}
function type(s,a,b,t,cps,start,size,f,w=700){const n=Math.floor(start+Math.max(0,t)*cps),q=s.slice(0,Math.min(s.length,n));tx(q,a,b,M(size,w),f);if(n<s.length||Math.floor(t*3)%2===0){x.fillStyle=OR;x.fillRect(a+x.measureText(q).width+6,b-size*.78,size*.5,size*.95)}}
// шкала возраста: y0 верх, range часов на 900px
const RY=1290;const px=(h,r)=>90+h/r*900;
function ruler(r,step,lab,fg,zone,t){ // zone:[ширина ч, цвет]
 if(zone){x.fillStyle=zone[1];x.fillRect(0,RY,px(zone[0],r),H-RY);x.save();x.beginPath();x.rect(0,RY,px(zone[0],r),H-RY);x.clip();x.strokeStyle='rgba(18,22,31,.16)';x.lineWidth=16;for(let i=-20;i<40;i++){const o=i*60+(t*40)%60;x.beginPath();x.moveTo(o,H);x.lineTo(o+630,RY);x.stroke()}x.restore()}
 x.fillStyle=fg;x.fillRect(0,RY-4,W,8);
 for(let h=0;h<=r+.01;h+=step){const X=px(h,r);x.fillStyle=fg;x.fillRect(X-3,RY,6,34);const s=lab(h);if(s)tx(s,X,RY+76,M(36,700),fg,'center')}}
function dot(X,t,a,f,label,sub,fg,up=0){const k=p(t,a,a+.28);if(k<=0)return;const y=RY-(1-back(k))*160;x.fillStyle=f;x.beginPath();x.arc(X,y,24,0,7);x.fill();x.lineWidth=6;x.strokeStyle=fg;x.stroke();
 if(label){x.globalAlpha=k;tx(label,X,RY-52-up,M(36,700),fg,'center');if(sub)tx(sub,X,RY-96-up,M(30,700),fg,'center');x.globalAlpha=1}}
const cap=(s,f)=>tx(s,80,1440,M(40,700),f);
function s1(t){x.fillStyle=OR;x.fillRect(0,0,W,H);
 if(t<1.95)head(['ПАКЕТУ','11 ЧАСОВ'],t,0,INK,CR,true);else head(['А ТЫ УЖЕ','ПОСТАВИЛ'],t,1.95,INK,CR);
 win('терминал',430);type('$ npm i ai',100,TY+168,t,13,3,62,CR);
 if(t>.85)tx('added 31 packages, and audited 32',100,TY+250,M(42),'#A9B5CE');
 if(t>1.15){const k=out(p(t,1.15,1.4));x.globalAlpha=k;rr(92,TY+292,lerp(0,560,k),100,16,OR);tx('ai@7.1.22',120,TY+362,M(62,700),INK);x.globalAlpha=1;if(k>.9)tx('latest',690,TY+360,M(42),'#A9B5CE')}
 ruler(18,3,h=>h%6?'':h?h+' ч':'0',INK,[lerp(0,11.45,io(p(t,0,1.4))),'#FFA06B'],t);
 dot(px(11.45,18),t,1.4,CR,'','',INK);
 cap('часов с публикации на npm',INK);
 if(t>.5)tx('пакет ai взят для примера',80,1490,M(34),INK);if(t>2.5){const k=out(p(t,2.5,2.8));x.save();x.translate(px(11.45,18),RY+330);x.rotate(-.05);x.scale(k,k);rr(-330,-62,660,124,18,INK);tx('кто его проверил?',0,18,M(50,700),CR,'center');x.restore()}}
function s2(t){x.fillStyle=INK;x.fillRect(0,0,W,H);head(['ТРОЯН ЖИЛ','3 ЧАСА'],t,3.2,CR,RED);
 const k=out(p(t,3.3,3.6));win('axios, 31 марта 2026, UTC',430,k,(1-k)*80);
 if(t>3.5){tx('00:21',100,TY+175,M(62,700),RED);tx('axios@1.14.1',330,TY+158,M(44,700),CR);tx('вышла с трояном',330,TY+208,M(42),'#A9B5CE')}
 if(t>5.0){tx('03:25',100,TY+325,M(62,700),MINT);tx('версию удалили',330,TY+308,M(44,700),CR);tx('через 3 часа 4 минуты',330,TY+358,M(42),'#A9B5CE')}
 const g=lerp(0,3.07,io(p(t,3.8,5.1)));ruler(9,1,h=>h%3?'':h?h+' ч':'0',CR,[g,RED],t);
 if(t>3.8){x.fillStyle=CR;x.fillRect(px(g,9)-5,RY-70,10,70);const m=Math.round(21+g*60);tx(String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'),px(g,9)+24,RY-28,M(48,700),CR)}
 x.globalAlpha=p(t,5.4,5.6);tx('опасны первые часы',500,1440,M(44,700),CR);x.globalAlpha=1}
const V=[['7.1.22',11.45],['7.1.21',61.4],['7.1.20',135.5],['7.1.19',138],['7.1.18',165.9],['7.1.17',185.3]];
const days=h=>h%24?'':h/24+'';
function s34(t){x.fillStyle=CR;x.fillRect(0,0,W,H);
 const hit=p(t,8.05,8.2),sh=t>8.2&&t<8.5?Math.sin(t*95)*14*(1-p(t,8.2,8.5)):0;x.save();x.translate(sh,0);
 const zc=[lerp(0,168,out(p(t,7.1,8.0))),'#FFB58C'];
 if(t<9.2){head(['ОДНА СТРОКА','В .npmrc'],t,6.2,INK,OR);const k=out(p(t,6.25,6.55));win('.npmrc',300,k,(1-k)*80);if(t>6.55)type('min-release-age=7',95,TY+205,t-6.55,14,0,82,MINT);
  if(t>8.2){tx('не ставить версии младше 7 дней',80,TY+375,M(46,700),INK)}}
 else{head(['ТА ЖЕ КОМАНДА','ДРУГОЙ ОТВЕТ'],t,9.08,INK,OR);win('терминал',430);type('$ npm i ai',100,TY+168,t-9.3,18,0,62,CR);
  const i=Math.floor((t-9.95)/.36);if(i>=0&&i<5){const v=V[i];tx('ai@'+v[0],100,TY+290,M(62,700),'#FF8A80');x.font=M(62,700);const w=x.measureText('ai@'+v[0]).width;x.fillStyle=RED;x.fillRect(92,TY+264,(w+16)*out(p(t,9.95+i*.36,9.95+i*.36+.16)),9);tx('слишком свежая',100,TY+360,M(42),'#A9B5CE')}
  if(i>=5){const k=out(p(t,11.75,12));rr(92,TY+232,lerp(0,560,k),100,16,MINT);tx('ai@7.1.17',120,TY+302,M(62,700),INK);tx('7 дней и 17 часов: можно',100,TY+390,M(42),CR)}}
 ruler(216,24,days,INK,zc,t);
 if(hit>0){x.fillStyle=INK;const y=lerp(-900,RY-40,hit*hit);x.fillRect(px(168,216)-9,y,18,H)}
 if(t>9.2)V.forEach((v,i)=>{const a=9.95+i*.36,ok=i===5;dot(px(v[1],216),t,a,ok?GR:RED,'','',INK);});
 if(t>11.35&&t<11.75){tx('7.1.18: не хватило 2 часов',990,RY-52,M(38,700),INK,'right')}
 if(t>11.75){x.fillStyle=GR;x.globalAlpha=p(t,11.75,12);x.fillRect(px(168,216)+9,RY+4,W,H);x.globalAlpha=1;ruler(216,24,days,INK,null,t);dot(px(185.3,216),t,11.7,CR,'','',INK)}
 cap('дней с публикации',INK);x.restore()}
function s5(t){x.fillStyle=INK;x.fillRect(0,0,W,H);x.save();x.beginPath();x.rect(0,1520,W,H);x.clip();x.fillStyle=OR;x.fillRect(0,1520,W*io(p(t,13.2,14.6)),H);x.strokeStyle=INK;x.lineWidth=34;for(let i=-12;i<24;i++){const o=i*100+(t*70)%100;x.beginPath();x.moveTo(o,H);x.lineTo(o+400,1520);x.stroke()}x.restore();head(['НО СТАРЫЙ npm','ЕЁ НЕ ВИДИТ'],t,12.9,CR,OR);
 win('терминал',330);type('$ npm -v',100,TY+168,t-13.0,24,0,62,CR);if(t>13.45)tx('10.9.9',100,TY+265,M(62,700),RED);if(t>13.6)tx('ни ошибки, ни защиты',390,TY+262,M(42),'#A9B5CE');
 const k=out(p(t,14.1,14.4));if(k>0){x.save();x.translate((1-k)*900,0);rr(60,1085,960,205,22,MINT);tx('нужен npm 11.10+',100,1168,M(62,700),INK);tx('npm i -g npm@latest',100,1245,M(48,500),INK);x.restore()}
 const q=out(p(t,14.9,15.2));if(q>0){x.save();x.translate(0,(1-q)*60);x.globalAlpha=q;tx('На npm ci не влияет: он ставит',80,1378,M(42,700),CR);tx('ровно то, что в lockfile',80,1434,M(42,700),CR);x.restore()}}
function s6(t){x.fillStyle=OR;x.fillRect(0,0,W,H);head(['СТАВИШЬ latest','СРАЗУ?'],t,15.9,INK,CR);
 const k=out(p(t,16.1,16.4));win('.npmrc',300,k,(1-k)*80);if(k>.5)tx('min-release-age=7',95,TY+205,M(82,700),MINT);
 const q=out(p(t,16.6,16.9));x.globalAlpha=q;tx('Сохрани, чтобы добавить',80,1160+(1-q)*40,D(104),INK);x.globalAlpha=out(p(t,16.9,17.2));tx('@devbykabir',80,1245,M(50,700),INK);x.globalAlpha=1;
 ruler(216,24,days,INK,[lerp(0,168,io(p(t,16.2,17.6))),'#FFA06B'],t);cap('пусть свежее полежит 7 дней',INK)}
const SC=[[0,s1],[3.2,s2],[6.2,s34],[12.9,s5],[15.9,s6]];
function draw(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.textBaseline='alphabetic';let i=SC.length-1;while(t<SC[i][0])i--;const k=out(p(t,SC[i][0],SC[i][0]+.3));
 if(i&&k<1){SC[i-1][1](SC[i][0]-.001);x.save();x.beginPath();x.rect(0,H*(1-k),W,H);x.clip();SC[i][1](t);x.restore()}else SC[i][1](t)}
x.lang='ru';window.draw=draw;window.DUR=DUR;window.ready=1;
