# python3 audio.py original.mp4  -> mezcla.wav
import numpy as np,wave,subprocess,sys
sr=48000;D=21.1;O=3.7;N=int(D*sr);rng=np.random.default_rng(7)
o=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','s16le','-ac','2','-ar',str(sr),'-'],capture_output=True,check=True).stdout,'<i2').reshape(-1,2)/32768
vo=np.zeros((N,2));fx=np.zeros((N,2));mu=np.zeros((N,2))
for a,s,d in((-3.7,6.6,5.05),(4.65,12,1.1),(5.75,13.9,1.3),(7.05,15.6,3.5),(10.55,19.6,2.7),(13.25,24.1,2.6)):
    x=o[int(s*sr):int((s+d)*sr)].copy();f=int(.02*sr);r=np.linspace(0,1,f)[:,None];x[:f]*=r;x[-f:]*=r[::-1];i=int((a+O)*sr);x=x[:N-i];vo[i:i+len(x)]+=x
T=lambda d:np.arange(int(d*sr))/sr
nz=lambda d:rng.standard_normal(int(d*sr))
nrm=lambda x:x/np.abs(x).max()
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);return np.fft.irfft(F/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4),len(x))
def add(b,x,t,g=1):
    i=round((t+O)*sr);x=x[:max(0,N-i)];b[i:i+len(x)]+=x[:,None]*g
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
for q in(-2.75,-1.75,-.75):add(fx,pop(),q,.5);add(fx,ding(880),q,.12)
# grito de Lucia: al natural la primera vez y estirado (mismo tono) en la repeticion
gr=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss','10.55','-t','0.9','-i',sys.argv[1],'-af','atempo=0.5','-f','s16le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout,'<i2')/32768
add(vo,gr*np.minimum(1,np.arange(len(gr))[::-1]/4800),2.2,.8)
add(fx,scratch(),1.33,.5);add(fx,boom(1.2),1.88,.6);add(fx,pop(),2.0,.35);add(fx,pop(),2.25,.35);add(fx,boom(.8),3.2,.5);add(fx,punch(),4.55,.6)
add(fx,pop(),7.1,.4);add(fx,skid(.35),7.75,.15);add(fx,fall(1.5),7.95,.09);add(fx,riser(1.4),8.05,.2)
add(fx,punch(),9.5,1);add(fx,boom(2),9.5,.9)
for j in range(5):add(fx,ding(1200-170*j),10.7+j*.12,.13)
add(fx,ding(1047),13.4,.2);add(fx,ding(1568),13.52,.2);add(fx,whoosh(.4),13.05,.35)
add(fx,whoosh(.5),15.6,.45);add(fx,boom(.8),15.85,.45);add(fx,pop(),16.0,.4);add(fx,pop(),16.3,.35)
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
part(-3.7,.1,False);part(4.65,7.9,True);part(10.55,17.35,True)
# la musica baja cuando hablas
e=np.abs(vo).max(1);w=int(.12*sr);env=np.convolve(np.pad(e,(w,w)),np.ones(w)/w,'same')[w:-w];duck=1-.6*np.clip(env/.08,0,1)
x=vo*.8+np.tanh(fx)*.75+mu*duck[:,None]*.8
x=np.tanh(x*.9);f=int(.04*sr);x[-f:]*=np.linspace(1,0,f)[:,None]
w=wave.open('mezcla.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32700).astype('<i2').tobytes());w.close()
