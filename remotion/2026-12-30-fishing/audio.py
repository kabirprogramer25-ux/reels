import sys,wave
import numpy as np
sr=48000;DUR=17;N=sr*DUR;o=np.zeros((N,2),np.float32);r=np.random.default_rng(3)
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


def scratch(d,g=1):t=T(d);return g*lpn(d,5200)*(.55+.45*np.sin(2*np.pi*13*t))*np.minimum(1,t*60)*np.minimum(1,(d-t)*30)
Q={1:.25,2:2.7,3:4.6,4:6.8,5:8.8,6:11.2}
def bed(a,b,g=1,low=False):
  sc=[329.6,392,493.9,392,440,523.3,659.3,523.3];bs=[82.4,82.4,55,65.4];t=a;i=0
  while t<b-.02:
    if i%4==0:add(t,kick(.26,56),.42*g)
    if i%8==4:add(t,clap(),.22*g)
    add(t,hat(),.09*g if i%2 else .05*g,.25 if i%4 else -.25)
    if i%4 in(0,3):add(t,bass(bs[(i//8)%4]),.14*g)
    if i%2==0 and not low:add(t,pluck(sc[(i//2)%8]*(2 if (i//16)%2 else 1)),.13*g,(-.35,.35)[(i//2)%2])
    t+=.125;i+=1
for k in range(2):add(.0+k*.16,hum(.12,.5));add(.0+k*.16,blip(190,190,.12),.25)
add(.02,bell(1319,.5),.16);add(.14,bell(1760,.5),.14)
bed(.5,2.5,.7,True);bed(2.75,11.1);bed(12.1,16.9,1.1)
add(2.5,swish(.3),.35)
for a,d in [(3.12,.42),(3.65,.28),(5.1,.42),(7.25,.42),(9.3,.3),(9.8,.42)]:add(a,scratch(d),.34)
for q in (2,3,4,5):add(Q[q]-.1,kick(.18,95),.4);add(Q[q]+.9,scratch(.09),.4);add(Q[q]+1.0,scratch(.09),.4)
add(11.05,swish(.27),.35);add(11.34,boom(),.95);add(11.34,clap(),.5)
add(12.35,swish(.4),.45);add(12.65,blip(500,900,.12),.2);add(13.6,click(800),.55);add(13.75,swish(.2),.2)
for i,f in enumerate([659,880,1319]):add(14.1+i*.08,bell(f,.9),.18)
add(14.75,kick(.3,60),.5);add(14.8,bell(988,.8),.13)
music=o.copy();duck=np.ones(N);vo=np.zeros(N,np.float32)
for k,t0 in Q.items():
  w=wave.open(f'vo/v{k}.wav');a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
  i=int(t0*sr);n=min(len(a),N-i);vo[i:i+n]+=a[:n];duck[max(0,i-3000):i+n+4800]=.32
k_=np.ones(3840)/3840;duck=np.convolve(duck,k_,'same');music=np.tanh(music*1.2);music*=.62/abs(music).max();vo*=.92/abs(vo).max()
o=np.tanh((music*duck[:,None]+vo[:,None])*1.12);o*=.89/abs(o).max();o=o[:int(16.8*sr)];o[-int(.1*sr):]*=np.linspace(1,0,int(.1*sr))[:,None]
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
