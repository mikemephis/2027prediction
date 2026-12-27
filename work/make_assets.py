"""Makes the paper grain and the 15s soundtrack. Everything is generated; no samples used."""
import numpy as np, wave
from pathlib import Path
from PIL import Image, ImageFilter
V=Path(__file__).parent/'video/assets'; rng=np.random.default_rng(27)
n=rng.normal(128,46,(540,540)).clip(0,255).astype('uint8')
im=np.array(Image.fromarray(n).filter(ImageFilter.GaussianBlur(.7))).astype(float)
Image.fromarray(((im-im.mean())*2+128).clip(0,255).astype('uint8')).save(V/'grain.png')
SR=48000;N=SR*15;L=np.zeros(N);R=np.zeros(N)
def add(at,s,g=1,pan=0):
    i=int(at*SR);s=s[:N-i]*g;L[i:i+len(s)]+=s*(1-max(0,pan));R[i:i+len(s)]+=s*(1+min(0,pan))
T=lambda d:np.arange(int(d*SR))/SR
def lp(x,f):
    F=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F/(1+(q/f)**4),len(x))
def hp(x,f):
    F=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F*(q/f)**4/(1+(q/f)**4),len(x))
def hit(d=1.2,f=52,body=170,noise=.5):
    t=T(d);ph=2*np.pi*np.cumsum(f+90*np.exp(-t*28))/SR
    s=np.sin(ph)*np.exp(-t*4)+.55*np.sin(2*np.pi*body*t)*np.exp(-t*11)+.3*np.sin(2*np.pi*body*1.51*t)*np.exp(-t*15)
    return np.tanh(1.6*(s+noise*lp(rng.normal(0,1,len(t)),1800)*np.exp(-t*24)))
def pluck(f,d=1.1,dec=5):
    t=T(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*dec*(1+.6*k))/k**1.4 for k in range(1,6))*np.minimum(1,t/.004)
def sweep(d,f0,f1,rise=True):
    t=T(d);x=rng.normal(0,1,len(t));a,b=lp(x,f0),lp(x,f1);k=t/d;e=k**2.2 if rise else (1-k)**1.8
    return hp((a*(1-k)+b*k),150)*e
def pad(fs,d,a,r):
    t=T(d);s=sum(np.sin(2*np.pi*f*t+p)+.35*np.sin(2*np.pi*f*2.003*t)+.15*np.sin(2*np.pi*f*3.001*t) for p,f in enumerate(fs))
    return s/len(fs)*np.minimum(1,t/a)*np.minimum(1,(d-t)/r).clip(0)
D=146.83
add(0,pad([D/2,D,D*1.5],4.3,.02,.5),.17)                        # opening hum
add(1.5-.9,sweep(.95,300,2500),.5)
add(1.5,sweep(.5,500,3000),.6);add(2.0,hit(1.6,46,150,.8),.85)   # Endure: walls land
t=T(1.9);add(2.1,lp(np.sign(np.sin(2*np.pi*D/2*t)),500)*(t/1.9)**1.5*(1-np.clip((t-1.8)/.1,0,1)),.11)
sc=[D,D*1.189,D*1.335,D*1.5,D*1.782,D*2,D*2.378,D*2.67,D*3]
add(4.0,hit(.8,55,220,.3),.5);add(4.0,pad([D,D*1.5,D*1.189],2.55,.3,.08),.15)
for j in range(8): add(4.3125+j*.25,pluck(sc[j]*1.5),.26+.02*j,(-.35,.35)[j%2]); add(4.3125+j*.25,hit(.25,60,200,.2),.28)
add(5.6,sweep(.92,400,7000),.75)
add(6.5,hit(2,42,130,1.2),1.0);add(6.52,sweep(.8,6000,500,False),.6) # Expand: biggest hit
add(6.55,pad([D/2,D*.75,D,D*1.189],2.42,.05,.03),.24);add(7.35,hit(.9,58,260,.6),.6)
for j in range(9): add(7.4+j*.17,hit(.16,70,310,.4),.2+.015*j,(-.3,.3)[j%2])
add(9.0,sweep(.6,5000,900,False),.35)                             # Refine: cut to near silence
add(9.62,pluck(D*4,2.2,2),.16);add(10.6,pluck(D*3,1.6,2.4),.07)
for j,f in enumerate([D*2,D*2.378,D*3,D*4]): add(11.5+j*.14,pluck(f,1.4,3),.3,(-.3,.3,-.15,.15)[j])
add(12.52,hit(1.8,48,150,.35),.75);add(12.5,pad([D/2,D,D*1.5,D*2,D*2.52],2.45,.05,1.3),.24)
add(12.55,pluck(D*2,2.4,1.5),.28);add(12.8,pluck(D*3,1.9,2.2),.14,-.2);add(12.95,pluck(D*4,1.6,2.2),.14,.2)
x=np.stack([L,R]);x[:,-int(.35*SR):]*=np.linspace(1,0,int(.35*SR))**1.5;x[:,:240]*=np.linspace(0,1,240)
x=np.tanh(x*1.15);x*=.84/np.abs(x).max()
(V/'audio').mkdir(exist_ok=True)
with wave.open(str(V/'audio/mix.wav'),'wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x.T*32767).astype('<i2').tobytes())
