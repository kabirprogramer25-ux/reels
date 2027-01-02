// «Письмо директора», версия на минуту: страница комикса 3×3, камера прыгает по кадрам, в конце видна вся страница. Реплики = баллоны.
const c=document.getElementById('o'),x=c.getContext('2d');await Promise.all(['900 50px Sofia','500 50px JB','700 50px JB'].map(f=>document.fonts.load(f,'Aя→«»')));
const E=await(await fetch('/scenes/2027-01-02-pismo-direktora-minuta/voice/env.json')).json();
const W=1080,H=1920,INK='#17121F',PA='#FFF4DF',OR='#FF6A1A',RE='#E4263A',YE='#FFC928',NI='#232A78',TE='#1FA39A',WH='#FFFFFF';
// начало реплик и кадров: их же читает audio.py
const TL=await(await fetch('/scenes/2027-01-02-pismo-direktora-minuta/timeline.json')).json(),{Q,S,ZO,DUR}=TL;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),p=(t,a,b)=>cl((t-a)/(b-a)),lerp=(a,b,k)=>a+(b-a)*k;
const out=k=>1-Math.pow(1-k,4),io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,back=k=>k<=0?0:k>=1?1:1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);
const D=s=>`900 ${s}px Sofia`,M=(s,w=700)=>`${w} ${s}px JB`;
const env=(k,t)=>{const i=Math.floor((t-Q[k])*30);return i>=0&&i<E[k].length?E[k][i]:0};
function tx(s,a,b,f,col,al='center'){x.font=f;x.fillStyle=col;x.textAlign=al;x.fillText(s,a,b)}
const fit=(s,max,w)=>{x.font=D(max);return Math.min(max,max*w/x.measureText(s).width)};
function sh(f,fill,lw=9,st=INK){x.beginPath();f();if(fill){x.fillStyle=fill;x.fill()}if(lw){x.lineWidth=lw;x.strokeStyle=st;x.lineJoin=x.lineCap='round';x.stroke()}}
const rr=(a,b,w,h,r,f,lw=9,st)=>sh(()=>x.roundRect(a,b,w,h,r),f,lw,st),el=(a,b,rx,ry,f,lw=9,st)=>sh(()=>x.ellipse(a,b,Math.max(0,rx),Math.max(0,ry),0,0,7),f,lw,st);
const poly=(P,f,lw=9,st)=>sh(()=>{P.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath()},f,lw,st),line=(P,lw,st=INK)=>sh(()=>P.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q)),null,lw,st);
const at=(a,b,r,s,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()};
function dots(col,y0,y1,dir=1,st=44){x.fillStyle=col;for(let j=0,y=y0;y<y1;y+=st*.5,j++){const k=dir>0?(y-y0)/(y1-y0):1-(y-y0)/(y1-y0);const r=st*.34*k;if(r<1.5)continue;for(let a=(j%2)*st/2;a<W+st;a+=st){x.beginPath();x.arc(a,y,r,0,7);x.fill()}}}
function rays(cx,cy,col,t,n=18){x.fillStyle=col;for(let i=0;i<n;i++){const a=i/n*6.283+t*.16,b=a+3.1416/n;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+2400*Math.cos(a),cy+2400*Math.sin(a));x.lineTo(cx+2400*Math.cos(b),cy+2400*Math.sin(b));x.fill()}}
// баллон: k = появление, shout = рваный край
function bal(cx,cy,w,h,L,tail,k,o={}){if(k<=0)return;at(cx,cy,o.rot||0,back(k),()=>{const f=o.fill||WH;const shape=()=>{if(o.shout){const n=22;for(let i=0;i<n*2;i++){const a=i/(n*2)*6.283,q=i%2?1:1.17+.06*Math.sin(i*5.3),X=Math.cos(a)*w/2*q,Y=Math.sin(a)*h/2*q,z=Math.pow(Math.abs(Math.cos(a))**4+Math.abs(Math.sin(a))**4,-.25);i?x.lineTo(X*z*.93,Y*z*.93):x.moveTo(X*z*.93,Y*z*.93)}x.closePath()}else x.roundRect(-w/2,-h/2,w,h,Math.min(80,h/2.4))};
 const T=()=>{const [a,b]=[tail[0]-cx,tail[1]-cy],s=Math.sign(b)||1,m=cl(a*.35,-w*.3,w*.3);x.moveTo(m-44,s*h*.36);x.lineTo(a,b);x.lineTo(m+44,s*h*.36);x.closePath()};
 x.save();x.translate(14,16);sh(shape,'rgba(23,18,31,.28)',0);x.restore();sh(shape,f,11);if(tail){sh(T,f,11);}sh(shape,f,0);if(tail)sh(T,f,0);
 const Z=L.map(s=>fit(s,o.z||200,w*.84)),tot=Z.reduce((a,z)=>a+z*.86,0);let y=-tot/2;L.forEach((s,i)=>{y+=Z[i]*.86;tx(s,0,y-Z[i]*.09,D(Z[i]),(o.cols&&o.cols[i])||INK)})})}
// ---- персонажи ----
function robot(X,Y,s,t,o={}){at(X,Y,o.rot||0,s,()=>{const m=o.m||0,b=Math.sin(t*3)*5;
 rr(-170,150,340,330,80,PA);sh(()=>{x.moveTo(-90,160);x.quadraticCurveTo(-60,270,0,300);x.quadraticCurveTo(60,270,90,160)},null,16,OR);rr(-78,292,156,120,12,WH,7);x.fillStyle=OR;x.fillRect(-74,296,148,30);tx('СТАЖЁР',0,374,D(50),INK);tx('ИИ',0,402,M(22),OR);
 x.save();x.translate(0,b);rr(-45,110,90,60,10,INK,0);el(-232,-20,44,74,OR);el(232,-20,44,74,OR);rr(-225,-180,450,310,130,PA);rr(-180,-110,360,190,48,INK,0);
 const e=o.eyes||'dot',lx=o.lx||0,ly=o.ly||0,bl=(t*1.07%2.6)<.09;[-78,78].forEach((a,i)=>{x.fillStyle=x.strokeStyle='#FFA347';x.lineWidth=16;x.lineCap='round';
  if(e==='happy'){x.beginPath();x.arc(a,-22,32,3.35,6.07);x.stroke()}else if(e==='sus'){x.fillRect(a-36+lx,-52+ly,72,i?36:20)}else if(e==='x'){x.beginPath();x.arc(a+lx,-32,38,0,7);x.stroke();x.beginPath();x.arc(a+lx,-32,10,0,7);x.fill()}else{x.beginPath();x.ellipse(a+lx,-34+ly,25,bl?4:34,0,0,7);x.fill()}});
 x.fillStyle='#FFA347';x.beginPath();x.roundRect(-38,30-m*16,76,8+m*32,Math.min(18,4+m*16));x.fill();
 // новогодняя шапка
 sh(()=>{x.moveTo(-170,-168);x.quadraticCurveTo(-60,-350,70,-330);x.quadraticCurveTo(190,-320,236,-205+Math.sin(t*4)*10);x.quadraticCurveTo(160,-250,150,-168);x.closePath()},RE);rr(-196,-206,372,62,31,WH);el(240,-186+Math.sin(t*4)*10,36,36,WH);
 x.restore();if(o.arm)o.arm()})}
const hand=(a,b,a2,b2,a3,b3)=>{line([[a,b],[a2,b2],[a3,b3]],50);line([[a,b],[a2,b2],[a3,b3]],32,'#5A5266');el(a3,b3,44,44,PA)};
function faker(X,Y,s,t,m,rot=0){at(X,Y,rot,s,()=>{sh(()=>{x.moveTo(-420,620);x.quadraticCurveTo(-400,230,-190,170);x.quadraticCurveTo(-270,-250,0,-310);x.quadraticCurveTo(270,-250,190,170);x.quadraticCurveTo(400,230,420,620);x.closePath()},'#4B2A7B',12);
 el(0,-30,185,220,'#1D1030',8);const q=Math.sin(t*9)*.012+m*.03;at(0,-20,-.05+q,1,()=>{poly([[-165,-165],[160,-172],[168,170],[40,160],[-20,176],[-160,166]],WH,8);
  [[-130,-165,-.5],[130,-170,.5]].forEach(([a,b,r])=>at(a,b,r,1,()=>{x.fillStyle='rgba(255,201,40,.9)';x.fillRect(-46,-16,92,32)}));
  tx('ДИРЕКТОР',0,-76,D(78),RE);[-66,66].forEach(a=>{el(a,-10,46,30,INK,0);el(a,-10,34,((t+1)%1.9)<.1?3:22,WH,0);el(a+Math.sin(t*2.6)*14,-10,12,((t+1)%1.9)<.1?2:14,INK,0)});
  sh(()=>{x.moveTo(-70,82-m*8);x.quadraticCurveTo(0,122+m*34,70,82-m*8)},m>.25?INK:null,10);poly([[-16,150],[16,150],[26,205],[0,228],[-26,205]],RE,7)})})}
function phone(X,Y,r,s=1,ring=0){at(X,Y,r,s,()=>{rr(-52,-98,104,196,22,INK,6);rr(-40,-76,80,140,8,ring?TE:'#8EC5FF',0)})}
function snow(t,n,y1,col=WH){for(let i=0;i<n;i++){const a=(i*197.3+Math.sin(t+i)*26)%W,b=(i*311.7+t*(90+i%5*34))%y1;x.globalAlpha=.85;el(a,b,5+i%4*2,5+i%4*2,col,0)}x.globalAlpha=1}
function garland(y,t){sh(()=>{x.moveTo(0,y);for(let i=0;i<4;i++)x.quadraticCurveTo(i*270+135,y+90,(i+1)*270,y)},null,7);for(let i=0;i<12;i++){const k=(i%3+.5)/3,a=Math.floor(i/3)*270+k*270,b=y+180*k*(1-k)+20;el(a,b,17,23,[OR,YE,TE,RE][(i+Math.floor(t*4))%4],6)}}
function laptop(X,Y,s=1){at(X,Y,0,s,()=>{poly([[-300,-240],[300,-240],[330,0],[-330,0]],'#8B93B8',10);el(0,-120,34,34,OR,7);poly([[-390,0],[390,0],[420,46],[-420,46]],'#C9CEE4',10)})}
function note(X,Y,r,s){at(X,Y,r,s,()=>{rr(-92,-50,184,100,10,'#BFE8C8',7);el(0,0,30,30,'#6CBF86',5);tx('сом.',0,9,M(22),INK);})}
function stamp(X,Y,s,k,t1,col){if(k<=0)return;at(X,Y,-.13,lerp(2.6,1,out(k)),()=>{x.globalAlpha*=cl(k*3);const z=fit(t1,230,820);x.font=D(z);const w=x.measureText(t1).width+80;rr(-w/2,-z*.56,w,z*1.06,20,'rgba(255,244,223,.95)',16,col);tx(t1,0,z*.33,D(z),col);x.globalAlpha=1})}
const end=k=>Q[k]+E[k].length/30,is=(k,t)=>t>=Q[k]-.05&&t<end(k)+.12;
// баллон реплики: появляется в начале k (+d) и живёт до e
const say=(t,k,d,e,cx,cy,w,hh,L,tail,o)=>{const a=Q[k]+d-.04;if(t>=a&&t<e)bal(cx,cy,w,hh,L,tail,p(t,a,a+.2),o)};
const cap=(s,cy,k,f=YE,z0=120,rot=0)=>{if(k<=0)return;const z=fit(s,z0,860);at(540+(1-out(k))*-1100,cy,rot,1,()=>{x.font=D(z);const w=x.measureText(s).width+70;rr(-w/2,-z*.58,w,z*1.12,16,f,11);tx(s,0,z*.33,D(z),f===INK?WH:INK)})};
const ot=(s,X,Y,z,f,al='center')=>{x.font=D(z);x.textAlign=al;x.lineWidth=18;x.strokeStyle=INK;x.lineJoin='round';x.strokeText(s,X,Y);tx(s,X,Y,D(z),f,al)};
const ava=(X,Y,r,k,t,m)=>{if(k<=0)return;at(X,Y,-.06,back(k),()=>{x.save();el(0,0,r,r,RE,14);x.beginPath();x.arc(0,0,r-7,0,7);x.clip();faker(0,r*.19,r/300,t,m);x.restore();el(0,0,r,r,null,14)})};
function win(X,Y,w,h0,t,fire=1){rr(X,Y,w,h0,20,'#0F1450',14);x.save();x.beginPath();x.rect(X+7,Y+7,w-14,h0-14);x.clip();if(fire)[[.22,.26,0,OR],[.79,.21,.7,YE],[.52,.15,1.3,TE]].forEach(([a,b,d,f])=>{const k=((t+d)%1.9)/1.9;for(let i=0;i<12;i++){const g=i/12*6.283,r0=150*out(k)*.55,r1=150*out(k),A=X+a*w,B=Y+b*h0;x.globalAlpha=1-k;line([[A+Math.cos(g)*r0,B+Math.sin(g)*r0],[A+Math.cos(g)*r1,B+Math.sin(g)*r1]],9,f)}x.globalAlpha=1});
 [.26,.48,.3,.43,.33,.5].forEach((q,i)=>{const a=X+i*w/6,b=Y+h0-h0*q;x.fillStyle='#080B33';x.fillRect(a,b,w/6+8,h0);x.fillStyle=YE;for(let j=0;j<4;j++)if((i*7+j*3)%4<2)x.fillRect(a+22+(j%2)*46,b+30+Math.floor(j/2)*60,22,28)});x.save();x.translate(X,Y);snow(t,34,h0+20);x.restore();x.restore()}
const desk=(y=1790)=>{x.fillStyle='#7A4327';x.fillRect(0,y,W,400);line([[0,y],[W,y]],12)};
function env0(X,Y,r,s,lab){at(X,Y,r,s,()=>{rr(-165,-105,330,210,18,WH,11);line([[-162,-100],[0,20],[162,-100]],11);el(0,26,34,34,RE,7);if(lab)tx(lab,0,80,M(30),INK)})}
// директор: голова, колпак, телефон
function boss(X,Y,s,t,o={}){at(X,Y,o.rot||0,s,()=>{const d=o.m||0,op=o.open??1,big=o.big||1;
 if(o.body)sh(()=>{x.moveTo(-250,420);x.quadraticCurveTo(-230,170,0,160);x.quadraticCurveTo(230,170,250,420);x.closePath()},'#6FA8E8',11);
 el(0,0,150,160,o.red?'#F0906A':'#F2B98C',11);el(-148,14,26,36,'#F2B98C',9);el(0,46,30,24,'#E79C6C',7);
 [-58,58].forEach(a=>{if(op<.3)sh(()=>x.arc(a,-16,26,.2,2.94),null,9);else{el(a,-16,32*big,32*op*big,WH,7);el(a,-14,big>1?7:12,big>1?7:12,INK,0)}const q=o.red?24:10;line([[a-34,-70-(big>1?26:0)+(a<0?(o.red?-8:q):q)],[a+34,-70-(big>1?26:0)+(a<0?q:(o.red?-8:0))]],14)});
 if(big>1&&d<.1)line([[-36,104],[-12,94],[12,106],[36,96]],9);else el(0,98,34+d*14,6+d*36,'#7B1F2B',7);
 sh(()=>{x.moveTo(-150,-62);x.quadraticCurveTo(-120,-215,40,-215);x.quadraticCurveTo(190,-210,230,-60+Math.sin(t*5)*8);x.quadraticCurveTo(160,-120,146,-62);x.quadraticCurveTo(0,-120,-150,-62);x.closePath()},TE);el(232,-44+Math.sin(t*5)*8,32,32,WH);
 if(o.ph){const A=[[205,o.body?330:215],[262,140],[200,62]];line(A,64);line(A,44,'#F2B98C');phone(168,30,.12,.95);el(200,74,36,32,'#F2B98C',8)}})}
const split=(Y,f)=>{const P=[[0,Y+70],[300,Y-10],[260,Y+50],[640,Y-50],[600,Y+10],[W,Y-90]];x.save();x.beginPath();[...P,[W,H],[0,H]].forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.clip();f();x.restore();line(P,24);line(P,9,WH)};
const callArm=()=>{hand(-165,240,-330,160,-270,10);phone(-262,-20,-.1,1.05);el(-278,20,40,34,PA,8)};
const typeArm=j=>()=>{hand(-165,230,-300,330,-190,420+j);hand(165,230,300,330,190,420-j)};
const upArm=u=>()=>{hand(-165,230,-300,330,-190,420);hand(165,230,lerp(300,330,u),lerp(330,150,u),lerp(190,300,u),lerp(420,-10,u))};
// ---- кадры ----
function P1(t){x.fillStyle=OR;x.fillRect(0,0,W,H);rays(540,1150,'#FF8A3C',t);dots('rgba(228,38,58,.55)',1000,H);
 const m=env('f1',t);faker(540,1210+Math.sin(t*5)*8,1.08+m*.03,t,m,Math.sin(t*2.2)*.025);laptop(540,1700,1.05);
 if(t<1.22)bal(540,560,900,420,['ЭТО','ДИРЕКТОР!'],[560,950],t<.02?1:.72+.28*p(t,0,.25),{shout:1,z:230,rot:-.02,cols:[INK,RE]});
 else if(t<2.85)bal(540,560,900,430,['СРОЧНО','ОПЛАТИ СЧЁТ!'],[560,950],p(t,1.22,1.44),{shout:1,z:230,rot:.02,cols:[RE,INK]});
 else bal(540,560,940,440,['40 000','СОМОНИ!'],[560,950],p(t,2.85,3.07),{shout:1,z:270,rot:-.02,fill:YE});
 at(540,205,-.02,1,()=>{rr(-462,-58,924,112,20,INK,0);tx('ПИСЬМО ОТ «ДИРЕКТОРА»',0,36,D(fit('ПИСЬМО ОТ «ДИРЕКТОРА»',128,870)),WH)});
 const k=p(t,.6,.85);if(k>0)at(540,1420,0,1,()=>{x.globalAlpha=k;rr(-440,-62,880,116,18,WH,9);tx('boss-tochno@pochta.example',0,15,M(46),INK);x.globalAlpha=1;const q=p(t,3.4,3.9);if(q>0){x.lineWidth=12;x.strokeStyle=RE;x.lineCap='round';x.beginPath();x.ellipse(0,-4,470,92,-.03,-2,-2+6.6*q);x.stroke()}})}
function P2(t){x.fillStyle='#6A2150';x.fillRect(0,0,W,H);dots('rgba(40,8,40,.45)',700,H);
 win(470,560,530,640,t);garland(70,t);
 // часы
 el(260,720,150,150,PA,13);for(let i=0;i<12;i++){const a=i/6*3.1416;line([[260+Math.sin(a)*118,720-Math.cos(a)*118],[260+Math.sin(a)*132,720-Math.cos(a)*132]],8)}line([[260,720],[335,720]],15);line([[260,720],[260+Math.sin(t*.5-.2)*6,615]],11);const sc=Math.floor(t*2)/2*3.1416*.2;line([[260,720],[260+Math.sin(sc)*110,720-Math.cos(sc)*110]],6,RE);
 // ёлка
 [[900,1640,190],[900,1520,155],[900,1410,115]].forEach(([a,b,w])=>poly([[a-w,b],[a+w,b],[a,b-210]],'#178A58',10));for(let i=0;i<9;i++)el(810+(i*67)%190,1380+i*31,14,14,[YE,OR,WH,RE][(i+Math.floor(t*3))%4],5);rr(870,1645,60,150,6,'#7A4327',9);
 desk();const m=env('s1',t),in_=t>Q.s1-.55;
 robot(400,1330,1.0,t,{m,eyes:t>Q.s1?'happy':in_?'x':'dot',lx:in_?10:Math.sin(t*1.6)*22,rot:Math.sin(t*(in_?9:2))*.03,arm:upArm(back(p(t,Q.s1+.6,Q.s1+.85)))});laptop(400,1790,.85);
 if(t<Q.s1-.05){cap('1 ЯНВАРЯ, 3 ЧАСА НОЧИ',230,p(t,Q.n1-.1,Q.n1+.2));cap('В ОФИСЕ ТОЛЬКО ИИ-СТАЖЁР',385,p(t,Q.n1+1.83,Q.n1+2.1),WH)}
 if(in_){const k=io(p(t,Q.s1-.55,Q.s1-.1));env0(lerp(1200,820,k),lerp(700,1100,k)+Math.sin(t*6)*10,lerp(1,.1,k)+Math.sin(t*5)*.05,1.15)}
 say(t,'s1',0,Q.s1+.74,540,320,920,300,['ПИСЬМО ОТ ДИРЕКТОРА!'],[400,920],{z:230});say(t,'s1',.74,99,540,320,920,300,['МНЕ ДОВЕРЯЮТ!'],[400,920],{z:250,cols:[OR]})}
function P3(t){x.fillStyle=NI;x.fillRect(0,0,W,H);dots('rgba(90,110,230,.45)',900,H);win(110,560,860,620,t);garland(70,t);const a=Q.s2,b=a+1.5,f=Q.f2;
 robot(540,1230,1.22,t,{m:env('s2',t),eyes:t<b?'sus':t<f+.7?'dot':'happy',lx:t<b?Math.sin(t*5)*14:0,ly:t>b&&t<f?24:0,rot:Math.sin(t*2.4)*.02,arm:typeArm(t>b&&t<b+1.1?Math.sin(t*50)*14:0)});desk();laptop(540,1790);
 say(t,'s2',0,a+.48,540,330,900,300,['СТОП!'],[560,800],{z:250,cols:[RE]});say(t,'s2',.48,b,540,330,900,300,['СНАЧАЛА ПРОВЕРЮ'],[560,800],{z:250});
 if(t>=b){const k=out(p(t,b,b+.18)),s='Вы точно директор?',n=Math.floor(p(t,b+.05,b+1.05)*s.length);x.globalAlpha=k;at(600,265+(1-k)*60,0,1,()=>{sh(()=>x.roundRect(-400,-75,800,150,[50,50,10,50]),OR,11);tx(s.slice(0,n),-350,25,M(62),INK,'left')});x.globalAlpha=1;
  const q=p(t,f-.05,f+.17);ava(270,lerp(700,560,back(q)),215,q,t,env('f2',t));bal(740,500,540,230,['АГА. ТОЧНО.'],[465,580],q,{z:190,rot:.03})}}
function P4(t){x.fillStyle=OR;x.fillRect(0,0,W,H);rays(300,620,'#FF8A3C',t);dots('rgba(228,38,58,.5)',450,1000);
 const mf=Math.max(env('f3',t),env('f6',t)),ms=Math.max(env('s3',t),env('s9',t),env('s4',t)),sg=p(t,Q.f3+.15,Q.f3+.4),sw=p(t,Q.s9-.15,Q.s9+.1);
 faker(300,620,.8+mf*.03,t,mf,Math.sin(t*2.2)*.03);
 if(sg>0)at(lerp(1400,735,out(sg)),690+sw*1200*sw,.05+sw*.6+Math.sin(t*4)*.015,1,()=>{rr(-235,-190,470,380,14,WH,11);[0,1,2].forEach(i=>{x.fillStyle='#C9CEE4';x.fillRect(-195,-145+i*38,[390,330,360][i],14)});tx('С уважением,',-195,20,M(36),INK,'left');tx('ДИРЕКТОР',-195,128,D(112),RE,'left');const q=p(t,Q.f3+.75,Q.f3+1.3);if(q>0)line([[-195,158],[-195+390*q,150]],11)});
 split(960,()=>{x.fillStyle=TE;x.fillRect(0,0,W,H);rays(560,1560,'#2BB3A9',t);dots('rgba(12,90,92,.5)',1350,H);robot(560,1610,1.06,t,{m:ms,eyes:t>Q.s4-.1?'happy':is('f3',t)||is('f6',t)?'dot':'sus',ly:-10,lx:-16,rot:Math.sin(t*3)*.03,arm:upArm(back(p(t,Q.s4,Q.s4+.25)))})});
 const B=[560,1290];say(t,'s3',0,Q.s9-.06,540,1140,760,215,['А ДОКАЖИТЕ!'],B,{z:200,rot:-.02});say(t,'s9',0,Q.s4-.06,540,1140,920,215,['А ПОЧЕМУ СРОЧНО?'],B,{z:200,rot:.02});say(t,'s4',0,99,540,1140,760,215,['ЛОГИЧНО!'],B,{z:210,rot:-.02,cols:['#0B7A4A']});
 say(t,'f3',0,Q.s9-.06,560,262,900,240,['ТАМ ЖЕ ПОДПИСЬ'],[330,440],{z:190});say(t,'f6',0,99,600,300,860,330,['ПОТОМУ ЧТО','СРОЧНО!'],[380,560],{shout:1,z:210,cols:[INK,RE]})}
function P5(t){x.fillStyle='#0E6B49';x.fillRect(0,0,W,H);rays(540,1230,'#137A55',t);dots('rgba(4,50,34,.55)',1100,H);garland(70,t);const a=Q.s5,g=p(t,Q.s0-.1,Q.s0+.15);
 robot(540,1230,1.22,t,{m:Math.max(env('s5',t),env('s0',t)),eyes:'happy',rot:Math.sin(t*(g>0?14:4))*.025,arm:upArm(back(p(t,a,a+.25)))});desk();laptop(540,1790);
 say(t,'s5',0,a+.62,540,310,920,280,['ПРОВЕРИЛ!'],[590,800],{z:270,cols:['#0B7A4A']});say(t,'s5',.62,Q.f4-.05,540,310,920,280,['ПЕРЕВОЖУ!'],[590,800],{z:270});
 for(let i=0;i<30;i++){const d=t-a-.7-i*.085;if(d<=0||d>2.6)continue;const n=i*2.4,X=540+Math.cos(n)*420*d+((i%5)-2)*60*d,Y=1560-1500*d+560*d*d;note(X,Y,Math.sin(d*6+i)*.6,.75+d*.4)}
 stamp(540,1400,1,p(t,a+.28,a+.46),'ПРОВЕРЕНО',RE);
 if(t>=Q.f4-.05&&t<Q.s0-.1){const q=p(t,Q.f4-.05,Q.f4+.17);ava(280,600,220,q,t,env('f4',t));for(let i=0;i<5;i++)note(140+i*70,770+(i%2)*26+Math.sin(t*9+i)*8,(i-2)*.2,.8*back(q));const A=[500,600],c=Q.f4;if(t<c+.57)bal(720,380,600,230,['МОЛОДЕЦ!'],A,q,{z:200,rot:.03});else if(t<c+1.75)bal(720,380,600,230,['ПРЕМИЮ ДАМ'],A,p(t,c+.57,c+.77),{z:190,rot:-.02,cols:['#0B7A4A']});else bal(720,380,600,230,['ЗАВТРА'],A,p(t,c+1.75,c+1.95),{z:220,rot:.02,cols:[RE]})}
 if(g>0){bal(540,330,960,360,['УРА! Я СОТРУДНИК','ГОДА!'],[560,800],g,{z:230,cols:[INK,OR]});for(let i=0;i<40;i++){const k=((t-Q.s0)*.8+i*.137)%1;at((i*173)%W,560+k*1100,t*4+i,1,()=>{x.fillStyle=[YE,OR,WH,RE][i%4];x.fillRect(-12,-7,24,14)})}at(540,1500,Math.sin(t*6)*.08,back(g)*1.1,()=>{for(let i=0;i<12;i++){const n=i/12*6.283;poly([[Math.cos(n)*70,Math.sin(n)*70],[Math.cos(n+.26)*112,Math.sin(n+.26)*112],[Math.cos(n+.52)*70,Math.sin(n+.52)*70]],YE,7)}el(0,0,78,78,YE,8);tx('№1',0,30,D(96),RE)})}}
function P6(t){x.fillStyle='#39307F';x.fillRect(0,0,W,H);dots('rgba(20,14,60,.5)',100,1000,-1);el(900,250,80,80,YE,9);el(935,225,70,70,'#39307F',0);
 const d=Q.d1,aw=t>d-.15,st=Q.s6+1.35,o=aw?back(p(t,d-.1,d+.1)):0;rr(40,560,90,560,24,'#7A4327',11);at(390,690,-.06,1,()=>rr(-270,-130,560,290,90,WH,11));
 boss(430,640+(aw?-25*back(p(t,d-.15,d+.1)):Math.sin(t*3)*6),1.06,t,{m:env('d1',t),open:o,big:t>Q.s6+.8?1.35:1,rot:aw?0:-.08,ph:aw});
 if(!aw)for(let i=0;i<3;i++){const k=(t*.9+i/3)%1;x.globalAlpha=1-k;tx('Z',620+k*130+i*20,600-k*190,D(90+k*70),WH);x.globalAlpha=1}
 sh(()=>{x.moveTo(60,860);x.quadraticCurveTo(340,770,620,840);x.quadraticCurveTo(900,880,W+40,830);x.lineTo(W+40,1200);x.lineTo(60,1200);x.closePath()},RE,11);for(let i=0;i<7;i++)el(170+i*140,905+(i%2)*40,16,16,YE,0);
 if(!aw){phone(850,770,1.3+Math.sin(t*70)*.16,1.1,1);[0,1].forEach(i=>{x.globalAlpha=.5+.5*Math.sin(t*30+i);sh(()=>x.arc(850,770,130+i*45,-2.4,-.7),null,11,YE)});x.globalAlpha=1}
 split(930,()=>{x.fillStyle=YE;x.fillRect(0,0,W,H);rays(620,1500,'#FFDA63',t);dots('rgba(255,106,26,.5)',1400,H);robot(620,1590,1.06,t,{m:env('s6',t),eyes:t>Q.s6-.25?'sus':aw?'x':'happy',lx:t>Q.s6-.25?-10:0,rot:-.05+Math.sin(t*3)*.02,arm:callArm})});
 say(t,'d1',0,d+1.08,600,262,840,350,['КАКОЙ','ПЕРЕВОД?'],[520,480],{z:170});say(t,'d1',1.08,99,600,262,840,350,['Я СПЛЮ!'],[520,480],{z:240,shout:1});
 say(t,'s6',0,99,540,1120,960,215,['А ВЫ ТОЧНО ДИРЕКТОР?'],[470,1290],{z:215,cols:[RE],rot:-.03});
 at(560,800,.1,.78,()=>stamp(0,0,1,p(t,st,st+.17),'НЕ ПРОВЕРЕН',RE))}
function P7(t){const bye=Q.s7+1.6,hu=t>bye+.45;x.fillStyle=YE;x.fillRect(0,0,W,H);rays(300,600,'#FFDA63',t);dots('rgba(255,106,26,.5)',500,1000);
 robot(330,690,.86,t,{m:env('s7',t),eyes:hu?'happy':'sus',lx:12,rot:Math.sin(t*3)*.03,arm(){const u=io(p(t,bye+.2,bye+.5));if(u<1)at(0,u*220,0,1,callArm);else hand(-165,240,-300,330,-190,420)}});
 split(980,()=>{x.fillStyle=RE;x.fillRect(0,0,W,H);rays(560,1500,'#F2475A',t);dots('rgba(100,0,20,.45)',1300,H);const m=Math.max(env('d2',t),env('d3',t)),al=t>Q.d3-.1;boss(540+(is('d2',t)?Math.sin(t*60)*5:0),1500,1.22,t,{m,body:1,ph:1,red:!al,big:al?1.35:1,rot:Math.sin(t*3)*.02})});
 if(t<bye)say(t,'d2',0,Q.d3-.1,540,1090,960,260,['Я ТЕБЯ НА РАБОТУ БРАЛ!'],[560,1260],{z:220,shout:1,cols:[RE]});
 const T=[430,420];say(t,'s7',0,bye-.02,590,235,920,290,['ВСЕ МОШЕННИКИ','ТАК ГОВОРЯТ'],T,{z:170});say(t,'s7',1.62,99,590,235,900,260,['ДО СВИДАНИЯ!'],T,{z:230,cols:['#0B7A4A']});
 if(hu){for(let i=0;i<3;i++){const k=p(t,bye+.5+i*.2,bye+.62+i*.2);if(k>0)at(760+(i%2)*90,560+i*120,(i-1)*.1,back(k),()=>ot('ПИИП',0,0,120,WH))}}
 say(t,'d3',0,Q.d3+.58,540,1090,620,220,['АЛЛО?'],[560,1260],{z:220});say(t,'d3',.58,99,540,1090,760,250,['АЛЛО!!!'],[560,1260],{z:250,shout:1})}
function P8(t){const a=Q.n2,r=Q.n3,g=io(p(t,r-.2,r+.15));x.fillStyle=NI;x.fillRect(0,0,W,H);rays(540,900,'#2C3590',t);dots('rgba(90,110,230,.4)',1150,H);
 if(g<1){x.save();x.translate(0,-g*1900);
  const k=p(t,a-.3,a),z=fit('В ЧЁМ ОШИБКА?',230,920);at(540,300,-.02,back(k),()=>ot('В ЧЁМ ОШИБКА?',0,0,z,YE));
  ava(290,800,200,p(t,a+.1,a+.32),t,0);const q=p(t,a-.1,a+.12);if(q>0)at(800,800,0,back(q),()=>{el(0,0,200,200,TE,14);x.save();x.beginPath();x.arc(0,0,193,0,7);x.clip();robot(0,60,.66,t,{eyes:'happy'});x.restore();el(0,0,200,200,null,14)});
  // вопрос и ответ ходят по кругу
  const w=p(t,a+1.1,a+1.5);if(w>0){const an=(t*2.6)%6.283;sh(()=>x.ellipse(545,800,330,300,0,-2.5,-2.5+1.86*w),null,16,WH);sh(()=>x.ellipse(545,800,330,300,0,.64,.64+1.86*w),null,16,WH);at(545+330*Math.cos(an),800+300*Math.sin(an),0,1,()=>env0(0,0,Math.sin(t*5)*.1,.55))}
  cap('СПРОСИЛ У МОШЕННИКА,',1220,p(t,a+.95,a+1.2),WH,130,-.015);cap('МОШЕННИК ЛИ ОН',1385,p(t,a+2.2,a+2.45),YE,150,.015);x.restore()}
 if(g>0){x.save();x.translate(0,(1-g)*1900);const z=fit('3 ПРАВИЛА',250,900);ot('3 ПРАВИЛА',540,330,z,YE);
  const k1=p(t,r+.25,r+.5);if(k1>0)at(540,650,-.012,back(k1),()=>{rr(-470,-180,940,360,30,WH,13);rr(-470,-180,190,360,30,OR,13);tx('1',-375,75,D(250),INK);if(t>r+1.3)tx('ТОРОПЯТ?',-240,-20,D(150),INK,'left');const e=p(t,r+2.25,r+2.45);if(e>0)at(-240,125,0,1,()=>{x.globalAlpha=e;tx('ОСТАНОВИСЬ',0,0,D(150),RE,'left');x.globalAlpha=1})});
  const n=Q.n4,k2=p(t,r+.5,r+.75);if(k2>0)at(540,1130,.012,back(k2),()=>{rr(-470,-250,940,500,30,WH,13);rr(-470,-250,190,500,30,OR,13);tx('2',-375,75,D(250),INK);if(t<n-.05)return;tx('СМОТРИ НА АДРЕС',-240,-120,D(fit('СМОТРИ НА АДРЕС',130,670)),INK,'left');tx('От: Директор',-240,-10,M(46),INK,'left');const e=p(t,n+1.5,n+1.75);if(e>0)line([[-130,-25],[-130+230*e,-25]],12,RE);const h=p(t,n+.8,n+1.05);rr(-250,40,690,90,14,h>0?YE:'#E8EAF4',h>0?9:0);tx('boss-tochno@pochta.example',-234,98,M(41),INK,'left');if(e>0){x.globalAlpha=e;tx('имя подделать легко',-240,200,M(44),RE,'left');x.globalAlpha=1}});
  x.restore()}
 robot(540,1850+(t<r?0:0),.8,t,{eyes:t<r?'x':'dot',ly:-16,rot:Math.sin(t*3)*.03})}
function P9(t){const a=Q.n5,n=Q.n6,f=Q.f5,s=Q.s8,up=io(p(t,f-.35,f-.05));x.fillStyle=TE;x.fillRect(0,0,W,H);rays(540,820,'#2BB3A9',t);dots('rgba(12,90,92,.5)',1150,H);
 x.save();x.translate(0,-up*1700);
 const k=p(t,a-.25,a+.02);at(540,660,0,back(k),()=>{const rg=Math.sin(t*46)*.05*((t*1.4%1)<.55?1:0);at(-290,0,rg-.08,1.15,()=>{rr(-120,-215,240,430,44,INK,0);rr(-98,-175,196,330,16,WH,0);el(0,-70,56,56,'#F2B98C',7);sh(()=>{x.arc(0,-74,58,3.3,6.1);x.closePath()},TE,7);tx('Директор',0,32,M(34),INK);el(0,98,38,38,'#0B9A55',0);line([[-14,90],[-4,106],[16,86]],8,WH)});[0,1].forEach(i=>{x.globalAlpha=.35+.65*Math.abs(Math.sin(t*7+i));sh(()=>x.arc(-290,-170,200+i*50,-1.0,-.35),null,13,YE)});x.globalAlpha=1;
  const e=p(t,a+.5,a+.7);if(e>0)[['ПОЗВОНИ',WH],['САМ',YE]].forEach(([q,c2],i)=>at(-90,10+i*200,0,back(e),()=>ot(q,0,0,fit(q,240,500),c2,'left')))});
 at(190,255,-.05,back(k),()=>{el(0,0,105,105,OR,13);tx('3',0,66,D(190),INK)});
 const e=back(p(t,a+1.35,a+1.6));if(e>0)at(540,1040,-.015,e,()=>{rr(-470,-70,940,140,24,YE,11);tx('По номеру, который знаешь',0,19,M(56),INK)});
 const g=p(t,n-.1,n+.2);if(g>0)at(540,1290+(1-out(g))*700,0,1,()=>{rr(-470,-130,940,260,28,INK,0);tx('ИИ-АГЕНТ ПЛАТИТ',0,-18,D(fit('ИИ-АГЕНТ ПЛАТИТ',120,860)),WH);const q=p(t,n+1.2,n+1.4);x.globalAlpha=q;tx('ТОЛЬКО С ТВОЕГО «ОК»',0,96,D(fit('ТОЛЬКО С ТВОЕГО «ОК»',120,860)),OR);x.globalAlpha=1});
 x.restore();
 if(up>0){const q=out(p(t,f-.3,f-.02));const go=io(p(t,s-.15,s+.1));env0(lerp(1400,720,q)+go*900,860+Math.sin(t*7)*12,.1+Math.sin(t*5)*.06,1.5);ava(330-go*800,870,190,p(t,f-.1,f+.12),t,env('f5',t));
  if(t<s-.06)say(t,'f5',0,99,540,400,960,420,['ЭТО СНОВА','ДИРЕКТОР!'],[370,700],{shout:1,z:230,cols:[INK,RE]});
  else say(t,'s8',0,99,540,640,960,400,['СЕЙЧАС','ПЕРЕЗВОНЮ!'],[560,1120],{z:212,cols:[INK,'#0B7A4A']});}
 const m=env('s8',t),L=up;robot(540,lerp(1850,1500,L),lerp(.8,1.15,L),t,{m,eyes:t>s-.1?'happy':t>f-.1?'sus':t>n?'happy':'dot',ly:-14,rot:Math.sin(t*3)*.03,arm:L>.5?()=>{const u=back(p(t,s,s+.25));hand(-165,230,-300,330,-190,420);hand(165,230,lerp(300,330,u),lerp(330,160,u),lerp(190,290,u),lerp(420,10,u));if(u>.3)phone(290,-60,.15,1.05)}:null});
 if(up<1)tx('@devbykabir',540,1478,M(40),INK)}
const PN=[P1,P2,P3,P4,P5,P6,P7,P8,P9],NP=9,O=PN.map((_,i)=>[i%3,Math.floor(i/3)]),IN=26;
const HIT=[[1.22,16],[2.85,22],[Q.s1-.1,10],[Q.s2,14],[Q.f6,18],[Q.s5+.4,26],[Q.d1,14],[Q.d1+1.08,18],[Q.s6+1.45,18],[Q.d2,22],[Q.d3+.58,18],[Q.n3+2.25,12],[Q.f5,20]];
function draw(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.textBaseline='alphabetic';x.fillStyle=PA;x.fillRect(0,0,W,H);
 let i=NP-1;while(t<S[i])i--;const zo=io(p(t,ZO,ZO+.6));let cx=O[i][0]+.5,cy=O[i][1]+.5,z=1+.035*p(t,S[i],S[i+1]||DUR);
 const k=i?io(p(t,S[i],S[i]+.38)):1;if(k<1){const q=O[i-1];cx=lerp(q[0]+.5,cx,k);cy=lerp(q[1]+.5,cy,k);z=lerp(1.035,z,k)*(1-.3*Math.sin(k*3.1416))}
 cx=lerp(cx,1.5,zo);cy=lerp(cy,1.5,zo);z=lerp(z,1/3,zo);
 let sx=0,sy=0;for(const [h,a] of HIT)if(t>h&&t<h+.28){const q=1-(t-h)/.28;sx+=Math.sin((t-h)*95)*a*q;sy+=Math.cos((t-h)*80)*a*q}
 x.translate(W/2+sx,H/2+sy);x.scale(z,z);x.translate(-cx*W,-cy*H);
 const vw=.5/z;for(let j=0;j<NP;j++){const [a,b]=O[j];if(a+1<cx-vw||a>cx+vw||b+1<cy-vw||b>cy+vw)continue;const tt=j===i?t:j>i?S[j]+.001:S[j+1]-.02;x.save();x.translate(a*W,b*H);x.beginPath();x.roundRect(IN,IN,W-2*IN,H-2*IN,16);x.save();x.clip();PN[j](tt);x.restore();x.beginPath();x.roundRect(IN,IN,W-2*IN,H-2*IN,16);x.lineWidth=14;x.strokeStyle=INK;x.stroke();x.restore()}
 x.setTransform(1,0,0,1,0,0);const q=p(t,ZO+.45,ZO+.7);if(q>0)bal(540,960,900,400,['КОМУ','ОТПРАВИШЬ?'],null,q,{shout:1,z:260,fill:YE,rot:-.05,cols:[INK,RE]})}
window.draw=draw;window.DUR=DUR;window.ready=1;
