import numpy as np, wave, sys
MODE=sys.argv[1] if len(sys.argv)>1 else 'reels'
SR=44100; DUR=float(sys.argv[2]) if len(sys.argv)>2 else 24.0; N=int(SR*DUR)
mix=np.zeros((N,2))
def note(m): return 440*2**((m-69)/12)
def env(n,a=0.005,d=0.3,sus=0.0,rel=0.05):
    t=np.arange(n)/SR; e=np.minimum(1,t/a)*np.exp(-t/d)
    return e*(1-sus)+sus*np.minimum(1,t/a)
def put(sig,t0,gain=1.0,pan=0.0):
    i=int(t0*SR); n=min(len(sig),N-i)
    if n<=0 or i<0: return
    l=np.cos((pan+1)*np.pi/4); r=np.sin((pan+1)*np.pi/4)
    mix[i:i+n,0]+=sig[:n]*gain*l*1.414; mix[i:i+n,1]+=sig[:n]*gain*r*1.414
def bell(m,dur=0.9,br=3.5):
    n=int(dur*SR); t=np.arange(n)/SR; f=note(m)
    mod=np.sin(2*np.pi*f*3.5*t)*br*np.exp(-t*6)
    return np.sin(2*np.pi*f*t+mod)*env(n,0.002,0.35)
def pluck(m,dur=0.35):
    n=int(dur*SR); t=np.arange(n)/SR; f=note(m)
    s=sum(np.sin(2*np.pi*f*k*t)/k*(0.7**k) for k in range(1,6))
    return s*env(n,0.003,0.12)
def bass(m,dur=0.45):
    n=int(dur*SR); t=np.arange(n)/SR; f=note(m)
    s=np.sin(2*np.pi*f*t)+0.35*np.sin(2*np.pi*2*f*t)
    return np.tanh(s*1.4)*env(n,0.004,0.22)
def kick():
    n=int(0.3*SR); t=np.arange(n)/SR; f=110*np.exp(-t*18)+45
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)
rng=np.random.default_rng(3)
def hp(x,a=0.9):
    y=np.zeros_like(x); prev=0; px=0
    for i in range(len(x)): prev=a*(prev+x[i]-px); px=x[i]; y[i]=prev
    return y
SHK=hp(rng.standard_normal(int(0.09*SR)),0.97)
def shaker(): n=len(SHK); return SHK*np.exp(-np.arange(n)/SR*45)
SB=[hp(rng.standard_normal(int(0.12*SR)),0.985) for _ in range(3)]
def sleigh(i=0):
    n=len(SB[i%3]); t=np.arange(n)/SR; s=SB[i%3]*np.exp(-t*30)
    s+=0.3*np.sin(2*np.pi*5200*t)*np.exp(-t*40)+0.25*np.sin(2*np.pi*6900*t)*np.exp(-t*45)
    return s
def blip(f0=900,f1=1400,dur=0.09):
    n=int(dur*SR); t=np.arange(n)/SR; f=np.linspace(f0,f1,n)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*30)*np.minimum(1,t/0.003)
def whoosh(dur=0.35,up=True):
    n=int(dur*SR); x=rng.standard_normal(n); y=np.zeros(n); a=0
    cut=np.linspace(0.02,0.35,n) if up else np.linspace(0.35,0.02,n)
    for i in range(n): a+=cut[i]*(x[i]-a); y[i]=a
    e=np.sin(np.pi*np.arange(n)/n)**2
    return y*e*3
def beep(): 
    n=int(0.08*SR); t=np.arange(n)/SR; return np.sign(np.sin(2*np.pi*2600*t))*0.25*np.minimum(1,(0.08-t)*80)
def kaching():
    s=np.zeros(int(1.2*SR)); 
    for i,m in enumerate([88,95,100]): b=bell(m,1.1,2); s[int(i*0.05*SR):int(i*0.05*SR)+len(b)]+=b*0.7
    d=rng.standard_normal(int(0.05*SR))*np.exp(-np.arange(int(0.05*SR))/SR*80); s[:len(d)]+=d*0.6
    return s
def thud():
    n=int(0.35*SR); t=np.arange(n)/SR; f=80*np.exp(-t*10)+40
    return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*12)+ rng.standard_normal(n)*np.exp(-t*60)*0.4)
def scratch():
    n=int(0.45*SR); t=np.arange(n)/SR; x=rng.standard_normal(n); y=np.zeros(n); a=0
    for i in range(n): a+=0.15*(x[i]-a); y[i]=a
    f=np.abs(np.sin(2*np.pi*3.5*t))*900+200
    return (y*3+0.5*np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-t*3)
def wah(): # trombone triste
    s=np.zeros(int(1.7*SR))
    for i,m in enumerate([58,57,56,55]):
        d=0.62 if i==3 else 0.3; n=int(d*SR); t=np.arange(n)/SR; f=note(m)*(1+0.02*np.sin(2*np.pi*6*t)*(i==3))
        ph=2*np.pi*np.cumsum(f)/SR; sig=sum(np.sin(k*ph)/k for k in range(1,7))*np.minimum(1,t/0.02)*np.minimum(1,(d-t)/0.05)
        i0=int(i*0.3*SR); s[i0:i0+n]+=sig*0.5
    return s
def tick(): return blip(1800,2400,0.05)
def pop(): return blip(300,1200,0.08)

# ---------- música ----------
BPM=120; B=60/BPM
prog=[(48,[60,64,67]),(45,[57,60,64]),(41,[57,60,65]),(43,[55,59,62])] # C Am F G
mel=[ # (beat offset em colcheias, midi) por compasso de 8 colcheias, padrão alegre
 [(0,72),(2,76),(3,79),(4,76),(6,74),(7,72)],
 [(0,69),(2,72),(3,76),(4,74),(6,72)],
 [(0,77),(1,76),(2,74),(3,72),(4,69),(6,72),(7,74)],
 [(0,74),(2,79),(4,77),(5,76),(6,74),(7,71)],
]
def section(t0,t1,full=True,melody=True,bassOn=True,kickOn=True,up=0,density=1):
    t=t0; bar=0
    while t<t1-1e-6:
        root,ch=prog[bar%4]
        for e in range(8):
            te=t+e*B/2
            if te>=t1: break
            put(shaker(),te,0.10 if e%2 else 0.16,0.3)
            if e in (0,4) and kickOn: put(kick(),te,0.55)
            if bassOn and e in (0,3,4,6): put(bass(root-12+(7 if e==6 else 0)+up),te,0.42)
            if full and e in (2,6): 
                for m in ch: put(pluck(m+up),te,0.09,-0.3)
        if melody:
            for (o,m) in mel[bar%4]:
                te=t+o*B/2
                if te<t1: put(bell(m+up+(12 if density>1 else 0),0.8),te,0.17 if density==1 else 0.13,0.15)
            if density>1:
                for e in range(8):
                    te=t+e*B/2
                    if te<t1: put(sleigh(e),te,0.12,-0.4)
        t+=B*4; bar+=1

# ---------- refrão: Jingle Bells (J. Pierpont, 1857, domínio público), arranjo próprio ----------
# (colcheia_inicial, duração_em_colcheias, midi) por compasso
JB=[[(0,2,76),(2,2,76),(4,4,76)],[(0,2,76),(2,2,76),(4,4,76)],[(0,2,76),(2,2,79),(4,3,72),(7,1,74)],[(0,8,76)],
    [(0,2,77),(2,2,77),(4,3,77),(7,1,77)],[(0,2,77),(2,2,76),(4,2,76),(6,1,76),(7,1,76)],
    [(0,2,76),(2,2,74),(4,2,74),(6,2,76)],[(0,4,74),(4,4,79)]]
JB2=JB[:6]+[[(0,2,79),(2,2,79),(4,2,77),(6,2,74)],[(0,8,72)]]
JCH=[(48,[64,67,72]),(48,[64,67,72]),(48,[64,67,72]),(48,[64,67,72]),(41,[65,69,72]),(48,[64,67,72]),(50,[62,66,69,72]),(43,[62,67,71])]
JCH2=JCH[:6]+[(43,[62,67,71]),(48,[64,67,72])]
def lead(m,dur):
    n=int(dur*SR); t=np.arange(n)/SR; f=note(m)*(1+0.004*np.sin(2*np.pi*5.5*t)*np.minimum(1,t/0.2))
    ph=2*np.pi*np.cumsum(f)/SR
    s=np.sin(ph)+0.45*np.sin(2*ph)+0.18*np.sin(3*ph)
    return s*np.minimum(1,t/0.01)*np.minimum(1,np.maximum(0,(dur-t))/0.04)*(0.75+0.25*np.exp(-t*4))
def jingle(t0,bpm=160,second=False,bars=8,lv=1.0,start=0):
    E=60/bpm/2
    mel=JB2 if second else JB; chs=JCH2 if second else JCH
    for b in range(bars):
        tb=t0+b*8*E; root,ch=chs[(b+start)%8]
        for e in range(8):
            te=tb+e*E
            put(sleigh(e),te,0.13*lv,-0.45)
            if e in (0,4): put(kick(),te,0.5*lv)
            if e in (2,6): put(shaker(),te,0.22*lv,0.3)
            if e in (0,4): put(bass(root-12,E*1.8),te,0.42*lv)
            if e in (2,6): put(bass(root-12+7,E*1.6),te,0.3*lv)
            if e in (1,3,5,7):
                for m in ch: put(pluck(m-12,0.25),te,0.06*lv,-0.25)
        for (o,d,m) in mel[(b+start)%8]:
            te=tb+o*E
            put(lead(m,d*E*0.92),te,0.15*lv,0.1)
            put(bell(m+12,0.7,2.0),te,0.07*lv,0.25)
    return t0+bars*8*E
if MODE=='reels':
  # intro tensa: pulso subindo (0-2.8)
 for i in range(int(2.8/(B/2))):
     te=i*B/2; put(shaker(),te,0.12,0.3); put(pluck(60+ (i//2)%8),te,0.11,-0.2)
     if i%2==0: put(kick(),te,0.35)
 section(2.8,6.0,full=True,melody=False)
 section(6.0,9.6,full=True,melody=True)
 # 9.6 scratch + silêncio, 10.1 drop
 put(scratch(),9.6,0.55)
 put(kick(),10.1,0.9); put(bass(36),10.1,0.6); 
 for m in [60,64,67,72]: put(bell(m,1.2,2),10.1,0.12)
 put(kick(),10.5,0.7); put(bass(43),10.5,0.5)
 end=jingle(10.95,160,second=False,bars=4)
 jingle(end,160,second=True,bars=4,start=4)
 # acorde final
 for m in [48,60,64,67,72,76]: put(bell(m,2.0,1.5),23.0,0.14)
 put(kick(),23.0,0.6); put(bass(36,1.2),23.0,0.5)

else:
 t=0.3
 t=jingle(t,150,False,8)
 t=jingle(t,150,True,8)
 for m in [48,60,64,67,72,76]: put(bell(m,2.0,1.5),t,0.14)
 put(kick(),t,0.6); put(bass(36,1.2),t,0.5)
music=mix.copy(); mix[:]=0

# ---------- efeitos ----------
if MODE=='reels':
 MSGS=[0.25,0.55,0.80,1.02,1.22,1.40,1.56,1.70,1.83,1.95,2.06,2.16,2.25]
 for i,tm in enumerate(MSGS): put(blip(800+i*40,1300+i*50),tm,0.35,(-0.4 if i%2 else 0.4))
 for tm in [2.8,6.0,10.95,16.6,19.8]: put(whoosh(0.35),tm-0.12,0.35)
 put(pop(),3.0,0.35); put(pop(),3.35,0.35); put(thud(),4.35,0.5); put(whoosh(0.3,False),4.35,0.3)
 for k in range(10): put(beep(),6.45+k*0.22,0.18)
 for tm in [7.0,7.6]: put(pop(),tm,0.4)
 put(wah(),8.3,0.32)
 put(whoosh(0.45),10.1,0.35); put(bell(96,0.8,1),10.55,0.25); put(bell(103,0.6,1),10.6,0.15)
 T5=10.95; STEP=0.34
 for i in range(12): put(tick(),T5+0.6+i*STEP,0.28,0.2)
 put(blip(1000,1600,0.12),T5+0.6+8*STEP+0.15,0.35); put(blip(1300,2000,0.12),T5+0.6+8*STEP+0.28,0.3)
 put(bell(91,0.9,1.2),T5+4.0,0.22)
 s0=16.6
 put(thud(),s0+0.55,0.6); put(kaching(),s0+0.6,0.45)
 for i in range(6): put(pop(),s0+0.62+i*0.05,0.12,(i%3-1)*0.6)
 put(pop(),s0+1.6,0.35); put(pop(),s0+2.3,0.35)
 put(bell(84,1.2,1),19.8,0.3); put(bell(91,1.2,1),19.95,0.22)
 put(pop(),19.8+1.3,0.3)

sfx=mix.copy()

# duck music under sfx a little + fades
out=music*0.9+sfx
fade=np.ones(N); fi=int(0.02*SR); fade[:fi]=np.linspace(0,1,fi); fo=int(0.8*SR); fade[-fo:]=np.linspace(1,0,fo)
out*=fade[:,None]
# silêncio do congelamento (9.62-10.08) só música
peak=np.max(np.abs(out)); out=out/peak*0.89
out=np.tanh(out*1.15)/np.tanh(1.15)
pcm=(out*32767).astype(np.int16)
w=wave.open('audio.wav' if MODE=='reels' else 'trilha.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()
print('ok',peak)
