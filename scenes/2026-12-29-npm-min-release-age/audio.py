import sys,wave
import numpy as np
sr=48000;DUR=18;N=sr*DUR;o=np.zeros(N,np.float32);r=np.random.default_rng(7)
def add(t,s,g=1):
  i=int(t*sr);n=min(len(s),N-i)
  if n>0:o[i:i+n]+=(s[:n]*g).astype(np.float32)
T=lambda d:np.arange(int(d*sr))/sr
def kick(f=46,d=.32):t=T(d);return np.sin(2*np.pi*(f*t+5*(1-np.exp(-t*34))))*np.exp(-t*12)
def key():t=T(.035);return (np.sin(2*np.pi*r.uniform(1500,2500)*t)*.5+r.normal(0,.5,len(t)))*np.exp(-t*200)
def clap():t=T(.16);n=r.normal(0,1,len(t));return np.diff(n,prepend=0)*np.exp(-t*30)*.6
def hat():t=T(.05);return np.diff(r.normal(0,1,len(t)),prepend=0)*np.exp(-t*90)
def bell(f,d=.5):t=T(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*8)*np.minimum(1,t*300)
def buzz(f=110,d=.13):t=T(d);return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*14)*.6
def bass(f,d=.22):t=T(d);return np.tanh(2*np.sin(2*np.pi*f*t)+np.sin(4*np.pi*f*t)*.6)*np.exp(-t*7)*np.minimum(1,t*300)
def rise(d):t=T(d);return np.sin(2*np.pi*(180*t+260*t*t/d))*(t/d)**2
def whoosh(d):
  t=T(d);n=np.convolve(r.normal(0,1,len(t)),np.ones(24)/24,'same');return n/abs(n).max()*np.sin(np.pi*t/d)**2
b=60/124
roots=[55,55,65.4,73.4]
for i in range(int(17.4/b)):
  t=i*b;quiet=3.2<t<5.1 or 7.6<t<8.15
  if not quiet:add(t,kick(),.5)
  if i%2 and not quiet:add(t,clap(),.16)
  add(t+b/2,hat(),.07)
  f=roots[(i//4)%4]
  for k in (.5,.75) if i%2 else (0,.5):add(t+k*b,bass(f*(2 if k==.75 else 1)),.2 if not quiet else .1)
def typing(a,n,cps):
  for i in range(n):add(a+i/cps,key(),.2)
typing(0,8,13);add(.85,kick(80,.12),.4);add(1.15,bell(880),.18);add(1.4,kick(90,.15),.5);add(2.5,buzz(90),.3)
for a in (3.2,6.2,12.9,15.9):add(a-.12,whoosh(.42),.4)
add(3.75,buzz(82,.3),.35);add(3.8,rise(1.25),.16);add(5.1,bell(660),.2)
typing(6.55,17,14);add(7.7,whoosh(.5),.35);add(8.2,kick(38,.7),1);add(8.2,clap(),.3)
typing(9.35,10,18)
for i in range(5):add(9.95+i*.36,buzz(120-i*4),.32)
add(11.75,bell(784),.25);add(11.87,bell(1175),.25)
typing(13,8,24);add(13.45,buzz(80,.2),.3);add(14.1,whoosh(.3),.3);add(14.35,bell(784),.18);add(14.9,key(),.3)
add(16.6,bell(587),.16);add(16.9,bell(880),.18)
o[-int(.35*sr):]*=np.linspace(1,0,int(.35*sr))
o=np.tanh(o*1.3);o=o/abs(o).max()*.84
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
