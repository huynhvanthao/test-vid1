"""Mix local dialogue, music and Foley. All cues are relative to scene/shot IDs."""
import json, sys, wave
import numpy as np

data=json.load(sys.stdin)
sr=24000
N=round(data['duration']*sr)
voice,score,fx=[np.zeros(N,dtype=np.float32) for _ in range(3)]
rng=np.random.default_rng(191)
tau=np.pi*2
def add(bus,t,x):
    k=round(sr*t)
    if k<0: x=x[-k:]; k=0
    if k<N: bus[k:k+len(x)]+=x[:N-k]
def axis(d): return np.arange(round(d*sr))/sr
def gate(x,d,a=.005,tail=.03):
    return np.clip(x/a,0,1)*np.clip((d-x)/tail,0,1)
def note(t,f,d,a,kind='bell',bus=fx):
    x=axis(d)
    p=tau*f*x
    if kind=='pad':
        v=(np.sin(p+.11*np.sin(29*x))+.28*np.sin(p*2.003)+.21*np.sin(p*.997))*np.sin(np.pi*x/d)**1.6
    elif kind=='bass':
        v=(np.sin(p)+.35*np.sin(2*p)+.18*np.sin(3*p))*gate(x,d,.016,.095)*np.exp(-x*1.7)
    elif kind=='pluck':
        v=(np.sin(p)+.38*np.sin(2.003*p)+.23*np.sin(3*p)*np.exp(-13*x)+.1*np.sin(5*p))*np.exp(-4.6*x/d)*gate(x,d)
    else:
        v=(np.sin(p)+.37*np.sin(2.01*p)+.18*np.sin(p*3.96)*np.exp(-16*x))*np.exp(-4*x/d)*gate(x,d,.002)
    add(bus,t,a*v)
def sweep(t,f0,f1,d,a,bus=fx):
    x=axis(d)
    # Exponential pitch contour with harmonics audible on phone speakers.
    k=np.log(f1/f0)/d
    p=tau*f0*np.expm1(k*x)/k
    add(bus,t,a*(np.sin(p)+.34*np.sin(p*2)+.19*np.sin(p*3))*np.exp(-3*x/d)*gate(x,d,.002))
def noise(t,d,f,width,a,reverse=False,bus=fx):
    x=axis(d)
    freq=np.fft.rfftfreq(len(x),1/sr)
    v=np.fft.irfft(np.fft.rfft(rng.normal(size=len(x)))*np.exp(-.5*((freq-f)/width)**2),len(x))
    v/=np.std(v)+1e-8
    env=np.exp(-4*(1-x/d if reverse else x/d))*gate(x,d,.003,.008)
    add(bus,t,a*v*env)
def whoosh(t,a=1):
    noise(t-.22,.22,850,520,.067*a,True)
    noise(t-.15,.15,2800,920,.033*a,True)
    noise(t,.17,610,360,.066*a)
    sweep(t,166,53,.23,.145*a)
def chime(t,a=1):
    sweep(t,580,1460,.096,.15*a)
    for i,f in enumerate([659,988,1318]):
        note(t+i*.078,f,.72,.128*a)
def impact(t,a=1):
    sweep(t,207,46,.51,.30*a)
    noise(t,.20,182,155,.089*a)
def step(t,a=1):
    sweep(t,198,78,.116,.143*a)
    noise(t,.089,540,400,.061*a)
    noise(t+.026,.115,2650,1320,.021*a)
def swipe(t):
    noise(t-.06,.13,1750,1300,.062)
    sweep(t,480,180,.08,.13)
def duck(bus,start,end,level,ramp=.09):
    i=max(0,round((start-ramp)*sr)); j=min(N,round((end+ramp)*sr))
    x=np.arange(i,j)/sr
    bus[i:j]*=1-(1-level)*np.clip(np.minimum((x-start+ramp)/ramp,(end+ramp-x)/ramp),0,1)
def hz(n): return 440*2**((n-69)/12)

# Chapter pulse. The wedding dialogue has just a quiet mechanical clock and room sound.
for scene in data['scenes']:
    i=int(scene['id'])
    if i>=9:continue
    spb=60/[0,119,135,142,136,151,120,117,92,146,74,60,60,102][i]
    fast=i in (2,3,4)
    roots=[45,41,48,43] if i in (1,6,8,10) else [48,43,45,41]
    for j,dt in enumerate(np.arange(0,scene['duration'],spb/2)):
        t=scene['start']+dt
        root=roots[(j//8)%4]
        third=3 if root==45 else 4
        if j%8==0:
            for pitch in (root,root+7,root+12+third):
                note(t,hz(pitch),4.3*spb,.022 if fast else .028,'pad',score)
        if j%8 in ([0,2,3,5,6] if fast else [0,3,6]):
            interval=[12,0,19,12+third,7,14,7,0][j%8]
            note(t,hz(root+interval),spb*(1.45 if fast else 2.8),.058 if fast else .051,'pluck',score)
        if fast and j%4==0:
            note(t,hz(root-12),1.56*spb,.076,'bass',score)
        if fast and j%4==0:
            sweep(t,153,55,.185,.119,score)
        if i in (3,4) and j%4==2:
            noise(t,.105,1450,1140,.039,bus=score)
            note(t,284,.115,.036,'pluck',score)
        if i in (3,4) and j%2:
            noise(t,.076,6200,2200,.013,bus=score)
    duck(score,scene['start']+scene['duration']-.06,scene['start']+scene['duration'],.5)

beats=data['beats']
cue={b['code']:b['start'] for b in beats}
# Keep the original speed of every recording.
for b,job in zip(beats,data['jobs']):
    t=b['start']
    budget=b['end']-b['at']-.025
    with wave.open(job['file']) as w:
        rate=w.getframerate()
        v=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype('f')/32768
    if len(v)/rate>budget:
        raise ValueError('Tăng frames cho '+b['code']+' hoặc thu lại câu ngắn hơn')
    else:v=np.interp(np.arange(0,len(v)-1,rate/sr),np.arange(len(v)),v)
    v=v[:round(sr*budget)].copy()
    v*=min(1.1/max(.001,np.max(np.abs(v))),.157/max(.001,np.mean(v*v)**.5))
    v[:96]*=np.linspace(0,1,96); v[-180:]*=np.linspace(1,0,180)
    gain=.94 if int(b['code'][:2])>=9 else 1.
    add(voice,t+.012,v*gain)

def clock(a,level=1.):
    note(a,1444,.068,.052*level)
    note(a,731,.071,.042*level,'pluck')
    noise(a,.054,2970,1550,.027*level)
def paper(a,l=1.):
    noise(a,.171,1543,1320,.049*l)
    noise(a+.069,.162,2740,1710,.034*l)
def ceramic(a,l=1.):
    for j,f in enumerate([1446,2354,995]):note(a+j*.026,f,.29,.069*l)
    step(a,.48*l)
def theme(a,l=1):
    for j,n in enumerate([64,67,74]):
        note(a+.26*j,hz(n),1.72,.104*l,'pluck')
        note(a+.26*j,hz(n+12),1.19,.034*l)
def shutter(a):
    noise(a,.056,2360,1604,.119);step(a+.08,.82)
    sweep(a+.086,332,143,.134,.093)
def fire(name,a):
    if name in ('pair','triple'):
        for j in range(2 if name=='pair' else 3):
            note(a+.34*j,330 if name=='pair' else 494,.29,.127,'pluck')
            noise(a+.34*j,.09,755,380,.039)
    elif name=='knock':
        for j in range(2):step(a+j*.21,.84)
    elif name=='shoe':step(a,.65)
    elif name=='clocksum':note(a,418,1.15,.118,'bell')
    elif name=='borrow':
        sweep(a,366,1500,.155,.118)
        note(a,523,.39,.158);note(a+.125,1046,.5,.151)
    elif name=='charge':
        noise(a-.108,.114,1245,600,.056,True)
        note(a,1046,.22,.138);note(a+.123,523,.36,.157)
        sweep(a+.14,355,58,.45,.18)
    elif name=='alarm':
        for i in range(3):
            note(a+i*.33,1064,.187,.103)
            note(a+i*.33+.106,1548,.18,.09)
    elif name=='wedding':
        for j,f in enumerate([392,523,659]):note(a+.18*j,f,1.8,.101)
    elif name=='pulse':
        sweep(a,134,53,.22,.16);sweep(a+.21,114,52,.18,.129)
    elif name=='drop':sweep(a,531,1650,.122,.13);note(a+.042,989,.31,.063)
    elif name=='tap':noise(a,.08,2200,1500,.056);sweep(a,591,270,.092,.114)
    elif name=='ping':note(a,784,.41,.121);note(a+.094,1175,.38,.102)
    elif name=='slap':step(a,1.28);noise(a,.126,1851,1381,.119)
    elif name=='snap':noise(a,.052,2800,1800,.089);sweep(a,412,151,.083,.119)
    elif name=='bowl':ceramic(a)
    elif name=='sticks':ceramic(a,.82);clock(a+.11)
    elif name=='rattle':ceramic(a,.73);ceramic(a+.14,.45)
    elif name=='rewind':noise(a,.32,1222,951,.058);sweep(a,153,1390,.51,.128)
    elif name=='bounce':sweep(a,260,804,.154,.15)
    elif name=='bite':
        for i in range(4):noise(a+i*.022,.069,1663+i*492,920,.049)
        sweep(a,328,103,.154,.104)
    elif name=='tick':clock(a,1.34)
    elif name=='cloth':noise(a,.38,815,509,.037);noise(a+.086,.29,1950,1220,.021)
    elif name=='keys':
        for i in range(5):note(a+i*.062,[2238,1734,2394,1582,1098][i],.24,.067)
    elif name=='swipe':swipe(a)
    elif name=='paper':paper(a)
    elif name=='tear':noise(a,.26,2165,1390,.065,True);paper(a+.26)
    elif name=='pages':
        for i in range(9):paper(a+i*.074,.73)
    elif name=='scribble':
        for i in range(7):noise(a+i*.091,.081,2796-i*180,746,.038,i%2)
    elif name=='clack':step(a);clock(a+.079)
    elif name=='school':
        for j,f in enumerate([659,523,587,392]):note(a+j*.32,f,.67,.084)
    elif name=='fail':sweep(a,551,122,.51,.143)
    elif name in ('horn1','horn2'):
        x=axis(.37)
        v=sum(np.sin(tau*f*x) for f in [317,405,634])*.043*gate(x,.37,.021,.036)
        add(fx,a,v[:round(.175*sr)] if name=='horn1' else v[round(.175*sr):])
    elif name=='run':
        for j in range(6):step(a+.15+.32*j,.78 if j%2 else .93)
    elif name=='theme':theme(a,.93)
    elif name=='camera':shutter(a)
    elif name=='wake':
        noise(a,.33,1040,660,.12,True)
        note(a+.04,960,.51,.081)
        note(a+.11,1440,.43,.053)
    elif name=='mark':
        noise(a,.153,2656,1016,.075);clock(a,.71)
    elif name=='baby':
        for j in range(2):
            x=axis(.57);phase=tau*(423*x-11*np.cos(6*x)+.32*np.sin(39*x))
            add(fx,a+.63*j,.096*(np.sin(phase)+.55*np.sin(phase*2)+.4*np.sin(phase*3))*gate(x,.57,.09,.27))
    elif name=='clap':
        for j in range(56):noise(a+rng.random()*.78,.09,970+rng.random()*920,910,.034)
    elif name in ('tune','hum'):
        for j,n in enumerate(([67,69,72] if name=='tune' else [71,69,67,64,60])):
            t=a+j*.49;f=hz(n)
            note(t,f,1.32,.092,'pluck')
            if name=='hum':
                x=axis(.6);phase=tau*f*x+.21*np.sin(32*x)
                add(fx,t,.067*(np.sin(phase)+.26*np.sin(phase*2))*gate(x,.6,.105,.192))
                note(t,f/2,1.48,.041,'pad',score)
    elif name=='door':
        sweep(a-.14,229,117,.29,.069);step(a,.92);noise(a,.205,254,167,.044)
    elif name=='lock':
        clock(a,1.46);step(a+.065,.64)
    elif name=='midnight':
        note(a,261,2.27,.114);note(a,524,1.92,.098)
    elif name=='lid':
        ceramic(a,1.14);note(a,457,.66,.092)
    elif name=='ring':chime(a,.79)
    else:raise ValueError(name)

for b in beats:
    for spec in b.get('fx',[]):
        name,offset=spec.split('@')
        fire(name,b['start']+float(offset)*b['frames']/b['motionFrames'])
zero=cue['11.01']
assert round((cue['13.01']-zero)*sr)==43*sr
for i in range(43):clock(zero+i,.58 if i<39 else 1)
x=axis(43)
add(fx,zero,.008*np.sin(tau*119*x)*gate(x,43,.23,.11))
for start,end,level in [('01.05','02.01',0),('02.03','02.05',.02),('05.04','05.11',0),('06.03','06.05',.05),('07.03','08.01',.03),('08.03','08.08',.06),('08.11','08.21',.01)]:
    duck(score,cue[start],cue[end],level,.09)
score[round(cue['09.01']*sr):round(cue['13.01']*sr)]=0
assert not np.any(voice[round((zero+37)*sr):round((zero+41.5)*sr)])
# Reduce accompaniment under speech and foreground effects. Keep the voice unpitched.
def envelope(a):
    peaks=np.sqrt((np.pad(a,(0,-len(a)%240)).reshape(-1,240)**2).mean(axis=1))
    return np.interp(np.arange(N)/240,np.arange(len(peaks)),np.convolve(peaks,np.ones(13)/13,'same')).astype('f')
music_gain=1-.43*np.clip(envelope(voice)/.097,0,1)
music_gain*=1-.46*np.clip(envelope(fx)/.06,0,1)
score*=music_gain
duck(score,cue['02.01'],cue['08.01'],1.21,.22)
mix=.94*np.tanh(1.16*(voice+score+fx))
mix[-8400:]*=np.linspace(1,0,8400)
with wave.open('assets/mix.wav','wb') as out:
    out.setparams((1,2,sr,0,'NONE',''))
    out.writeframes((mix*32767).astype('<i2').tobytes())
for name,track in [('Voice',voice),('Music',score),('FX',fx),('Mix',mix)]:
    print(name, 'RMS %.1f dBFS, peak %.1f dBFS'%(10*np.log10(np.mean(track**2)),20*np.log10(np.abs(track).max())))
print(len(beats),'đoạn •',data['duration'],'giây')
