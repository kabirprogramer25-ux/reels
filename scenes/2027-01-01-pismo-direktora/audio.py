import sys,wave
import numpy as np
sr=48000;DUR=19.4;N=int(sr*DUR);o=np.zeros((N,2),np.float32);r=np.random.default_rng(101)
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
# те же числа, что Q в main.js
Q={'f1':.12,'s1':3.8,'f2':6.15,'s2':7.3,'d1':9.95,'s3':11.75,'n1':13.8}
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
add(0,boom(),.5);bed(0,3.45);pop(.02);pop(1.0);add(1.0,kick(.3,70),.5);pop(2.15);add(2.15,boom(),.6)
add(2.7,swish(.45),.35)
for a in(3.5,9.0,13.45):add(a-.12,swish(.42),.5);add(a+.3,kick(.25,80),.4)
add(3.8,down(.35,700),.0);pop(3.8);add(3.82,kick(.3,90),.6);pop(4.26);bed(4.3,5.25,.5,1)
typing(5.38,18,30);add(5.98,swish(.15),.3);add(6.0,bell(1568,.4),.2);bed(6.1,7.2,.9,0);pop(6.15)
bed(7.3,8.95,1.1,1);pop(7.3);add(7.68,boom(),.7);add(7.68,clap(),.5);pop(7.92)
for i in range(16):add(8.02+i*.045,bell(2093+r.uniform(-300,700),.25),.06,r.uniform(-.7,.7));add(8.02+i*.045,swish(.08),.12)
ring(9.15);ring(9.62,.16)
pop(9.95);add(9.95,kick(.25,70),.4);bed(10.0,10.85,.45,0);pop(10.93);add(10.93,clap(),.4)
pop(11.7);bed(11.75,12.7,.35,1)
# пауза и шок директора
add(12.7,down(.6,420),.16);add(12.7,kick(.4,60),.5)
add(13.05,boom(),.55);add(13.05,clap(),.4)
bed(13.5,18.3,.8,1);add(13.5,swish(.3),.3);add(14.55,click(500),.5);add(14.55,swish(.2),.4);add(14.75,swish(.2),.4)
ring(15.3,.14);pop(15.3);pop(16.02);add(16.5,swish(.3),.3);add(16.75,bell(1175),.16)
add(18.25,swish(.5),.5);bed(18.7,19.2,1.1,1);pop(18.68);add(18.68,boom(),.5)
for i,f in enumerate([392,493.9,587.3,784]):add(18.7+i*.06,bell(f*2,.6),.13)
music=o.copy();duck=np.ones(N);vo=np.zeros(N,np.float32)
for k,t0 in Q.items():
  w=wave.open(os.path.join(V,k+'.wav'));a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
  i=int(t0*sr);n=min(len(a),N-i);vo[i:i+n]+=a[:n];duck[max(0,i-3000):i+n+4800]=.32
duck=np.convolve(duck,np.ones(3840)/3840,'same');music=np.tanh(music*1.2);music*=.62/abs(music).max();vo*=.92/abs(vo).max()
o=np.tanh((music*duck[:,None]+vo[:,None])*1.12);o*=.89/abs(o).max();o[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr))[:,None]
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
