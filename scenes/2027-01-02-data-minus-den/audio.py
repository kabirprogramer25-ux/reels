import sys,wave
import numpy as np
sr=48000;DUR=17.4;N=int(sr*DUR);o=np.zeros((N,2),np.float32);r=np.random.default_rng(205)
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
Q={'v1':.04,'v2':2.74,'v3':5.48,'v4':8.9,'v5':11.03,'v6':14.44}
def tick(hi):t=T(.06);f=2600 if hi else 1900;return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.51*t)+r.normal(0,.3,len(t)))*np.exp(-t*95)
def paper(d=.28):t=T(d);return lpn(d,5200)*np.exp(-t*9)*(.5+.5*np.abs(np.sin(2*np.pi*31*t)))*np.minimum(1,t*300)
def stamp():t=T(.3);return np.sin(2*np.pi*(70*t+4*(1-np.exp(-t*30))))*np.exp(-t*14)+.5*lpn(.3,2500)*np.exp(-t*40)
B=60/124;night=[[110,(220,261.6,329.6)],[87.3,(220,261.6,349.2)]];day=[[130.8,(261.6,329.6,392)],[98,(246.9,293.7,392)],[110,(261.6,329.6,440)],[87.3,(261.6,349.2,440)]]
def groove(a,b,prog,g=1,full=True):
  s=B/4;i=0;t=a
  while t<b-.03:
    bar=prog[(i//16)%len(prog)]
    if i%8==0:add(t,tick(i%16==0),.16*g,-.3 if i%16 else .3)
    if full:
      if i%4==0:add(t,kick(.28,48),.42*g)
      if i%8==4:add(t,clap(),.2*g)
      if i%2:add(t,hat(),.07*g,.3 if i%4==1 else -.3)
      if i%16 in(0,3,6,10,12):add(t,bass(bar[0]/2,.2),.2*g)
      if i%16 in(2,5,8,11,14):
        for q,f in enumerate(bar[1]):add(t,pluck(f*2,.25),.075*g,(-.4,0,.4)[q])
    elif i%2==0:add(t,pluck(bar[1][(i//2)%3]*2,.4),.13*g,(-.4,.4)[(i//2)%2])
    t+=s;i+=1
def typing(a,n,cps):
  for i in range(n):add(a+i/cps,click(r.uniform(1500,2600)),.11,r.uniform(-.3,.3))
groove(0,2.45,night);add(0,stamp(),.6);add(.15,blip(400,800,.09),.25);add(.6,stamp(),.8);add(1.25,blip(400,700,.09),.25)
add(2.3,swish(.45),.4);groove(2.75,5.3,day,.9);typing(2.6,85,130)
typing(3.15,32,75);add(3.72,bell(1046),.2);typing(4.15,36,75);add(4.75,stamp(),.9);add(4.75,down(.5),.22)
add(4.95,swish(.45),.35)
groove(5.45,7.55,night,1,False);add(5.5,paper(),.2)
for i in range(18):add(5.6+i/14,tick(i%2),.10)
typing(6.15,7,10);add(6.95,boom(),.75);add(6.9,bell(523),.2)
groove(7.55,10.5,night,.85);add(7.7,swish(.35),.25);add(8.1,stamp(),.4);add(8.75,swish(.35,False),.3);add(9.2,stamp(),.9);add(9.6,stamp(),.5)
add(10.75,swish(.7),.4);typing(11.3,70,90);add(11.5,bell(784),.18)
groove(11.48,14.1,day,1);typing(12.1,35,75);add(12.7,bell(1046),.2);add(12.7,paper(.6),.45);add(13,stamp(),.7);add(13,bell(1318),.16)
add(14.1,swish(.3,False),.35);groove(14.5,17.0,day,1.05);typing(14.55,33,60)
for a in(15.45,15.9):add(a,swish(.2),.25);add(a+.2,click(800),.4)
for i,f in enumerate([523.3,659.3,784,1046.5]):add(16.5+i*.07,bell(f,.9),.16)
music=o.copy();duck=np.ones(N);vo=np.zeros(N,np.float32)
for k,t0 in Q.items():
  w=wave.open(os.path.join(V,k+'.wav'));a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
  i=int(t0*sr);n=min(len(a),N-i);assert n==len(a);vo[i:i+n]+=a[:n];duck[max(0,i-3000):i+n+4800]=.32
duck=np.convolve(duck,np.ones(3840)/3840,'same');music=np.tanh(music*1.2);music*=.62/abs(music).max();vo*=.92/abs(vo).max()
o=np.tanh((music*duck[:,None]+vo[:,None])*1.12);o*=.89/abs(o).max();o[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr))[:,None]
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
