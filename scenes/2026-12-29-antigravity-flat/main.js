// Пример плоского формата (canvas 2D)
const c=document.getElementById('o'),x=c.getContext('2d');await Promise.all(['900 50px Sofia','500 50px JB','700 50px JB'].map(f=>document.fonts.load(f,'Aя→−')));
const W=1080,H=1920,OR='#FF6A1A',INK='#17110C',CR='#FFEBDA',DUR=25;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),p=(t,a,b)=>cl((t-a)/(b-a)),lerp=(a,b,k)=>a+(b-a)*k;
const out=k=>1-Math.pow(1-k,4),inn=k=>k*k*k,io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const D=s=>`900 ${s}px Sofia`,M=(s,w=500)=>`${w} ${s}px JB`;
function rr(a,b,w,h,r,f){x.beginPath();x.roundRect(a,b,w,h,Math.max(0,Math.min(r,w/2,h/2)));x.fillStyle=f;x.fill()}
function tx(s,a,b,font,f,al='left'){x.font=font;x.fillStyle=f;x.textAlign=al;x.fillText(s,a,b)}
// big lines revealed through a mask; [text,size]
function lines(L,y,t,a,b,f,still){let mw=0;L.forEach(([s,z])=>{x.font=D(z);mw=Math.max(mw,x.measureText(s).width)});const q=Math.min(1,915/mw);L=L.map(([s,z])=>[s,z*q]);let yy=y<0?-y-L.slice(1).reduce((a,l)=>a+l[1]*.94,0):y;L.forEach(([s,z],i)=>{const h=z*.94;const ki=still?1:out(p(t,a+i*.09,a+.45+i*.09)),ko=inn(p(t,b-.28,b));
 if(ki>0&&ko<1){x.save();x.beginPath();x.rect(0,yy-h*.98,W,h*1.22);x.clip();tx(s,80,yy+(1-ki)*h*1.25-ko*h*1.3,D(z),f);x.restore()}
 yy+=h})}
const code=['async function loadCart(id) {','  const res = await api.get(id)','  if (!res.ok) return null','  const items = res.data','  return items.map(toCard)','}'];
function laptop(t){const k=inn(p(t,1.15,1.95)),s=Math.cos(k*Math.PI/2),hy=1330,w=780+60*Math.sin(k*Math.PI/2),h=540*s;
 if(h>2){rr(540-w/2,hy-h,w,h,26*s,INK);x.save();x.translate(540,hy);x.scale(w/780,s);x.beginPath();x.rect(-366,-516,732,492);x.clip();x.fillStyle='#2A201A';x.fillRect(-366,-516,732,492);
  let n=Math.floor(62+t*46);code.forEach((l,i)=>{const q=l.slice(0,Math.max(0,n));n-=l.length;if(q){tx(q,-326,-440+i*66,M(33),i%2?CR:'#FFB37F');if(n<0&&n>-l.length)x.fillRect(-326+x.measureText(q).width+4,-468+i*66,16,36)}});x.restore()}
 rr(90,hy-4,900,44,22,INK)}
function phoneShape(t){ // slab -> edge-on upright -> faces viewer
 const r=io(p(t,2.1,2.75)),f=out(p(t,2.7,3.35)),len=lerp(900,1060,r),th=lerp(44,600,f),cy=lerp(1348,1110,r);
 x.save();x.translate(540,cy);x.rotate(-Math.PI/2*(1-r)+0);rr(-th/2,-len/2,th,len,lerp(22,84,f),INK);
 if(f>.02){rr(-th/2+16*f,-len/2+16,th-32*f,len-32,lerp(6,68,f),'#2A201A')}x.restore();return f}
function phoneUI(t){x.save();x.translate(240,580);
 const a=p(t,3.2,3.5);x.globalAlpha=a;rr(230,38,140,34,17,INK);tx('Новая задача',300,140,M(30),'#C9A78F','center');x.globalAlpha=1;
 const msg=['Добавь тёмную','тему в приложение'],sent=out(p(t,6.2,6.5));let n=Math.floor(p(t,4.6,6.0)*31);
 const typed=msg.map(l=>{const q=l.slice(0,Math.max(0,n));n-=l.length;return q});
 const by=lerp(860,180,sent);
 if(t>3.4){x.globalAlpha=a;rr(44,by,512,142,38,sent>.5?OR:'#40312A');typed.forEach((q,i)=>{tx(q,78,by+62+i*50,M(36,700),sent>.5?INK:CR)});
  if(sent===0&&Math.floor(t*2.5)%2===0){const i=typed[1]?1:0;x.font=M(36,700);x.fillStyle=OR;x.fillRect(78+x.measureText(typed[i]).width+5,by+30+i*50,5,40)}x.globalAlpha=1}
 ['Читаю репозиторий','Меняю theme.css','Запускаю тесты'].forEach((s,i)=>{const a0=6.8+i*.75,k=out(p(t,a0,a0+.3)),d=p(t,a0+.6,a0+.75);if(k<=0)return;
  const y=396+i*66;x.globalAlpha=k;x.save();x.translate(66,y-11);
  if(d<1){x.rotate(t*7);x.beginPath();x.arc(0,0,15,0,4.4);x.lineWidth=5;x.strokeStyle=OR;x.stroke()}else{x.beginPath();x.arc(0,0,19,0,7);x.fillStyle=OR;x.fill();x.beginPath();x.moveTo(-8,0);x.lineTo(-2,7);x.lineTo(9,-7);x.lineWidth=5;x.lineCap='round';x.strokeStyle=INK;x.stroke()}
  x.restore();tx(s,104,y,M(34),CR);x.globalAlpha=1});
 const k=out(p(t,9.3,9.7));if(k>0){x.save();x.globalAlpha=k;x.translate(0,(1-k)*60);rr(36,580,528,196,28,INK);
  [['− background: #fff','#FF9C8A','#4A211B'],['+ background: #121212','#A6E3A1','#1F3A22'],['+ color: #f5f5f5','#A6E3A1','#1F3A22']].forEach(([s,f,b],i)=>{rr(48,594+i*57,504,53,10,b);tx(s,64,631+i*57,M(33),f)});
  const tap=Math.sin(p(t,11.0,11.25)*Math.PI);x.translate(300,850);x.scale(1-.06*tap,1-.06*tap);rr(-264,-48,528,96,48,OR);tx('Принять',0,13,M(38,700),INK,'center');x.restore()}
 x.restore()}
function dark(t){lines([['GOOGLE',210],['ANTIGRAVITY',255]],420,t,11.55,15.7,OR);
 [['Android и iOS',11.0],['Вышло 21 декабря',0],['Есть бесплатный план',0]].forEach(([s],i)=>{const a=12.3+i*.45,k=out(p(t,a,a+.4)),o=inn(p(t,15.42,15.7));if(k<=0||o>=1)return;const y=850+i*190;x.globalAlpha=k*(1-o);x.fillStyle='#57453A';x.fillRect(80,y-122,(920)*k,4);tx(s,80,y,D(118),CR);x.globalAlpha=1});
 const n=p(t,13.7,14)*(1-p(t,15.42,15.7));if(n>0){x.globalAlpha=n;tx('с недельным лимитом',80,1300,M(38),'#C9A78F');x.globalAlpha=1}
 if(t>15.6){lines([['ПРОВЕРЬ ОДНУ',240],['НАСТРОЙКУ',240]],440,t,15.75,21,OR);
  lines([['По умолчанию агент',116],['запускает команды',116],['без твоего «ок»',116]],820,t,16.4,21,CR);
  const k=out(p(t,17.6,18));if(k>0){x.save();x.globalAlpha=k;x.translate(0,(1-k)*50);tx('Settings → Permissions',80,1150,M(38),'#C9A78F');rr(80,1190,900,150,75,'#40312A');
   const s=io(p(t,18.7,19.15));rr(lerp(92,396,s),1202,lerp(292,572,s),126,63,OR);tx('Turbo',238,1279,M(44,700),s<.5?INK:'#C9A78F','center');tx('Request Review',682,1279,M(44,700),s<.5?'#C9A78F':INK,'center');x.restore()}}}
function wipe(cx,cy,k,f){if(k<=0)return false;x.beginPath();x.arc(cx,cy,k*2000,0,7);x.fillStyle=f;x.fill();return true}
function draw(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.textBaseline='alphabetic';x.fillStyle=OR;x.fillRect(0,0,W,H);
 if(t<11.9){const sh=t>1.95&&t<2.2?Math.sin((t-1.95)*90)*16*(1-p(t,1.95,2.2)):0;x.save();x.translate(0,sh);
  lines([['ЗАКРОЙ',345],['НОУТБУК',345]],480,t,0,2.1,INK,true);
  if(t<2.1)laptop(t);else{lines([['КОД ВСЁ РАВНО',212],['НАПИШЕТСЯ',212]],-530,t,2.3,4.5,INK);phoneShape(t);if(t>3.2)phoneUI(t)}
  lines([['ПИШЕШЬ ЗАДАЧУ',212],['С ТЕЛЕФОНА',212]],-530,t,4.5,6.7,INK);
  lines([['ИИ-АГЕНТ КОДИТ',206],['В ОБЛАКЕ',206]],-530,t,6.7,9.3,INK);
  lines([['СМОТРИШЬ ПРАВКИ',192],['И ПРИНИМАЕШЬ',192]],-530,t,9.3,12.5,INK);x.restore()}
 if(t>11.2&&t<21.5){x.save();const k=io(p(t,11.2,11.75));x.beginPath();x.arc(540,1430,k*2000,0,7);x.clip();x.fillStyle=INK;x.fillRect(0,0,W,H);dark(t);x.restore()}
 if(t>=20.7){const k=io(p(t,20.7,21.25));x.save();x.beginPath();x.arc(682,1265,k*2000,0,7);x.clip();x.fillStyle=OR;x.fillRect(0,0,W,H);
  lines([['ДОВЕРИШЬ',330],['ИИ СВОЙ',330],['КОД?',330]],560,t,21.0,99,INK);
  const q=out(p(t,21.7,22.1));x.globalAlpha=q;tx('Ответь в комментариях',80,1225+(1-q)*30,D(112),INK);tx('@devbykabir',80,1310+(1-q)*30,M(46,700),INK);x.globalAlpha=1;x.restore()}}
x.lang='ru';window.draw=draw;window.DUR=DUR;window.ready=1;
