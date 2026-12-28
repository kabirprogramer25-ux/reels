import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
await Promise.all(['900 50px Sofia','500 50px JB','700 50px JB'].map(f=>document.fonts.load(f,'Aя→−№')));
const W=1080,H=1350,N=10,TW=4,TH=5,OR='#FF6A1A',INK='#17110C',CR='#FFEBDA',GR='#A6E3A1',RD='#FF9C8A';
let seed=11;const R=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*seed/2147483647};
const g=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});g.setPixelRatio(1);g.setSize(W*1.5,H*1.5,false);g.toneMapping=T.ACESFilmicToneMapping;g.toneMappingExposure=1.1;g.shadowMap.enabled=true;g.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene();S.background=new T.Color('#1a0d07');S.environment=new T.PMREMGenerator(g).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.38;
const mat=(c,r=.5,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,dithering:true,...o});
const mesh=(geo,m,par,x=0,y=0,z=0,cs=1)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=!!cs;o.receiveShadow=true;par.add(o);return o};
const D=s=>`900 ${s}px Sofia`,M=(s,w=500)=>`${w} ${s}px JB`;
const rr=(x,a,b,w,h,r,f)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill()};
const tx=(x,s,a,b,f,c,al='left')=>{x.font=f;x.fillStyle=c;x.textAlign=al;x.fillText(s,a,b)};
function ctex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;c.lang='ru';const x=c.getContext('2d');x.lang='ru';fn(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
function shape(w,h,r){const s=new T.Shape(),a=-w/2,b=-h/2;s.moveTo(a+r,b);s.lineTo(a+w-r,b);s.absarc(a+w-r,b+r,r,-Math.PI/2,0);s.lineTo(a+w,b+h-r);s.absarc(a+w-r,b+h-r,r,0,Math.PI/2);s.lineTo(a+r,b+h);s.absarc(a+r,b+h-r,r,Math.PI/2,Math.PI);s.lineTo(a,b+r);s.absarc(a+r,b+r,r,Math.PI,Math.PI*1.5);return s}
function face(w,h,r){const q=new T.ShapeGeometry(shape(w,h,r),16),P=q.attributes.position,u=q.attributes.uv;for(let i=0;i<P.count;i++)u.setXY(i,P.getX(i)/w+.5,P.getY(i)/h+.5);return q}
const ext=(s,d,b=.03)=>{const e=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:24});e.translate(0,0,-d/2);return e};
const poly=p=>{const s=new T.Shape();p.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s};
/* one long room: every card is a window onto it */
const LW=TW*N;
const wt=ctex(4000,512,(x,w,h)=>{x.fillStyle='#3a1d10';x.fillRect(0,0,w,h);for(let i=0;i<N;i++){const cx=(i+.5)*w/N,G=x.createRadialGradient(cx,400,10,cx,400,240);G.addColorStop(0,'rgba(226,100,38,.85)');G.addColorStop(.45,'rgba(150,62,26,.6)');G.addColorStop(1,'rgba(58,29,16,0)');x.fillStyle=G;x.fillRect(cx-260,0,520,h)}
 const V=x.createLinearGradient(0,0,0,h);V.addColorStop(0,'rgba(18,8,4,.92)');V.addColorStop(.6,'rgba(18,8,4,0)');x.fillStyle=V;x.fillRect(0,0,w,h)});
mesh(new T.PlaneGeometry(LW,5.6),new T.MeshBasicMaterial({map:wt,toneMapped:false}),S,LW/2,2.8,-2,0).receiveShadow=false;
const wood=ctex(4096,512,(x,w,h)=>{x.fillStyle='#8a4c26';x.fillRect(0,0,w,h);for(let i=0;i<420;i++){x.strokeStyle=`rgba(${R()>.5?'40,16,6':'200,120,66'},${R(.05,.2)})`;x.lineWidth=R(1,4);const y=R(0,h),a=R(0,w),l=R(600,2600);x.beginPath();x.moveTo(a,y);x.bezierCurveTo(a+l*.3,y+R(-9,9),a+l*.6,y+R(-9,9),a+l,y);x.stroke()}});
mesh(new T.BoxGeometry(LW+4,.3,9),new T.MeshStandardMaterial({map:wood,color:'#8d7a70',roughness:.55,dithering:true}),S,LW/2,-.15,2.5,0);
for(let i=0;i<=LW*2;i++){const X=i*.5+.25;mesh(new T.SphereGeometry(.045,12,8),new T.MeshBasicMaterial({color:'#ffcf8a',toneMapped:false}),S,X,3.0-.28*Math.sin((X%4)/4*Math.PI),-1.8,0)}
const key=new T.DirectionalLight('#ffc795',2.9);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-4,near:.1,far:30});key.shadow.bias=-.0006;key.shadow.normalBias=.02;key.shadow.radius=6;S.add(key,key.target);
const rim=new T.DirectionalLight('#6f96ff',1.5);rim.position.set(6,3,-3);S.add(rim,rim.target);rim.target.position.set(0,0,0);
const gold=mat('#ffb12e',.25,.85),blk=mat('#1d1613',.35,.5),orm=mat(OR,.35),cream=mat('#f3dcc6',.6);
const at=(i,dx=0)=>{const G=new T.Group();G.position.set(i*TW+TW/2+dx,0,0);S.add(G);return G};
/* the cable that runs through every card */
{const pts=[];for(let i=0;i<=80;i++){const X=1.2+i*(LW-2.2)/80;pts.push(new T.Vector3(X,.07+(i%16===8?.0:0),-.95+.42*Math.sin(X*1.57)+.12*Math.sin(X*3.3)))}
 mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),1400,.055,12),orm,S)}
/* 0 phone */
{const G=at(0);const ph=new T.Group();G.add(ph);const pw=1.72,phh=3.4;mesh(ext(shape(pw-.04,phh-.04,.24),.12),mat('#5a4c42',.3,.75),ph,0,0,-.05);mesh(face(pw-.03,phh-.03,.23),new T.MeshBasicMaterial({color:'#050403'}),ph,0,0,.042,0);
 const st=ctex(810,1640,(x,w,h)=>{x.fillStyle='#160e0a';x.fillRect(0,0,w,h);rr(x,w/2-105,28,210,50,25,'#000');tx(x,'Агент закончил',52,190,D(108),CR);tx(x,'+148  −36',54,256,M(42,700),'#c9a78f');
  const L=[['−','test("оплата")'],['+','const key = "sk_…"'],['+','catch (e) {}'],['+','npm i cart-magik'],['+','"WHERE id=" + id']];L.forEach(([s,c],i)=>{const y=300+i*112;rr(x,40,y,w-80,96,20,s==='+'?'#1F3A22':'#4A211B');tx(x,s+' '+c,66,y+63,M(41,700),s==='+'?GR:RD)});
  rr(x,40,930,w-80,190,60,OR);tx(x,'ПРИНЯТЬ',w/2,1068,D(150),INK,'center')});
 mesh(face(pw-.12,phh-.12,.19),new T.MeshBasicMaterial({map:st,toneMapped:false}),ph,0,0,.045,0);ph.position.set(-.1,1.42,8);ph.rotation.set(.12,-.26,.05);ph.scale.setScalar(.95);
 const cur=mesh(ext(poly([[0,0],[0,-1.0],[.24,-.78],[.42,-1.18],[.6,-1.1],[.43,-.72],[.75,-.7]]),.12,.04),mat('#fff4ea',.3),G,.42,1.14,9.4);cur.rotation.set(0,-.25,.1);cur.scale.setScalar(.7)}
/* 1 key */
{const G=at(1),k=new T.Group();G.add(k);mesh(new T.TorusGeometry(.36,.115,20,48),gold,k,-.72,0,0);mesh(new T.CylinderGeometry(.09,.09,1.5,24),gold,k,.38,0,0).rotation.z=Math.PI/2;[[.72,.34],[.98,.24]].forEach(([x,h])=>mesh(new RB(.15,h,.14,3,.03),gold,k,x,-h/2-.02,0));k.position.set(0,.88,.1);k.rotation.set(.1,-.35,.5);k.scale.setScalar(1.12)}
/* 2 box */
{const G=at(2),b=new T.Group();G.add(b);const f=ctex(512,440,(x,w,h)=>{x.fillStyle='#c98a4e';x.fillRect(0,0,w,h);for(let i=0;i<80;i++){x.fillStyle=`rgba(90,50,20,${R(.02,.07)})`;x.fillRect(0,R(0,h),w,R(1,4))}tx(x,'?',w/2,360,D(400),INK,'center')});const sd=mat('#b9783f',.85),fm=new T.MeshStandardMaterial({map:f,roughness:.85});
 mesh(new T.BoxGeometry(1.25,1.05,1.1),[sd,sd,sd,sd,fm,sd],b,0,.525,0);[[-.62,-1],[.62,1]].forEach(([x,s])=>{const p=new T.Group();p.position.set(x,1.05,0);b.add(p);mesh(new T.BoxGeometry(.6,.03,1.1),mat('#d79a5e',.85),p,s*.28,0,0);p.rotation.z=s*-.5+(s>0?.95:-.95)});
 const tp=mesh(new T.BoxGeometry(1.1,.02,.9),mat('#2a1509',1),b,0,1.04,0,0);b.rotation.y=.38}
/* 3 database + syringe */
{const G=at(3),d=new T.Group();G.add(d);[0,1,2].forEach(i=>{mesh(new T.CylinderGeometry(.6,.6,.36,64),mat(['#2f5d73','#3a7189','#4685a0'][i],.35,.25),d,0,.2+i*.42,0);const l=mesh(new T.SphereGeometry(.035,12,8),new T.MeshBasicMaterial({color:i===1?'#ff5a3c':'#a6e3a1'}),d,.12,.2+i*.42,.6,0)});d.position.x=-.42;
 const s=new T.Group();G.add(s);const gl=new T.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.3,roughness:.08,depthWrite:false});mesh(new T.CylinderGeometry(.15,.15,.85,32),gl,s,0,0,0,0);mesh(new T.CylinderGeometry(.125,.125,.5,32),mat('#ff4a1a',.3,0,{emissive:'#ff3a10',emissiveIntensity:.35}),s,0,-.16,0);mesh(new T.CylinderGeometry(.015,.015,.5,12),mat('#ddd',.2,1),s,0,-.66,0);mesh(new T.CylinderGeometry(.07,.13,.1,24),cream,s,0,-.46,0);mesh(new T.CylinderGeometry(.04,.04,.5,16),cream,s,0,.5,0);mesh(new T.CylinderGeometry(.17,.17,.05,32),cream,s,0,.76,0);mesh(new RB(.5,.05,.16,2,.02),cream,s,0,.42,0);s.position.set(.78,1.02,.35);s.rotation.z=-1.05}
/* 4 open padlock */
{const G=at(4),l=new T.Group();G.add(l);mesh(ext(shape(1.15,.88,.16),.34,.04),gold,l,0,.5,0);const kh=new T.Group();l.add(kh);mesh(new T.CylinderGeometry(.11,.11,.04,32),mat(INK,.6),kh,0,.56,.225).rotation.x=Math.PI/2;mesh(new T.BoxGeometry(.09,.26,.04),mat(INK,.6),kh,0,.42,.225);
 const c=new T.CatmullRomCurve3([[-.34,0,0],[-.34,.5,0],[-.24,.76,0],[0,.87,0],[.24,.76,0],[.34,.5,0],[.34,.34,0]].map(q=>new T.Vector3(...q)));const sh=new T.Group();sh.position.set(-.34,.86,0);l.add(sh);const m=mesh(new T.TubeGeometry(c,80,.085,20),mat('#d9d2cc',.2,.95),sh,.34,0,0);sh.rotation.y=-.75;sh.position.y=.98;l.rotation.y=.28;l.scale.setScalar(.86)}
/* 5 warning under a glass dome */
{const G=at(5);G.scale.setScalar(.92);mesh(new T.CylinderGeometry(.82,.88,.14,64),mat('#5b3420',.4),G,0,.07,0);const w=new T.Group();G.add(w);const tr=poly([[-.44,0],[.44,0],[0,.78]]);mesh(ext(tr,.12,.06),mat('#ff4a2a',.35,0,{emissive:'#ff2a10',emissiveIntensity:.5}),w);mesh(new RB(.1,.32,.05,3,.02),mat('#fff4ea',.4),w,0,.36,.13);mesh(new T.SphereGeometry(.06,20,14),mat('#fff4ea',.4),w,0,.1,.13);w.position.set(0,.24,0);w.rotation.y=-.22;
 const gl=new T.MeshPhysicalMaterial({color:'#dfeaff',transparent:true,opacity:.17,roughness:.03,clearcoat:1,side:T.DoubleSide,depthWrite:false});const pts=[[.72,0],[.72,.7]];for(let i=0;i<=16;i++){const a=i/16*Math.PI/2;pts.push([.72*Math.cos(a),.7+.68*Math.sin(a)])}mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(...q)),72),gl,G,0,.14,0,0);mesh(new T.SphereGeometry(.08,20,14),gold,G,0,1.58,0);
 const hl=mesh(new T.TorusGeometry(.72,.012,8,80),mat('#fff',.1,.2),G,0,.15,0,0);hl.rotation.x=Math.PI/2}
/* 6 tests, one is gone */
{const G=at(6);const ck=poly([[-.24,.02],[-.15,.11],[-.05,0],[.18,.25],[.27,.16],[-.05,-.17]]);[-1,0].forEach(i=>{const b=mesh(new RB(.74,.74,.3,5,.1),mat('#4c9a5a',.4),G,-.12+i*.86+.05,.38,0);const c=mesh(ext(ck,.05,.02),mat('#f4ffe9',.4),b,0,-.03,.18)});
 const b=mesh(new RB(.74,.74,.3,5,.1),mat('#6a5a50',.75),G,.98,.2,.35);b.rotation.set(-1.25,0,.35);const cr=new T.Group();b.add(cr);[.78,-.78].forEach(a=>{mesh(new RB(.46,.1,.05,2,.02),mat('#ff6a4a',.4),cr,0,0,.17).rotation.z=a});G.children.forEach((c,i)=>{if(i<2){c.rotation.y=.12}})}
/* 7 paper stack */
{const G=at(7);let y=0;for(let i=0;i<25;i++){const c=i%7===3?OR:(i%2?'#fff1e2':'#ecd6c0');const p=mesh(new T.BoxGeometry(1.15,.036,.86),mat(c,.85),G,R(-.07,.07),y+.02,R(-.05,.05));p.rotation.y=R(-.16,.16)+.25;y+=.044}
 const b=mesh(new RB(.56,.2,.36,5,.08),orm,G,0,y+.12,.05);b.rotation.y=.25}
/* 8 speech bubble */
{const G=at(8);const s=shape(1.75,1.05,.26);mesh(ext(s,.2,.05),orm,G,0,1.02,0).rotation.y=-.22;const t=mesh(ext(poly([[-.18,0],[.2,0],[-.3,-.42]]),.2,.04),orm,G,-.3,.52,.04);t.rotation.y=-.22;
 const q=new T.Group();q.position.set(0,1.02,0);q.rotation.y=-.22;G.add(q);[[.0,.24,1.2],[-.12,0,.96],[-.27,-.24,.66]].forEach(([x,y,w])=>mesh(new RB(w,.1,.06,3,.03),mat(INK,.5),q,x,y,.17))}
/* 9 bookmark + lamp */
{const G=at(9);const b=mesh(ext(poly([[-.42,0],[0,.36],[.42,0],[.42,1.42],[-.42,1.42]]),.2,.05),orm,G,-.25,.08,.1);b.rotation.y=.3;
 const l=new T.Group();l.position.set(1.0,0,-.95);l.scale.setScalar(.92);G.add(l);mesh(new T.CylinderGeometry(.3,.33,.08,48),blk,l,0,.04,0);mesh(new T.CylinderGeometry(.03,.03,1.25,16),blk,l,0,.65,0);const h=new T.Group();h.position.set(-.05,1.25,.05);h.rotation.z=-.25;l.add(h);mesh(new T.CylinderGeometry(.14,.42,.42,48,1,true),new T.MeshStandardMaterial({color:'#ffc36b',emissive:'#ff9a3a',emissiveIntensity:.9,side:T.DoubleSide}),h);mesh(new T.SphereGeometry(.13,20,14),new T.MeshBasicMaterial({color:'#fff3d6',toneMapped:false}),h,0,-.14,0,0)}
const TI=14*Math.PI/180,cy=.63;const cam=new T.OrthographicCamera(-TW/2,TW/2,TH/2,-TH/2,.1,80);
const oc=document.getElementById('o');oc.width=W;oc.height=H;const X=oc.getContext('2d');X.lang='ru';X.imageSmoothingQuality='high';const bl=document.createElement('canvas');bl.width=W/4;bl.height=H/4;const B=bl.getContext('2d');
const wrap=(s,f,mw)=>{X.font=f;const o=[];let l='';s.split(' ').forEach(w=>{const q=l?l+' '+w:w;if(X.measureText(q).width>mw&&l){o.push(l);l=w}else l=q});o.push(l);return o};
const sh=(b=30)=>{X.shadowColor='rgba(10,4,0,.6)';X.shadowBlur=b},ns=()=>{X.shadowBlur=0};
function big(ls,y,max=230,mw=900){X.font=D(max);const w=Math.max(...ls.map(l=>X.measureText(l[0]).width)),z=max*Math.min(1,mw/w);let q=y+z*.72;sh();ls.forEach(([s,c])=>{tx(X,s,W/2,q,D(z),c||CR,'center');q+=z*.9});ns();return q-z*.9}
function panel(y,h){sh(40);rr(X,60,y,W-120,h,44,'rgba(23,14,9,.94)');ns()}
const CH=[null,
 ['1','КЛЮЧИ В КОДЕ','Ищи в правках пароли и токены. Их место в .env, а сам .env должен быть в .gitignore.',['-','const key = "sk_live_9f2…"'],['+','const key = process.env.API_KEY']],
 ['2','ПАКЕТ, КОТОРОГО НЕТ','ИИ иногда выдумывает названия пакетов, а мошенники могут занять такое имя.',['$','npm view имя-пакета'],['>','смотри автора, дату, репозиторий']],
 ['3','ДЫРЯВЫЙ SQL','Ввод пользователя склеен со строкой запроса? Это SQL-инъекция.',['-','query("… WHERE id = " + id)'],['+','query("… WHERE id = $1", [id])']],
 ['4','ЧУЖОЙ ЗАКАЗ','Смени id в адресе. Открылся чужой заказ? Значит, никто не проверяет владельца.',['-','findOrder({ id })'],['+','findOrder({ id, userId: me.id })']],
 ['5','ОШИБКА МОЛЧИТ','Пустой catch прячет сбой: на вид всё работает, а заказы теряются.',['-','catch (e) {}'],['+','catch (e) { log(e); throw e }']],
 ['6','ТЕСТ ПРОПАЛ','Агент может удалить или отключить тест, чтобы всё стало зелёным.',['-','test.skip("оплата", …)'],['+','test("оплата", …)']],
 ['7','ЛИШНИЕ ПРАВКИ','Просил одну кнопку, а изменено 14 файлов? Пусть объяснит каждый или вернёт как было.',['$','git diff --stat'],['>','14 files changed']]];
window.N=N;window.draw=i=>{
 const cx=i*TW+TW/2;cam.position.set(cx,cy/Math.cos(TI)+Math.sin(TI)*30,Math.cos(TI)*30);cam.lookAt(cx,cy/Math.cos(TI),0);
 key.position.set(cx-4.5,8,6.5);key.target.position.set(cx,0,0);rim.position.set(cx+6,3,-3);rim.target.position.set(cx,0,0);
 g.render(S,cam);X.drawImage(g.domElement,0,0,W,H);
 B.globalCompositeOperation='copy';B.filter='brightness(.6) contrast(2.6) blur(8px)';B.drawImage(g.domElement,0,0,W/4,H/4);X.globalCompositeOperation='lighter';X.globalAlpha=.3;X.drawImage(bl,0,0,W,H);X.globalAlpha=1;X.globalCompositeOperation='source-over';
 if(i===0){sh();tx(X,'7 проверок кода от ИИ',W/2,150,D(100),CR,'center');ns();big([['НЕ ЖМИ'],['«ПРИНЯТЬ»',OR]],188,240,880);return}
 if(i<=7){const [n,t,b,c1,c2]=CH[i];
  const nz=290;X.font=D(nz);const NW=X.measureText(n).width,mw=900-NW-36;let z=172,ls;for(;;z-=4){ls=wrap(t,D(z),mw);if(ls.length<=2&&Math.max(...ls.map(l=>X.measureText(l).width))<=mw)break}
  const lh=z*.9,bt=(ls.length-1)*lh+z*.72,y0=92,HH=Math.max(bt,nz*.72);sh();tx(X,n,80,y0+(HH+nz*.72)/2,D(nz),OR);ls.forEach((l,k)=>tx(X,l,80+NW+36,y0+(HH-bt)/2+z*.72+k*lh,D(z),CR));ns();
  const bl2=wrap(b,D(60),870),h=48+bl2.length*61+22+2*80+26,y=1290-h;panel(y,h);bl2.forEach((l,k)=>tx(X,l,108,y+80+k*61,D(60),CR));
  [c1,c2].forEach(([s,c],k)=>{const yy=y+48+bl2.length*61+22+k*80;const col={'-':['#4A211B',RD,'−'],'+':['#1F3A22',GR,'+'],'$':['#33241b',CR,'$'],'>':['#33241b','#FFB37F','→']}[s];rr(X,90,yy,W-180,72,18,col[0]);tx(X,col[2]+' '+c,116,yy+50,M(38,700),col[1])});return}
 if(i===8){big([['ПУСТЬ ИИ САМ'],['ИЩЕТ ОШИБКИ',OR]],80,190,900);const ls=['Проверь этот diff как строгий ревьюер.','Найди: ключи в коде, несуществующие пакеты, SQL-инъекции, доступ к чужим данным, пустые catch, отключённые тесты и лишние правки.'];const a=ls.flatMap((s,k)=>wrap(s,M(35,700),850).map(l=>[l,k]));const h=70+a.length*50+92,y=1290-h;panel(y,h);a.forEach(([l,k],j)=>tx(X,l,108,y+76+j*50,M(35,700),k?CR:'#FFB37F'));tx(X,'Полный промпт — в описании',108,y+h-40,D(62),OR);return}
 big([['СОХРАНИ',OR]],80,300,900);sh();tx(X,'и открой перед следующим ревью',W/2,385,D(80),CR,'center');ns();panel(990,300);tx(X,'@devbykabir',W/2,1108,M(70,700),OR,'center');tx(X,'ИИ и разработка простым языком',W/2,1184,D(66),CR,'center');tx(X,'Подпишись, чтобы не пропустить',W/2,1250,D(56),'#c9a78f','center')};
window.ready=1;
