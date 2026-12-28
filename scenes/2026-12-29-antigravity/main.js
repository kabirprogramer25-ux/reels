import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
await Promise.all(['900 50px Sofia','500 50px JB','700 50px JB'].map(f=>document.fonts.load(f,'Aя→−')));
const W=1080,H=1920,OR='#FF6A1A',INK='#17110C',CR='#FFEBDA';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),p=(t,a,b)=>cl((t-a)/(b-a)),L=(a,b,k)=>a+(b-a)*k;
const out=k=>1-Math.pow(1-k,4),inn=k=>k*k*k,io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,back=k=>1+2.4*Math.pow(k-1,3)+1.4*Math.pow(k-1,2);
let seed=7;const R=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*seed/2147483647};
const g=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});g.setSize(W,H,false);g.toneMapping=T.ACESFilmicToneMapping;g.shadowMap.enabled=true;g.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene();S.background=new T.Color('#0d0805');
const pm=new T.PMREMGenerator(g);const env=pm.fromScene(new RoomEnvironment(),.04).texture;S.environment=env;S.environmentIntensity=.25;
const cam=new T.PerspectiveCamera(45,W/H,.05,200);
const mat=(c,r=.6,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,dithering:true,...o});
const mesh=(geo,m,par,x=0,y=0,z=0,cs=1)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=!!cs;o.receiveShadow=true;par.add(o);return o};
function ctex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;c.lang='ru';const x=c.getContext('2d');x.lang='ru';fn(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.userData={x,w,h};return t}
const rr=(x,a,b,w,h,r,f)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill()};
const tx=(x,s,a,b,f,c,al='left')=>{x.font=f;x.fillStyle=c;x.textAlign=al;x.fillText(s,a,b)};
const D=s=>`900 ${s}px Sofia`,M=(s,w=500)=>`${w} ${s}px JB`;
function shape(w,h,r){const s=new T.Shape(),a=-w/2,b=-h/2;s.moveTo(a+r,b);s.lineTo(a+w-r,b);s.absarc(a+w-r,b+r,r,-Math.PI/2,0);s.lineTo(a+w,b+h-r);s.absarc(a+w-r,b+h-r,r,0,Math.PI/2);s.lineTo(a+r,b+h);s.absarc(a+r,b+h-r,r,Math.PI/2,Math.PI);s.lineTo(a,b+r);s.absarc(a+r,b+r,r,Math.PI,Math.PI*1.5);return s}
function face(w,h,r){const q=new T.ShapeGeometry(shape(w,h,r),16),P=q.attributes.position,u=q.attributes.uv;for(let i=0;i<P.count;i++)u.setXY(i,P.getX(i)/w+.5,P.getY(i)/h+.5);return q}
/* ---------- room */
const room=new T.Group();S.add(room);
const wood=ctex(1024,512,(x,w,h)=>{x.fillStyle='#6b3d20';x.fillRect(0,0,w,h);for(let i=0;i<260;i++){x.strokeStyle=`rgba(${R()>.5?'30,12,4':'170,105,60'},${R(.04,.2)})`;x.lineWidth=R(1,4);const y=R(0,h);x.beginPath();x.moveTo(0,y);x.bezierCurveTo(w*.3,y+R(-14,14),w*.6,y+R(-14,14),w,y+R(-6,6));x.stroke()}});
mesh(new RB(13,.3,6.6,3,.06),new T.MeshStandardMaterial({map:wood,roughness:.42,dithering:true}),room,0,-.15,.6,0);
mesh(new T.PlaneGeometry(26,18),mat('#5a3a2a',.95),room,0,5,-3.6,0);
mesh(new RB(5.4,.12,.9,2,.03),mat('#3a2115',.6),room,.6,4.6,-3.1);
let bx=-1.7;['#c8502a','#e9d5bd','#2f4a4a','#d98a3a','#7c2f22','#efe3d2','#38302c','#b9672f','#54706a'].forEach((c,i)=>{const w=R(.16,.3),h=R(.8,1.25);const b=mesh(new RB(w,h,.6,2,.02),mat(c,.8),room,bx+w/2,4.66+h/2,-3.1);if(i===6){b.rotation.z=-.14;bx+=.12}bx+=w+.025});
const pot=mesh(new T.CylinderGeometry(.28,.2,.42,32),mat('#e6d3bd',.7),room,2.2,4.87,-3.1);
for(let i=0;i<13;i++){const a=i*2.4,l=mesh(new T.SphereGeometry(.24,12,8),mat(i%2?'#4d6b3f':'#3d5a38',.8),room,2.2+Math.cos(a)*.22,5.25+R(0,.55),-3.1+Math.sin(a)*.2);l.scale.set(.42,1,.25);l.rotation.set(R(-.6,.6),a,R(-.7,.7))}
const bulbs=[];for(let i=0;i<13;i++){const X=-3+i*.5,b=mesh(new T.SphereGeometry(.055,12,8),new T.MeshBasicMaterial({color:'#ffc27a'}),room,X,3.75-.32*Math.sin((i%6)/6*Math.PI),-3.45,0);bulbs.push(b)}
/* lamp */
const lamp=new T.Group();lamp.position.set(-1.75,0,-1.75);room.add(lamp);const blk=mat('#1d1613',.35,.6);
mesh(new T.CylinderGeometry(.42,.46,.09,48),blk,lamp,0,.045,0);mesh(new T.CylinderGeometry(.035,.035,2.5,16),blk,lamp,0,1.3,0);
const head=new T.Group();head.position.set(.12,2.6,.1);head.rotation.z=.32;lamp.add(head);
mesh(new T.CylinderGeometry(.2,.62,.62,48,1,true),new T.MeshStandardMaterial({color:OR,roughness:.4,side:T.DoubleSide,emissive:OR,emissiveIntensity:.25}),head);const shade=head.children[0].material;
const bulb=mesh(new T.SphereGeometry(.2,24,16),new T.MeshBasicMaterial({color:'#fff0d0'}),head,0,-.17,0,0);
const lp=new T.PointLight('#ffa552',30,14,1.8);lp.position.set(-1.5,2.35,-1.4);S.add(lp);
const key=new T.SpotLight('#ffb878',160,24,.62,.7,1.7);key.position.set(-3.4,7.4,5.2);key.target.position.set(0,.8,.6);key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.bias=-.0006;key.shadow.normalBias=.02;key.shadow.radius=5;S.add(key,key.target);
const rim=new T.PointLight('#5f8dff',30,16,1.8);rim.position.set(3.6,3.6,-1.6);S.add(rim);
/* laptop */
const lap=new T.Group();S.add(lap);const alu=mat('#6d6a68',.32,.85);
mesh(new RB(3.2,.13,2.2,4,.06),alu,lap,0,.075,0);
const kb=ctex(1024,512,(x,w,h)=>{x.fillStyle='#24201e';x.fillRect(0,0,w,h);for(let r=0;r<5;r++)for(let c=0;c<14;c++)rr(x,12+c*72,14+r*98,62,86,10,'#0e0c0b')});
{const k=mesh(new T.PlaneGeometry(2.8,1.05),new T.MeshStandardMaterial({map:kb,roughness:.7}),lap,0,.143,-.38,0);k.rotation.x=-Math.PI/2;const tp=mesh(new T.PlaneGeometry(1.1,.62),mat('#5c5957',.4,.7),lap,0,.143,.62,0);tp.rotation.x=-Math.PI/2}
const lid=new T.Group();lid.position.set(0,.14,-1.08);lap.add(lid);mesh(new RB(3.2,2.12,.09,4,.04),alu,lid,0,1.06,-.02);
const src=['async function loadCart(id) {','  const res = await api.get(id)','  if (!res.ok) return null','  const items = res.data','    .filter(i => i.stock > 0)','  const total = sum(items)','  return { items, total }','}','','export default loadCart'];
const cols=['#FFB37F','#FFEBDA','#FF7F3A','#A6E3A1','#8FB8FF'];
const lapT=ctex(1200,780,(x,w,h)=>{});
function drawLap(n){const {x,w,h}=lapT.userData;x.fillStyle='#1b1411';x.fillRect(0,0,w,h);x.fillStyle='#2a1f19';x.fillRect(0,0,w,54);['#ff6058','#ffbd2e','#28c840'].forEach((c,i)=>{x.beginPath();x.arc(34+i*36,27,10,0,7);x.fillStyle=c;x.fill()});
 src.forEach((l,i)=>{const q=l.slice(0,Math.max(0,n));n-=l.length;tx(x,String(i+1),40,120+i*66,M(38),'#6b5548');if(q)tx(x,q,120,120+i*66,M(44,700),cols[i%5])});lapT.needsUpdate=true}
const lapScr=mesh(new T.PlaneGeometry(3.0,1.93),new T.MeshBasicMaterial({map:lapT,toneMapped:false}),lid,0,1.07,.028,0);
const lapL=new T.PointLight('#ffb890',5,5,1.8);lapL.position.set(0,1.2,.6);S.add(lapL);
/* mug, notebook, pencil */
function mug(c,s=1){const G=new T.Group(),m=mat(c,.35);const pts=[[0,0],[.3,0],[.34,.04],[.34,.74],[.31,.76],[.29,.72],[.29,.1],[0,.08]].map(q=>new T.Vector2(...q));mesh(new T.LatheGeometry(pts,48),m,G);const h=mesh(new T.TorusGeometry(.2,.05,12,32,Math.PI*1.15),m,G,.33,.4,0);h.rotation.z=-Math.PI*.575;const cf=mesh(new T.CircleGeometry(.29,32),mat('#2a1208',.7),G,0,.62,0,0);cf.rotation.x=-Math.PI/2;G.scale.setScalar(s);return G}
const mg=mug(OR,.95);S.add(mg);
const nb=new T.Group();S.add(nb);mesh(new RB(1.15,.1,1.5,3,.03),mat('#efdfca',.8),nb,0,.05,0);mesh(new RB(1.19,.03,1.54,3,.015),mat('#2f4a4a',.6),nb,0,.115,0);mesh(new RB(.06,.035,1.55,2,.01),mat(OR,.6),nb,.42,.118,0);
const pc=new T.Group();S.add(pc);{const a=mesh(new T.CylinderGeometry(.045,.045,1.1,6),mat('#ffb12e',.5),pc);const b=mesh(new T.ConeGeometry(.045,.16,6),mat('#f1d2a8',.7),pc,0,.63,0);mesh(new T.CylinderGeometry(.046,.046,.12,12),mat('#e0705a',.7),pc,0,-.6,0)}
/* ---------- phone */
const ph=new T.Group();S.add(ph);const PW=1.5,PH=3.1;
{const e=new T.ExtrudeGeometry(shape(PW-.04,PH-.04,.22),{depth:.11,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:5,curveSegments:20});e.translate(0,0,-.115);mesh(e,mat('#5a4c42',.36,.75),ph);
 const bt=mat('#3b3430',.3,.9);mesh(new RB(.03,.34,.06,2,.012),bt,ph,.765,.5,-.06);mesh(new RB(.03,.2,.06,2,.012),bt,ph,-.765,.7,-.06);
 const bk=mesh(new RB(.62,.62,.07,4,.1),mat('#6a5a4e',.35,.6),ph,-.34,1.12,-.17);[[-.14,.14],[.14,-.14]].forEach(([a,b])=>{const l=mesh(new T.CylinderGeometry(.12,.12,.06,32),mat('#0a0a0c',.05,.6),bk,a,b,-.05);l.rotation.x=Math.PI/2})}
mesh(face(PW-.03,PH-.03,.215),new T.MeshBasicMaterial({color:'#050403'}),ph,0,0,.0265,0);
const SW=1.4,SH=3.0,PX=500;const scrT=ctex(SW*PX,SH*PX,()=>{});const scr=mesh(face(SW,SH,.17),new T.MeshBasicMaterial({map:scrT,toneMapped:false}),ph,0,0,.029,0);
const phL=new T.PointLight('#ffc9a0',0,6,1.8);ph.add(phL);phL.position.set(0,0,1.2);
const top=(x,w,c)=>{rr(x,w/2-95,26,190,46,23,'#000');tx(x,'01:31',58,62,M(28,700),c)};
const MSG=['Собери экран','магазина'];
function drawScr(t){const {x,w,h}=scrT.userData;
 if(t<2){x.fillStyle='#000';x.fillRect(0,0,w,h);return scrT.needsUpdate=true}
 if(t<7){const G=x.createLinearGradient(0,0,0,h);G.addColorStop(0,'#3a2012');G.addColorStop(1,'#160e0a');x.fillStyle=G;x.fillRect(0,0,w,h);top(x,w,CR);
  tx(x,'Что построим?',w/2,470,D(104),CR,'center');
  x.beginPath();x.arc(w/2,270,62+4*Math.sin(t*8),0,7);x.fillStyle=OR;x.fill();tx(x,'</>',w/2,287,M(46,700),INK,'center');
  let n=Math.floor(p(t,2.9,3.95)*20);const s=out(p(t,4.1,4.35)),y=L(1130,620,s);rr(x,40,y,w-80,230,54,s>.4?OR:'#4a3225');let li=0;MSG.forEach((l,i)=>{const q=l.slice(0,Math.max(0,n));n-=l.length;if(q){li=i;tx(x,q,84,y+96+i*78,M(58,700),s>.4?INK:CR)}});
  if(s===0){x.font=M(58,700);const q=MSG[li].slice(0,Math.max(0,Math.floor(p(t,2.9,3.95)*20)-(li?MSG[0].length:0)));if(Math.floor(t*4)%2===0){x.fillStyle=OR;x.fillRect(90+x.measureText(q).width,y+46+li*78,7,62)}
   const pr=1-.15*Math.sin(p(t,3.98,4.14)*Math.PI);x.save();x.translate(w-110,y+165);x.scale(pr,pr);x.beginPath();x.arc(0,0,44,0,7);x.fillStyle=OR;x.fill();x.lineWidth=8;x.lineCap='round';x.strokeStyle=INK;x.beginPath();x.moveTo(0,20);x.lineTo(0,-18);x.moveTo(-15,-4);x.lineTo(0,-20);x.lineTo(15,-4);x.stroke();x.restore()}
  else if(t>4.3){for(let i=0;i<3;i++){x.beginPath();x.arc(90+i*46,940+10*Math.sin(t*12-i),13,0,7);x.fillStyle=CR;x.fill()}}
  return scrT.needsUpdate=true}
 if(t<13.5){const k=io(p(t,10,10.35));x.fillStyle='#FFF4EA';x.fillRect(0,0,w,h);if(k>0){x.beginPath();x.arc(w*.84,150,k*1750,0,7);x.fillStyle='#120c09';x.fill()}top(x,w,k>.3?CR:INK);return scrT.needsUpdate=true}
 x.fillStyle='#160e0a';x.fillRect(0,0,w,h);top(x,w,CR);tx(x,'Settings',50,210,M(34),'#c9a78f');tx(x,'Permissions',46,310,D(120),CR);
 const s=io(p(t,14.1,14.4));rr(x,40,380,w-80,400,50,'#33241b');rr(x,58,L(398,588,s),w-116,176,38,OR);tx(x,'Turbo',100,480,M(48,700),s<.5?INK:'#c9a78f');tx(x,'без вопросов',100,534,M(32),s<.5?INK:'#a88a75');tx(x,'Request Review',100,672,M(48,700),s<.5?'#c9a78f':INK);tx(x,'сначала спросит',100,726,M(32),s<.5?'#a88a75':INK);
 const q=out(p(t,14.55,14.85));if(q>0){x.globalAlpha=q;const y=860+(1-q)*80;rr(x,40,y,w-80,420,50,'#33241b');tx(x,'Агент просит:',84,y+84,M(36),'#c9a78f');tx(x,'git push',84,y+168,M(62,700),CR);rr(x,72,y+250,w/2-90,120,40,'#4d382b');tx(x,'Нет',72+(w/2-90)/2,y+326,M(42,700),CR,'center');rr(x,w/2+18,y+250,w/2-90,120,40,OR);tx(x,'Да',w/2+18+(w/2-90)/2,y+326,M(42,700),INK,'center');x.globalAlpha=1}
 scrT.needsUpdate=true}
/* UI panels docking on the phone */
const ui=new T.Group();ph.add(ui);const panels=[];
function panel(w,h,r,X,Y,from,t0,dr,obj){const G=new T.Group();const ts=[0,1].map(d=>ctex(w*PX,h*PX,(x,a,b)=>dr(x,a,b,d)));const side=mat('#e8cdb6',.5);const e=new T.ExtrudeGeometry(shape(w,h,r),{depth:.03,bevelEnabled:false,curveSegments:10});mesh(e,side,G);const f=mesh(face(w,h,r),new T.MeshBasicMaterial({map:ts[0],toneMapped:false}),G,0,0,.0305,0);if(obj){obj.position.set(0,.09,.03);G.add(obj)}ui.add(G);panels.push({G,ts,f,side,X,Y,from,t0,obj})}
const bg=d=>d?'#2a1c14':'#ffffff',fg=d=>d?CR:INK;
const fill=(x,a,b,c)=>{x.fillStyle=c;x.fillRect(0,0,a,b)};
panel(1.28,.24,.05,0,1.17,[0,2.4,2],7.1,(x,a,b,d)=>{fill(x,a,b,d?'#120c09':'#FFF4EA');tx(x,'Магазин',14,88,D(104),fg(d));rr(x,a-150,30,130,64,32,d?OR:'#e2cbb8');x.beginPath();x.arc(d?a-52:a-118,62,25,0,7);x.fillStyle=d?INK:'#fff';x.fill()});
panel(1.28,.52,.1,0,.74,[-3,.6,2.2],7.5,(x,a,b,d)=>{fill(x,a,b,OR);tx(x,'−30%',34,136,D(170),INK);tx(x,'на всё до Нового года',36,206,D(56),INK)});
const met=()=>mat('#efe3d6',.35,.1);
const hp=new T.Group();{const a=mesh(new T.TorusGeometry(.17,.028,12,40,Math.PI),mat('#2f4a4a',.4),hp,0,.0,.12);[-1,1].forEach(s=>{const c=mesh(new T.CylinderGeometry(.075,.075,.07,28),mat(OR,.4),hp,s*.17,-.03,.12);c.rotation.z=Math.PI/2})}
const m2=new T.Group();{const m=mug('#e4572e',.38);m.position.set(-.03,-.13,.13);m2.add(m)}
const lm=new T.Group();{mesh(new T.CylinderGeometry(.09,.1,.03,28),blk,lm,0,-.14,.13);mesh(new T.CylinderGeometry(.012,.012,.25,10),blk,lm,0,-.02,.13);mesh(new T.CylinderGeometry(.06,.15,.15,32),mat('#ffb12e',.4,0,{emissive:'#ff9a2e',emissiveIntensity:.4}),lm,0,.13,.13)}
const sp=new T.Group();{mesh(new RB(.25,.34,.16,4,.04),mat('#3b4f7a',.5),sp,0,0,.13);[[.075,-.06],[.04,.09]].forEach(([r,y])=>{const c=mesh(new T.CylinderGeometry(r,r,.03,28),mat('#f3dcc6',.4),sp,0,y,.215);c.rotation.x=Math.PI/2})}
[['Наушники','240 с.',hp,-1,.15,[-2.6,-.5,3]],['Кружка','45 с.',m2,1,.15,[2.8,.4,2.6]],['Лампа','180 с.',lm,-1,-.62,[-2.4,-2.6,2.4]],['Колонка','320 с.',sp,1,-.62,[2.6,-2.4,3]]].forEach(([n,c,o,s,y,f],i)=>panel(.62,.72,.09,s*.33,y,f,8+i*.25,(x,a,b,d)=>{fill(x,a,b,bg(d));rr(x,14,14,a-28,220,34,d?'#3d2a1e':'#FFE3CC');tx(x,n,22,286,D(54),fg(d));tx(x,c,22,338,M(34,700),d?OR:'#c44a08')},o));
panel(1.28,.3,.14,0,-1.2,[0,-3,2],9.1,(x,a,b,d)=>{fill(x,a,b,d?OR:INK);tx(x,'В корзину',a/2,100,D(88),d?INK:CR,'center')});
/* ---------- code tunnel */
const tun=new T.Group();tun.position.set(0,0,-100);S.add(tun);
const words=['const cart = useCart()','return items.map(toCard)','<Card price={item.price} />','await db.products.find()','if (!user) redirect("/login")','export function Shop() {','padding: 16px 24px;','git commit -m "shop"','npm run test','✓ 48 passed','theme.dark = true','grid-template-columns: 1fr 1fr','<Button>В корзину</Button>','const [open, setOpen] = useState()','router.push("/cart")','+ background: #121212','SELECT * FROM orders','async () => {'];
const lt=words.map((s,i)=>ctex(1400,110,(x,w,h)=>{x.clearRect(0,0,w,h);tx(x,s,10,78,M(66,700),cols[i%5])}));
for(let i=0;i<150;i++){const m=new T.Mesh(new T.PlaneGeometry(4.2,.33),new T.MeshBasicMaterial({map:lt[i%lt.length],transparent:true,toneMapped:false,side:T.DoubleSide,depthWrite:false}));const a=i*2.399,r=R(1.25,2.7);m.position.set(Math.cos(a)*r,Math.sin(a)*r*1.35,-i*.27);m.rotation.y=Math.cos(a)>0?-1.12:1.12;if(Math.abs(Math.cos(a))<.45){m.rotation.y=0;m.rotation.x=Math.sin(a)>0?1.12:-1.12}tun.add(m)}
const portal=new T.Mesh(face(1.5,3.1,.22),new T.MeshBasicMaterial({color:'#FFF4EA',toneMapped:false,fog:false}));portal.position.z=-42;window.PT=portal;tun.add(portal);
/* ---------- overlay */
const oc=document.getElementById('o'),X=oc.getContext('2d');X.lang='ru';const bl=document.createElement('canvas');bl.width=W/4;bl.height=H/4;const B=bl.getContext('2d');
function title(ls,t,a,b,o={}){const y1=o.y||520;let mw=0;const z0=o.z||300;X.font=D(z0);ls.forEach(l=>mw=Math.max(mw,X.measureText(l[0]).width));const z=z0*Math.min(1,(o.w||900)/mw),h=z*.92;
 if(t<a||t>b)return;ls.forEach(([s,c],i)=>{const k=o.still?1:out(p(t,a+i*.07,a+.32+i*.07)),q=inn(p(t,b-.18,b));const y=y1-(ls.length-1-i)*h;X.save();X.beginPath();X.rect(0,y-h*1.02,W,h*1.26);X.clip();X.shadowColor='rgba(8,4,2,.65)';X.shadowBlur=34;tx(X,s,W/2,y+(1-k)*h*1.3-q*h*1.35,D(z),c||CR,'center');X.restore()});
 if(o.sub){const k=out(p(t,a+.35,a+.7))*(1-p(t,b-.18,b));X.globalAlpha=k;X.shadowColor='rgba(8,4,2,.8)';X.shadowBlur=20;tx(X,o.sub,W/2,y1+82,M(o.ss||40,700),CR,'center');X.shadowBlur=0;X.globalAlpha=1}}
const V=(a,b,k)=>a.map((v,i)=>L(v,b[i],k));
const hero=[0,2.3,3];
window.draw=t=>{
 const inT=t>=5&&t<7;tun.visible=inT;portal.visible=t>6.15;portal.scale.setScalar(.2+.8*out(p(t,6.15,6.5)));room.visible=lap.visible=mg.visible=nb.visible=pc.visible=ph.visible=!inT;S.fog=inT?new T.Fog('#0d0805',3,17):null;
 let c,l,roll=0;
 // light level
 let lit=1;if(t>=10&&t<15.6)lit=L(1,.16,out(p(t,10.0,10.12)));if(t>=15.5)lit=t<15.75?.16:(t<15.82?1.2:t<15.88?.4:1);
 lp.intensity=34*lit;key.intensity=L(26,170,lit);shade.emissiveIntensity=.5*lit;bulb.material.color.set('#fff0d0').multiplyScalar(L(.12,1.6,Math.min(1,lit)));rim.intensity=L(75,26,lit);S.environmentIntensity=L(.12,.26,lit);bulbs.forEach((b,i)=>b.material.color.set('#ffb060').multiplyScalar(1.2+.5*Math.sin(t*3+i*1.7)));
 // laptop lid: shut at .95, reopens at the end so the reel loops
 let sh=io(p(t,.45,.55))*0+inn(p(t,.5,.95));if(t>=16)sh=1-io(p(t,16.1,17.1));lid.rotation.x=L(-.24,Math.PI/2-.01,sh);lapL.intensity=6*(1-sh);lapScr.material.color.setScalar(t>=1&&t<16?.0:1);if(t<1.1||t>15.4)drawLap(t<1.1?Math.floor(70+t*110):70);
 // antigravity
 const up=t<11.4?0:t<15.5?io(p(t,11.45,12.5)):1-inn(p(t,15.45,15.75)),w=t*1.3;
 lap.position.set(-.75*up,up*(1.1+.1*Math.sin(w)),up*.5);lap.rotation.set(up*.42,up*(.4+.1*Math.sin(w*.7)),up*-.2);
 mg.position.set(1.45+.15*up,up*(1.05+.12*Math.sin(w+1)),1.0+up*.8);mg.rotation.set(up*.6,-.5+up*1.2+up*t*.3,up*-.7);
 nb.position.set(L(-1.55,-1.35,up),up*(3.1+.1*Math.sin(w+2)),L(1.2,.6,up));nb.rotation.set(up*1.1,.25+up*.4,up*.35);
 pc.position.set(L(-1.0,-.95,up),.05+up*(1.2+.12*Math.sin(w+3)),L(1.9,2.3,up));pc.rotation.set(Math.PI/2*(1-up)+up*.4,0,L(.5,1.1+t*.25,up));
 // phone
 let P,ro,s=1;const rest=[.95,.12,2.15];
 if(t<5){const k=io(p(t,1.35,2.35));P=V(rest,hero,k);P[1]+=Math.sin(k*Math.PI)*.5;ro=[L(-Math.PI/2,0,k),k*Math.PI*2+L(0,L(.42,-.2,p(t,2.3,4.6)),k)*(1-io(p(t,4.45,4.85))),L(-.25,0,k)];s=L(.62,1,k)}
 else if(t<11.5){const k=out(p(t,7,7.7));P=[...hero];ro=[L(.25,.04,p(t,7,10)),L(-.95,.32,io(p(t,7,9.9)))-.32*io(p(t,9.8,10.4)),0];s=1}
 else if(t<13.5){const k=io(p(t,11.5,12.4));P=V(hero,[.42,2.45,2.0],k);P[1]+=.08*Math.sin(w*1.2);ro=[.1*k,-.4*k+.12*Math.sin(w),.12*k];}
 else if(t<15.45){P=[0,2.3+.05*Math.sin(w*1.5),3];ro=[.03,L(.5,-.12,out(p(t,13.5,14.3))),0]}
 else{const k=inn(p(t,15.45,15.75));P=V(hero,rest,k);ro=[L(0,-Math.PI/2,k),-.12*(1-k),L(0,-.25,k)];s=L(1,.62,k)}
 ph.position.set(...P);ph.rotation.set(...ro);ph.scale.setScalar(s);
 scr.material.color.setScalar(t<5?p(t,1.3,1.5):t>15.6?1-p(t,15.8,16.2):1);phL.intensity=t<1.3?0:t>15.7?0:t>10&&t<13.5?2.2:3.5;if(!inT)drawScr(t);
 ui.visible=t>=7&&t<13.5;if(ui.visible)panels.forEach((q,i)=>{const k=out(p(t,q.t0-.05,q.t0+.55)),d=back(p(t,q.t0+.3,q.t0+.75));const ex=q.t0>0?(1-p(t,9.6,9.95)):0;const z=L(.45,.035,io(p(t,9.55,9.9)));q.G.visible=k>0;q.G.position.set(L(q.from[0],q.X,k),L(q.from[1],q.Y,k),L(q.from[2],z+i*.03*ex,k));q.G.rotation.set((1-k)*2,(1-k)*-2.5,(1-k)*1.5);
   const dk=t>10+.06+.035*i?1:0;q.f.material.map=q.ts[dk];q.side.color.set(dk?'#3a271b':'#e8cdb6');const pop=1+.05*Math.sin(p(t,10+.035*i,10.3+.035*i)*Math.PI);q.G.scale.setScalar(pop);
   if(q.obj){q.obj.rotation.y=Math.sin(t*2.2+i)*.5;const f=t>11.5?io(p(t,11.5,12.3)):0;q.obj.position.z=.03+f*(.42+.08*Math.sin(w*2+i));q.obj.position.y=.09+f*.1*Math.sin(w*1.7+i*2)}});
 // camera
 if(t<1.45){const k=p(t,0,1.45);c=V([2.3,3.1,9.4],[1.3,2.7,8.3],io(k)*.5+k*.5);l=[.05,1.85,0]}
 else if(t<5){const k=io(p(t,1.45,2.4)),z=io(p(t,4.4,5));c=V([1.3,2.7,8.3],[0,2.6,9.0],k);c=V(c,[0,2.6,8.3],p(t,2.4,4.4));c=V(c,[0,2.3,3.25],z);l=V([.05,1.85,0],[0,2.8,3],k);l=V(l,[0,2.3,2],z);roll=.25*z}
 else if(inT){const k=p(t,5,7),z=L(0,-38.5,.55*k+.45*io(k));c=[Math.sin(t*2.4)*.35*(1-k),Math.cos(t*2)*.3*(1-k),-100+z];l=[0,0,-100+z-6];roll=.25+k*2*Math.PI*.46-.0;roll=L(.35,0,io(k))+Math.sin(k*Math.PI)*-.12}
 else if(t<11.5){c=V([-.5,2.2,7.6],[0,2.6,9.0],out(p(t,7,9)));c[2]-=.5*p(t,9,11.5);l=[0,2.8,3]}
 else if(t<13.5){const k=io(p(t,11.5,12.5));c=V([0,2.6,8.5],[-1.2,2.3,10.6],k);c[0]+=1.0*p(t,12.3,13.5);l=V([0,2.8,3],[0,3.15,0],k);roll=-.06*k}
 else if(t<15.45){c=V([.7,2.5,8.0],[0,2.62,8.6],out(p(t,13.5,14.4)));l=[0,2.84,3]}
 else{const k=io(p(t,15.45,16.2));c=V([0,2.62,8.6],[2.3,3.1,9.4],k);l=V([0,2.75,3],[.05,1.85,0],k)}
 for(const [h,a] of [[.95,.10],[10,.05],[15.75,.16]])if(t>h&&t<h+.35){const q=1-(t-h)/.35;c[1]+=Math.sin((t-h)*75)*a*q*q;c[0]+=Math.sin((t-h)*58)*a*.5*q*q}
 cam.position.set(...c);cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(...l);g.render(S,cam);
 X.globalAlpha=1;X.globalCompositeOperation='source-over';X.drawImage(g.domElement,0,0);
 B.filter='none';B.globalCompositeOperation='copy';B.filter='brightness(.62) contrast(2.6) blur(9px)';B.drawImage(g.domElement,0,0,W/4,H/4);X.globalCompositeOperation='lighter';X.globalAlpha=t>=7&&t<10?.12:.38;X.drawImage(bl,0,0,W,H);X.globalAlpha=1;X.globalCompositeOperation='source-over';
 const G=X.createLinearGradient(0,0,0,760);G.addColorStop(0,'rgba(10,5,2,.62)');G.addColorStop(1,'rgba(10,5,2,0)');X.fillStyle=G;X.fillRect(0,0,W,760);
 const fl=t<7?0:1-p(t,7,7.22);if(fl>0){X.globalAlpha=fl;X.fillStyle='#FFF4EA';X.fillRect(0,0,W,H);X.globalAlpha=1}
 title([['ЗАКРОЙ'],['НОУТБУК',OR]],t,-1,1.5,{still:1,z:300,y:600});
 title([['ОТКРОЙ'],['ТЕЛЕФОН',OR]],t,1.55,2.85,{z:176,y:445});
 title([['НАПИШИ ЗАДАЧУ']],t,2.9,4.55,{z:176,y:445});
 title([['ИИ-АГЕНТ'],['ПИШЕТ КОД',OR]],t,5.15,6.4,{z:290,y:1010});
 title([['И СОБИРАЕТ'],['ПРИЛОЖЕНИЕ',OR]],t,7.3,9.85,{z:176,y:445});
 title([['ТЁМНАЯ ТЕМА?'],['ГОТОВО.',OR]],t,10,11.45,{z:176,y:445});
 title([['GOOGLE'],['ANTIGRAVITY',OR]],t,11.7,13.5,{z:260,y:470,sub:'Android и iOS · есть бесплатный план',ss:37});
 title([['ВКЛЮЧИ'],['REQUEST REVIEW',OR]],t,13.55,15.45,{z:168,y:410,sub:'иначе агент не спросит',ss:38});
 title([['ДОВЕРИШЬ ИИ'],['СВОЙ КОД?',OR]],t,15.85,99,{z:270,y:560,sub:'Да или нет? Пиши в комментарии',ss:42});
};
window.DUR=18; // длина ролика, секунды
window.ready=1;
