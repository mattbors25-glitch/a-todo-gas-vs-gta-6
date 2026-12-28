import numpy as np,wave
sr=48000;N=30*sr;rng=np.random.default_rng(3)
def T(d):return np.arange(int(d*sr))/sr
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);F*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4);return np.fft.irfft(F,len(x))
fx=np.zeros((N,2));mu=np.zeros((N,2))
def add(b,x,t,g=1,pan=0):
    i=int(t*sr);x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*(1-max(0,pan));b[i:i+len(x),1]+=x*g*(1+min(0,pan))
nz=lambda d:rng.standard_normal(int(d*sr))
def nrm(x):return x/np.abs(x).max()
def whoosh(d):t=T(d);return nrm(bp(nz(d),250,2600)*np.sin(np.pi*t/d)**2)
def boom(d=2):t=T(d);return nrm(np.sin(2*np.pi*(38*t+5*(1-np.exp(-t*14))))*np.exp(-t*2.6)+.5*nrm(bp(nz(d),40,900))*np.exp(-t*4))
def glass(d=1.4):
    t=T(d);x=.6*nrm(bp(nz(d),2500,12000))*np.exp(-t*9)
    for _ in range(60):
        s=rng.random()**1.8*.9;f=rng.uniform(2200,9000);q=T(.2);y=np.sin(2*np.pi*f*q)*np.exp(-q*35)*rng.uniform(.05,.3);i=int(s*sr);x[i:i+len(y)]+=y
    return nrm(x)
def engine(d,f0,f1):
    t=T(d);f=np.linspace(f0,f1,len(t))+4*np.sin(2*np.pi*7*t);p=2*np.pi*np.cumsum(f)/sr
    x=sum(np.sin(p*k+k)/k**.8 for k in(.5,1,1.5,2,3,4,6));x=np.tanh(x*1.3)*(1+.2*np.sin(p*.25));e=np.minimum(1,np.minimum(t/.08,(d-t)/.15));return nrm(bp(x,60,2500))*e
def skid(d):
    t=T(d);f=1150+120*np.sin(2*np.pi*3*t)+np.cumsum(nz(d))*.05;x=np.sin(2*np.pi*np.cumsum(f)/sr)*.5+nrm(bp(nz(d),800,2600));return nrm(x)*np.sin(np.pi*t/d)**.5
def ding():t=T(.5);return nrm((np.sin(2*np.pi*1318*t)+np.sin(2*np.pi*1976*t)*(t>.07))*np.exp(-t*9))
add(fx,glass(),0.0,.4);add(fx,whoosh(2.5),.1,.45);add(fx,engine(2.5,170,250),0,.16)
add(fx,boom(),2.6,.8);add(fx,glass(),2.62,.55);add(fx,skid(1.8),3.0,.16);add(fx,engine(5.6,120,215),5.0,.15);add(fx,skid(1.6),5.4,.12);add(fx,skid(1.5),8.9,.08)
add(fx,engine(3.2,200,150),10.7,.12);add(fx,whoosh(.7),11.35,.45,-.3);add(fx,whoosh(.7),12.2,.45,.3);add(fx,boom(.7),12.1,.3);add(fx,boom(.7),12.95,.3);add(fx,glass(),13.95,.45,-.3)
add(fx,whoosh(2.2),16.0,.4);add(fx,boom(2.6),18.0,1.0);add(fx,glass(),18.02,.5)
for t in(4,9,13.6,18.3,21.3):add(fx,ding(),t,.2)
for t in(20,23.3,26.4):add(fx,whoosh(.5),t-.25,.3)
add(fx,boom(1.5),26.42,.55)
# música original, 130 bpm
b=60/130;t0=2.6
def kick():t=T(.35);return np.sin(2*np.pi*(48*t+6*(1-np.exp(-t*35))))*np.exp(-t*9)
def bell(f):t=T(.28);return nrm(bp(np.sign(np.sin(2*np.pi*f*t))+np.sign(np.sin(2*np.pi*f*1.48*t)),500,6000)*np.exp(-t*13))
def bass(f,d):t=T(d);return np.tanh(2.2*np.sin(2*np.pi*f*t))*np.minimum(1,np.minimum(t/.01,(d-t)/.05))
def clap():t=T(.22);return nrm(bp(nz(.22),900,6000)*np.exp(-t*22))
hat=lambda:nrm(bp(nz(.06),7000,16000)*np.exp(-T(.06)*70))
mel=[0,None,3,0,None,7,5,None,3,None,0,3,-2,None,-2,None];rt=[0,0,-4,-2]
k=0
while t0+k*b/2<29.7:
    t=t0+k*b/2;s=k%16;r=rt[(k//8)%4];brk=20<=t<23.3
    if not brk:
        if s in(0,3,6,8,11,14):add(mu,kick(),t,.55)
        if s%8==4:add(mu,clap(),t,.28)
        add(mu,hat(),t,.07,.3);add(mu,hat(),t+b/4,.04,-.3)
        if s%2==0:add(mu,bass(43.65*2**(r/12),b*.9),t,.22)
    if mel[s] is not None:add(mu,bell(523.25*2**(mel[s]/12)),t,.10 if brk else .15,.15)
    k+=1
t=T(2.6);add(mu,nrm(bp(nz(2.6),1500,9000))*(t/2.6)**3,0,.18)
for n,x in(('fx',fx),('mu',mu)):
    x=np.tanh(x);x[-int(.05*sr):]*=np.linspace(1,0,int(.05*sr))[:,None]
    w=wave.open(n+'.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
