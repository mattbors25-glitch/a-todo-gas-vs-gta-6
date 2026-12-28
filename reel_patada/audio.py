# python3 audio.py original.mp4  -> mezcla.wav
import numpy as np,wave,subprocess,sys
sr=48000;D=24.3;N=int(D*sr);rng=np.random.default_rng(7)
o=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','s16le','-ac','2','-ar',str(sr),'-'],capture_output=True,check=True).stdout,'<i2').reshape(-1,2)/32768
vo=np.zeros((N,2));fx=np.zeros((N,2));mu=np.zeros((N,2))
for a,s,d in((2.15,.1,3.35),(7,10.1,6.2),(13.2,16.4,2),(15.2,18.7,5.4),(20.6,24.6,3.7)):
    x=o[int(s*sr):int((s+d)*sr)].copy();f=int(.02*sr);r=np.linspace(0,1,f)[:,None];x[:f]*=r;x[-f:]*=r[::-1];i=int(a*sr);x=x[:N-i];vo[i:i+len(x)]+=x
T=lambda d:np.arange(int(d*sr))/sr
nz=lambda d:rng.standard_normal(int(d*sr))
nrm=lambda x:x/np.abs(x).max()
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);return np.fft.irfft(F/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4),len(x))
def add(b,x,t,g=1):
    i=int(t*sr);x=x[:max(0,N-i)];b[i:i+len(x)]+=x[:,None]*g
sw=lambda f:np.sin(2*np.pi*np.cumsum(f)/sr)
def whoosh(d):return nrm(bp(nz(d),300,3000)*np.sin(np.pi*T(d)/d)**2)
def boom(d=1.6):t=T(d);return nrm(np.tanh(2*np.sin(2*np.pi*(44*t+6*(1-np.exp(-t*16)))))*np.exp(-t*3)+.6*nrm(bp(nz(d),60,1500))*np.exp(-t*12))
def punch():t=T(.35);return nrm(bp(nz(.35),150,3500)*np.exp(-t*28)+1.2*np.sin(2*np.pi*(70*t+4*(1-np.exp(-t*30))))*np.exp(-t*13))
def scratch():
    t=T(.55);return nrm(bp(nz(.55),500,5000)*np.abs(np.sin(2*np.pi*4.2*t))+.8*sw(500+900*np.abs(np.sin(2*np.pi*4.2*t))))*np.minimum(1,(0.55-t)/.08)
def fall(d):t=T(d);return sw(1500*(300/1500)**(t/d)*(1+.012*np.sin(2*np.pi*7*t)))*np.minimum(1,np.minimum(t/.03,(d-t)/.06))
def skid(d):t=T(d);return nrm(sw(1050+140*np.sin(2*np.pi*3*t)+np.cumsum(nz(d))*.05)*.5+nrm(bp(nz(d),800,2600)))*np.sin(np.pi*t/d)**.4
def pop():t=T(.09);return sw(500+9000*t)*np.exp(-t*40)
def ding(f=1318):t=T(.7);return nrm((np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.01*t))*np.exp(-t*6))
def horn(d=.5):t=T(d);return nrm(np.tanh(3*sum(np.sin(2*np.pi*f*t*(1+.004*np.sin(40*t))) for f in(466,587,698))))*np.minimum(1,np.minimum(t/.01,(d-t)/.05))
def riser(d):t=T(d);return nrm(sw(180+700*(t/d)**2)*.5+nrm(bp(nz(d),600,6000)))*(t/d)**2
add(fx,punch(),0,.7);add(fx,fall(1.0),.2,.07);add(fx,whoosh(1.1),.1,.55)
add(fx,scratch(),1.25,.5);add(fx,boom(.8),1.3,.35);add(fx,whoosh(.5),1.9,.45);add(fx,pop(),2.3,.4)
add(fx,skid(1.4),5.5,.2);add(fx,boom(.8),5.52,.5);add(fx,pop(),5.9,.35)
add(fx,boom(1.1),8.1,.6);add(fx,pop(),9.3,.4);add(fx,riser(.95),9.92,.3)
add(fx,punch(),10.9,1);add(fx,boom(2),10.9,.9);add(fx,fall(.85),11.25,.2);add(fx,boom(.7),12.2,.5)
add(fx,whoosh(.4),13.0,.4);add(fx,whoosh(.5),14.95,.4)
add(fx,fall(1.9),15.75,.07);add(fx,punch(),18.1,.35);add(fx,fall(1.1),18.2,.07)
for j in range(3):add(fx,ding(1047*[1,1.26,1.5][j]),19.7+j*.25,.28)
add(fx,horn(.18),20.45,.12);add(fx,horn(.5),20.68,.12);add(fx,pop(),21,.45);add(fx,pop(),21.3,.35)
# musica comica original: pizzicato + tuba, 132 ppm
b=60/132
def piz(f):t=T(.3);return nrm((np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.25*np.sin(6*np.pi*f*t))*np.exp(-t*16))
def tuba(f):t=T(.24);return nrm(np.tanh(2*np.sin(2*np.pi*f*t)))*np.exp(-t*7)
def hat():t=T(.05);return nrm(bp(nz(.05),6000,15000))*np.exp(-t*80)
def clap():t=T(.18);return nrm(bp(nz(.18),900,6000)*np.exp(-t*25))
mel=[0,4,7,4,9,7,4,None,2,5,9,5,11,9,7,None];roots=[0,0,-5,-5];k=0
def part(a,z,full):
    k=0
    while a+k*b/2<z:
        t=a+k*b/2;s=k%16;m=mel[s];r=roots[(k//4)%4]
        if m is not None:add(mu,piz(523.25*2**(m/12)),t,.16)
        if s%4==0:add(mu,tuba(65.4*2**(r/12)),t,.3)
        if s%4==2:add(mu,tuba(98*2**(r/12)),t,.22);add(mu,piz(392),t,.08)
        if full:
            add(mu,hat(),t,.06)
            if s%4==2:add(mu,clap(),t,.16)
        k+=1
part(0,1.2,False);part(2.15,9.9,False);part(13.2,24.0,True)
# la musica baja cuando hablas
e=np.abs(vo).max(1);w=int(.12*sr);env=np.convolve(np.pad(e,(w,w)),np.ones(w)/w,'same')[w:-w];duck=1-.6*np.clip(env/.08,0,1)
x=vo*.8+np.tanh(fx)*.75+mu*duck[:,None]*.8
x=np.tanh(x*.9);f=int(.04*sr);x[-f:]*=np.linspace(1,0,f)[:,None]
w=wave.open('mezcla.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32700).astype('<i2').tobytes());w.close()
