import sys,wave
import numpy as np
sr=48000;DUR=18;N=sr*DUR;o=np.zeros((N,2),np.float32);r=np.random.default_rng(3)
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
for i in range(9):add(i*.055,click(r.uniform(1500,2400)),.16,r.uniform(-.3,.3))
add(.93,boom(),.8);add(.94,clap(),.5);add(1.35,swish(.9),.28);add(2.25,kick(),.5)
for i in range(20):add(2.9+i*.0525,click(r.uniform(1900,2700)),.13)
add(4.05,click(900),.4);add(4.12,bell(880),.16);add(4.2,swish(.8),.55)
roots=[55,55,65.41,49]
def groove(a,b,hard=1):
  t=a;i=0
  while t<b-.01:
    if i%4==0:add(t,kick(),.62*hard)
    if i%8==4:add(t,clap(),.3*hard)
    add(t,hat(),.13 if i%2 else .07,.25 if i%4 else -.25)
    if i%4!=0 or 1:
      if i%8 in(0,3,6,7,2):add(t,bass(roots[int((t-a)//2)%4]*(2 if i%8==7 else 1)),.2*hard)
    t+=.125;i+=1
groove(2.5,4.5,.7);groove(5,7,1);groove(7,10,1);groove(10.5,11.5,.8);groove(13.5,15.25,.8);groove(16,17.75,.7)
add(5,boom(),.6);add(6.3,swish(.7),.55);add(7,boom(),.55)
for i,(t,f) in enumerate([(7.45,523),(7.85,587),(8.35,659),(8.6,784),(8.85,880),(9.1,1047),(9.45,1175)]):add(t,click(1200),.3);add(t,bell(f),.17,(-.3,.3)[i%2])
add(9.85,click(700),.35);add(10,click(500),.8);add(10.0,boom(),.75);add(10.04,bell(330,1.2),.15)
add(11.2,swish(.5),.35);add(11.4,pad([110,164.8,220,277.2,329.6],2.2),.42);add(11.7,bell(1318,1.4),.12,-.4);add(12.2,bell(1661,1.4),.1,.4);add(12.7,bell(1975,1.4),.09,-.2)
add(13.3,swish(.2),.3);add(13.5,kick(),.6);add(14.25,click(900),.5);add(14.3,bell(784),.17);add(14.6,bell(1047),.12)
add(15.3,swish(.45),.5);add(15.74,boom(),1.0);add(15.75,clap(),.6);add(15.82,click(500),.5);add(16.1,bell(523,1.3),.14);add(16.12,bell(784,1.3),.1);add(17.08,click(700),.4)
o=np.tanh(o*1.25);o*=.86/abs(o).max();o[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr))[:,None]
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
