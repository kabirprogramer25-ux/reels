import sys,wave
import numpy as np
sr=48000;DUR=17.6;N=int(sr*DUR);o=np.zeros((N,2),np.float32);r=np.random.default_rng(31)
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
Q={'v1':.12,'v2':2.3,'v3':4.1,'v4':6.9,'v5':8.75,'v6':11.8,'v7':14.6}
def bed(a,b,g=1,mel=True):
  sc=[220,261.6,329.6,392,349.2,329.6,261.6,293.7];bs=[55,55,43.65,49];s=60/118/4;t=a;i=0
  while t<b-.02:
    if i%4==0:add(t,kick(.26,50),.45*g)
    if i%8==4:add(t,clap(),.22*g)
    add(t,hat(),.09*g if i%2 else .04*g,.25 if i%4 else -.25)
    if i%8 in(0,3,6):add(t,bass(bs[(i//16)%4]),.17*g)
    if mel and i%2==0:add(t,pluck(sc[(i//2+i//16)%8]*2),.12*g,(-.35,.35)[(i//2)%2])
    t+=s;i+=1
def typing(a,n,cps):
  for i in range(n):add(a+i/cps,click(r.uniform(1500,2600)),.13,r.uniform(-.3,.3))
# зависания: бит обрывается вместе с прокруткой
bed(0,.4);add(.4,hum(.55),.3);bed(1.0,1.1,.8);add(1.08,hum(.4),.3);bed(1.56,6.8)
add(1.95,swish(.45),.4);typing(2.45,72,52)
for i in range(8):add(4.3+i*.0875,blip(600+i*70,640+i*70,.07),.13)
add(5.3,kick(.3,70),.5);add(5.5,click(600),.5)
for i in range(5):add(6.87+i*.08,swish(.09),.25)
typing(7.35,100,85);bed(7.35,8.4,.6,False)
add(8.45,boom(),.8);add(8.45,clap(),.4)
for i in range(110):add(8.5+abs(r.normal(0,.42)),click(r.uniform(700,3200)),.10,r.uniform(-.7,.7))
bed(9.1,11.6);add(9.7,swish(1.7),.13);add(11.55,swish(.3,False),.35)
bed(11.95,14.3,.75,False)
add(12.15,bell(1175),.2)
for i in range(16):add(12.0+i*.08,blip(300+i*28,320+i*28,.06),.09)
add(13.25,kick(.4,60),.6);add(13.25,bell(587),.18)
add(14.3,swish(.3,False),.35);bed(14.65,17.4,1.05)
for a in(14.95,15.4,15.85):add(a,swish(.2),.25);add(a+.2,click(800),.4)
for i,f in enumerate([440,554.4,659.3,880]):add(16.3+i*.07,bell(f,.9),.16)
music=o.copy();duck=np.ones(N);vo=np.zeros(N,np.float32)
for k,t0 in Q.items():
  w=wave.open(os.path.join(V,k+'.wav'));a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
  i=int(t0*sr);n=min(len(a),N-i);vo[i:i+n]+=a[:n];duck[max(0,i-3000):i+n+4800]=.32
duck=np.convolve(duck,np.ones(3840)/3840,'same');music=np.tanh(music*1.2);music*=.62/abs(music).max();vo*=.92/abs(vo).max()
o=np.tanh((music*duck[:,None]+vo[:,None])*1.12);o*=.89/abs(o).max();o[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr))[:,None]
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
