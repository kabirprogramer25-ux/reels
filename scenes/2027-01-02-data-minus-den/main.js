// «Минус день»: формат «код». Сквозной приём: граница суток. Слева ночь и 4 января (Нью-Йорк), справа утро и 5 января (Душанбе).
// Граница едет по кадру, заголовки перекрашиваются на ней, листы отрывного календаря отрываются и возвращаются.
const c=document.getElementById('o'),x=c.getContext('2d');await Promise.all(['900 50px Sofia','500 50px JB','700 50px JB'].map(f=>document.fonts.load(f,'Aя→−')));
const W=1080,H=1920,NI='#1A1240',DA='#FFD02E',INK='#150F2E',CR='#FFF6E0',OR='#FF6A1A',RED='#E3212F',GR='#1E9E62',DUR=17.4;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),p=(t,a,b)=>cl((t-a)/(b-a)),lerp=(a,b,k)=>a+(b-a)*k;
const out=k=>1-Math.pow(1-k,4),io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,back=k=>1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);
const D=s=>`900 ${s}px Sofia`,M=(s,w=700)=>`${w} ${s}px JB`,rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
function rr(a,b,w,h,r,f){x.beginPath();x.roundRect(a,b,Math.max(0,w),Math.max(0,h),r);x.fillStyle=f;x.fill()}
function tx(s,a,b,font,f,al='left'){x.font=font;x.fillStyle=f;x.textAlign=al;x.fillText(s,a,b)}
const fit=(s,max,w)=>{x.font=D(max);return Math.min(max,max*w/x.measureText(s).width)};
// граница суток: x в координатах кадра
const key=(t,K)=>{let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1];return b?lerp(a[1],b[1],io(p(t,b[0]-(b[2]||.5),b[0]))):a[1]};
const EDGE=[[0,540],[2.75,1300,.45],[3.3,-200,.45],[5.0,-200],[5.45,1300,.45],[7.05,540,.5],[10.55,540],[11.5,-240,.7],[99,-240]];
let ED=540;
function side(l,f){x.save();x.beginPath();const e=ED;if(l){x.moveTo(-10,-10);x.lineTo(e+46,-10);x.lineTo(e-46,H+10);x.lineTo(-10,H+10)}else{x.moveTo(e+46,-10);x.lineTo(W+10,-10);x.lineTo(W+10,H+10);x.lineTo(e-46,H+10)}x.closePath();x.clip();f(l);x.restore()}
const two=f=>{side(true,f);side(false,f)};
function bg(t){two(l=>{x.fillStyle=l?NI:DA;x.fillRect(0,0,W,H);
 if(l){for(let i=0;i<70;i++){const X=(rnd(i)*1200-t*(6+10*rnd(i+5)))%1200,Y=rnd(i+40)*1900;x.globalAlpha=.25+.6*Math.abs(Math.sin(t*2+i));x.fillStyle=CR;const s=3+5*rnd(i+80);x.fillRect((X+1200)%1200-50,Y,s,s)}x.globalAlpha=1}
 else{x.save();x.translate(900,1760);x.rotate(t*.12);x.fillStyle='#FFBE00';for(let i=0;i<18;i++){x.rotate(Math.PI/9);x.beginPath();x.moveTo(0,0);x.lineTo(-110,-2300);x.lineTo(110,-2300);x.fill()}x.restore()}});
 x.save();x.strokeStyle=OR;x.lineWidth=12;x.beginPath();x.moveTo(ED+46,-10);x.lineTo(ED-46,H+10);x.stroke();x.restore()}
function head(L,t,a,y0=180,z0=230,acc=-1){two(l=>{let y=y0;L.forEach((s,i)=>{const z=fit(s,z0,940),k=a<0?1:out(p(t,a+i*.1,a+.3+i*.1));y+=z*.8;if(k>0){x.save();x.beginPath();x.rect(0,y-z*.84,W,z*1.08);x.clip();tx(s,70,y+(1-k)*z,D(z),i===acc?(l?'#FF8A45':RED):(l?CR:INK));x.restore()}y+=z*.16})})}
// лист отрывного календаря
function leaf(n,w){const h=w*1.12;rr(-w/2,-h/2,w,h,16,'#FFFFFF');x.fillStyle=n===4?RED:INK;x.beginPath();x.roundRect(-w/2,-h/2,w,h*.19,[16,16,0,0]);x.fill();
 tx('ЯНВАРЬ 2027',0,-h/2+h*.135,D(w*.13),'#FFFFFF','center');tx(String(n),0,h*.315,D(w*.84),n===4?RED:INK,'center');tx(n===4?'понедельник':'вторник',0,h*.435,M(w*.066),n===4?RED:INK,'center')}
// n: что видно снизу, top: лист сверху, f: 0..1 насколько сорван
function cal(X,Y,w,n,top,f,rot=0,lab,sub){const h=w*1.12;x.save();x.translate(X,Y);x.rotate(rot);
 x.fillStyle='rgba(10,5,30,.28)';x.beginPath();x.roundRect(-w/2+14,-h/2+20,w,h,16);x.fill();
 for(let i=3;i>0;i--){x.save();x.translate(i*4,i*6);rr(-w/2,-h/2,w,h,16,i%2?'#E9DFC8':'#F7EFDB');x.restore()}
 leaf(n,w);
 if(top&&f<1){x.save();x.translate(f*260*(top===4?-1:1),f*f*1500-f*260);x.rotate(f*1.1*(top===4?-1:1));x.scale(1,1-.25*Math.sin(f*Math.PI));leaf(top,w);x.restore()}
 for(const s of[-1,1]){x.fillStyle='#9A93B5';x.beginPath();x.roundRect(s*w*.27-8,-h/2-22,16,46,8);x.fill()}
 x.restore();
 if(lab){x.font=M(40);const q=x.measureText(lab).width+52;rr(X-q/2,Y+h/2+38,q,70,14,INK);tx(lab,X,Y+h/2+87,M(40),CR,'center')}
 if(sub)tx(sub,X,Y+h/2+160,M(36),X<ED?CR:INK,'center')}
function sub(s,t,a,b){if(t<a||t>b)return;const k=t<.2?1:out(p(t,a,a+.16));x.font=M(38);const w=x.measureText(s).width+56;x.globalAlpha=k;rr(540-w/2,1428,w,74,14,CR);x.lineWidth=5;x.strokeStyle=INK;x.beginPath();x.roundRect(540-w/2,1428,w,74,14);x.stroke();tx(s,540,1478,M(38),INK,'center');x.globalAlpha=1}
const SUB=window.SUBS=[['У тебя 5 января. А у клиента 4-е!',0,2.66],['Код тот же. Меняем часовой пояс',2.72,5.4],['Дату без времени JS читает',5.5,7.1],['как полночь по Гринвичу (UTC)',7.1,8.75],['А в Нью-Йорке ещё вчера!',8.88,10.98],['Показывай дату тоже по UTC',11.02,14.38],['Запусти свой код с другим поясом',14.42,17.4]];
const K='#FF9F6B',S='#FFFFFF',V='#FFD02E',ST='#7FE0B4',F='#9DB4FF';
const A1=[[['const',K],[' d = ',S],['new Date',F],['(',S],["'2027-01-05'",ST],[')',S]],[['console.',S],['log',F],['(',S]],[['  d.',S],['toLocaleDateString',F],['(',S],["'ru-RU'",ST],[')',S]],[[')',S]]];
const A2=[A1[0],A1[1],[['  d.',S],['toLocaleDateString',F],['(',S],["'ru-RU'",ST],[', {',S]],[['    timeZone: ',V],["'UTC'",ST]],[['  })',S]],[[')',S]]];
function win(y,h,title,bord){rr(40,y,1000,h,24,'#0D0924');x.lineWidth=4;x.strokeStyle=bord||'#4B3F86';x.beginPath();x.roundRect(40,y,1000,h,24);x.stroke();tx(title,80,y+50,M(28,500),'#A79FD0');for(let i=0;i<3;i++){x.fillStyle=[RED,'#F2B53C',GR][i];x.beginPath();x.arc(1000-i*36,y+40,10,0,7);x.fill()}}
function lines(L,y,n,z=44,lh=58,hi=-1,hk=0){L.forEach((l,i)=>{let X=80;const yy=y+i*lh;if(i===hi&&hk>0){x.fillStyle='rgba(255,208,46,.2)';x.fillRect(56,yy-44,968*hk,lh+2);x.fillStyle=V;x.fillRect(56,yy-44,8,lh+2)}for(const[s,f]of l){if(n<=0)return;const q=s.slice(0,Math.ceil(n));tx(q,X,yy,M(z),f);x.font=M(z);X+=x.measureText(q).width;n-=s.length}})}
// строка терминала: команда печатается, потом ответ
function term(y,t,a,zone,res,ok){if(t<a)return;const cmd=`$ TZ=${zone} node `+(ok===2?'fix.js':'date.js'),n=Math.floor((t-a)*75);tx(cmd.slice(0,n),80,y,M(38),CR);const e=a+cmd.length/75+.12;if(t>e){const k=back(p(t,e,e+.22));x.save();x.translate(80,y+74);x.scale(k,k);tx(res,0,0,D(84),ok?'#5BE39B':'#FF5A64');x.restore()}else if(n<cmd.length){x.font=M(38);x.fillStyle=OR;x.fillRect(80+x.measureText(cmd.slice(0,n)).width+4,y-32,20,40)}}
const SHK=(t,a)=>t>a&&t<a+.35?Math.sin(t*95)*13*(1-p(t,a,a+.35)):0;
function s1(t){head(['ОДИН КОД,','ДВЕ ДАТЫ'],t,-1,180,290);
 const s=SHK(t,.62),w=420;
 const z=1+.035*Math.sin(t*3.4);
 cal(282+s,965,w*z,4,0,0,-.035+.01*Math.sin(t*3),'Нью-Йорк');
 cal(805,965,w*(1+.035*Math.sin(t*3.4+2)),5,0,0,.03+.01*Math.sin(t*3+1),'Душанбе');
 if(t>1.25){const k=back(p(t,1.25,1.5));x.save();x.translate(282,1392);x.scale(k,k);tx('у клиента',0,0,D(76),CR,'center');x.restore()}
 if(t>.15){const k=back(p(t,.15,.4));x.save();x.translate(805,1392);x.scale(k,k);tx('у тебя',0,0,D(76),INK,'center');x.restore()}
 if(t>.6){const k=back(p(t,.6,.8));x.save();x.translate(150,800);x.rotate(-.16);x.scale(k*(1+.05*Math.sin(t*9)),k*(1+.05*Math.sin(t*9)));rr(-120,-52,240,104,14,OR);tx('−1 ДЕНЬ',0,28,D(82),INK,'center');x.restore()}
 for(let i=0;i<7;i++){const X=((i*210-t*260)%1470+1470)%1470-200;x.globalAlpha=.95;cal(X,1700,150,X<ED-60?4:5,0,0,.05*Math.sin(t*5+i))}x.globalAlpha=1}
function s2(t){head(['МЕНЯЕМ ТОЛЬКО','ЧАСОВОЙ ПОЯС'],t,2.42,170,170,1);
 const k=out(p(t,2.5,2.8));x.save();x.translate(0,(1-k)*500);win(500,330,'date.js');lines(A1,612,(t-2.6)*130);x.restore();
 const k2=out(p(t,2.9,3.15));x.save();x.translate(0,(1-k2)*1100);win(860,530,'терминал · Node.js');term(970,t,3.15,'Asia/Dushanbe','05.01.2027',1);term(1190,t,4.15,'America/New_York','04.01.2027',0);x.restore();
 if(t>4.75){const q=back(p(t,4.75,5));x.save();x.translate(800,1255);x.rotate(-.06);x.scale(q,q);rr(-180,-50,360,100,14,RED);tx('МИНУС ДЕНЬ',0,27,D(78),'#FFFFFF','center');x.restore()}
 // календарики под титром
 cal(200,1690,190,5,0,0,-.05+.03*Math.sin(t*4));cal(540,1690,190,5,0,0,.03+.03*Math.sin(t*4+1));const q=t>4.7;cal(880,1690,190,5,q?4:0,q?1-out(p(t,4.7,5)):0,.03*Math.sin(t*4+2))}
// лента времени: граница суток в UTC стоит на ED, города отъезжают от неё
const PH=92;
function s3(t){head(t<7.6?['НЕТ ВРЕМЕНИ?','ЗНАЧИТ 00:00 UTC']:['5 ЯНВАРЯ','НАСТУПИЛО НЕ ВЕЗДЕ'],t,t<7.6?5.3:7.5,170,170,1);
 if(t<7.6){const k=out(p(t,5.3,5.6));x.save();x.translate((1-k)*1100,0);rr(70,560,940,190,24,'#0D0924');const s="'2027-01-05'";tx(s,110,690,M(74),ST);const q=p(t,6.15,6.9),ad='T00:00Z';x.font=M(74);if(q>0){const X=110+x.measureText(s.slice(0,-1)).width;x.fillStyle='#0D0924';x.fillRect(X-2,600,80,130);tx(ad.slice(0,Math.ceil(q*ad.length))+"'",X,690,M(74),V)}x.restore();
  if(t>6.9){const e=back(p(t,6.9,7.1));x.save();x.translate(540,800);x.scale(e,e);rr(-240,-44,480,70,14,OR);tx('JS понимает так',0,6,M(42),INK,'center');x.restore()}}
 const k=out(p(t,5.25,5.6)),y=1040;x.save();x.translate(0,(1-k)*900);
 two(l=>{x.fillStyle=l?CR:INK;x.fillRect(0,y,W,8);for(let h=-12;h<=12;h++){const X=540+h*PH;x.fillRect(X-3,y-(h%6?16:34),6,h%6?16:34)}});
 if(t>7.0){two(l=>{x.globalAlpha=p(t,7,7.3);if(l)tx('4 января',110,930,D(92),CR);else tx('5 января',640,930,D(92),INK);x.globalAlpha=1})}
 if(t<6.95){const d=()=>Math.floor(rnd(Math.floor(t*14)+d.i++)*10);d.i=3;const g=t>6.5?1-p(t,6.75,6.95):1;tx('во сколько?',540,930,M(44),CR,'center');x.save();x.translate(540,1330);x.scale(g,g);tx(`${d()%3}${d()%4}:${d()%6}${d()}`,0,0,D(300),OR,'center');x.restore()}
 const pin=(h,name,tm,a,col,dn)=>{const g=back(p(t,a,a+.45));if(t<a)return;const X=540+h*PH*g,yy=dn?y+54:y+54;x.fillStyle=col;x.beginPath();x.arc(X,y+4,24,0,7);x.fill();x.lineWidth=6;x.strokeStyle='#FFFFFF';x.stroke();x.fillStyle=col;x.fillRect(X-4,y+20,8,60);x.font=M(38);const w=Math.max(x.measureText(name).width,190)+50,cx=cl(X,w/2+30,W-w/2-30);rr(cx-w/2,yy+24,w,190,20,col);tx(name,cx,yy+78,M(38),'#FFFFFF','center');tx(tm,cx,yy+178,D(108),'#FFFFFF','center')};
 pin(0,'UTC','00:00',6.95,OR);if(t>7.6)pin(5,'Душанбе','05:00',7.7,GR);if(t>8.5)pin(-5,'Нью-Йорк','19:00',8.75,RED);x.restore();
 if(t>9.2){const e=back(p(t,9.2,9.45));x.save();x.translate(262,690+SHK(t,9.2));x.scale(e,e);x.rotate(-.05);rr(-200,-62,400,124,16,RED);tx('ЕЩЁ ВЧЕРА',0,34,D(100),'#FFFFFF','center');x.restore();
  const e2=back(p(t,9.6,9.85));if(t>9.6){x.save();x.translate(820,690);x.scale(e2,e2);x.rotate(.04);rr(-200,-62,400,124,16,GR);tx('УЖЕ УТРО',0,34,D(100),'#FFFFFF','center');x.restore()}}
 // луна и солнце бегут внизу
 const a=t*.9;two(l=>{for(let i=0;i<(l?3:4);i++){const X=l?100+i*130:620+i*130,Y=1690+Math.sin(a*2+i)*34;x.fillStyle=l?CR:OR;x.beginPath();x.arc(X,Y,34,0,7);x.fill();if(l){x.fillStyle=NI;x.beginPath();x.arc(X+15,Y-9,29,0,7);x.fill()}}})}
function s4(t){head(['ЛЕЧИТСЯ','ОДНОЙ СТРОКОЙ'],t,10.6,170,190,1);
 const k=out(p(t,10.6,10.9));x.save();x.translate((1-k)*1100,0);win(530,450,'fix.js',V);const pre=11.3;
 if(t<pre)lines(A1,640,999);else{let n=0;A2.slice(0,3).forEach(l=>l.forEach(q=>n+=q[0].length));lines(A2,640,n+(t-pre)*45,44,58,3,out(p(t,11.5,11.8)))}x.restore();
 const k2=out(p(t,11.75,12.0));x.save();x.translate(0,(1-k2)*960);win(1010,375,'терминал · Node.js');term(1120,t,12.1,'America/New_York','05.01.2027',2);
 if(t>13.0){const q=back(p(t,13,13.25));x.save();x.translate(790,1180);x.rotate(-.05);x.scale(q,q);rr(-170,-50,340,100,14,GR);tx('СОВПАЛО',0,28,D(84),'#FFFFFF','center');x.restore()}
 if(t>13.3){x.globalAlpha=p(t,13.3,13.5);tx('для дат без времени:',80,1290,M(36),'#A79FD0');tx('день рождения, срок, праздник',80,1342,M(36),CR);x.globalAlpha=1}x.restore();
 const f=p(t,12.7,13.3);cal(330,1690,190,5,4,f*f*.999+(f>=1?1:0),-.05+.03*Math.sin(t*4),null);cal(750,1690,190,5,0,0,.03+.03*Math.sin(t*4+1))}
function s5(t){x.fillStyle=OR;x.fillRect(0,0,W,H);
 for(let i=0;i<15;i++){const X=(i%3)*400+(Math.floor(i/3)%2)*120-10,Y=((Math.floor(i/3)*460+t*150)%2300)-240;x.globalAlpha=.16;x.save();x.translate(X+80,Y);x.rotate(.1*Math.sin(t+i));rr(-130,-150,260,300,16,INK);x.fillStyle=OR;x.fillRect(-130,-100,260,8);tx(i%2?'4':'5',0,120,D(230),OR,'center');x.restore();x.globalAlpha=1}
 let y=180;['ПРОВЕРЬ','СВОЙ КОД'].forEach((s,i)=>{const z=fit(s,260,940),k=out(p(t,14.2+i*.1,14.5+i*.1));y+=z*.8;x.save();x.beginPath();x.rect(0,y-z*.84,W,z*1.08);x.clip();tx(s,70,y+(1-k)*z,D(z),i?'#FFFFFF':INK);x.restore();y+=z*.16});
 const k=out(p(t,14.5,14.8));x.save();x.translate((1-k)*1100,0);win(690,250,'терминал · macOS и Linux');const cm='$ TZ=America/New_York node app.js';tx(cm.slice(0,Math.floor((t-14.55)*60)),80,815,M(44),CR);if(t>15.2){x.globalAlpha=p(t,15.2,15.4);tx('app.js: имя твоего файла',80,885,M(32,500),'#A79FD0');x.globalAlpha=1}x.restore();
 [['Дата сдвинулась?','ты нашёл баг',RED,15.45],['Дата та же?','этой ошибки нет',GR,15.9]].forEach(([a,b,f,s],i)=>{const q=out(p(t,s,s+.25));if(q<=0)return;const Y=980+i*160;x.save();x.translate((1-q)*(i?-1100:1100),0);rr(40,Y,1000,136,20,INK);rr(40,Y,18,136,8,f);tx(a,92,Y+86,M(42),CR);rr(590,Y+26,424,84,12,f);tx(b,802,Y+83,M(40),'#FFFFFF','center');x.restore()});
 if(t>16.5){const q=back(p(t,16.5,16.75));x.save();x.translate(540,1372);x.scale(q,q);tx('Сохрани · @devbykabir',0,0,M(52),INK,'center');x.restore()}}
const SC=[[0,s1],[2.5,s2],[5.4,s3],[10.55,s4],[14.15,s5]];
function draw(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.textBaseline='alphabetic';ED=key(t,EDGE);let i=SC.length-1;while(t<SC[i][0])i--;
 if(i===4&&t<14.5){bg(t);s4(t);x.save();x.beginPath();x.arc(540,1150,io(p(t,14.15,14.5))*1500,0,7);x.clip();s5(t);x.restore()}else{if(i<4)bg(t);SC[i][1](t)}
 x.globalAlpha=1;SUB.forEach(([s,a,b])=>sub(s,t,a,b))}
window.draw=draw;window.DUR=DUR;window.ready=1;
