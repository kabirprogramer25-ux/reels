// «1000 карточек»: формат «код». Сквозной приём: 1000 плиток на экране = 1000 созданных карточек, после правки они осыпаются.
const c=document.getElementById('o'),x=c.getContext('2d');await Promise.all(['900 50px Sofia','500 50px JB','700 50px JB'].map(f=>document.fonts.load(f,'Aя→−×')));
const W=1080,H=1920,BG='#DCE6F2',INK='#101828',OR='#FF6A1A',BL='#2340FF',WH='#FFFFFF',RED='#E5202B',GR='#12915A',MUT='#5A6B85',DUR=17.6;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),p=(t,a,b)=>cl((t-a)/(b-a)),lerp=(a,b,k)=>a+(b-a)*k;
const out=k=>1-Math.pow(1-k,4),io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,back=k=>1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);
const D=s=>`900 ${s}px Sofia`,M=(s,w=700)=>`${w} ${s}px JB`,rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
function rr(a,b,w,h,r,f){x.beginPath();x.roundRect(a,b,Math.max(0,w),Math.max(0,h),r);x.fillStyle=f;x.fill()}
function tx(s,a,b,font,f,al='left'){x.font=font;x.fillStyle=f;x.textAlign=al;x.fillText(s,a,b)}
const fit=(s,max,w)=>{x.font=D(max);return Math.min(max,max*w/x.measureText(s).width)};
function head(L,t,a,cols,y0=180,z0=200){let y=y0;L.forEach((s,i)=>{const z=fit(s,z0,940),k=out(p(t,a+i*.12,a+.35+i*.12));y+=z*.8;if(k>0){x.save();x.beginPath();x.rect(0,y-z*.84,W,z*1.08);x.clip();tx(s,70,y+(1-k)*z,D(z),cols[i]);x.restore()}y+=z*.16})}
// плитки: 0 = весь экран 25×40, 1 = стенка 50×20
const WX=20,WY=1000,P=20.8;
function tiles(t,m,fall,col=OR){for(let i=0;i<1000;i++){const a=i%25,b=Math.floor(i/25),e=i%50,g=Math.floor(i/50);
 const k=io(cl(m*1.5-rnd(i)*.5)),w=lerp(39,17,k),h=lerp(44,17,k);let X=lerp(a*43.2+2,WX+e*P+2,k),Y=lerp(b*48+2,WY+g*P+2,k);
 if(fall!=null&&i>=10){const d=fall-rnd(i+3)*.55;if(d>0){Y+=2600*d*d-420*d;X+=(rnd(i+9)-.5)*260*d;if(Y>H)continue}}
 const wave=k<1?.5+.5*Math.sin(t*7-(a+b)*.28):1;x.globalAlpha=k<1?lerp(.42+.5*wave,1,k):1;x.fillStyle=(fall!=null&&i<10)?BL:col;x.fillRect(X,Y,w,h);
 if(k<.4){x.fillStyle=BG;x.fillRect(X+6,Y+h-14,w-12,4)}}x.globalAlpha=1}
function sub(s,t,a,b){if(t<a||t>b)return;const k=out(p(t,a,a+.18));x.font=M(38);const w=x.measureText(s).width+56;x.globalAlpha=k;rr(540-w/2,1434,w,72,14,INK);tx(s,540,1483,M(38),WH,'center');x.globalAlpha=1}
const SUB=[['Почему твоё приложение тормозит?',.12,2.15],['1000 товаров в ScrollView',2.3,4.0],['На экране 8, а создаётся вся тысяча',4.1,6.75],['Меняем на FlatList',6.9,8.5],['Сначала 10, остальные порциями',8.7,11.55],['Тот же экран: примерно в 7 раз быстрее',11.75,14.3],['Проверь свой список сегодня',14.6,17.6]];
// телефон с рваной прокруткой
function phone(t,X,Y,w,h,s,stuck){x.save();x.shadowColor='rgba(16,24,40,.45)';x.shadowBlur=60;x.shadowOffsetY=24;rr(X-16,Y-16,w+32,h+32,62,INK);x.restore();x.save();x.beginPath();x.roundRect(X,Y,w,h,48);x.clip();x.fillStyle=WH;x.fillRect(X,Y,w,h);
 const R=132,f=Math.floor(s/R);for(let i=f;i<f+Math.ceil(h/R)+1;i++){const y=Y+84+i*R-s;rr(X+24,y+14,100,100,18,['#FFD2B8','#C9D4FF','#CFEBDD','#E3DAF7'][((i%4)+4)%4]);tx('Товар '+(i+1),X+146,y+58,M(32),INK);tx(((i*37)%900+90)+' сомони',X+146,y+100,M(26,500),MUT);x.fillStyle='#E6ECF4';x.fillRect(X+24,y+R-3,w-48,3)}
 x.fillStyle=INK;x.fillRect(X,Y,w,84);tx('Каталог',X+28,Y+56,M(34),WH);tx('1000',X+w-28,Y+56,M(34),OR,'right');
 if(stuck>0){x.globalAlpha=.62*stuck;x.fillStyle=WH;x.fillRect(X,Y+84,w,h);x.globalAlpha=stuck;x.lineWidth=18;x.strokeStyle='#D5DEEA';x.beginPath();x.arc(X+w/2,Y+390,64,0,7);x.stroke();x.strokeStyle=OR;x.beginPath();x.arc(X+w/2,Y+390,64,t*7,t*7+1.7);x.stroke();x.globalAlpha=1}x.restore()}
const T=(s,c)=>[s,c],K='#8FB4FF',S='#FFFFFF',V='#FFB27F',C1='#7FE0B4';
const OLD=[[T('<ScrollView>',K)],[T('  {goods.',S),T('map',V),T('(g => (',S)],[T('    <Card ',C1),T('key={g.id} item={g} />',S)],[T('  ))}',S)],[T('</ScrollView>',K)]];
const NEW=[[T('<FlatList',K)],[T('  data',V),T('={goods}',S)],[T('  keyExtractor',V),T('={g => g.id}',S)],[T('  renderItem',V),T('={({ item }) => (',S)],[T('    <Card ',C1),T('item={item} />',S)],[T('  )}',S)],[T('/>',K)]];
const CY=500;
function code(L,t,a,cps,title,h,strike=0){rr(50,CY,980,h,26,INK);tx(title,90,CY+50,M(28,500),'#9DB0CE');for(let i=0;i<3;i++){x.fillStyle=[RED,'#F2B53C',GR][i];x.beginPath();x.arc(990-i*38,CY+40,11,0,7);x.fill()}
 let n=Math.floor(Math.max(0,t-a)*cps),cx=0,cy=0,done=true;L.forEach((l,i)=>{let X=90;const y=CY+118+i*52;x.letterSpacing=".02px";x.font=M(44);for(const [s,f] of l){if(n<=0){done=false;break}const q=s.slice(0,n);tx(q,X,y,M(44),f);X+=x.measureText(q).width;if(n<s.length){done=false}n-=s.length;cx=X;cy=y}
  x.letterSpacing='0px';
  if(strike>0){const k=cl(strike*L.length-i);if(k>0){let w=0;x.font=M(44);const full=l.map(q=>q[0]).join(''),ind=x.measureText(full.match(/^ */)[0]).width;w=x.measureText(full).width-ind;x.fillStyle=RED;x.fillRect(90+ind-6,y-18,(w+12)*k,9)}}});
 if(!strike&&(!done||Math.floor(t*3)%2===0)){x.fillStyle=OR;x.fillRect(cx+6||90,(cy||CY+118)-36,22,44)}}
function num(n,t,f,label){tx(String(n),540,1850,D(400),f,'center');if(label)tx(label,540,1552,M(34),INK,'center')}
function cnt(l,n,f,X,al){tx(l,X,972,M(34),INK,al);x.font=M(34);const w=x.measureText(l).width;if(al==='right')tx(n,X-w-16,974,D(76),f,'right');else tx(n,X+w+16,974,D(76),f)}
function s1(t){x.fillStyle=BG;x.fillRect(0,0,W,H);tiles(t,p(t,1.95,2.7),null);
 const k=1-io(p(t,1.95,2.35)),s=[[0,0],[.35,300],[.95,300],[1.02,980],[1.5,980],[1.56,1700],[3,1760]];let sc=0;for(let i=0;i<s.length-1;i++)if(t>=s[i][0])sc=lerp(s[i][1],s[i+1][1],p(t,s[i][0],s[i+1][0]));
 const st=(t>.4&&t<1.0)?p(t,.4,.5):(t>1.08&&t<1.5)?1:0;
 if(k>0){x.save();x.translate(0,(1-k)*1500);phone(t,270,690,540,1100,sc+260,st);x.restore();
 x.save();x.translate(0,-(1-k)*900);const j=st&&t<1.5?Math.sin(t*80)*5:0;x.translate(j,0);x.save();x.translate(540,300);x.rotate(-.03);rr(-470,-135,720,212,18,INK);tx('СПИСОК',-430,40,D(228),WH);x.restore();x.save();x.translate(540,510);x.rotate(.02);rr(-440,-128,930,208,18,OR);tx('ТОРМОЗИТ?',-405,42,D(fit('ТОРМОЗИТ?',228,860)),INK);x.restore();x.restore()}}
function s2(t){x.fillStyle=BG;x.fillRect(0,0,W,H);
 if(t<4.1)head(['1000 ТОВАРОВ','В ScrollView'],t,2.3,[INK,OR],150,165);else head(['ВИДНО 8','СОЗДАНО 1000'],t,4.1,[BL,OR],150,165);
 const k=out(p(t,2.2,2.5));x.save();x.translate(0,(1-k)*-60);x.globalAlpha=k;code(OLD,t,2.4,62,'Catalog.jsx · React Native · было',400);x.restore();
 const n=Math.round(1000*io(p(t,2.6,4.0)));tiles(t,p(t,1.95,2.7),null);
 // отмечаем 8 видимых
 const q=p(t,4.3,5.0);for(let i=0;i<8;i++)if(q*8>i){const z=back(cl(q*8-i));x.fillStyle=BL;x.fillRect(WX+i*P+10-10*z,WY+10-10*z,20*z,20*z)}
 if(t>4.9){x.strokeStyle=BL;x.lineWidth=7;x.strokeRect(WX-6,WY-7,8*P+12,P+13)}
 if(t>4.2){cnt('на экране',String(Math.min(8,Math.ceil(q*8))),BL,60)}
 const pu=t>5.3?1+.05*Math.exp(-(t-5.3)*5)*Math.sin((t-5.3)*30):1;x.save();x.translate(540,1720);x.scale(pu,pu);x.translate(-540,-1720);num(n,t,OR,'создано карточек');x.restore();
 if(t>5.5){const e=out(p(t,5.5,5.8));x.save();x.globalAlpha=e;x.translate(540,1160+(1-e)*40);x.rotate(-.04+.018*Math.sin((t-5.5)*7));{const z=1+.03*Math.sin((t-5.5)*9);x.scale(z,z)}rr(-450,-66,900,132,18,INK);tx('992 карточки никто не видит',0,17,M(48),WH,'center');x.restore()}}
function s3(t){x.fillStyle=BG;x.fillRect(0,0,W,H);
 if(t<8.7)head(['МЕНЯЕМ','НА FlatList'],t,6.85,[INK,BL],150,165);else head(['СРАЗУ 10,','ОСТАЛЬНЫЕ ПОТОМ'],t,8.7,[BL,INK],150,165);
 if(t<7.35)code(OLD,99,0,99,'Catalog.jsx · React Native · было',400,p(t,6.85,7.25));else code(NEW,t,7.35,105,'Catalog.jsx · React Native · стало',lerp(400,470,out(p(t,7.35,7.6))));
 const sh=t>8.45&&t<8.8?Math.sin(t*90)*12*(1-p(t,8.45,8.8)):0;x.save();x.translate(sh,0);
 x.save();x.translate(0,10);const g=p(t,8.45,8.7);if(g>0)for(let i=0;i<1000;i++){x.globalAlpha=.5*g;x.strokeStyle='#A9BAD2';x.lineWidth=2;x.strokeRect(WX+i%50*P+3,WY+Math.floor(i/50)*P+3,15,15)}x.globalAlpha=1;
 // окно созданных карточек едет по списку
 const go=io(p(t,9.7,11.5)),hi=Math.round(lerp(10,560,go)),lo=Math.max(0,hi-112);
 if(t<9.7)tiles(t,1,t>8.45?t-8.45:null);else{for(let i=lo;i<hi;i++){x.fillStyle=BL;x.fillRect(WX+i%50*P+2,WY+Math.floor(i/50)*P+2,17,17)}const v=hi-60;if(go>.1)for(let i=v;i<v+8;i++){x.fillStyle=OR;x.fillRect(WX+i%50*P,WY+Math.floor(i/50)*P,21,21)}}
 x.restore();
 const n=t<8.45?1000:t<9.7?Math.round(lerp(1000,10,out(p(t,8.45,9.0)))):hi-lo;num(n,t,t<8.45?OR:BL,'создано карточек');x.restore();
 if(t>8.9&&t<9.7){const e=out(p(t,8.9,9.1));x.globalAlpha=e;tx('← первая отрисовка: 10 карточек',245,1030,M(36),BL);x.globalAlpha=1}
 if(t>10.0){const e=out(p(t,10,10.25));x.save();x.globalAlpha=e;x.translate(0,(1-e)*30);rr(330,1290,700,96,16,WH);x.fillStyle=OR;x.fillRect(360,1325,26,26);tx('видно',402,1351,M(34),INK);x.fillStyle=BL;x.fillRect(560,1325,26,26);tx('создано с запасом',602,1351,M(34),INK);x.restore()}}
function s4(t){x.fillStyle=INK;x.fillRect(0,0,W,H);head(['ПЕРВАЯ ОТРИСОВКА','ПРИМЕРНО В 7 РАЗ БЫСТРЕЕ'],t,11.7,[WH,OR],180,200);
 const ms=io(p(t,11.95,13.35))*VA,full=940;const row=(y,l,v,f,sub)=>{const cur=Math.min(ms,v),dn=ms>=v;tx(l,70,y,M(50),WH);rr(70,y+34,full,120,16,'#223049');rr(70,y+34,Math.max(16,full*cur/VA),120,16,f);tx(Math.round(cur)+' мс',1010,y+4,D(120),dn?f:WH,'right');if(dn&&sub)tx(sub,70+Math.max(16,full*v/VA)+26,y+112,M(40),WH)};
 row(640,'FlatList',VB,'#6F86FF','готово');row(920,'ScrollView',VA,OR);
 // лента карточек под гонкой
 for(let i=0;i<9;i++){const X=((i*150-t*300)%1350+1350)%1350-150;rr(X,1560,130,170,16,i%3?'#223049':'#33456A');rr(X+16,1576,98,80,10,i%3?'#33456A':OR);x.fillStyle='#5A6B85';x.fillRect(X+16,1676,98,10);x.fillRect(X+16,1698,60,10)}
 const e=p(t,12.2,12.5);x.globalAlpha=e;tx('Тест для ролика: 1000 карточек, 5 запусков.',70,1190,M(34),'#C4D1E6');tx('react-native-web в Chrome,',70,1242,M(34),'#C4D1E6');tx('процессор замедлен в 4 раза, медиана.',70,1294,M(34),'#C4D1E6');x.globalAlpha=p(t,13.3,13.5);tx('На телефоне числа будут другими.',70,1366,M(34),OR);x.globalAlpha=1}
function s5(t){x.fillStyle=OR;x.fillRect(0,0,W,H);
 for(let i=0;i<40;i++){const X=(i%5)*230-20+(i%2)*20,Y=((Math.floor(i/5)*260+t*170)%2080)-160;x.globalAlpha=.13;rr(X,Y,200,230,22,INK);x.globalAlpha=1}
 head(['ПРОВЕРЬ','СВОЙ СПИСОК'],t,14.4,[INK,WH],180,240);
 const L=[['Длинный список','FlatList',BL,WH,14.95],['.map() в ScrollView','заменить',RED,WH,15.4],['Короткое меню','ScrollView ок',GR,WH,15.85]];
 L.forEach(([a,b,f,g,s],i)=>{const k=out(p(t,s,s+.3));if(k<=0)return;const y=690+i*190;x.save();x.translate((1-k)*(i%2?-1100:1100),0);rr(60,y,960,164,24,INK);rr(60,y,18,164,8,f);tx(a,112,y+66,M(44),WH);tx('→ '+b,112,y+130,M(48),f===BL?'#8FA2FF':f===RED?'#FF9A9F':'#7FE0B4');x.restore()});
 const k=out(p(t,16.3,16.6));if(k>0){x.save();x.translate(540,1345);x.scale(k,k);tx('Сохрани · @devbykabir',0,0,M(52),INK,'center');x.restore()}}
const VA=695,VB=102; // мс, медианы из test/run.py
const SC=[[0,s1],[2.2,s2],[6.8,s3],[11.65,s4],[14.35,s5]];
function draw(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.textBaseline='alphabetic';let i=SC.length-1;while(t<SC[i][0])i--;
 const k=i>=3?io(p(t,SC[i][0],SC[i][0]+.32)):1;if(k<1){SC[i-1][1](SC[i][0]-.001);x.save();x.beginPath();x.arc(540,i===3?1250:640,k*1500,0,7);x.clip();SC[i][1](t);x.restore()}else if(i===1&&t<2.4){s2(t);const e=1-io(p(t,1.95,2.35));if(e>0){x.save();x.translate(0,(1-e)*1500);phone(t,270,690,540,1100,2000,0);x.restore()}}else SC[i][1](t);
 x.globalAlpha=1;SUB.forEach(([s,a,b])=>sub(s,t,a,b))}
window.draw=draw;window.DUR=DUR;window.ready=1;
