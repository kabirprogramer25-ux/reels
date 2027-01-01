// «Письмо директора»: одна страница комикса 2×2, камера прыгает по кадрам, в конце видна вся страница. Реплики = баллоны.
const c=document.getElementById('o'),x=c.getContext('2d');await Promise.all(['900 50px Sofia','500 50px JB','700 50px JB'].map(f=>document.fonts.load(f,'Aя→«»')));
const E=await(await fetch('/scenes/2027-01-01-pismo-direktora/voice/env.json')).json();
const W=1080,H=1920,INK='#17121F',PA='#FFF4DF',OR='#FF6A1A',RE='#E4263A',YE='#FFC928',NI='#232A78',TE='#1FA39A',WH='#FFFFFF';
// начало реплик: те же числа в audio.py
const Q={f1:.12,s1:3.8,f2:6.15,s2:7.3,d1:9.95,s3:11.75,n1:13.8},S=[0,3.5,9.0,13.45],ZO=18.35,DUR=19.4,R=5.3;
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
// ---- кадры ----
function P1(t){x.fillStyle=OR;x.fillRect(0,0,W,H);rays(540,1150,'#FF8A3C',t);dots('rgba(228,38,58,.55)',1000,H);
 const m=env('f1',t);faker(540,1210+Math.sin(t*5)*8,1.08+m*.03,t,m,Math.sin(t*2.2)*.025);laptop(540,1700,1.05);
 // письмо раскрывается в баллон
 const w1=1.0,w2=2.15;
 const hd=()=>at(540,205,-.02,1,()=>{rr(-462,-58,924,112,20,INK,0);tx('ПИСЬМО ОТ «ДИРЕКТОРА»',0,36,D(fit('ПИСЬМО ОТ «ДИРЕКТОРА»',128,870)),WH)});
 if(t<w1)bal(540,560,900,420,['ЭТО','ДИРЕКТОР!'],[560,950],t<.02?1:.72+.28*p(t,0,.25),{shout:1,z:230,rot:-.02,cols:[INK,RE]});
 else if(t<w2)bal(540,560,900,430,['СРОЧНО','ОПЛАТИ СЧЁТ!'],[560,950],p(t,w1,w1+.22),{shout:1,z:230,rot:.02,cols:[RE,INK]});
 else bal(540,560,940,440,['40 000','СОМОНИ!'],[560,950],p(t,w2,w2+.22)*(1+m*.04),{shout:1,z:270,rot:-.02,fill:YE});
 hd();
 const k=p(t,.55,.8);if(k>0)at(540,1420,0,1,()=>{x.globalAlpha=k;rr(-440,-62,880,116,18,WH,9);tx('boss-tochno@pochta.example',0,15,M(46),INK);x.globalAlpha=1;const q=p(t,2.7,3.15);if(q>0){x.lineWidth=12;x.strokeStyle=RE;x.lineCap='round';x.beginPath();x.ellipse(0,-4,470,92,-.03,-2,-2+6.6*q);x.stroke()}})}
function P2(t){x.fillStyle=NI;x.fillRect(0,0,W,H);dots('rgba(90,110,230,.45)',900,H);
 // окно: ночь, салют
 rr(110,560,860,620,20,'#0F1450',14);x.save();x.beginPath();x.rect(117,567,846,606);x.clip();
 [[300,720,0,OR],[790,690,.7,YE],[560,650,1.3,TE]].forEach(([a,b,d,f])=>{const k=((t+d)%1.9)/1.9;for(let i=0;i<12;i++){const g=i/12*6.283,r0=150*out(k)*.55,r1=150*out(k);x.globalAlpha=1-k;line([[a+Math.cos(g)*r0,b+Math.sin(g)*r0],[a+Math.cos(g)*r1,b+Math.sin(g)*r1]],9,f)}x.globalAlpha=1});
 x.fillStyle='#080B33';[[117,160,220],[277,120,300],[397,190,180],[587,130,270],[717,110,210],[827,140,320]].forEach(([a,w,h],i)=>{x.fillStyle='#080B33';x.fillRect(a,1173-h,w,h);x.fillStyle=YE;for(let j=0;j<4;j++)if((i*7+j*3)%4<2)x.fillRect(a+22+(j%2)*46,1173-h+30+Math.floor(j/2)*60,22,28)});snow(t,34,1200);x.restore();garland(70,t);
 const s1=env('s1',t),s2=env('s2',t),pay=t>Q.s2+.75;
 robot(540+(t>S[1]+.4?0:0),1230,1.22,t,{m:Math.max(s1,s2),eyes:t<Q.s1+1.5?'sus':t<Q.f2+.9?'dot':'happy',lx:t<Q.s1+1.5?Math.sin(t*5)*14:0,ly:t>R&&t<Q.f2?24:0,rot:Math.sin(t*2.4)*.02+(t>Q.s2?Math.sin(t*14)*.02:0),
  arm(){const ty=t>R+.05&&t<R+.7?Math.sin(t*50)*14:0,u=back(p(t,Q.s2,Q.s2+.25));hand(-165,230,-300,330,-190,420+ty);hand(165,230,lerp(300,330,u),lerp(330,150,u),lerp(190,300,u),lerp(420-ty,-10,u))}});
 x.fillStyle='#7A4327';x.fillRect(0,1790,W,200);line([[0,1790],[W,1790]],12);laptop(540,1790,1);
 // реплики
 if(t<R)bal(540,330,900,300,t<Q.s1+.46?['СТОП!']:['СНАЧАЛА ПРОВЕРЮ'],[560,800],t<Q.s1+.46?p(t,Q.s1-.05,Q.s1+.15):p(t,Q.s1+.46,Q.s1+.62),{z:250,cols:[t<Q.s1+.46?RE:INK]});
 else if(t<Q.s2-.05){ // переписка
  const k=out(p(t,R,R+.18));x.globalAlpha=k;const s='Вы точно директор?',n=Math.floor(p(t,R+.08,R+.68)*s.length);at(600,265+(1-k)*60,0,1,()=>{sh(()=>x.roundRect(-400,-75,800,150,[50,50,10,50]),OR,11);tx(s.slice(0,n),-350,25,M(62),INK,'left')});x.globalAlpha=1;
  const q=p(t,Q.f2-.05,Q.f2+.17);if(q>0){const mm=env('f2',t);x.save();at(270,lerp(700,560,back(q)),-.06,back(q),()=>{x.save();el(0,0,215,215,RE,14);x.beginPath();x.arc(0,0,208,0,7);x.clip();faker(0,40,.72,t,mm);x.restore();el(0,0,215,215,null,14)});x.restore();bal(740,500,540,230,['АГА. ТОЧНО.'],[465,580],q,{z:190,rot:.03})}}
 else{bal(540,310,920,280,t<Q.s2+.62?['ПРОВЕРИЛ!']:['ПЕРЕВОЖУ!'],[590,800],t<Q.s2+.62?p(t,Q.s2-.05,Q.s2+.14):p(t,Q.s2+.62,Q.s2+.78),{z:270,cols:[t<Q.s2+.62?'#0B7A4A':INK]});
  for(let i=0;i<16;i++){const d=t-Q.s2-.72-i*.045;if(d<=0)continue;const a=i*2.4,X=540+Math.cos(a)*520*d+((i%5)-2)*70*d,Y=1560-1750*d+700*d*d;note(X,Y,Math.sin(d*6+i)*.6,.75+d*.5)}
  stamp(540,1400,1,p(t,Q.s2+.28,Q.s2+.46),'ПРОВЕРЕНО',RE)}}
function P3(t){ // звонок: верх директор, низ стажёр
 const sl=(y)=>[[0,y+70],[300,y-10],[260,y+50],[640,y-50],[600,y+10],[W,y-90]];const Y=930;
 x.fillStyle='#39307F';x.fillRect(0,0,W,H);dots('rgba(20,14,60,.5)',100,1000,-1);el(900,250,80,80,YE,9);el(935,225,70,70,'#39307F',0);
 const d=env('d1',t),aw=t>Q.d1-.15,sho=t>Q.s3+.95;
 // кровать
 rr(40,560,90,560,24,'#7A4327',11);at(390,690,-.06,1,()=>rr(-270,-130,560,290,90,WH,11));
 const hx=430,hy=640+(aw?-25*back(p(t,Q.d1-.15,Q.d1+.1)):Math.sin(t*3)*6);
 at(hx,hy,aw?Math.sin(t*16)*.02*d:-.08,1.06,()=>{el(0,0,150,160,'#F2B98C',11);el(-148,14,26,36,'#F2B98C',9);el(0,46,30,24,'#E79C6C',7);
  const o=aw?back(p(t,Q.d1-.1,Q.d1+.1)):0;[-58,58].forEach(a=>{if(o<.3)sh(()=>x.arc(a,-16,26,.2,2.94),null,9);else{const big=sho?1.35:1;el(a,-16,32*big,32*o*big,WH,7);el(a,-14,sho?7:12,sho?7:12,INK,0)}line([[a-34,-70-(sho?26:0)+(a<0?10:0)],[a+34,-70-(sho?26:0)+(a<0?0:10)]],14)});
  if(sho)line([[-36,104],[-12,94],[12,106],[36,96]],9);else el(0,98,34+d*8,6+d*34,'#7B1F2B',7);
  sh(()=>{x.moveTo(-150,-62);x.quadraticCurveTo(-120,-215,40,-215);x.quadraticCurveTo(190,-210,230,-60+Math.sin(t*5)*8);x.quadraticCurveTo(160,-120,146,-62);x.quadraticCurveTo(0,-120,-150,-62);x.closePath()},TE);el(232,-44+Math.sin(t*5)*8,32,32,WH)});
 if(!aw){for(let i=0;i<3;i++){const k=(t*.9+i/3)%1;x.globalAlpha=1-k;tx('Z',620+k*130+i*20,600-k*190,D(90+k*70),WH);x.globalAlpha=1}}
 sh(()=>{x.moveTo(60,860);x.quadraticCurveTo(340,770,620,840);x.quadraticCurveTo(900,880,W+40,830);x.lineTo(W+40,1200);x.lineTo(60,1200);x.closePath()},RE,11);for(let i=0;i<7;i++)el(170+i*140,930+(i%2)*50,16,16,YE,0);
 if(aw){line([[640,860],[700,780],[640,700]],66);line([[640,860],[700,780],[640,700]],46,'#F2B98C');phone(606,668,.12,.95);el(640,712,36,32,'#F2B98C',8)}else{const r=Math.sin(t*70)*.16;phone(850,790,1.3+r,1.1,1);[0,1].forEach(i=>{x.globalAlpha=.5+.5*Math.sin(t*30+i);sh(()=>x.arc(850,790,130+i*45,-2.4,-.7),null,11,YE)});x.globalAlpha=1}
 // нижняя половина
 const B=[...sl(Y),[W,H],[0,H]];x.save();x.beginPath();B.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fillStyle=YE;x.fill();x.clip();rays(620,1500,'#FFDA63',t);dots('rgba(255,106,26,.5)',1400,H);
 const m=env('s3',t);robot(620,1590,1.06,t,{m,eyes:t>Q.s3-.25?'sus':t>Q.d1+.1?'x':'happy',lx:t>Q.s3-.25?-10:0,rot:-.05+Math.sin(t*3)*.02,arm(){hand(-165,240,-330,160,-270,10);phone(-262,-20,-.1,1.05);el(-278,20,40,34,PA,8)}});x.restore();line(sl(Y),24);line(sl(Y),9,WH);
 const k1=p(t,Q.d1-.05,Q.d1+.15),mid=Q.d1+.98;if(t<Q.s3-.1||1)bal(600,262,840,350,t<mid?['КАКОЙ','ПЕРЕВОД?']:['Я СПЛЮ!'],[520,480],t<mid?k1:p(t,mid,mid+.18),{z:t<mid?170:240,shout:t>=mid});
 bal(540,1120,960,215,['А ВЫ ТОЧНО ДИРЕКТОР?'],[470,1290],p(t,Q.s3-.05,Q.s3+.16),{z:215,cols:[RE],rot:-.03});
 at(560,800,.1,.78,()=>stamp(0,0,1,p(t,12.95,13.12),'НЕ ПРОВЕРЕН',RE))}
function P4(t){x.fillStyle=TE;x.fillRect(0,0,W,H);rays(540,820,'#2BB3A9',t);dots('rgba(12,90,92,.5)',1150,H);
 const a=Q.n1,b=a+1.5,cc=b+.72;
 const L1=['НЕ ПРОВЕРЯЙ','В ТОМ ЖЕ ПИСЬМЕ'];L1.forEach((s,i)=>{const k=out(p(t,a-.3+i*.14,a+.02+i*.14)),z=fit(s,190,900);at(540+(1-k)*(i?900:-900),[270,410][i],0,1,()=>{x.lineWidth=18;x.strokeStyle=INK;x.lineJoin='round';x.font=D(z);x.textAlign='center';x.strokeText(s,0,0);tx(s,0,0,D(z),i?YE:WH)})});
 // письмо зачёркивается, уезжает, выходит телефон
 const go=io(p(t,b-.25,b+.1));
 if(go<1)at(540-go*1000,760,-.06-go*.5+Math.sin(t*6)*.02,back(p(t,a+.05,a+.3)),()=>{rr(-330,-200,660,400,24,WH,13);line([[-325,-190],[0,40],[325,-190]],13);tx('Точно директор?',0,135,M(50),INK);const q=p(t,a+.75,a+1.0),r=p(t,a+.95,a+1.2);if(q>0)line([[-300,-210],[-300+600*q,-210+420*q]],44,RE);if(r>0)line([[300,-210],[300-600*r,-210+420*r]],44,RE)});
 const k=p(t,b-.05,b+.22);if(k>0){at(540,790,0,back(k),()=>{const rg=Math.sin(t*46)*.05*((t*1.4%1)<.55?1:0);at(-300,0,rg-.08,1,()=>{rr(-120,-215,240,430,44,INK,0);rr(-98,-175,196,330,16,WH,0);el(0,-70,56,56,'#F2B98C',7);sh(()=>{x.arc(0,-74,58,3.3,6.1);x.closePath()},TE,7);tx('Директор',0,32,M(34),INK);el(0,98,38,38,'#0B9A55',0);line([[-14,90],[-4,106],[16,86]],8,WH)});[0,1].forEach(i=>{x.globalAlpha=.35+.65*Math.abs(Math.sin(t*7+i));sh(()=>x.arc(-300,-150,190+i*50,-1.0,-.35),null,13,YE)});x.globalAlpha=1;
   [['ПОЗВОНИ',WH],['САМ',YE]].forEach(([s,f],i)=>{const z=fit(s,230,500);x.lineWidth=18;x.strokeStyle=INK;x.font=D(z);x.textAlign='left';x.strokeText(s,-120,-10+i*190);tx(s,-120,-10+i*190,D(z),f,'left')})});
  const e=back(p(t,cc,cc+.25));if(e>0)at(540,1100,-.015,e,()=>{rr(-470,-64,940,128,24,YE,11);tx('По номеру, который знаешь',0,19,M(56),INK)})}
 const g=out(p(t,cc+.5,cc+.8));if(g>0)at(540,1320+(1-g)*500,0,1,()=>{rr(-470,-105,940,210,28,INK,0);tx('ИИ-агенту: платежи',0,-16,M(54),WH);tx('только после «ок» человека',0,56,M(54),OR)});
 robot(540,1840+(1-out(p(t,S[3],S[3]+.4)))*400,.9,t,{m:0,eyes:g>0?'happy':'dot',ly:-16,rot:Math.sin(t*3)*.03});
 tx('@devbykabir',540,1478,M(40),INK)}
const PN=[P1,P2,P3,P4],O=[[0,0],[1,0],[0,1],[1,1]],IN=26;
function draw(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.textBaseline='alphabetic';x.fillStyle=PA;x.fillRect(0,0,W,H);
 let i=3;while(t<S[i])i--;const zo=io(p(t,ZO,ZO+.45));let cx=O[i][0]+.5,cy=O[i][1]+.5,z=1.0+.035*p(t,S[i],S[i+1]||DUR);
 const k=i?io(p(t,S[i]-.0,S[i]+.36)):1;if(k<1){const q=O[i-1];cx=lerp(q[0]+.5,cx,k);cy=lerp(q[1]+.5,cy,k);z=lerp(1.035,z,k)*(1-.3*Math.sin(k*3.1416))}
 cx=lerp(cx,1,zo);cy=lerp(cy,1,zo);z=lerp(z,.5,zo);
 let sx=0,sy=0;for(const [h,a] of [[1.0,16],[2.15,22],[Q.s2+.4,26],[Q.d1,14],[Q.d1+.98,18],[Q.n1+.95,14],[13.05,18]])if(t>h&&t<h+.28){const q=1-(t-h)/.28;sx+=Math.sin((t-h)*95)*a*q;sy+=Math.cos((t-h)*80)*a*q}
 x.translate(W/2+sx,H/2+sy);x.scale(z,z);x.translate(-cx*W,-cy*H);
 for(let j=0;j<4;j++){const [a,b]=O[j];if(!(j===i||zo>0||(k<1)))continue;const tt=j>i?S[j]+.001:Math.min(t,(S[j+1]||99)-.001);x.save();x.translate(a*W,b*H);x.beginPath();x.roundRect(IN,IN,W-2*IN,H-2*IN,16);x.save();x.clip();PN[j](j===i?t:tt);x.restore();x.beginPath();x.roundRect(IN,IN,W-2*IN,H-2*IN,16);x.lineWidth=14;x.strokeStyle=INK;x.stroke();x.restore()}
 x.setTransform(1,0,0,1,0,0);const q=p(t,ZO+.3,ZO+.55);if(q>0)bal(540,960,900,400,['КОМУ','ОТПРАВИШЬ?'],null,q,{shout:1,z:260,fill:YE,rot:-.05,cols:[INK,RE]})}
window.draw=draw;window.DUR=DUR;window.ready=1;
