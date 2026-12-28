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
add(0,hum(2.2,.05));add(.02,blip(300,520,.12),.14);add(.25,click(1500),.2)
add(.42,swish(.18),.3);add(.6,blip(420,1100,.2),.25);add(.86,kick(.25,70),.35)
for i,f in enumerate([880,1174,1568]):add(1.05+i*.11,blip(f,f*1.12,.1),.18,.2)
groove(.9,2.2,.6);groove(2.25,4.62,1);groove(4.75,6.6,1.15)
for i in range(62):add(2.3+i*.037+r.uniform(0,.01),click(r.uniform(1500,2700)),.15,r.uniform(-.4,.4))
for i in range(44):add(2.35+i*.043+.6,blip(700+i*22,760+i*22,.045),.05,.5)
add(4.28,bell(1047),.2);add(4.36,bell(1568),.18);add(4.6,swish(.15),.25);add(4.78,boom(),.55)
for i in range(26):add(4.8+r.uniform(0,1.6),clap(),r.uniform(.05,.12),r.uniform(-.8,.8))
for i,f in enumerate([523,659,784,1047]):add(4.78+i*.09,bell(f,1.1),.16,(-.4,.4)[i%2])
add(6.45,swish(.3),.3)
add(6.8,hum(2.3,.06))
for i in range(5):add(6.9+i*.42,pluck([196,185,174.6,164.8,155.6][i],.5),.22)
add(7.2,blip(500,760,.16),.13);add(7.75,blip(420,380,.2),.12);add(8.2,blip(620,900,.18),.15)
add(8.55,swish(.42),.3);add(9.0,click(420),.9);add(9.0,kick(.4,60),.8);add(9.02,clap(),.35)
for i,o_ in enumerate([9.75,10.2,10.6,10.95,11.25,11.5]):add(o_,kick(.6,40),.75);add(o_,down(.6,520-i*50),.16,(-.5,.5)[i%2]);add(o_+.08,click(500),.2)
add(11.95,down(1.1,600),.32);add(11.95,boom(),.85);add(11.97,click(300),.6)
for i in range(10):
  a=12.7+i*.31
  for j in range(3):add(a+j*.035,blip(4300,4350,.022),.035,.6 if i%2 else -.6)
add(12.75,click(2100),.16);add(13.15,click(2100),.16);add(13.5,blip(520,820,.16),.2);add(13.7,blip(820,1240,.2),.2);add(13.8,bell(1568,1.2),.14)
add(15.25,click(700),.5);add(15.3,swish(.3),.25);add(15.45,blip(700,260,.35),.22)
for i,f in enumerate([174.6,164.8,155.6]):add(15.85+i*.32,pluck(f,.6),.3)
add(16.8,boom(),.5);add(17.1,click(2100),.14);groove(16.8,17.8,.6,False)
o=np.tanh(o*1.3);o*=.88/abs(o).max();o[-int(.1*sr):]*=np.linspace(1,0,int(.1*sr))[:,None]
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
