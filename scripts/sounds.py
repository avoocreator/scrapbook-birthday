# Membuat ulang semua sound effect: python3 scripts/sounds.py
import wave, math, random, struct, os
R=22050; random.seed(7)
out=os.path.join(os.path.dirname(__file__),'..','public','sounds')
def save(n,s):
    with wave.open(f'{out}/{n}.wav','wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
        w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,x))*32000)) for x in s))
def tone(f,d,v=.4,decay=8,f2=None):
    s=[];p=0
    for i in range(int(R*d)):
        t=i/R; fr=f+((f2 or f)-f)*t/d; p+=2*math.pi*fr/R
        s.append(v*math.sin(p)*math.exp(-decay*t)*min(1,t*200))
    return s
def noise(d,v=.3,smooth=.5,shape=None):
    s=[];y=0
    for i in range(int(R*d)):
        x=i/(R*d); y=y*smooth+random.uniform(-1,1)*(1-smooth)
        s.append(y*v*(shape(x) if shape else (1-x)**2))
    return s
def mix(*parts):
    n=max(int(o*R)+len(p) for o,p in parts); b=[0]*n
    for o,p in parts:
        k=int(o*R)
        for i,x in enumerate(p): b[k+i]+=x
    return b
save('click',tone(720,.09,.35,40,420))
save('pop',tone(320,.14,.45,22,820))
save('page',noise(.45,.9,.72,lambda x:math.sin(math.pi*x)**1.5*(1-x*.5)))
save('shutter',mix((0,noise(.05,.8,.2)),(.09,noise(.07,.6,.35)),(0,tone(1800,.03,.2,60))))
save('printer',mix(*[(i*.11,mix((0,tone(150+(i%3)*25,.08,.25,10)),(0,noise(.08,.3,.6)))) for i in range(14)],(1.6,tone(1320,.3,.25,9))))
save('meow',[x*(1+.3*math.sin(i/60)) for i,x in enumerate(mix((0,tone(560,.22,.3,2,900)),(.2,tone(900,.3,.3,6,520))))])
save('sip',mix((0,noise(.35,.5,.85,lambda x:math.sin(math.pi*x)*(0.6+.4*math.sin(x*60)))),(.38,tone(260,.15,.3,15,180))))
save('sparkle',mix(*[(i*.07,tone(f,.5,.22,7)) for i,f in enumerate([1047,1319,1568,2093])]))
save('win',mix(*[(i*.16,tone(f,.9,.25,4)) for i,f in enumerate([523,659,784,1047,988,1047,1319])]))
save('wrong',mix((0,tone(220,.16,.3,12)),(.12,tone(180,.2,.3,12))))
# melodi kotak musik orisinal (loop)
N={'C':523.25,'D':587.33,'E':659.25,'G':783.99,'A':880,'c':1046.5,'-':0}
mel="E G c - A G E - D E G - E D C - E G A - c A G - E D E G C - - -".split()
parts=[(i*.38,tone(N[n],1.4,.2,3.2)) for i,n in enumerate(mel) if N[n]]
parts+=[(i*1.52,tone(f/4,1.6,.14,2)) for i,f in enumerate([523,880/1,698,784,523,880,698,784])]
m=mix(*parts)[:int(R*len(mel)*.38)]
save('musicbox',m)
