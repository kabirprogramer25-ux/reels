import React from 'react';
import {registerRoot, Composition, AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, staticFile, delayRender, continueRender, Easing} from 'remotion';
const h = delayRender('fonts');
const F = [['Caveat','caveat',700],['Golos','golos-text',600],['Golos','golos-text',700],['Sofia','sofia-sans-extra-condensed',900]];
const U = {cyrillic:'U+0301,U+0400-045F,U+2116', latin:'U+0000-00FF,U+2000-206F,U+2190-2193,U+2212'};
Promise.all(F.flatMap(([n,f,w]) => Object.entries(U).map(async ([s,u]) => {const x = new FontFace(n, `url(${staticFile(`${f}-${s}-${w}-normal.woff2`)})`, {weight: String(w), unicodeRange: u}); await x.load(); document.fonts.add(x);}))).then(() => continueRender(h));

const INK = '#15161c', RED = '#e3262e', PAPER = '#fbf8f0', OR = '#FF6A1A', GREEN = '#1f9d55';
const T = {v1:.25, v2:2.7, v3:4.6, v4:6.8, v5:8.8, v6:11.2, act:12.05, end:14.75};
const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'};
const useS = () => {const f = useCurrentFrame(), {fps} = useVideoConfig(); return {t: f/fps, sp: (at, c={damping:13, stiffness:170, mass:.7}) => spring({frame: f - at*fps, fps, config: c}), r: (a,b,x=0,y=1,e=Easing.inOut(Easing.cubic)) => interpolate(f/fps,[a,b],[x,y],{...clamp, easing:e})};};

// where the camera looks: [time, x, y, zoom] in card coordinates (card is 940 x 900)
const CAM = [[0,470,450,1],[2.55,470,450,1],[2.95,455,335,1.2],[4.45,455,335,1.2],[4.85,480,120,1.26],[6.6,480,120,1.26],[7.0,475,575,1.22],[8.6,475,575,1.22],[9.0,470,745,1.18],[10.75,470,745,1.18],[11.15,470,450,1]];
const cam = t => {for (let i = 1; i < CAM.length; i++) if (t <= CAM[i][0]) {const a = CAM[i-1], b = CAM[i], k = Easing.inOut(Easing.cubic)((t-a[0])/(b[0]-a[0])); return [1,2,3].map(j => a[j]+(b[j]-a[j])*k);} return CAM[CAM.length-1].slice(1);};

const Ring = ({x,y,w,h,at,seed=0}) => {const {r,t} = useS(); const k = r(at,at+.42,0,1,Easing.out(Easing.cubic)); if (t < at) return null;
  const pts = []; for (let i = 0; i <= 46; i++) {const a = -2.3 + i/46*Math.PI*2.18, j = 1 + .035*Math.sin(i*.9+seed) + i*.0012; pts.push([x+w/2+Math.cos(a)*w/2*j, y+h/2+Math.sin(a)*h/2*j]);}
  const d = pts.map((p,i) => (i ? 'L' : 'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  return <path d={d} pathLength="1" fill="none" stroke={RED} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset={1-k}/>;};
const Line = ({x,y,w,at}) => {const {r,t} = useS(); if (t < at) return null; const k = r(at,at+.28,0,1,Easing.out(Easing.cubic)); const d = `M${x} ${y} Q${x+w*.25} ${y-9} ${x+w*.5} ${y+2} T${x+w} ${y-4}`; return <path d={d} pathLength="1" fill="none" stroke={RED} strokeWidth="9" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1-k}/>;};
const Note = ({x,y,at,children,rot=-5,size=74}) => {const {sp,t} = useS(); if (t < at) return null; const k = sp(at); return <div style={{position:'absolute',left:x,top:y,font:`700 ${size}px Caveat`,color:RED,transform:`rotate(${rot}deg) scale(${.4+.6*k})`,opacity:Math.min(1,k*1.6),whiteSpace:'nowrap',transformOrigin:'0 50%'}}>{children}</div>;};

const fitZ = (s,z,w=950) => Math.min(z, w/(s.length*.415));
const Title = ({a,b,lines,y=170,size=200}) => {const {t,sp,r} = useS(); if (t < a-.02 || t > b) return null; const out = r(b-.16,b,0,1,Easing.in(Easing.cubic));
  return <div style={{position:'absolute',top:y,left:0,width:1080,textAlign:'center'}}>{lines.map(([s,c,z0],i) => {const z = fitZ(s,z0||size); const k = a <= 0 ? 1 : sp(a+i*.07,{damping:15,stiffness:210,mass:.6}); return <div key={i} style={{overflow:'hidden',height:z*1.1,marginTop:i?-z*.13:0}}><div style={{font:`900 ${z}px/1 Sofia`,paddingTop:z*.1,whiteSpace:'nowrap',color:c||INK,transform:`translateY(${(1-k)*110-out*115}%)`}}>{s}</div></div>;})}</div>;};

const Paper = () => {const f = useCurrentFrame(); return <AbsoluteFill style={{background:PAPER,backgroundImage:'linear-gradient(#bcd3ea 2px,transparent 2px),linear-gradient(90deg,#bcd3ea 2px,transparent 2px)',backgroundSize:'54px 54px',backgroundPosition:`${-f*.35}px ${-f*.2}px`}}><div style={{position:'absolute',right:92,top:0,bottom:0,width:4,background:'#f2a0a0'}}/></AbsoluteFill>;};

const msg = {font:'600 50px/68px Golos', color:INK, position:'absolute', left:56, whiteSpace:'nowrap'};
const Card = () => {const {t,sp,r} = useS(); const inn = t < .02 ? 1 : 1, [cx,cy,z] = cam(t), buzz = t < .55 ? Math.sin(t*95)*9*(1-t/.55) : 0; const off = r(T.act+.35,T.act+.75,0,1,Easing.in(Easing.cubic)); const stamp = sp(T.v6+.12,{damping:11,stiffness:260,mass:.6}); const st = t > T.v6+.12 ? Math.sin((t-T.v6)*80)*10*Math.max(0,1-(t-T.v6-.12)/.3) : 0;
  if (off >= 1) return null;
  return <div style={{position:'absolute',left:0,top:0,width:940,height:900,transformOrigin:'0 0',transform:`translate(${540-cx*z+buzz+st-off*1300}px,${1075-cy*z+off*160}px) scale(${z}) rotate(${-1.2-off*24}deg)`,opacity:inn}}>
    <div style={{position:'absolute',inset:0,background:'#fff',borderRadius:54,border:`6px solid ${INK}`,boxShadow:`16px 18px 0 ${INK}`}}/>
    <div style={{position:'absolute',left:50,top:44,width:100,height:100,borderRadius:50,background:'#c9ced8',font:'900 84px/100px Sofia',textAlign:'center',color:'#fff'}}>?</div>
    <div style={{position:'absolute',left:178,top:46,font:'700 52px/56px Golos',color:INK}}>BANK-INF0</div><div style={{position:'absolute',left:178,top:104,font:'600 32px/40px Golos',color:'#8a8f9c'}}>нет в контактах</div>
    <div style={{position:'absolute',right:48,top:52,font:'700 30px/48px Golos',color:'#8a8f9c',border:'3px solid #c9ced8',borderRadius:26,padding:'0 20px'}}>пример</div>
    <div style={{position:'absolute',left:0,right:0,top:176,height:4,background:'#e6e8ee'}}/>
    <div style={{...msg,top:214,font:'700 51px/72px Golos'}}>СРОЧНО! Карта заблокирована</div>
    <div style={{...msg,top:300}}>До списания 14 500 осталось</div><div style={{...msg,top:368,color:INK,fontWeight:700}}>10 минут!</div>
    <div style={{...msg,top:470}}>Разблокировать:</div><div style={{...msg,top:542,color:'#1a62d6',textDecoration:'underline',font:'600 48px/68px Golos'}}>bank.card-help.example</div>
    <div style={{...msg,top:664}}>Введите номер карты</div><div style={{...msg,top:732}}>и код из СМС</div>
    <svg width="940" height="900" style={{position:'absolute',left:0,top:0,overflow:'visible'}}>
      <Ring x={34} y={204} w={284} h={92} at={T.v2+.42} seed={1}/><Line x={56} y={440} w={250} at={T.v2+.95}/>
      <Ring x={160} y={30} w={350} h={90} at={T.v3+.5} seed={4}/>
      <Ring x={196} y={534} w={476} h={92} at={T.v4+.45} seed={7}/>
      <Line x={56} y={730} w={545} at={T.v5+.5}/><Ring x={34} y={722} w={404} h={92} at={T.v5+1.0} seed={2}/>
    </svg>
    <Note x={340} y={372} at={T.v2+1.0} size={70}>пугают!</Note><Note x={540} y={116} at={T.v3+.85} rot={-4} size={66}>ноль, а не О!</Note><Note x={520} y={452} at={T.v4+.8} size={68}>чужой сайт!</Note><Note x={470} y={738} at={T.v5+1.2} rot={-4} size={68}>банк не просит!</Note>
    {t > T.v6+.12 && <div style={{position:'absolute',left:560,top:330,width:330,height:330,transform:`rotate(-13deg) scale(${3-2*stamp})`,opacity:Math.min(1,stamp*2)}}><svg width="330" height="330" style={{overflow:'visible'}}><ellipse cx="165" cy="165" rx="172" ry="158" fill="rgba(255,255,255,.86)" stroke={RED} strokeWidth="14"/></svg><div style={{position:'absolute',inset:0,font:'700 350px/300px Caveat',textAlign:'center',color:RED}}>2</div></div>}
  </div>;};

const Badge = ({n,a,b}) => {const {sp,t,r} = useS(); if (t < a || t > b) return null; const k = sp(a,{damping:11,stiffness:220,mass:.6}), o = r(b-.14,b,1,0); return <div style={{position:'absolute',left:64,top:178,width:170,height:170,borderRadius:85,background:RED,color:'#fff',font:'900 158px/164px Sofia',textAlign:'center',transform:`scale(${k*o}) rotate(${(1-k)*-90}deg)`}}>{n}</div>;};
const Sign = ({n,a,b,l1,l2}) => {const {t,sp,r} = useS(); if (t < a || t > b) return null; const o = r(b-.16,b,0,1,Easing.in(Easing.cubic)); return <><Badge n={n} a={a} b={b}/><div style={{position:'absolute',left:266,top:160}}>{[l1,l2].map((s,i) => {const k = sp(a+.06+i*.07,{damping:15,stiffness:210,mass:.6}); return <div key={i} style={{overflow:'hidden',height:122,marginTop:i?-16:0}}><div style={{paddingTop:14,font:'900 116px/108px Sofia',color:i?RED:INK,whiteSpace:'nowrap',transform:`translateY(${(1-k)*110-o*115}%)`}}>{s}</div></div>;})}</div></>;};
const Band = () => {const {t,r} = useS(); const k = r(2.5,2.75,0,1,Easing.out(Easing.cubic))-r(T.v6-.2,T.v6,0,1); if (k <= 0) return null; return <div style={{position:'absolute',left:0,top:0,width:1080,height:500,background:PAPER,borderBottom:`6px solid ${INK}`,transform:`translateY(${(k-1)*510}px)`}}/>;};
const Progress = () => {const {t,sp} = useS(); if (t < 2.7 || t > T.v6-.15) return null; return <div style={{position:'absolute',left:272,top:400,display:'flex',gap:20}}>{[T.v2,T.v3,T.v4,T.v5].map((a,i) => {const k = t > a+.9 ? sp(a+.9) : 0; return <div key={i} style={{width:62,height:62,borderRadius:15,border:`5px solid ${INK}`,background:'#fff',position:'relative',boxSizing:'border-box'}}><svg width="62" height="62" viewBox="0 0 96 96" style={{position:'absolute',left:-5,top:-5,overflow:'visible'}}><path d="M20 20 L80 80 M80 20 L20 80" pathLength="1" stroke={RED} strokeWidth="15" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1-k} opacity={k>0?1:0}/></svg></div>;})}</div>;};

const Bank = () => {const {t,sp,r} = useS(); const a = T.act+.6; if (t < a) return null; const k = sp(a), tap = T.act+1.55, open = sp(tap+.12,{damping:16,stiffness:130,mass:.8}), press = t > tap && t < tap+.2 ? 1-.12*Math.sin((t-tap)/.2*Math.PI) : 1; const ck = r(tap+.45,tap+.8,0,1,Easing.out(Easing.cubic)); const up = r(T.end,T.end+.35,0,1);
  const w = 300+open*360, hh = 300+open*500; return <div style={{position:'absolute',left:540-w/2,top:1040-hh/2-up*60,width:w,height:hh,borderRadius:72,background:open>.5?'#fff':GREEN,border:`6px solid ${INK}`,boxShadow:`14px 16px 0 ${INK}`,transform:`scale(${k*press*(1-.16*up)})`,overflow:'hidden'}}>
    <div style={{position:'absolute',left:0,right:0,top:0,height:open>.5?170:'100%',background:GREEN}}/>
    <div style={{position:'absolute',left:0,right:0,top:open>.5?34:58,textAlign:'center',font:`900 ${open>.5?92:112}px/1 Sofia`,color:'#fff'}}>{open>.5?'МОЙ БАНК':<>МОЙ<br/>БАНК</>}</div>
    {open > .7 && <><div style={{position:'absolute',left:46,right:46,top:220,height:240,borderRadius:34,background:INK,color:'#fff',font:'600 38px/46px Golos',padding:'34px 38px',boxSizing:'border-box'}}>Карта<br/><span style={{font:'700 54px/84px Golos'}}>•••• 0000</span></div>
      <svg width="130" height="130" viewBox="0 0 130 130" style={{position:'absolute',left:60,top:520}}><circle cx="65" cy="65" r={62*Math.min(1,ck*1.5)} fill={GREEN}/><path d="M36 68 L57 89 L96 44" pathLength="1" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset={1-ck}/></svg>
      <div style={{position:'absolute',left:214,top:528,font:'700 41px/54px Golos',color:INK,opacity:ck}}>Работает,<br/>не заблокирована</div></>}
  </div>;};
const Finger = () => {const {t,r} = useS(); const a = T.act+1.0, tap = T.act+1.55; if (t < a || t > tap+.5) return null; const k = r(a,tap,0,1,Easing.out(Easing.cubic)), o = r(tap+.25,tap+.5,1,0); return <svg width="190" height="230" viewBox="0 0 190 230" style={{position:'absolute',left:600+(1-k)*300,top:1090+(1-k)*420,opacity:o,overflow:'visible'}}>{t > tap && <circle cx="26" cy="18" r={(t-tap)*330} fill="none" stroke={INK} strokeWidth="7" opacity={1-(t-tap)*2}/>}<path d="M10 0 L10 170 L52 132 L82 206 L118 190 L87 118 L144 116 Z" fill="#fff" stroke={INK} strokeWidth="9" strokeLinejoin="round"/></svg>;};

const Main = () => {const {t} = useS(); return <AbsoluteFill style={{overflow:'hidden'}}><Paper/><Card/><Band/><Bank/><Finger/>
  <Title a={-1} b={2.5} lines={[['ПРИШЛО ТАКОЕ?'],['НЕ НАЖИМАЙ',RED,236]]} y={168} size={186}/>
  <Sign n={1} a={T.v2-.1} b={T.v3-.15} l1="ТОРОПЯТ" l2="И ПУГАЮТ"/><Sign n={2} a={T.v3-.1} b={T.v4-.15} l1="НЕЗНАКОМЫЙ" l2="ОТПРАВИТЕЛЬ"/><Sign n={3} a={T.v4-.1} b={T.v5-.15} l1="СТРАННЫЙ" l2="АДРЕС ССЫЛКИ"/><Sign n={4} a={T.v5-.1} b={T.v6-.12} l1="ПРОСЯТ" l2="КОД ИЗ СМС"/>
  <Progress/>
  <Title a={T.v6} b={T.act+.3} lines={[['ЭТО ФИШИНГ',RED]]} y={190} size={240}/>
  <Title a={T.act+.4} b={T.end} lines={[['ЗАКРОЙ СООБЩЕНИЕ'],['ОТКРОЙ БАНК САМ',GREEN]]} y={180} size={168}/>
  <Title a={T.end+.05} b={99} lines={[['ОТПРАВЬ МАМЕ'],['И ДРУЗЬЯМ',OR]]} y={172} size={212}/>
  {t > T.end+.3 && <div style={{position:'absolute',left:0,width:1080,top:1484,textAlign:'center',font:'700 46px Golos',color:INK}}>@devbykabir</div>}
</AbsoluteFill>;};
registerRoot(() => <Composition id="Fishing" component={Main} durationInFrames={504} fps={30} width={1080} height={1920}/>);
