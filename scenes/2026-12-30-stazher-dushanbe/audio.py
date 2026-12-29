import sys,wave
import numpy as np
sr=48000;DUR=15;N=sr*DUR;o=np.zeros((N,2),np.float32);r=np.random.default_rng(3)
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
def groove(a,b,hard=1,mel=True):
  scale=[261.6,329.6,392,440,392,329.6,293.7,349.2,440,523.3,440,349.2,261.6,329.6,392,523.3];bs=[65.4,65.4,73.4,65.4];t=a;i=0
  while t<b-.02:
    if i%4==0:add(t,kick(.3,52),.5*hard)
    if i%8==4:add(t,clap(),.26*hard)
    add(t,hat(),.10 if i%2 else .05,.25 if i%4 else -.25)
    if i%4 in(0,3):add(t,bass(bs[(i//8)%4]),.15*hard)
    if mel and i%2==0:add(t,pluck(scale[(i//2)%16]*2),.13,(-.35,.35)[(i//2)%2])
    t+=.125;i+=1

import os
V=os.path.join(os.path.dirname(os.path.abspath(__file__)),'voice')
Q={'n1':.35,'c1':2.05,'s1':5.55,'c2':8.1,'s2':9.95}
def bed(a,b,g=1):
  sc=[293.7,370,440,554.4,587.3,554.4,440,370,329.6,392,493.9,587.3,554.4,440,370,329.6];bs=[73.4,73.4,82.4,55];t=a;i=0
  while t<b-.02:
    if i%4==0:add(t,kick(.28,54),.42*g)
    if i%8==4:add(t,clap(),.20*g)
    add(t,hat(),.09*g if i%2 else .05*g,.25 if i%4 else -.25)
    if i%4 in(0,3):add(t,bass(bs[(i//8)%4]),.13*g)
    if i%2==0:add(t,pluck(sc[(i//2)%16]*2),.12*g,(-.35,.35)[(i//2)%2])
    t+=.125;i+=1
bed(0,5.45);bed(5.6,7.35,1.15);bed(7.6,9.85);bed(10.0,11.05,.8);bed(12.0,14.9)
add(.3,swish(.35),.3);add(.72,kick(.25,70),.35);add(.6,blip(700,1000,.1),.14);add(.75,blip(900,1300,.1),.13)
for i in range(3):add(Q['c1']+.8+i*.11,kick(.2,90),.45);add(Q['c1']+.8+i*.11,click(500),.3)
for i in range(5):add(Q['c1']+1.85+i*.09,hat(.09),.35);add(Q['c1']+1.85+i*.09,bell(1760+i*150,.3),.07)
for i in range(9):add(Q['c1']+2.55+i*.09,bell((2093,2637)[i%2],.12),.10)
for i in range(48):add(5.76+i*.034+r.uniform(0,.01),click(r.uniform(1500,2700)),.15,r.uniform(-.4,.4))
for i,f in enumerate([660,784,988]):add(5.76+i*.57,blip(f,f,.1),.2)
add(7.2,swish(.42),.45);add(7.62,boom(),.5)
for i,f in enumerate([587,740,880,1175]):add(7.64+i*.08,bell(f,1.0),.17,(-.4,.4)[i%2])
for i in range(3):add(7.95+i*.12,click(900),.2)
add(Q['c2']+.75,blip(500,330,.22),.12);add(9.78,swish(.22),.3);add(10.05,click(700),.35);add(10.3,bell(1568,.8),.16);add(10.33,bell(2093,.8),.12)
add(11.12,kick(.4,60),.7);add(11.14,clap(),.35)
for i,f in enumerate([370,349,330]):add(11.3+i*.2,pluck(f,.5),.28)
music=o.copy();duck=np.ones(N)
vo=np.zeros(N,np.float32)
for k,t0 in Q.items():
  w=wave.open(os.path.join(V,k+'.wav'));a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
  i=int(t0*sr);n=min(len(a),N-i);vo[i:i+n]+=a[:n];x0,x1=max(0,i-int(.06*sr)),min(N,i+n+int(.1*sr));duck[x0:x1]=.3
kern=np.ones(int(.08*sr))/int(.08*sr);duck=np.convolve(duck,kern,'same')
music=np.tanh(music*1.2);music*=.62/abs(music).max();vo*=.92/abs(vo).max()
o=music*duck[:,None]+vo[:,None];o=np.tanh(o*1.15);o*=.9/abs(o).max();o[-int(.1*sr):]*=np.linspace(1,0,int(.1*sr))[:,None]
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
