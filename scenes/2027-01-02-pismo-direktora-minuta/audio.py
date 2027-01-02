import sys,wave
import numpy as np
sr=48000;import json,os
T0=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'timeline.json')));Q=T0['Q'];S=T0['S'];ZO=T0['ZO'];DUR=T0['DUR'];N=int(sr*DUR);o=np.zeros((N,2),np.float32);r=np.random.default_rng(102)
def add(t,s,g=1,pan=0):
  i=int(t*sr);n=min(len(s),N-i)
  if n>0:o[i:i+n,0]+=s[:n]*g*(1-max(0,pan));o[i:i+n,1]+=s[:n]*g*(1+min(0,pan))
T=lambda d:np.arange(int(d*sr))/sr
def lpn(d,fc):
  n=int(d*sr);F=np.fft.rfft(r.normal(0,1,n));f=np.fft.rfftfreq(n,1/sr);y=np.fft.irfft(F*np.exp(-(f/fc)**2)*(f>60),n);return y/abs(y).max()
def kick(d=.4,f=46):t=T(d);return np.sin(2*np.pi*(f*t+5*(1-np.exp(-t*34))))*np.exp(-t*9)
def boom():t=T(1.6);return np.sin(2*np.pi*(34*t+7*(1-np.exp(-t*14))))*np.exp(-t*2.8)+.3*lpn(1.6,900)*np.exp(-t*9)
def clap():t=T(.2);return lpn(.2,7000)*np.exp(-t*26)
def hat(d=.05):t=T(d);n=r.normal(0,1,len(t));return np.diff(n,prepend=0)*np.exp(-t*110)*.5
def click(f=1800):t=T(.03);return (np.sin(2*np.pi*f*t)+r.normal(0,.6,len(t)))*np.exp(-t*230)
def swish(d,up=True):t=T(d);e=(t/d)**2.2 if up else (1-t/d)**2;a=lpn(d,1200);b=lpn(d,6000);k=t/d if up else 1-t/d;return (a*(1-k)+b*k)*e*np.minimum(1,(d-t)*60)
def bell(f,d=.7):t=T(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*2.01*f*t))*np.exp(-t*7)*np.minimum(1,t*400)
def bass(f,d=.24):t=T(d);return np.tanh(2.2*sum(np.sin(2*np.pi*f*k*t)/k for k in (1,2,3)))*np.exp(-t*5)*np.minimum(1,t*300)*np.minimum(1,(d-t)*100)
def pad(fs,d):t=T(d);return sum(np.sin(2*np.pi*f*q*t+i) for i,f in enumerate(fs) for q in (1,1.004,.996))/(3*len(fs))*np.minimum(1,t*3)*np.minimum(1,(d-t)*3)

def blip(f0,f1,d=.14,g=1):t=T(d);return g*np.sin(2*np.pi*(f0*t+(f1-f0)*t*t/(2*d)))*np.minimum(1,t*200)*np.minimum(1,(d-t)*60)
def pluck(f,d=.35):t=T(d);return sum(np.sin(2*np.pi*f*k*t)/k**1.4*np.exp(-t*(8+5*k)) for k in range(1,5))*np.minimum(1,t*400)
def down(d=.7,f=420):t=T(d);return np.tanh(2*np.sin(2*np.pi*(f*t-(f-40)*t*t/(2*d))))*np.exp(-t*3)
def hum(d,g=1):t=T(d);return g*(np.sin(2*np.pi*50*t)+.4*np.sin(2*np.pi*100*t)+.2*np.sin(2*np.pi*150*t))*np.minimum(1,t*4)*np.minimum(1,(d-t)*8)
import os
V=os.path.join(os.path.dirname(os.path.abspath(__file__)),'voice')
def bed(a,b,g=1,mode=0):
  # 0 — крадущийся минор мошенника, 1 — весёлый мажор стажёра; мелодии свои
  sc=([220,0,261.6,246.9,0,220,311.1,0,293.7,0,261.6,246.9,220,0,207.7,0],[392,493.9,587.3,0,523.3,0,493.9,440,392,0,329.6,440,0,493.9,587.3,659.3])[mode]
  bs=([55,55,58.3,51.9],[49,65.4,55,73.4])[mode];s=60/126/2;t=a;i=0
  while t<b-.02:
    if i%4==0:add(t,kick(.26,50),.42*g)
    if i%4==2:add(t,clap(),.2*g)
    add(t+s/2,hat(),.09*g,.25 if i%2 else -.25)
    if mode:add(t,bell(4186,.12),.025*g,(-.5,.5)[i%2])
    if i%2==0:add(t,bass(bs[(i//4)%4]*(1 if i%4==0 else 1.5)),.17*g)
    f=sc[i%16]
    if f:add(t,pluck(f*(1 if mode else 2)),.15*g,(-.3,.3)[i%2])
    t+=s;i+=1
def typing(a,n,cps):
  for i in range(n):add(a+i/cps,click(r.uniform(1500,2600)),.13,r.uniform(-.3,.3))

def ring(t,g=.2):
  for i in range(10):add(t+i*.045,bell((1320,1660)[i%2],.1),g)
def pop(t,g=.3):add(t,blip(300,900,.09),g);add(t,click(900),g)
add(0,boom(),.5)
for s in S[1:]:add(s-.1,swish(.45),.5);add(s+.32,kick(.25,80),.4)
# 1 письмо
bed(0,S[1]);pop(.02);pop(1.22);add(1.22,kick(.3,70),.5);pop(2.85);add(2.85,boom(),.6);add(3.4,swish(.5),.35)
# 2 ночь в офисе: часы, прилетает письмо
for i in range(7):add(S[1]+.5+i*.5,click(1500 if i%2 else 1100),.4)
bed(S[1]+.3,S[2],.45,1);pop(Q['n1']+1.83,.2);add(Q['s1']-.55,swish(.45),.45);add(Q['s1']-.12,bell(1568,.5),.22);pop(Q['s1']);pop(Q['s1']+.74)
# 3 проверка
pop(Q['s2']);add(Q['s2'],kick(.3,90),.6);pop(Q['s2']+.48);bed(Q['s2']+.5,Q['f2']-.1,.5,1);typing(Q['s2']+1.55,20,20);add(Q['f2']-.12,bell(1568,.4),.2);pop(Q['f2']);bed(Q['f2'],S[4],.8,0)
# 4 спор
for k in('s3','f3','s9','f6','s4'):pop(Q[k])
add(Q['f3']+.15,swish(.3),.4);add(Q['f3']+.75,swish(.5),.25);add(Q['s9']-.1,swish(.3),.3);add(Q['f6'],clap(),.4)
for i,f in enumerate([784,988]):add(Q['s4']+.05+i*.1,bell(f,.5),.15)
# 5 деньги ушли
q=Q['s5'];bed(S[4]+.2,S[5],1.05,1);pop(q);add(q+.38,boom(),.7);add(q+.38,clap(),.5);pop(q+.62)
for i in range(30):add(q+.72+i*.085,bell(2093+r.uniform(-300,700),.25),.05,r.uniform(-.7,.7));add(q+.72+i*.085,swish(.08),.1)
for d in(0,.57,1.75):pop(Q['f4']+d)
add(Q['f4']+1.8,down(.5,420),.12);pop(Q['s0'])
for i,f in enumerate([784,988,1175,1568]):add(Q['s0']+i*.07,bell(f,.7),.15)
# 6 звонок директору
ring(S[5]+.1);ring(S[5]+.55,.18);q=Q['d1'];pop(q);add(q,kick(.25,70),.4);bed(q,q+1,.4,0);pop(q+1.08);add(q+1.08,clap(),.4);pop(Q['s6']);bed(Q['s6'],Q['s6']+1.2,.35,1);add(Q['s6']+1.4,boom(),.55);add(Q['s6']+1.4,clap(),.4)
# 7 отбой
pop(Q['d2']);add(Q['d2'],boom(),.45);bed(Q['d2'],Q['s7']+1.5,.55,0);pop(Q['s7']);q=Q['s7']+1.6;pop(q);add(q+.45,click(500),.6)
for i in range(4):add(q+.55+i*.3,blip(425,425,.17),.16)
pop(Q['d3']);pop(Q['d3']+.58);add(Q['d3']+.58,kick(.4,60),.5)
# 8-9 разбор
bed(S[7]+.3,Q['f5']-.35,.75,1);pop(Q['n2']-.1,.2);pop(Q['n2']+.1,.2);pop(Q['n2']+.95,.2);pop(Q['n2']+2.2,.2);add(Q['n3']-.2,swish(.35),.4)
for a in(Q['n3']+.25,Q['n3']+.5,Q['n3']+1.3,Q['n4']-.05,Q['n5']-.2,Q['n5']+.5,Q['n5']+1.35,Q['n6']-.1):add(a,swish(.18),.25);add(a+.17,click(800),.45)
add(Q['n3']+2.25,clap(),.4);add(Q['n4']+1.5,swish(.2),.35);ring(Q['n5']-.1,.1);add(Q['n6']+1.2,bell(1175),.18)
add(Q['f5']-.35,swish(.35),.5);add(Q['f5']-.1,bell(1568,.5),.22);pop(Q['f5']);add(Q['f5'],boom(),.5);bed(Q['f5'],Q['s8']-.15,.8,0);pop(Q['s8'])
add(ZO-.05,swish(.55),.5);bed(ZO+.45,DUR-.2,1.1,1);pop(ZO+.45);add(ZO+.45,boom(),.5)
for i,f in enumerate([392,493.9,587.3,784]):add(ZO+.47+i*.06,bell(f*2,.6),.13)
music=o.copy();duck=np.ones(N);vo=np.zeros(N,np.float32)
for k,t0 in Q.items():
  w=wave.open(os.path.join(V,k+'.wav'));a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
  i=int(t0*sr);n=min(len(a),N-i);vo[i:i+n]+=a[:n];duck[max(0,i-3000):i+n+4800]=.32
duck=np.convolve(duck,np.ones(3840)/3840,'same');music=np.tanh(music*1.2);music*=.62/abs(music).max();vo*=.92/abs(vo).max()
o=np.tanh((music*duck[:,None]+vo[:,None])*1.12);o*=.89/abs(o).max();o[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr))[:,None]
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
