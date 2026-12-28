import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
await Promise.all(['900 50px Sofia','500 50px JB','700 50px JB'].map(f=>document.fonts.load(f,'Aя→−✓')));
const W=1080,H=1920,OR='#FF6A1A',INK='#17110C',CR='#FFEBDA';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),p=(t,a,b)=>cl((t-a)/(b-a)),L=(a,b,k)=>a+(b-a)*k;
const out=k=>1-Math.pow(1-k,4),inn=k=>k*k*k,io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,back=k=>1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);
let seed=5;const R=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*seed/2147483647};
const V=(a,b,k)=>a.map((v,i)=>L(v,b[i],k));
const track=(t,K,e=io)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0]){const k=e(p(t,K[i-1][0],K[i][0])),a=K[i-1][1],b=K[i][1];return Array.isArray(a)?V(a,b,k):L(a,b,k)}return K[K.length-1][1]};
const g=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});g.setSize(W,H,false);g.toneMapping=T.ACESFilmicToneMapping;g.toneMappingExposure=1.12;g.shadowMap.enabled=true;g.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene();S.background=new T.Color('#070a16');S.environment=new T.PMREMGenerator(g).fromScene(new RoomEnvironment(),.04).texture;
const cam=new T.PerspectiveCamera(42,W/H,.05,300);
const mat=(c,r=.5,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,dithering:true,...o});
const mesh=(geo,m,par,x=0,y=0,z=0,cs=1)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=!!cs;o.receiveShadow=true;par.add(o);return o};
const D=s=>`900 ${s}px Sofia`,M=(s,w=500)=>`${w} ${s}px JB`;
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
const BX=1.12,BZ=.95;const btn=new T.Group();btn.position.set(BX,0,BZ);S.add(btn);
const lab=ctex(512,128,(x,w,h)=>{x.fillStyle='#ffc400';x.fillRect(0,0,w,h);x.fillStyle=INK;for(let i=-2;i<12;i++){x.beginPath();x.moveTo(i*60,h);x.lineTo(i*60+30,h);x.lineTo(i*60+60,h-26);x.lineTo(i*60+30,h-26);x.fill()}tx(x,'ПРОД',w/2,88,D(108),INK,'center')});
mesh(new RB(.82,.24,.72,4,.06),mat('#ffc400',.45),btn,0,.12,0);mesh(new T.PlaneGeometry(.72,.18),new T.MeshStandardMaterial({map:lab,roughness:.5}),btn,0,.12,.362,0);mesh(new T.CylinderGeometry(.27,.3,.06,48),mat('#2a2320',.4,.5),btn,0,.27,0);
const redM=new T.MeshStandardMaterial({color:'#ff2a1a',roughness:.25,emissive:'#ff1505',emissiveIntensity:.35});const red=mesh(new T.CylinderGeometry(.21,.23,.2,48),redM,btn,0,.38,0);
/* ---------- city */
const city=new T.Group();S.add(city);const blocks=[];
for(let b=0;b<6;b++){const tex=ctex(256,512,(x,w,h)=>{x.fillStyle='#0c1226';x.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<18;j++)if(R()<.62){x.fillStyle=['#ffd08a','#ffb35c','#ffe6bd','#9cc4ff'][Math.floor(R(0,3.4))];x.globalAlpha=R(.5,1);x.fillRect(12+i*30,12+j*28,17,15)}x.globalAlpha=1});blocks.push({on:basic({map:tex}),m:[]})}
const dk=basic({color:'#0b1022'});
for(let i=0;i<74;i++){const row=i%3,X=R(-13,13),z=-14-row*7-R(0,3),h=R(3,7)+row*2.2,w=R(1.3,2.5);const b=blocks[Math.min(5,Math.floor((X+13)/26*6))];const o=new T.Mesh(new T.BoxGeometry(w,h,w),b.on);o.position.set(X,h/2-3.4+row*.3,z);city.add(o);b.m.push(o)}
const starG=new T.BufferGeometry(),sp=[];for(let i=0;i<420;i++)sp.push(R(-30,30),R(3,34),-60);starG.setAttribute('position',new T.Float32BufferAttribute(sp,3));const starM=new T.PointsMaterial({color:'#dfe8ff',size:2.6,sizeAttenuation:false,transparent:true,opacity:.2});city.add(new T.Points(starG,starM));
const sky=new T.Mesh(new T.PlaneGeometry(90,60),basic({map:ctex(16,512,(x,w,h)=>{const G=x.createLinearGradient(0,0,0,h);G.addColorStop(0,'#0a1030');G.addColorStop(.55,'#1c2354');G.addColorStop(.75,'#5a3a5c');G.addColorStop(1,'#a4553c');x.fillStyle=G;x.fillRect(0,0,w,h)})}));sky.position.set(0,12,-62);city.add(sky);
const moon=mesh(new T.CircleGeometry(1.5,48),basic({color:'#fff3dc'}),city,3.9,13.6,-58,0);
/* ---------- robot */
const wh=mat('#ddd5cb',.34,.05),gy=mat('#4a4441',.4,.4),blk=mat('#0b0a0c',.42,.2),orM=mat(OR,.35);const bot=new T.Group();S.add(bot);
const body=mesh(new RB(1.15,1.15,.85,8,.34),wh,bot,0,.42,0);mesh(new T.CylinderGeometry(.16,.2,.3,28),gy,bot,0,1.05,0);
mesh(new RB(.36,.2,.05,3,.03),gy,body,0,-.28,.42);const chest=mesh(new T.SphereGeometry(.05,16,12),basic({color:OR}),body,.22,-.28,.45,0);
const strap=s=>{const c=new T.CatmullRomCurve3([[s*.2,.68,.1],[s*.27,.52,.34],[s*.16,.28,.44],[0,.1,.46]].map(q=>new T.Vector3(...q)));mesh(new T.TubeGeometry(c,30,.028,8),orM,body,0,-.02,0)};strap(1);strap(-1);
const badge=mesh(new RB(.5,.34,.03,3,.015),mat('#fff',.5),body,0,-.06,.47);mesh(new T.PlaneGeometry(.48,.32),new T.MeshStandardMaterial({map:ctex(480,320,(x,w,h)=>{x.fillStyle='#fff8f0';x.fillRect(0,0,w,h);x.fillStyle=OR;x.fillRect(0,0,w,80);tx(x,'IT-ОТДЕЛ',w/2,60,D(60),INK,'center');tx(x,'СТАЖЁР',w/2,220,D(150),INK,'center');tx(x,'ИИ',w/2,298,D(74),'#b0552a','center')}),roughness:.6}),badge,0,0,.017,0);
const hd=new T.Group();hd.position.set(0,1.62,0);bot.add(hd);mesh(new RB(1.5,1.14,1.12,10,.48),wh,hd);mesh(new RB(1.2,.76,.16,8,.075),blk,hd,0,-.02,.52);
mesh(new RB(.62,.44,.08,4,.035),orM,hd,0,.02,-.56);[-.1,0,.1].forEach(y=>mesh(new RB(.4,.045,.03,2,.012),gy,hd,0,.02+y,-.605));[-1,1].forEach(s=>{const e=mesh(new T.CylinderGeometry(.2,.2,.14,36),orM,hd,s*.79,0,0);e.rotation.z=Math.PI/2});mesh(new T.CylinderGeometry(.025,.025,.34,10),gy,hd,0,.7,0);const ant=mesh(new T.SphereGeometry(.09,24,16),basic({color:OR}),hd,0,.9,0);
const eyeM=basic({color:'#ff8a2a'});const eyes=[-1,1].map(s=>{const G=new T.Group();G.position.set(s*.27,0,.615);hd.add(G);const o=new T.Mesh(new T.CapsuleGeometry(.105,.11,8,20),eyeM);o.scale.z=.25;const h=new T.Mesh(new T.TorusGeometry(.115,.035,12,28,Math.PI),eyeM);h.scale.z=.4;h.position.y=-.04;G.add(o,h);return{G,o,h,s}});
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
const team=[person(-1.42,-1.55,'#3f7d7a','#e8b48c','#2a1a12',0),person(1.42,-1.55,'#d9a53a','#c98a62','#1c1210',1),person(-2.25,-.75,'#8a3b4f','#f0c4a0','#8a4a22',2),person(2.25,-.75,'#4d5f9a','#a86c48','#15100e',0)];
/* sticky notes + confetti */
const nT=['#ffd84d','#ff9d5c','#8fd3c7','#f7a8b8'].map(c=>[0,1].map(d=>ctex(200,200,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);if(d)tx(x,'✓',w/2,150,M(170,700),'#1f6b36','center');else{x.fillStyle='rgba(23,17,12,.65)';[40,76,112].forEach((y,i)=>x.fillRect(26,y,[140,110,70][i],14));tx(x,'TODO',26,180,M(34,700),'rgba(23,17,12,.8)')}})));
const notes=[];for(let i=0;i<44;i++){const c=i%4,o=new T.Mesh(new T.PlaneGeometry(.42,.42),new T.MeshStandardMaterial({map:nT[c][0],side:T.DoubleSide,roughness:.8}));o.castShadow=true;S.add(o);notes.push({o,c,t0:2.35+i*.043,r:R(.8,1.25),q:R(-1,1)})}
const conf=[];for(let i=0;i<150;i++){const o=new T.Mesh(new T.PlaneGeometry(.1,.17),new T.MeshStandardMaterial({color:[OR,'#ffd84d','#8fd3c7','#fff4ea','#f7728a'][i%5],side:T.DoubleSide,roughness:.6}));S.add(o);conf.push({o,x:R(-1,1),y:R(.6,1.3),z:R(-.3,.8),s:i%2?1:-1,q:R(2,9),d:R(0,.25)})}
/* ---------- light */
const key=new T.SpotLight('#ffc48e',150,30,.6,.7,1.7);key.position.set(-3.6,7,6.5);key.target.position.set(0,.8,-.4);key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.bias=-.0005;key.shadow.normalBias=.025;key.shadow.radius=5;S.add(key,key.target);
const pl=[-1.55,1.55].map(x=>{const l=new T.PointLight('#ffad62',22,12,1.7);l.position.set(x,4.0,-1.5);S.add(l);return l});const moonL=new T.DirectionalLight('#86a4ff',0);moonL.position.set(3,6,-6);S.add(moonL);const fill=new T.PointLight('#7f9cff',10,14,1.7);fill.position.set(4,2.5,3);S.add(fill);
const torch=new T.PointLight('#fff2dc',0,9,1.6);torch.position.set(0,.6,2.6);S.add(torch);
/* ---------- overlay */
const oc=document.getElementById('o'),X=oc.getContext('2d');X.lang='ru';const bl=document.createElement('canvas');bl.width=W/4;bl.height=H/4;const B=bl.getContext('2d');
function title(ls,t,a,b,o={}){if(t<a||t>b)return;const y1=o.y||470,z0=o.z||200;let mw=0;X.font=D(z0);ls.forEach(l=>mw=Math.max(mw,X.measureText(l[0]).width));const z=z0*Math.min(1,(o.w||920)/mw),h=z*.92;
 ls.forEach(([s,c],i)=>{const d=o.st||.07,k=o.still?1:out(p(t,a+i*d,a+.3+i*d)),q=inn(p(t,b-.15,b)),y=y1-(ls.length-1-i)*h;X.save();X.beginPath();X.rect(0,y-h*1.02,W,h*1.26);X.clip();X.shadowColor='rgba(8,4,2,.75)';X.shadowBlur=36;tx(X,s,W/2,y+(1-k)*h*1.3-q*h*1.35,D(z),c||CR,'center');X.restore()});
 if(o.sub){X.globalAlpha=out(p(t,a+.35,a+.65))*(1-p(t,b-.15,b));X.shadowColor='rgba(8,4,2,.9)';X.shadowBlur=20;tx(X,o.sub,W/2,y1+84,M(44,700),CR,'center');X.shadowBlur=0;X.globalAlpha=1}}
const PRESS=9.0,OFF=[9.75,10.2,10.6,10.95,11.25,11.5],ROOM=11.95;
window.draw=t=>{
 const dark=t>=ROOM,lit=dark?0:(t>PRESS+.25&&t<PRESS+.4?.45:1),torchOn=t>=15.25?out(p(t,15.25,15.5)):0;
 key.intensity=(t>9.45&&t<12.5?62:112)*lit;pl.forEach(l=>l.intensity=24*lit);lampM.emissiveIntensity=.6*lit;bulbM.color.set('#fff0d0').multiplyScalar(lit?1.3*lit:.05);S.environmentIntensity=L(.045,.25,lit);moonL.intensity=dark?1.1:.25;fill.intensity=dark?2.2:9;torch.intensity=26*torchOn;eyeL.intensity=dark?5:.8;redM.emissiveIntensity=dark?.02:.35+.25*Math.sin(t*7);
 blocks.forEach((b,i)=>{const order=[2,4,0,5,1,3].indexOf(i),o=OFF[order];const on=t<o||(t>o+.07&&t<o+.13);b.m.forEach(m=>m.material=on?b.on:dk)});const gone=OFF.filter(o=>t>o).length;starM.opacity=.15+gone*.14;sky.material.color.setScalar(1-.09*gone);chest.material.color.set(dark?'#ff5a1a':OR);
 // robot pose
 const pop=t<6.8?back(p(t,.42,.85)):1,peek=t<.42?1:0;const cheer=p(t,4.75,5)*(1-p(t,6.45,6.7));
 const by=L(-1.66,0,pop)+.05*Math.sin(t*2.6)*(pop>=1?1:0)+Math.abs(Math.sin((t-4.75)*7))*.3*cheer;bot.position.set(0,by,-1.05);
 const typ=t>2.25&&t<4.6?1:0,hy=[0,0,0];
 hd.rotation.set(track(t,[[0,-.05],[2.2,0],[2.35,.28],[4.55,.28],[4.75,-.1],[6.8,0],[7.3,.32],[7.95,.32],[8.15,0],[8.6,0],[8.8,.3],[9.2,.3],[9.45,0]])+(typ?.05*Math.sin(t*30):0),
  track(t,[[0,0],[1.1,0],[1.35,.25],[1.9,-.2],[2.25,0],[6.8,0],[7.2,.55],[7.95,.55],[8.15,0],[8.6,0],[8.8,.5],[9.2,.5],[9.5,0],[9.7,Math.PI*.96],[12.35,Math.PI*.96],[13.05,0],[15.3,0],[15.6,-.4],[16.1,-.4],[16.4,.4],[16.9,.4],[17.2,0]]),
  track(t,[[0,0],[1.1,0],[1.35,.14],[1.9,-.1],[2.2,0],[8.1,0],[8.25,.16],[8.6,.16],[8.75,0],[13.1,0],[13.5,.2],[15.2,.2],[15.4,0]]));
 bot.rotation.y=track(t,[[0,0],[9.6,0],[9.85,.12],[12.4,.12],[13.05,0]]);
 const j=(q)=>typ?Math.abs(Math.sin(t*26+q))*.16:0,wv=t>.95&&t<2.1?Math.sin(t*16)*.2:0;
 const lh=track(t,[[0,[-.72,1.55,.55]],[.45,[-.72,1.55,.55]],[.85,[-.8,.18,.9]],[2.15,[-.8,.18,.9]],[2.3,[-.48,.24,1.5]],[4.6,[-.48,.24,1.5]],[4.8,[-1.0,2.3,.2]],[6.5,[-1.0,2.3,.2]],[6.8,[-.8,.18,1]],[12.6,[-.8,.18,1]],[13.3,[-1.12,1.0,.65]],[15.2,[-1.12,1.0,.65]],[15.5,[-.8,.18,1]]]);
 const rh=track(t,[[0,[.72,1.55,.55]],[.45,[.72,1.55,.55]],[.85,[.8,.18,.9]],[1.0,[1.15,1.75,.4]],[2.1,[1.15,1.75,.4]],[2.3,[.3,.24,1.5]],[4.6,[.3,.24,1.5]],[4.8,[1.0,2.3,.2]],[6.5,[1.0,2.3,.2]],[6.8,[.8,.18,1]],[7.35,[.8,.18,1]],[7.8,[BX,1.02,BZ+1.05]],[8.8,[BX,1.02,BZ+1.05]],[PRESS,[BX,.62,BZ+1.05]],[9.3,[BX,.62,BZ+1.05]],[9.6,[.85,.3,1.1]],[12.6,[.8,.18,1]],[13.3,[1.12,1.0,.65]],[15.2,[1.12,1.0,.65]],[15.5,[.8,.18,1]]]);
 if(by<-.8){lh[1]-=0;rh[1]-=0}
 aL([-.56,.72,0],[lh[0],lh[1]+j(0),lh[2]]);aR([.56,.72,0],[rh[0]+wv,rh[1]+j(1.6)-(by>-.5&&t<4.6&&t>.9?by*.5:0),rh[2]]);
 red.position.y=t>PRESS-.03&&t<9.35?.31:.38;
 // eyes
 const happy=(t>.95&&t<2.2)||(t>4.7&&t<6.7)||(t>13.55&&t<15.2);let bk=1;[.25,3.4,7.0,8.4,12.75,13.15,15.45,16.3,17.1].forEach(b=>{const q=Math.abs(t-b);if(q<.08)bk=Math.min(bk,.08+q/.08*.92)});
 const lx=track(t,[[0,0],[6.9,0],[7.1,.08],[7.95,.08],[8.1,0]]),ly=track(t,[[0,.03],[2.2,.03],[2.35,-.08],[4.6,-.08],[4.7,0],[7.0,0],[7.15,-.08],[7.95,-.08],[8.1,0]]);
 eyes.forEach(e=>{e.o.visible=!happy;e.h.visible=happy;e.G.position.x=e.s*.27+lx;e.G.position.y=ly;const nar=typ?.62:t>=15.2?1.18:1;e.o.scale.set(t>=15.2?1.12:1,bk*nar,.25)});eyeM.color.set('#ff8a2a').multiplyScalar(dark?1.35:1.1);ant.material.color.set(OR).multiplyScalar(typ?(Math.sin(t*40)>0?1.6:.5):1.1);
 // team
 team.forEach((q,i)=>{const a=back(p(t,4.72+i*.07,5.05+i*.07))*(1-inn(p(t,6.45,6.7))),b=out(p(t,15.3+i*.06,15.6+i*.06)),v=Math.max(a,b),jump=b>0?0:Math.abs(Math.sin((t-4.7)*7+i*1.1))*.34*cheer;q.G.visible=v>0;q.G.position.y=L(-3,.05,v)+jump;const lookX=-Math.sign(q.x);q.H_.rotation.set(b>0?.08:-.08,lookX*(b>0?.62:.3),0);q.mo.scale.set(b>0?.75:1.25,b>0?1.5:.95,.4);
  if(b>0){q.a1([-.42,.62,.1],[-.36,1.02,.62]);q.a2([.42,.62,.1],[.36,1.02,.62])}else{const w=Math.sin(t*13+i)*.12;q.a1([-.42,.62,.05],[-.72+w,1.95,.1]);q.a2([.42,.62,.05],[.72+w,1.95,.1])}});
 // notes
 notes.forEach((n,i)=>{const k=p(t,n.t0,n.t0+.75),vis=t<4.9&&t>1.9;n.o.visible=vis;if(!vis)return;const e=io(k),side=e>.5;n.o.material.map=nT[n.c][side?1:0];const sy=.03+(43-i)*.022,ey=.03+i*.022;
  n.o.position.set(L(-1.62,1.75,e),L(sy,ey,e)+Math.sin(e*Math.PI)*(2.5*n.r),L(-.1,-.1,e)+Math.sin(e*Math.PI)*(1.0+n.q*.7));const f=Math.sin(e*Math.PI);n.o.rotation.set(-Math.PI/2*(1-f)+f*Math.sin(t*9+i)*.4,f*n.q*1.2,(1-f)*n.q*.25+f*n.q)});
 conf.forEach(c=>{const u=t-4.78-c.d;const vis=u>0&&t<6.9;c.o.visible=vis;if(vis){c.o.position.set(c.s*2.1-c.s*(1.9*c.y+c.x*.7)*(1-Math.exp(-u*2.4)),.3+4.6*c.y*(1-Math.exp(-u*2.6))-1.05*u*u*.75,.6+c.z*1.8);c.o.rotation.set(u*c.q,u*c.q*.7,c.x*3)}});
 // camera
 let c,l,ro=0;
 if(t<2.2){const k=p(t,0,2.2);c=V([.5,1.75,8.1],[-.2,1.95,7.3],io(k)*.6+k*.4);l=[0,1.75,-.9]}
 else if(t<4.65){const k=p(t,2.2,4.65);c=V([-2.1,1.5,6.7],[1.9,2.1,6.3],k);l=[0,1.55,-.6];ro=L(.07,-.07,k)}
 else if(t<6.75){const k=out(p(t,4.65,6.75));c=V([0,1.4,7.2],[0,2.1,9.2],k);l=[0,1.95,-1]}
 else if(t<9.45){const k=io(p(t,6.75,8.9));c=V([1.6,2.6,7.6],[1.25,1.75,5.3],k);l=V([.2,1.5,-.6],[.5,1.12,0],k);ro=-.03*k}
 else if(t<12.45){const k=io(p(t,9.45,11.6));c=V([.3,1.9,6.6],[0,2.5,4.4],k);l=V([0,1.9,-1],[0,3.0,-6],k)}
 else if(t<15.2){const k=p(t,12.45,15.2);c=V([0,1.75,5.6],[0,1.7,4.6],out(k));l=[0,1.95,-1]}
 else{const k=out(p(t,15.2,16.2));c=V([0,1.7,5.6],[0,2.0,8.7],k);c[2]-=.35*p(t,16.2,18);l=[0,2.0,-1]}
 for(const [h,a] of [[PRESS,.10],[ROOM,.12],...OFF.map(o=>[o,.05])])if(t>h&&t<h+.3){const q=1-(t-h)/.3;c[1]+=Math.sin((t-h)*75)*a*q*q}
 cam.position.set(...c);cam.up.set(Math.sin(ro),Math.cos(ro),0);cam.lookAt(...l);g.render(S,cam);
 X.globalAlpha=1;X.globalCompositeOperation='source-over';X.drawImage(g.domElement,0,0);B.globalCompositeOperation='copy';B.filter='brightness(.62) contrast(2.6) blur(9px)';B.drawImage(g.domElement,0,0,W/4,H/4);X.globalCompositeOperation='lighter';X.globalAlpha=.36;X.drawImage(bl,0,0,W,H);X.globalAlpha=1;X.globalCompositeOperation='source-over';
 const G=X.createLinearGradient(0,0,0,700);G.addColorStop(0,'rgba(8,5,8,.6)');G.addColorStop(1,'rgba(8,5,8,0)');X.fillStyle=G;X.fillRect(0,0,W,700);
 title([['НАНЯЛИ'],['ИИ-СТАЖЁРА',OR]],t,-1,2.15,{still:1,z:230,y:window.COVER?640:500});
 title([['ДЕНЬ 1'],['ЗАКРЫЛ ВСЕ ЗАДАЧИ',OR]],t,2.25,4.6,{z:190,y:440});
 if(t>2.3&&t<4.6){const n=Math.max(0,Math.round(147*(1-p(t,2.4,4.25))));X.globalAlpha=out(p(t,2.3,2.5));rr(X,W/2-200,480,400,92,46,n?'rgba(23,14,9,.88)':'#2f8a4a');tx(X,n?`осталось: ${n}`:'осталось: 0 ✓',W/2,541,M(42,700),CR,'center');X.globalAlpha=1}
 title([['КОМАНДА'],['В ВОСТОРГЕ',OR]],t,4.75,6.65,{z:200,y:450});
 title([['ДЕНЬ 2'],['УЛУЧШАЕТ ПРОД',OR]],t,6.85,8.85,{z:190,y:440});
 title([['ЗАТО СЭКОНОМИЛ'],['100% НА СЕРВЕРАХ',OR]],t,13.35,15.15,{z:190,y:450,st:.45});
 title([['ДОВЕРИШЬ ИИ'],['СВОЙ ПРОД?',OR]],t,15.75,99,{z:220,y:480,sub:'@devbykabir'});
};
window.DUR=18;window.ready=1;
