// «ИИ поднял цену в 100 раз»: ценники и чеки. Цвет фона = статус: оранжевый (ошибка), жёлтый (полумера), зелёный (работает), тёмный (вывод).
const c=document.getElementById('o'),W=1080,H=1350,N=9;c.width=W;c.height=H;c.lang='ru';const x=c.getContext('2d');x.lang='ru';
await Promise.all(['900 50px Sofia','500 50px JB','700 50px JB'].map(f=>document.fonts.load(f,'Aя→−×№')));
const OR='#FF6A1A',INK='#14110F',CR='#FFEBDA',YE='#FFC629',GR='#0B7A4A',MINT='#B9F5CF',PA='#FFFDF8',RD='#D92314',MU='#6E655E';
const D=s=>`900 ${s}px Sofia`,M=(s,w=500)=>`${w} ${s}px JB`;
const tx=(s,a,b,f,col,al='left')=>{x.font=f;x.fillStyle=col;x.textAlign=al;x.fillText(s,a,b);return x.measureText(s).width};
const rr=(a,b,w,h,r,f)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill()};
const fit=(s,max,w=940)=>{x.font=D(max);return Math.min(max,max*w/x.measureText(s).width)};
const title=(L,col,y=70,max=168,w=940)=>{L.forEach((s,i)=>{const z=fit(s,max,w);y+=z*.79;tx(s,70,y,D(z),Array.isArray(col)?col[i]:col);y+=z*.13});return y};
const rot=(cx,cy,a,f)=>{x.save();x.translate(cx,cy);x.rotate(a);x.translate(-cx,-cy);f();x.restore()};
// ценник: лист с дыркой под крючок
function tag(a,b,w,h,f=PA,sh=true){if(sh){rr(a+14,b+16,w,h,26,'rgba(20,17,15,.22)')}rr(a,b,w,h,26,f)}
function hole(cx,cy,bg){x.beginPath();x.arc(cx,cy,22,0,7);x.fillStyle=bg;x.fill()}
// чек с рваным краем
function receipt(a,b,w,h){const p=(dx,dy,f)=>{x.beginPath();x.moveTo(a+dx,b+dy);const n=Math.round(w/40),s=w/n;for(let i=0;i<n;i++){x.lineTo(a+dx+(i+.5)*s,b+dy-18);x.lineTo(a+dx+(i+1)*s,b+dy)}x.lineTo(a+dx+w,b+dy+h);for(let i=n;i>0;i--){x.lineTo(a+dx+(i-.5)*s,b+dy+h+18);x.lineTo(a+dx+(i-1)*s,b+dy+h)}x.closePath();x.fillStyle=f;x.fill()};p(14,16,'rgba(20,17,15,.22)');p(0,0,PA)}
const dash=(a,b,w)=>{x.save();x.strokeStyle=INK;x.lineWidth=3;x.setLineDash([12,9]);x.beginPath();x.moveTo(a,b);x.lineTo(a+w,b);x.stroke();x.restore()};
function bar(a,b,w,h,col){let s=a,k=7;while(s<a+w){k=(k*73+41)%97;const q=3+k%8;if(s+q<=a+w){x.fillStyle=col;x.fillRect(s,b,q,h)}s+=q+4+k%6}}
function foot(i,col,bg){x.fillStyle=col;x.fillRect(0,1262,W,5);tx('@devbykabir',70,1320,M(34,700),col);rr(890,1276,120,60,12,col);tx(`${i+1}/${N}`,950,1318,M(34,700),bg,'center')}
const Tn=['1299','1 299,90 сом.','1,299.90','1.299,90','12.500','1 299,90 (nbsp)','Цена: 85,50 сом.','0','(пустая строка)','по запросу'];
function check(vals,bad,total,sub,col,y=372){const a=70,w=940,rh=65;receipt(a,y,w,rh*10+176);tx('НА ВХОДЕ',a+38,y+48,M(28,700),MU);tx('ФУНКЦИЯ ВЕРНУЛА',a+w-38,y+48,M(28,700),MU,'right');dash(a+38,y+68,w-76);
 Tn.forEach((s,i)=>{const yy=y+118+i*rh,b=bad[i];if(b)rr(a+20,yy-46,w-40,62,8,'#FFD9D2');tx(s,a+38,yy,M(37,b?700:500),b?RD:INK);tx(vals[i],a+w-38,yy,M(37,700),b?RD:INK,'right')});
 const z=y+118+9*rh+28;dash(a+38,z,w-76);tx(total,a+38,z+82,D(92),col);tx(sub[0],a+w-38,z+46,M(30,700),INK,'right');tx(sub[1],a+w-38,z+86,M(30),MU,'right')}
const C=[
()=>{x.fillStyle=OR;x.fillRect(0,0,W,H);const y=title(['ИИ ПОДНЯЛ ЦЕНУ','В 100 РАЗ'],[INK,PA],60,330);
 rot(540,880,-.035,()=>{tag(85,y+60,910,560);hole(540,y+104,OR);
  const w=tx('1 299,90 сом.',130,y+226,M(66,700),MU);x.strokeStyle=RD;x.lineWidth=10;x.beginPath();x.moveTo(120,y+214);x.lineTo(140+w,y+196);x.stroke();
  const z=fit('129 990',330,820);tx('129 990',130,y+226+z*.86,D(z),INK);
  bar(130,y+528,560,56,INK);tx('сом.',950,y+582,M(56,700),INK,'right')});
 tx('Код писал ИИ. Промпт: одна строка →',540,1222,M(39,700),INK,'center');foot(0,INK,OR)},
()=>{x.fillStyle=OR;x.fillRect(0,0,W,H);title(['ПЛОХОЙ ПРОМПТ'],INK,70,230);
 rot(540,500,.018,()=>{tag(70,320,940,400);tx('Напиши функцию parsePrice',118,420,M(50,700),INK);tx('на JavaScript, которая',118,496,M(50,700),INK);tx('парсит цену из строки.',118,572,M(50,700),INK);bar(118,630,420,48,INK)});
 tx('Тебе понятно. А ИИ не знает:',70,846,M(42,700),INK);
 ['откуда берутся строки','где копейки, а где тысячи','что вернуть, если цены нет'].forEach((s,i)=>{const y=930+i*92;rr(70,y-50,66,66,12,INK);tx('?',103,y+1,M(48,700),OR,'center');tx(s,164,y,M(46),INK)});foot(1,INK,OR)},
()=>{x.fillStyle=OR;x.fillRect(0,0,W,H);title(['КОД ЗАПУСТИЛСЯ.','А ЦЕНЫ СЛОМАНЫ'],[INK,PA],44,170);
 check(['1299','129990','1299.9','1299.9','12500','1299.9','8550','0','null','null'],{1:1,6:1},'8 ИЗ 10',['5 запусков из 5:','те же две ошибки'],RD);foot(2,INK,OR)},
()=>{x.fillStyle=OR;x.fillRect(0,0,W,H);title(['ВСЁ ИЗ-ЗА ТОЧКИ','В СЛОВЕ «СОМ.»'],[INK,PA],44,190);
 const S=[['Пришла строка','1 299,90 сом','.'],['Убрали буквы и пробелы','1299,90','.'],['Точка сбила поиск копеек','129990','.'],['Итог','129990','']];
 S.forEach((s,i)=>{const y=410+i*202,l=i===3;tag(70,y,940,168,l?INK:PA);tx(s[0],110,y+50,M(32,700),l?OR:MU);const w=tx(s[1],110,y+132,M(72,700),l?CR:INK);if(s[2]){x.fillStyle=RD;x.beginPath();x.arc(110+w+44,y+122,17,0,7);x.fill();x.strokeStyle=RD;x.lineWidth=6;x.beginPath();x.arc(110+w+44,y+122,34,0,7);x.stroke()}
  if(l)tx('цена ×100',970,y+128,M(52,700),OR,'right')});
 foot(3,INK,OR)},
()=>{x.fillStyle=YE;x.fillRect(0,0,W,H);title(['ДОБАВИМ В ПРОМПТ','ОДИН ПРИМЕР'],INK,44,190);
 tag(70,392,940,120,INK,false);tx('Пример: "1 299,90 сом." → 1299.9',540,466,M(44,700),YE,'center');
 const R=[['1 299,90 сом.','1299.9','5 из 5 верно',GR],['12.500','12.5','4 из 5 с ошибкой',RD],['по запросу','NaN','5 из 5 с ошибкой',RD]];
 R.forEach((r,i)=>{const y=556+i*178;tag(70,y,940,150);tx(r[0],110,y+66,M(46,700),INK);tx(r[2],110,y+118,M(32,700),r[3]);tx(r[1],970,y+112,D(112),r[3],'right')});
 tx('Пример починил одну цену,',70,1146,M(43,700),INK);tx('но остальное ИИ опять угадывал.',70,1206,M(43,700),INK);foot(4,INK,YE)},
()=>{x.fillStyle=GR;x.fillRect(0,0,W,H);title(['ХОРОШИЙ ПРОМПТ'],PA,50,230);
 tag(70,262,940,966);const G=[['ЗАДАЧА',['Напиши функцию parsePrice(text)','на JavaScript.']],['ЗАЧЕМ',['Загружаю прайсы поставщиков,','цены там пишут кто как.']],['ПРАВИЛА',['- верни число','- точка или запятая перед двумя последними','  цифрами отделяет дробную часть','- остальные точки, запятые и пробелы','  разделяют тысячи','- цены нет: верни null, не 0 и не NaN']],['ПРИМЕРЫ',['"1 299,90 сом." → 1299.9','"12.500" → 12500','"по запросу" → null']]];
 let y=292;G.forEach(([h,L])=>{x.font=M(32,700);const w=x.measureText(h).width;rr(104,y,w+36,50,10,GR);tx(h,122,y+37,M(32,700),PA);y+=50;L.forEach(s=>{y+=47;tx(s,104,y,M(35),INK)});y+=26});foot(5,PA,GR)},
()=>{x.fillStyle=GR;x.fillRect(0,0,W,H);title(['ТОТ ЖЕ ИИ,','ТЕ ЖЕ ТЕСТЫ'],[MINT,PA],44,150);
 check(['1299','1299.9','1299.9','1299.9','12500','1299.9','85.5','0','null','null'],{},'10 ИЗ 10',['5 запусков из 5','без ошибок'],GR);foot(6,PA,GR)},
()=>{x.fillStyle=INK;x.fillRect(0,0,W,H);title(['ШАБЛОН.','СОХРАНИ'],[CR,OR],44,172);
 [['1','ЗАДАЧА','что сделать и на чём'],['2','ЗАЧЕМ','откуда данные, где это работает'],['3','ПРАВИЛА','что вернуть и что делать,','если данных нет'],['4','ПРИМЕРЫ','3 штуки «вход → выход»,','один из них неудобный']].forEach((r,i)=>{const y=404+i*208;tag(70,y,940,180,PA,false);rr(70,y,150,180,26,OR);x.fillStyle=OR;x.fillRect(180,y,40,180);tx(r[0],145,y+140,D(150),INK,'center');tx(r[1],256,y+(r[3]?66:84),D(72),INK);tx(r[2],256,y+(r[3]?113:136),M(35),INK);if(r[3])tx(r[3],256,y+156,M(35),INK)});foot(7,CR,INK)},
()=>{x.fillStyle=INK;x.fillRect(0,0,W,H);title(['10 ИЗ 10','НЕ ГАРАНТИЯ'],[CR,OR],44,210);
 receipt(70,470,940,400);[['Модель','Claude Haiku 5.5'],['Промпты','3 варианта'],['Запуски','по 5 на каждый'],['Проверка','10 тестов']].forEach((r,i)=>{const y=542+i*68;tx(r[0],112,y,M(40),MU);tx(r[1],968,y,M(40,700),INK,'right')});dash(112,776,856);tx('Одна задача. На другой цифры будут другие.',540,832,M(33,700),INK,'center');
 tx('Хороший промпт убирает догадки.',70,966,M(43,700),CR);tx('Ошибки ловят только тесты.',70,1028,M(43,700),OR);
 const z=fit('КАКОЙ ТВОЙ САМЫЙ ЛЕНИВЫЙ ПРОМПТ?',120);tx('КАКОЙ ТВОЙ САМЫЙ ЛЕНИВЫЙ ПРОМПТ?',70,1190,D(z),CR);foot(8,CR,INK)}];
window.N=N;window.draw=i=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.textBaseline='alphabetic';C[i]()};window.ready=1;
