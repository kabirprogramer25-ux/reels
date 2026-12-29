import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
await Promise.all(['900 50px Sofia','500 50px JB','700 50px JB','800 50px TJ'].map(f=>document.fonts.load(f,'Aя→−✓ӣҳҷқӯ')));
const VO=await (await fetch('/scenes/2026-12-30-stazher-dushanbe/voice/env.json')).json();
const W=1080,H=1920,OR='#FF6A1A',INK='#17110C',CR='#FFEBDA';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),p=(t,a,b)=>cl((t-a)/(b-a)),L=(a,b,k)=>a+(b-a)*k;
const out=k=>1-Math.pow(1-k,4),inn=k=>k*k*k,io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,back=k=>1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);
let seed=5;const R=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*seed/2147483647};
const V=(a,b,k)=>a.map((v,i)=>L(v,b[i],k));
const track=(t,K,e=io)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0]){const k=e(p(t,K[i-1][0],K[i][0])),a=K[i-1][1],b=K[i][1];return Array.isArray(a)?V(a,b,k):L(a,b,k)}return K[K.length-1][1]};
const g=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});g.setSize(W,H,false);g.toneMapping=T.ACESFilmicToneMapping;g.toneMappingExposure=1.12;g.shadowMap.enabled=true;g.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene();S.background=new T.Color('#8cc8ee');S.environment=new T.PMREMGenerator(g).fromScene(new RoomEnvironment(),.04).texture;
const cam=new T.PerspectiveCamera(42,W/H,.05,300);
const mat=(c,r=.5,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,dithering:true,...o});
const mesh=(geo,m,par,x=0,y=0,z=0,cs=1)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=!!cs;o.receiveShadow=true;par.add(o);return o};
const D=s=>`900 ${s}px Sofia`,M=(s,w=500)=>`${w} ${s}px JB`,TJ=s=>`800 ${s}px TJ`;
const rr=(x,a,b,w,h,r,f)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill()};
const tx=(x,s,a,b,f,c,al='left')=>{x.font=f;x.fillStyle=c;x.textAlign=al;x.fillText(s,a,b)};
function ctex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;c.lang='ru';const x=c.getContext('2d');x.lang='ru';fn(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const basic=(o)=>new T.MeshBasicMaterial({toneMapped:false,...o});
/* ---------- office */
const wood=ctex(1024,512,(x,w,h)=>{x.fillStyle='#9a5a30';x.fillRect(0,0,w,h);for(let i=0;i<240;i++){x.strokeStyle=`rgba(${R()>.5?'50,20,8':'215,140,85'},${R(.04,.18)})`;x.lineWidth=R(1,4);const y=R(0,h);x.beginPath();x.moveTo(0,y);x.bezierCurveTo(w*.3,y+R(-12,12),w*.6,y+R(-12,12),w,y);x.stroke()}});
mesh(new RB(9,.22,2.7,3,.08),new T.MeshStandardMaterial({map:wood,roughness:.45,dithering:true}),S,0,-.11,.35);
const wall=mat('#7a4a34',.95);const WZ=-3.4;
mesh(new T.PlaneGeometry(14,3.2),wall,S,0,-1.35,WZ,0);mesh(new T.PlaneGeometry(14,4),wall,S,0,7.3,WZ,0);mesh(new T.PlaneGeometry(4,8),wall,S,-4.55,3,WZ,0);mesh(new T.PlaneGeometry(4,8),wall,S,4.55,3,WZ,0);
const fr=mat('#2a1d17',.5);[[0,.28,5.3,.16],[0,5.32,5.3,.16]].forEach(([x,y,w,h])=>mesh(new RB(w,h,.3,2,.03),fr,S,x,y,WZ));[-2.6,2.6].forEach(x=>mesh(new RB(.16,5.2,.3,2,.03),fr,S,x,2.8,WZ));mesh(new RB(.08,5,.14,2,.02),fr,S,0,2.8,WZ);mesh(new RB(5.2,.08,.14,2,.02),fr,S,0,3.7,WZ);
/* pendant lamps */
const lampM=new T.MeshStandardMaterial({color:OR,emissive:'#ff7a20',emissiveIntensity:.5,side:T.DoubleSide,roughness:.4}),bulbM=basic({color:'#fff0d0'});
[-1.55,1.55].forEach(x=>{mesh(new T.CylinderGeometry(.015,.015,3,8),fr,S,x,6.1,-1.6);mesh(new T.CylinderGeometry(.12,.5,.42,40,1,true),lampM,S,x,4.5,-1.6);mesh(new T.SphereGeometry(.14,20,14),bulbM,S,x,4.36,-1.6,0)});
mesh(new RB(9,3.4,.12,2,.03),mat('#6b3b22',.7),S,0,-1.9,1.5);
/* desk things */
const kb=ctex(1024,360,(x,w,h)=>{x.fillStyle='#2b2320';x.fillRect(0,0,w,h);for(let r=0;r<4;r++)for(let c=0;c<14;c++)rr(x,12+c*72,14+r*84,62,72,12,c===13&&r===1?OR:'#efe0d2')});
{const b=mesh(new RB(1.7,.09,.62,3,.04),mat('#2b2320',.5),S,-.1,.045,.55);const f=mesh(new T.PlaneGeometry(1.62,.55),new T.MeshStandardMaterial({map:kb,roughness:.6}),b,0,.047,0,0);f.rotation.x=-Math.PI/2}
{const m=mat('#4f7f86',.35);const G=new T.Group();G.position.set(-1.45,0,.95);S.add(G);mesh(new T.LatheGeometry([[0,0],[.22,0],[.25,.04],[.25,.52],[.22,.53],[.21,.5],[.21,.1],[0,.08]].map(q=>new T.Vector2(...q)),40),m,G);mesh(new T.TorusGeometry(.14,.035,12,28,Math.PI*1.15),m,G,-.25,.28,0).rotation.z=Math.PI*.43}
/* ---------- daytime city under the mountains */
const city=new T.Group();S.add(city);
const sky=new T.Mesh(new T.PlaneGeometry(120,70),basic({map:ctex(16,512,(x,w,h)=>{const G=x.createLinearGradient(0,0,0,h);G.addColorStop(0,'#3f8fd8');G.addColorStop(.6,'#8cc8ee');G.addColorStop(1,'#ffe0b8');x.fillStyle=G;x.fillRect(0,0,w,h)})}));sky.position.set(0,12,-70);city.add(sky);
const ridge=(z,y0,hh,c,snow,n,sd)=>{seed=sd;const pts=[];for(let i=0;i<=n;i++)pts.push([-34+68*i/n,y0+hh*(.45+.55*Math.abs(Math.sin(i*1.9+sd)))*R(.75,1.1)]);const s=new T.Shape();s.moveTo(-34,-14);pts.forEach(q=>s.lineTo(...q));s.lineTo(34,-14);const m=new T.Mesh(new T.ShapeGeometry(s),basic({color:c}));m.position.z=z;city.add(m);
 if(snow)pts.forEach((q,i)=>{if(i&&i<n&&q[1]>pts[i-1][1]&&q[1]>pts[i+1][1]){const l=pts[i-1],r_=pts[i+1],k=.36,j=.36,t=new T.Shape();const A=[L(q[0],l[0],k),L(q[1],l[1],k)],B_=[L(q[0],r_[0],j),L(q[1],r_[1],j)];t.moveTo(...q);t.lineTo(...A);t.lineTo(L(A[0],q[0],.45),A[1]+.35);t.lineTo(q[0],Math.min(A[1],B_[1])-.25);t.lineTo(L(B_[0],q[0],.45),B_[1]+.35);t.lineTo(...B_);const o=new T.Mesh(new T.ShapeGeometry(t),basic({color:'#ffffff'}));o.position.z=z+.05;city.add(o)}})};
ridge(-60,5,11,'#8fa9cf',1,16,7);ridge(-50,1.5,6.5,'#6f8f9c',0,20,13);ridge(-42,-1,3.6,'#5b8a5e',0,24,21);seed=99;
for(let i=0;i<46;i++){const z=-16-R(0,20),w=R(1.5,3),h=R(2,4.6),X=R(-15,15),c=['#f3e3cc','#e8c9a4','#dfe7ea','#f0b98c','#cfd9dc'][i%5];const t=ctex(128,192,(x,W_,H_)=>{x.fillStyle=c;x.fillRect(0,0,W_,H_);x.fillStyle='rgba(60,95,125,.75)';for(let a=0;a<4;a++)for(let d=0;d<6;d++)x.fillRect(12+a*29,12+d*30,17,18)});const o=new T.Mesh(new T.BoxGeometry(w,h,w),basic({map:t}));o.position.set(X,h/2-3.6,z);city.add(o)}
for(let i=0;i<34;i++){const o=new T.Mesh(new T.SphereGeometry(R(.5,1),14,10),basic({color:['#3f7d45','#4f9150','#35703f'][i%3]}));o.position.set(R(-11,11),-2.6+R(0,.5),-12-R(0,3));o.scale.y=1.4;city.add(o)}
/* ---------- robot */
const wh=mat('#ddd5cb',.34,.05),gy=mat('#4a4441',.4,.4),blk=mat('#0b0a0c',.42,.2),orM=mat(OR,.35);const bot=new T.Group();S.add(bot);
const body=mesh(new RB(1.15,1.15,.85,8,.34),wh,bot,0,.42,0);mesh(new T.CylinderGeometry(.16,.2,.3,28),gy,bot,0,1.05,0);
mesh(new RB(.36,.2,.05,3,.03),gy,body,0,-.28,.42);const chest=mesh(new T.SphereGeometry(.05,16,12),basic({color:OR}),body,.22,-.28,.45,0);
const strap=s=>{const c=new T.CatmullRomCurve3([[s*.2,.68,.1],[s*.27,.52,.34],[s*.16,.28,.44],[0,.1,.46]].map(q=>new T.Vector3(...q)));mesh(new T.TubeGeometry(c,30,.028,8),orM,body,0,-.02,0)};strap(1);strap(-1);
const badge=mesh(new RB(.5,.34,.03,3,.015),mat('#fff',.5),body,0,-.06,.47);mesh(new T.PlaneGeometry(.48,.32),new T.MeshStandardMaterial({map:ctex(480,320,(x,w,h)=>{x.fillStyle='#fff8f0';x.fillRect(0,0,w,h);x.fillStyle=OR;x.fillRect(0,0,w,80);tx(x,'IT-ОТДЕЛ',w/2,60,D(60),INK,'center');tx(x,'СТАЖЁР',w/2,220,D(150),INK,'center');tx(x,'ИИ',w/2,298,D(74),'#b0552a','center')}),roughness:.6}),badge,0,0,.017,0);
const hd=new T.Group();hd.position.set(0,1.62,0);bot.add(hd);mesh(new RB(1.5,1.14,1.12,10,.48),wh,hd);mesh(new RB(1.2,.76,.16,8,.075),blk,hd,0,-.02,.52);
mesh(new RB(.62,.44,.08,4,.035),orM,hd,0,.02,-.56);[-.1,0,.1].forEach(y=>mesh(new RB(.4,.045,.03,2,.012),gy,hd,0,.02+y,-.605));[-1,1].forEach(s=>{const e=mesh(new T.CylinderGeometry(.2,.2,.14,36),orM,hd,s*.79,0,0);e.rotation.z=Math.PI/2});mesh(new T.CylinderGeometry(.025,.025,.34,10),gy,hd,0,.7,0);const ant=mesh(new T.SphereGeometry(.09,24,16),basic({color:OR}),hd,0,.9,0);
const eyeM=basic({color:'#ff8a2a'});const eyes=[-1,1].map(s=>{const G=new T.Group();G.position.set(s*.27,0,.615);hd.add(G);const o=new T.Mesh(new T.CapsuleGeometry(.105,.11,8,20),eyeM);o.scale.z=.25;const h=new T.Mesh(new T.TorusGeometry(.115,.035,12,28,Math.PI),eyeM);h.scale.z=.4;h.position.y=-.04;G.add(o,h);return{G,o,h,s}});
const mouth=new T.Mesh(new T.CapsuleGeometry(.035,.2,8,16),eyeM);mouth.rotation.z=Math.PI/2;mouth.position.set(0,-.235,.61);mouth.scale.z=.3;hd.add(mouth);
const eyeL=new T.PointLight('#ff7a20',0,7,1.6);eyeL.position.set(0,1.6,1.3);bot.add(eyeL);
const bone=(r,m,par)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,1,18),m);o.castShadow=true;par.add(o);return o};const up=new T.Vector3(0,1,0),va=new T.Vector3(),vb=new T.Vector3(),vd=new T.Vector3();
const link=(o,a,b)=>{va.set(...a);vb.set(...b);vd.subVectors(vb,va);const l=vd.length();o.position.copy(va).addScaledVector(vd,.5);o.scale.y=l;o.quaternion.setFromUnitVectors(up,vd.normalize())};
function arm(par,s,r,m,hr,hm){const A=bone(r,m,par),B=bone(r,m,par),E=mesh(new T.SphereGeometry(r*1.15,20,14),m,par),h=mesh(new T.SphereGeometry(hr,28,20),hm,par),th=mesh(new T.SphereGeometry(hr*.42,16,12),hm,par);
 return(sh,ha)=>{const mid=[(sh[0]+ha[0])/2+s*.24,(sh[1]+ha[1])/2-.2,(sh[2]+ha[2])/2];link(A,sh,mid);link(B,mid,ha);E.position.set(...mid);h.position.set(...ha);th.position.set(ha[0]-s*hr*.75,ha[1]+hr*.55,ha[2]+hr*.3)}}
const aL=arm(bot,-1,.075,gy,.17,wh),aR=arm(bot,1,.075,gy,.17,wh);
/* ---------- team */
function person(x,z,hoodie,skin,hair,st){const G=new T.Group();G.position.set(x,-3,z);S.add(G);const hm=mat(hoodie,.8),sk=mat(skin,.6),hr=mat(hair,.75);mesh(new T.CapsuleGeometry(.44,.75,10,28),hm,G,0,.15,0);const H_=new T.Group();H_.position.set(0,1.28,0);G.add(H_);const he=mesh(new T.SphereGeometry(.46,36,28),sk,H_);he.scale.set(1,1.06,.95);
 const cap=mesh(new T.SphereGeometry(.5,36,20,0,Math.PI*2,0,Math.PI*(st===1?.5:.42)),hr,H_,0,.05,-.05);cap.rotation.x=-.32;if(st===1){mesh(new T.SphereGeometry(.24,24,18),hr,H_,0,.55,-.2)}if(st===2){for(let i=0;i<7;i++)mesh(new T.SphereGeometry(.15,14,10),hr,H_,-.33+i*.11,.44+.06*Math.sin(i*2),.02)}
 const ey=[-1,1].map(s=>{const w=mesh(new T.SphereGeometry(.1,20,14),mat('#fff',.3),H_,s*.17,.04,.4,0);w.scale.z=.5;return mesh(new T.SphereGeometry(.05,14,10),basic({color:'#1a1210'}),H_,s*.17,.04,.455,0)});
 if(st!==1){[-1,1].forEach(s=>mesh(new T.TorusGeometry(.145,.018,10,32),mat('#1a1210',.3),H_,s*.17,.04,.46));mesh(new RB(.08,.02,.02,1,.005),mat('#1a1210',.3),H_,0,.05,.48)}
 const mo=mesh(new T.SphereGeometry(.12,20,14),basic({color:'#4a1410'}),H_,0,-.2,.4,0);mesh(new T.TorusGeometry(.3,.09,12,30),hm,G,0,.88,0).rotation.x=Math.PI/2;const a1=arm(G,-1,.1,hm,.12,sk),a2=arm(G,1,.1,hm,.12,sk);return{G,H_,mo,a1,a2,x,z,ey}}
const cli=person(-1.2,-.95,'#27406e','#d9a077','#1c1210',0);
{const G=cli.G;mesh(new RB(.3,.34,.06,3,.02),mat('#ffffff',.7),G,0,.62,.4);mesh(new RB(.1,.42,.05,2,.02),mat(OR,.6),G,0,.5,.445);mesh(new RB(.3,.045,.05,2,.02),mat('#1c1210',.8),cli.H_,0,-.1,.45)}
/* sticky notes + confetti */
/* props: boxes, cash, clock, monitor, price sign */
const boxM=mat('#c98a4e',.85),tape=mat('#f0c48a',.8);const boxes=[[-.2,.0],[.42,.0],[.1,1]].map(([x,l],i)=>{const G=new T.Group();S.add(G);mesh(new RB(.58,.5,.5,2,.02),boxM,G,0,.25,0);mesh(new RB(.1,.505,.51,1,.005),tape,G,0,.25,0);G.userData={x:x-.1,y:l*.5,z:.75,i};return G});
const bill=ctex(512,240,(x,w,h)=>{x.fillStyle='#bfe3c4';x.fillRect(0,0,w,h);x.lineWidth=12;x.strokeStyle='#3f8a5a';x.strokeRect(14,14,w-28,h-28);tx(x,'100',w/2,150,D(150),'#22603c','center');tx(x,'СОМОНӢ',w/2,205,TJ(46),'#22603c','center')});
const bills=[0,1,2,3,4].map(i=>{const o=mesh(new T.PlaneGeometry(.86,.4),new T.MeshStandardMaterial({map:bill,side:T.DoubleSide,roughness:.8}),S);o.userData={x:-.25+(i-2)*.15,q:R(-.35,.35)};return o});
const clock=new T.Group();S.add(clock);mesh(new T.CylinderGeometry(.5,.5,.16,48),orM,clock).rotation.x=Math.PI/2;mesh(new T.CircleGeometry(.42,48),mat('#fff8ee',.6),clock,0,0,.085,0);for(let i=0;i<12;i++){const a=i*Math.PI/6;mesh(new RB(.03,.08,.02,1,.005),gy,clock,Math.sin(a)*.35,Math.cos(a)*.35,.09,0).rotation.z=-a}
const hand=(l,w)=>{const P=new T.Group();P.position.z=.11;clock.add(P);mesh(new RB(w,l,.025,2,.01),gy,P,0,l/2-.03,0,0);return P};const hM=hand(.34,.035),hH=hand(.22,.05);[-1,1].forEach(q=>{const b=mesh(new T.SphereGeometry(.15,20,14),orM,clock,q*.33,.48,0);b.scale.y=.75});
const mon=new T.Group();S.add(mon);mesh(new RB(2.36,1.72,.12,4,.05),gy,mon,0,1.28,0);mesh(new T.CylinderGeometry(.07,.07,.5,20),gy,mon,0,.3,-.05);mesh(new T.CylinderGeometry(.42,.46,.06,40),gy,mon,0,.03,-.05);
const siteT=ctex(1130,810,()=>{});const siteX=siteT.image.getContext('2d');mesh(new T.PlaneGeometry(2.24,1.6),basic({map:siteT}),mon,0,1.28,.063,0);
function site(t,on){const x=siteX,w=1130,h=810;x.fillStyle='#FFF4EA';x.fillRect(0,0,w,h);const G=x.createLinearGradient(0,0,w,0);G.addColorStop(0,'#ff6a1a');G.addColorStop(1,'#ff2d6f');x.fillStyle=G;x.fillRect(0,0,w,150);tx(x,'МЕГАМАРКЕТ',40,112,D(120),'#fff');rr(x,w-300,42,260,66,33,'#ffffff');tx(x,'корзина: 0',w-170,86,M(30,700),INK,'center');
 for(let i=0;i<3;i++){const X=40+i*360,k=out(p(t,on+.15+i*.12,on+.45+i*.12));if(k<=0)continue;x.save();x.translate(X+165,470);x.scale(k,k);x.translate(-165,-290);rr(x,0,0,330,560,30,'#ffffff');x.setLineDash([18,14]);x.lineWidth=6;x.strokeStyle='#d9b79c';x.strokeRect(24,24,282,300);x.setLineDash([]);tx(x,'?',165,238,D(230),'#e6c7ae','center');tx(x,'Товар',165,420,D(76),INK,'center');rr(x,45,455,240,70,35,'#eadbce');tx(x,'скоро…',165,502,M(34,700),'#8a6a55','center');x.restore()}siteT.needsUpdate=true}
const sign=new T.Group();S.add(sign);mesh(new T.CylinderGeometry(.03,.03,1.1,12),gy,sign,0,-.35,0);mesh(new RB(1.5,.82,.08,4,.05),orM,sign,0,.5,0);mesh(new T.PlaneGeometry(1.4,.72),basic({map:ctex(980,504,(x,w,h)=>{x.fillStyle='#fff4ea';x.fillRect(0,0,w,h);tx(x,'600',w/2,275,D(330),INK,'center');tx(x,'СОМОНӢ',w/2,430,TJ(128),OR,'center')})}),sign,0,.5,.045,0);
const conf=[];for(let i=0;i<150;i++){const o=new T.Mesh(new T.PlaneGeometry(.1,.17),new T.MeshStandardMaterial({color:[OR,'#ffd84d','#8fd3c7','#fff4ea','#f7728a'][i%5],side:T.DoubleSide,roughness:.6}));S.add(o);conf.push({o,x:R(-1,1),y:R(.6,1.3),z:R(-.3,.8),s:i%2?1:-1,q:R(2,9),d:R(0,.25)})}
/* ---------- light */
const key=new T.SpotLight('#ffe2bd',150,30,.6,.7,1.7);key.position.set(-3.6,7,6.5);key.target.position.set(0,.8,-.4);key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.bias=-.0005;key.shadow.normalBias=.025;key.shadow.radius=5;S.add(key,key.target);
const pl=[-1.55,1.55].map(x=>{const l=new T.PointLight('#ffad62',22,12,1.7);l.position.set(x,4.0,-1.5);S.add(l);return l});const moonL=new T.DirectionalLight('#86a4ff',0);moonL.position.set(3,6,-6);S.add(moonL);const fill=new T.PointLight('#7f9cff',10,14,1.7);fill.position.set(4,2.5,3);S.add(fill);
const torch=new T.PointLight('#fff2dc',0,9,1.6);torch.position.set(0,.6,2.6);S.add(torch);
/* ---------- overlay */
const oc=document.getElementById('o'),X=oc.getContext('2d');X.lang='ru';const bl=document.createElement('canvas');bl.width=W/4;bl.height=H/4;const B=bl.getContext('2d');
function title(ls,t,a,b,o={}){if(t<a||t>b)return;const y1=o.y||470,z0=o.z||200;let mw=0;X.font=D(z0);ls.forEach(l=>mw=Math.max(mw,X.measureText(l[0]).width));const z=z0*Math.min(1,(o.w||920)/mw),h=z*.92;
 ls.forEach(([s,c],i)=>{const d=o.st||.07,k=o.still?1:out(p(t,a+i*d,a+.3+i*d)),q=inn(p(t,b-.15,b)),y=y1-(ls.length-1-i)*h;X.save();X.beginPath();X.rect(0,y-h*1.02,W,h*1.26);X.clip();X.shadowColor='rgba(8,4,2,.75)';X.shadowBlur=36;tx(X,s,W/2,y+(1-k)*h*1.3-q*h*1.35,D(z),c||CR,'center');X.restore()});
 if(o.sub){X.globalAlpha=out(p(t,a+.35,a+.65))*(1-p(t,b-.15,b));X.shadowColor='rgba(8,4,2,.9)';X.shadowBlur=20;tx(X,o.sub,W/2,y1+84,M(44,700),CR,'center');X.shadowBlur=0;X.globalAlpha=1}}
const Q={n1:.35,c1:2.05,s1:5.55,c2:8.1,s2:9.95};const END=12.0;
const env=(k,t)=>{const i=(t-Q[k])*30;const e=VO.env[k];return i<0||i>=e.length?0:e[Math.floor(i)]};
const CAP=[['n1',0,1.6,'К ИИ-стажёру пришёл клиент','Муштарӣ назди коромӯзи зеҳни сунъӣ омад'],['c1',0,1.43,'Мне сайт, как Амазон','Ба ман сайт лозим, мисли Амазон'],['c1',1.45,2.43,'500 сомони','Панҷсад сомонӣ'],['c1',2.45,3.3,'До завтра','То пагоҳ'],['s1',0,.72,'Готово!','Тайёр!'],['s1',.74,1.9,'За три секунды','Дар се сония'],['c2',0,.6,'Отлично!','Офарин!'],['c2',.62,1.7,'А где товары?','Молҳо куҷоянд?'],['s2',0,1.95,'Товары — в версии за 600','Молҳо дар версияи шашсад сомонӣ']];
const wrap=(s,f,mw)=>{X.font=f;const o=[];let l='';s.split(' ').forEach(w=>{const q=l?l+' '+w:w;if(X.measureText(q).width>mw&&l){o.push(l);l=w}else l=q});o.push(l);return o};
function caption(t){if(window.COVER)return;for(const [k,a,b,ru,tj] of CAP){const u=t-Q[k];if(u<a||u>=b)continue;const q=out(p(u,a,a+.16)),who=k[0]==='s'?OR:'#ffffff';const fit=(s_,m,n,mw,F=D)=>{let z=m;while(z>n&&(X.font=F(z),X.measureText(s_).width>mw))z-=2;X.font=F(z);return X.measureText(s_).width<=mw?[z,[s_]]:[m*.92,wrap(s_,F(m*.92),mw)]};const [zA,A]=fit(ru,122,92,900),[zB,B_]=fit(tj,64,46,900,TJ);const lA=zA*.9,lB=zB*1.1,h=30+A.length*lA+16+B_.length*lB+26,y=1265;X.save();X.globalAlpha=q;X.translate(W/2,y+h/2);X.scale(.86+.14*back(q),.86+.14*back(q));X.translate(-W/2,-h/2);X.font=D(zA);const wA=Math.max(...A.map(l=>X.measureText(l).width));X.font=TJ(zB);const wB=Math.max(...B_.map(l=>X.measureText(l).width)),w=Math.max(wA,wB)+80;X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=40;rr(X,W/2-w/2,0,w,h,40,'rgba(20,12,8,.9)');X.shadowBlur=0;A.forEach((l,i)=>tx(X,l,W/2,30+zA*.76+i*lA,D(zA),who,'center'));B_.forEach((l,i)=>tx(X,l,W/2,30+A.length*lA+16+zB*.74+i*lB,TJ(zB),'#ffcf9f','center'));X.restore();return}}
window.draw=t=>{
 key.intensity=125;pl.forEach(l=>l.intensity=5);lampM.emissiveIntensity=.12;bulbM.color.set('#fff0d0').multiplyScalar(.9);S.environmentIntensity=.42;moonL.intensity=1.3;moonL.color.set('#cfe6ff');fill.intensity=7;torch.intensity=0;eyeL.intensity=.5;
 const talkR=Math.max(env('s1',t),env('s2',t)),talkC=Math.max(env('c1',t),env('c2',t));const build=t>5.75&&t<7.45;
 /* robot */
 const hop=t>Q.s2+1.75?Math.abs(Math.sin((t-Q.s2-1.75)*6))*.12*(1-p(t,12.6,13.2)):0;bot.position.set(.62,.05*Math.sin(t*2.6)+hop,-1.05);bot.rotation.y=track(t,[[0,0],[.5,0],[.9,-.38],[5.5,-.38],[5.75,0],[7.5,0],[7.9,-.3],[9.8,-.3],[10.1,-.12],[12,-.12],[12.4,-.35]]);
 hd.rotation.set(track(t,[[0,0],[5.6,0],[5.8,.28],[7.35,.28],[7.6,-.05],[12,0]])+(build?.05*Math.sin(t*34):0)+talkR*.05,track(t,[[0,0],[.5,0],[.8,-.35],[5.4,-.35],[5.7,0],[7.6,0],[8,-.3],[9.9,-.3],[10.2,.05],[11.9,.05],[12.3,-.5],[13.2,-.5],[13.6,0]]),track(t,[[0,0],[2.9,0],[3.1,.16],[3.6,.16],[3.8,0],[4.5,0],[4.7,-.16],[5.2,-.16],[5.5,0],[9.9,0],[10.3,.2],[11.7,.2],[12.2,0]]));
 const ty=(q)=>build?Math.abs(Math.sin(t*30+q))*.2:0;
 const lh=track(t,[[0,[-.8,.18,.9]],[5.6,[-.8,.18,.9]],[5.8,[-.4,.26,1.45]],[7.4,[-.4,.26,1.45]],[7.65,[-1.05,1.7,.3]],[8.6,[-1.05,1.7,.3]],[8.9,[-.8,.18,.9]],[12,[-.8,.18,.9]],[12.3,[-1.1,.95,.6]]]);
 const rh=track(t,[[0,[.8,.18,.9]],[.4,[.8,.18,.9]],[.6,[1.1,1.7,.4]],[1.5,[1.1,1.7,.4]],[1.8,[.8,.18,.9]],[5.6,[.8,.18,.9]],[5.8,[.4,.26,1.45]],[7.4,[.4,.26,1.45]],[7.65,[1.05,1.7,.3]],[8.6,[1.05,1.7,.3]],[8.9,[.8,.18,.9]],[9.85,[.8,.18,.9]],[10.15,[.98,1.15,.75]],[14.9,[.98,1.15,.75]]]);
 aL([-.56,.72,0],[lh[0],lh[1]+ty(0),lh[2]]);aR([.56,.72,0],[rh[0]+(t>.6&&t<1.5?Math.sin(t*17)*.18:0),rh[1]+ty(1.6),rh[2]]);
 const happy=(t>.5&&t<1.6)||(t>7.5&&t<8.9)||(t>10.2&&t<13.2);let bk=1;[.2,2.4,4.0,5.2,9.3,13.7,14.5].forEach(b=>{const q=Math.abs(t-b);if(q<.08)bk=Math.min(bk,.08+q/.08*.92)});
 eyes.forEach(e=>{e.o.visible=!happy;e.h.visible=happy;e.G.position.set(e.s*.27,.06,.615);e.o.scale.set(1,bk*(build?.6:1),.25)});eyeM.color.set('#ff8a2a').multiplyScalar(1.15);mouth.visible=talkR>.08;mouth.scale.set(1+talkR*2.4,.55+.35*talkR,.3);ant.material.color.set(OR).multiplyScalar(build?(Math.sin(t*44)>0?1.8:.5):1.05);
 /* client */
 const ci=back(p(t,.3,.75)),jaw=t>Q.s2+1.0?out(p(t,Q.s2+1.0,Q.s2+1.2)):0;cli.G.visible=true;cli.G.position.set(-1.2-(1-Math.min(1,ci))*1.4,L(-3,.05,ci)+Math.abs(Math.sin(t*9))*.05*(talkC>.1?1:0),-.95);cli.G.rotation.y=track(t,[[0,.3],[2,.45],[8,.35],[9.9,.45],[12,.45],[12.5,.12]]);
 cli.H_.rotation.set(talkC*.09-(jaw?.06:0),track(t,[[0,.2],[7.5,.2],[7.9,-.02],[8.7,-.02],[9,.3],[12,.3],[12.5,-.05]]),track(t,[[0,0],[3.4,0],[3.6,-.1],[4.4,-.1],[4.6,.08],[5.3,0]]));cli.mo.scale.set(jaw?1.25:.95+.2*talkC,jaw?1.7:.16+talkC*1.0,.4);
 const cl_=track(t,[[0,[-.6,.1,.6]],[2.05,[-.6,.1,.6]],[2.35,[-.85,1.25,.65]],[3.4,[-.85,1.25,.65]],[3.7,[-.55,.35,.7]],[8.6,[-.55,.35,.7]],[11,[-.55,.35,.7]],[11.25,[-.36,1.05,.62]]]),cr=track(t,[[0,[.6,.1,.6]],[2.05,[.6,.1,.6]],[2.35,[.95,1.15,.6]],[3.35,[.95,1.15,.6]],[3.55,[.8,.55,1.2]],[4.35,[.8,.55,1.2]],[4.6,[.75,1.6,.5]],[5.4,[.6,.3,.7]],[8.6,[.6,.3,.7]],[8.85,[1.0,1.05,.8]],[9.6,[1.0,1.05,.8]],[11,[.6,.3,.7]],[11.25,[.36,1.05,.62]]]);cli.a1([-.42,.62,.1],cl_);cli.a2([.42,.62,.1],cr);
 /* props */
 const t1=Q.c1+.62,t2=Q.c1+1.5,t3=Q.c1+2.42,gone=1-inn(p(t,5.45,5.7));
 boxes.forEach(b=>{const u=b.userData,k=back(p(t,t1+u.i*.11,t1+.3+u.i*.11))*gone;b.visible=k>.01;b.scale.setScalar(Math.max(.001,k));b.position.set(u.x,u.y+(1-Math.min(1,k))*1.2,u.z);b.rotation.y=.25+u.i*.3});
 bills.forEach((b,i)=>{const k=p(t,t2+i*.09,t2+.42+i*.09);b.visible=k>0&&gone>.01;b.position.set(-.35+b.userData.x*.6,L(3.6,.03+i*.012,inn(k)*.6+k*.4),1.32);b.rotation.set(-Math.PI/2+(1-k)*2.2,(1-k)*2,b.userData.q);b.scale.setScalar(Math.max(.001,gone))});
 const ck=back(p(t,t3-.05,t3+.25))*gone;clock.visible=ck>.01;clock.scale.setScalar(Math.max(.001,ck*1.05));clock.position.set(-.05,2.75+.05*Math.sin(t*6),.2);clock.rotation.z=t>t3+.2?.14*Math.sin(t*55)*(1-p(t,t3+.9,t3+1.1)):0;hM.rotation.z=-t*9;hH.rotation.z=-t*1.1;
 const mk=back(p(t,7.3,7.65))*(1-inn(p(t,9.8,10.0)));mon.visible=mk>.01;mon.scale.setScalar(Math.max(.001,mk));mon.position.set(-.08,0,.95);mon.rotation.y=(1-out(p(t,7.3,7.85)))*Math.PI*2.2;if(mon.visible)site(t,7.75);
 const sg=back(p(t,10.0,10.35));sign.visible=sg>.01;sign.scale.setScalar(Math.max(.001,sg*(1+.08*Math.sin(p(t,Q.s2+1.15,Q.s2+1.5)*Math.PI))));sign.position.set(L(1.42,1.3,io(p(t,END,END+.6))),1.72+bot.position.y,-.2);sign.rotation.set(0,-.18,-.06+.03*Math.sin(t*5));
 conf.forEach((c,i)=>{const u=t-7.62-c.d;const vis=u>0&&t<9.4;c.o.visible=vis;if(vis){c.o.position.set(c.s*2.1-c.s*(1.9*c.y+c.x*.7)*(1-Math.exp(-u*2.4)),.3+4.6*c.y*(1-Math.exp(-u*2.6))-1.05*u*u*.75,-.4+c.z*1.4);c.o.rotation.set(u*c.q,u*c.q*.7,c.x*3)}});
 /* camera */
 let c,l,ro=0;
 if(t<2.0){const k=p(t,0,2);c=V([.6,2.0,9.0],[-.1,1.95,8.0],out(k));l=[-.05,1.6,-.8]}
 else if(t<5.5){const k=p(t,2.0,5.5);c=V([-1.7,1.75,6.7],[-.2,1.85,7.1],io(k));l=V([-.65,1.4,-.7],[-.3,1.45,-.5],io(k));ro=.03}
 else if(t<7.35){const k=p(t,5.5,7.35);c=V([1.6,1.7,6.4],[.1,1.65,5.6],io(k));l=[.5,1.35,-.5];ro=L(-.06,.05,k)}
 else if(t<9.85){const k=p(t,7.35,9.85);c=V([.5,1.9,7.6],[-.1,1.75,6.5],out(k));l=V([0,1.55,.2],[-.08,1.4,.4],out(k))}
 else if(t<END){const k=p(t,9.85,END);c=V([1.5,1.8,6.9],[.75,1.85,6.6],io(k));l=[.75,1.55,-.6];if(t>Q.s2+1.12)c[2]-=.5*out(p(t,Q.s2+1.12,Q.s2+1.4))}
 else{const k=out(p(t,END,END+.7));c=V([.75,1.85,6.6],[.12,2.1,9.1],k);c[2]-=.4*p(t,END+.7,15);l=V([.75,1.55,-.6],[.12,1.7,-.8],k)}
 for(const [h,a] of [[t1+.2,.05],[t2+.45,.05],[7.62,.09],[Q.s2+1.15,.06]])if(t>h&&t<h+.3){const q=1-(t-h)/.3;c[1]+=Math.sin((t-h)*75)*a*q*q}
 cam.position.set(...c);cam.up.set(Math.sin(ro),Math.cos(ro),0);cam.lookAt(...l);g.render(S,cam);
 X.globalAlpha=1;X.globalCompositeOperation='source-over';X.drawImage(g.domElement,0,0);B.globalCompositeOperation='copy';B.filter='brightness(.55) contrast(2.8) blur(9px)';B.drawImage(g.domElement,0,0,W/4,H/4);X.globalCompositeOperation='lighter';X.globalAlpha=.16;X.drawImage(bl,0,0,W,H);X.globalAlpha=1;X.globalCompositeOperation='source-over';
 const G=X.createLinearGradient(0,0,0,620);G.addColorStop(0,'rgba(12,8,20,.62)');G.addColorStop(1,'rgba(12,8,20,0)');X.fillStyle=G;X.fillRect(0,0,W,620);
 title([['ХОЧУ САЙТ'],['ЗА 500 СОМОНИ',OR]],t,-1,2.0,{still:1,z:220,y:window.COVER?620:470});
 if(build){const n=Math.max(0,3-Math.floor((t-5.75)/.57));title([[String(n),OR]],t,5.5,7.4,{still:1,z:340,y:480})}
 title([['УЗНАЛ КЛИЕНТА?'],['ОТПРАВЬ КОЛЛЕГЕ',OR]],t,END+.15,99,{z:205,y:450});
 if(t>END+.6){const q=out(p(t,END+.6,END+.9));X.globalAlpha=q;const s_='Ин муштариро мешиносӣ?';X.font=TJ(72);const w=X.measureText(s_).width+90;rr(X,W/2-w/2,1265,w,196,40,'rgba(20,12,8,.92)');tx(X,s_,W/2,1358,TJ(72),'#ffcf9f','center');tx(X,'@devbykabir',W/2,1428,M(44,700),'#fff','center');X.globalAlpha=1}
 caption(t);
};
window.DUR=15;window.ready=1;
