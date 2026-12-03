# Trilhas próprias: melodias tradicionais em domínio público, arranjos originais
import sys, numpy as np, wave
NAME=sys.argv[1]; DURS=float(sys.argv[2])
sys.argv=['x','song',str(DURS)]
src=open('audio.py').read(); exec(src[:src.index('# ---------- música')])

def accordion(m,dur):  # sanfona: dois osciladores desafinados + tremolo
    n=int(dur*SR); t=np.arange(n)/SR; f=note(m)
    s=0
    for dt in (-0.18,0.18):
        ph=2*np.pi*(f+dt*f/100)*t
        s=s+sum(((-1)**k)*np.sin(k*ph)/k for k in range(1,9))
    s*=1+0.12*np.sin(2*np.pi*6*t)
    return s*0.5*np.minimum(1,t/0.02)*np.minimum(1,np.maximum(0,dur-t)/0.04)
def triangle():
    n=int(0.5*SR); t=np.arange(n)/SR
    return (np.sin(2*np.pi*4200*t)+0.6*np.sin(2*np.pi*6100*t)+0.4*np.sin(2*np.pi*7900*t))*np.exp(-t*7)*0.5
def marimba(m,dur=0.5):
    n=int(dur*SR); t=np.arange(n)/SR; f=note(m)
    return (np.sin(2*np.pi*f*t)+0.25*np.sin(2*np.pi*4*f*t)*np.exp(-t*30))*np.exp(-t*7)*np.minimum(1,t/0.002)
def cavaco(chord,te,gain,stroke=0.012,down=True):
    ms=chord if down else chord[::-1]
    for i,m in enumerate(ms): put(pluck(m,0.22),te+i*stroke,gain,-0.3+0.2*i)
def surdo(): 
    n=int(0.4*SR); t=np.arange(n)/SR; f=70*np.exp(-t*6)+48
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7)

if NAME=='valsa':   # We Wish You a Merry Christmas (trad. inglesa) · valsinha de sanfona
    BPM=168; Bt=60/BPM
    mel=[[(0,1,67),(1,.5,67),(1.5,.5,69),(2,.5,67),(2.5,.5,66)],[(0,1,64),(1,1,64),(2,1,64)],
         [(0,1,69),(1,.5,69),(1.5,.5,71),(2,.5,69),(2.5,.5,67)],[(0,1,66),(1,1,62),(2,1,62)],
         [(0,1,71),(1,.5,71),(1.5,.5,72),(2,.5,71),(2.5,.5,69)],[(0,1,67),(1,1,64),(2,.5,62),(2.5,.5,62)],
         [(0,1,64),(1,1,69),(2,1,66)],[(0,2,67),(2,1,62)]]
    ch=[(43,[59,62,67]),(48,[60,64,67]),(45,[61,64,67]),(50,[62,66,69]),(47,[63,66,69]),(40,[59,64,67]),(45,[60,64,69]),(43,[59,62,67])]
    t=0.2; put(accordion(62,Bt*0.95),t+2*Bt,0.16); t+=3*Bt   # anacruse
    up=0; rnd=0
    while t<DURS-3*Bt*2:
        for b in range(8):
            if t>=DURS-3*Bt*2: break
            root,c=ch[b]
            put(bass(root-12+up,Bt*0.9),t,0.45); put(kick(),t,0.35)
            for k in (1,2): cavaco([m+up-12 for m in c],t+k*Bt,0.07); put(shaker(),t+k*Bt,0.12,0.3)
            put(triangle(),t,0.10,0.5); put(triangle(),t+2*Bt,0.06,0.5)
            for (o,d,m) in mel[b]:
                put(accordion(m+up,d*Bt*0.92),t+o*Bt,0.16,0.05)
                if rnd>0: put(bell(m+up+12,0.6,1.5),t+o*Bt,0.05,-0.3)
            t+=3*Bt
        rnd+=1; up+=2 if rnd==2 else 0   # sobe o tom na terceira volta
    for m in [43,55,59,62,67,71]: put(accordion(m+up,1.6),t,0.07)
    put(bass(31+up,1.4),t,0.5); put(triangle(),t,0.15,0.5)
elif NAME=='bossa':   # Deck the Halls (trad. galesa) · bossa com cavaquinho e pandeiro
    BPM=124; Bt=60/BPM
    A=[[(0,1.5,67),(1.5,.5,65),(2,1,64),(3,1,62)],[(0,1,60),(1,1,62),(2,1,64),(3,1,60)],
       [(0,.5,62),(.5,.5,64),(1,.5,65),(1.5,.5,62),(2,1.5,64),(3.5,.5,62)],[(0,1,60),(1,1,59),(2,2,60)]]
    Bm=[[(0,1.5,62),(1.5,.5,64),(2,1,65),(3,1,62)],[(0,1.5,64),(1.5,.5,65),(2,1,67),(3,1,62)],
        [(0,.5,64),(.5,.5,66),(1,1,67),(2,.5,69),(2.5,.5,71),(3,1,72)],[(0,1,71),(1,1,69),(2,2,67)]]
    cA=[(48,[60,64,67,71]),(48,[57,60,64,67]),(43,[59,62,65,69]),(48,[60,64,67,71])]
    cB=[(43,[59,62,65,69]),(48,[60,64,67,71]),(50,[60,62,66,69]),(43,[59,62,65,69])]
    form=[(A,cA),(A,cA),(Bm,cB),(A,cA)]
    t=0.2; sec=0
    while t<DURS-2:
        mel,chs=form[sec%4]
        for b in range(4):
            root,c=chs[b]
            # surdo no 2 e baixo da bossa (1 e 2&)
            put(bass(root-12,Bt*0.9),t,0.42); put(bass(root-5,Bt*0.5),t+1.5*Bt,0.32)
            put(bass(root-12,Bt*0.9),t+2*Bt,0.42); put(bass(root-5,Bt*0.5),t+3.5*Bt,0.32)
            put(surdo(),t+Bt,0.45); put(surdo(),t+3*Bt,0.45)
            for k in range(16):   # pandeiro em semicolcheias
                put(shaker(),t+k*Bt/4,0.16 if k%4==0 else (0.11 if k%2 else 0.07),0.35)
            for o in (0,1.5,2.5,3.5) if b%2==0 else (0.5,1.5,2.5,3):   # cavaquinho sincopado
                cavaco(c,t+o*Bt,0.065,down=(o%1==0))
            for (o,d,m) in mel[b]:
                put(marimba(m+12,max(0.35,d*Bt)),t+o*Bt,0.20,0.1)
                put(bell(m+12,0.5,1.2),t+o*Bt,0.04,-0.2)
            t+=4*Bt
        sec+=1
    for m in [48,60,64,67,71,76]: put(marimba(m+12,1.5),t,0.12)
    put(bass(36,1.2),t,0.5)
out=mix
fo=int(1.0*SR); out[-fo:]*=np.linspace(1,0,fo)[:,None]; out[:int(0.02*SR)]*=np.linspace(0,1,int(0.02*SR))[:,None]
peak=np.max(np.abs(out)); out=np.tanh(out/peak*0.89*1.15)/np.tanh(1.15)
w=wave.open(f'trilha-{NAME}.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
print(NAME,'ok')
