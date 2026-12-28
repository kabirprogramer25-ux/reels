import sys,wave
import numpy as np
sr=48000;N=sr*25;o=np.zeros(N,np.float32);r=np.random.default_rng(1)
def add(t,s,g=1):
  i=int(t*sr);n=min(len(s),N-i)
  if n>0:o[i:i+n]+=(s[:n]*g).astype(np.float32)
T=lambda d:np.arange(int(d*sr))/sr
def kick(g=1,f=48,d=.35):t=T(d);return g*np.sin(2*np.pi*(f*t+5.5*(1-np.exp(-t*32))))*np.exp(-t*11)
def tick(f=2400,d=.03):t=T(d);return (np.sin(2*np.pi*f*t)*.5+r.normal(0,.5,len(t)))*np.exp(-t*220)
def bell(f,d=.6):t=T(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*8)*np.minimum(1,t*300)
def whoosh(d):
  t=T(d);n=r.normal(0,1,len(t));y=np.cumsum(n-np.convolve(n,np.ones(300)/300,'same'));y-=np.convolve(y,np.ones(400)/400,'same');y/=abs(y).max();return y*np.sin(np.pi*t/d)**2
def pluck(f,d=.42):
  t=T(d);return sum(np.sin(2*np.pi*f*k*t)/k*np.exp(-t*(6+4*k)) for k in range(1,6))*np.minimum(1,t*200)
for i in range(22):add(.02+i*.075+r.uniform(0,.02),tick(r.uniform(1500,2600)),.10)   # typing
add(1.93,kick(1,42,.5),.85);add(1.93,tick(700,.06),.35)                              # lid shuts
add(2.1,whoosh(1.0),.30)
beat=60/112;roots=[55,55,65.41,49]
t0=3.0;i=0
while t0+i*beat<24.2:
  t=t0+i*beat;q=.6 if 15.7<t<20.7 else 1
  if i%2==0 or q==1:add(t,kick(),.42*q)
  add(t+beat/2,tick(6000,.025),.07)
  f=roots[(i//8)%4];add(t,pluck(f*2),.13);add(t+beat*.75,pluck(f*(3 if i%4<2 else 4)),.09)
  i+=1
for i in range(31):add(4.6+i*1.4/31,tick(r.uniform(1800,2800)),.09)
add(6.2,whoosh(.35),.2)
for i,f in enumerate([523,587,784]):add(7.4+i*.75,bell(f),.14)
add(9.3,whoosh(.4),.15);add(11.05,tick(900,.05),.4);add(11.15,whoosh(.8),.35);add(11.6,kick(1,40,.6),.6)
add(15.7,bell(220,1.2),.2);add(18.9,tick(1100,.05),.4);add(19.1,bell(784),.13)
add(20.65,whoosh(.7),.3);add(21.15,kick(1,40,.6),.6);add(24.2,bell(523,.8),.1);add(24.2,bell(784,.8),.08)
o[-int(.4*sr):]*=np.linspace(1,0,int(.4*sr))
o=np.tanh(o*1.3);o=o/abs(o).max()*.84
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
