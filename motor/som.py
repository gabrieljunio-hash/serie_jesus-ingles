#!/usr/bin/env python3
"""BIBLIOTECA DE SONS (tudo sintetizado: nenhum efeito tem voz). python motor/som.py ep01"""
import sys,json,subprocess,pathlib,importlib.util,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
R=pathlib.Path(__file__).resolve().parent.parent;SR=48000;ep=sys.argv[1];E=R/f'episodios/{ep}'
D=json.loads((E/'dados.json').read_text());I=json.loads((E/'tempos.json').read_text());DUR=I['dur'];N=int(DUR*SR)
rng=np.random.default_rng(7)
def T(a):return a+D['inicio']+sum(d for p,d in D['pausas'] if a>=p)
def tt(d):return np.arange(int(d*SR))/SR
def filt(x,f,tipo='low',o=3):return sosfilt(butter(o,f,tipo,fs=SR,output='sos'),x)
def ruido(d):return rng.standard_normal(int(d*SR))
def env(x,a=.01,r=.05):
    e=np.ones(len(x));na,nr=int(a*SR),int(r*SR);e[:na]=np.linspace(0,1,na);e[-nr:]*=np.linspace(1,0,nr);return x*e
def nz(x):return x/(np.abs(x).max()+1e-9)
def bate(f,dec,d=.4,n=.3,nf=1500):t=tt(d);return nz(np.sin(2*np.pi*f*t)*np.exp(-t*dec)+n*filt(ruido(d),nf)*np.exp(-t*dec*1.8))
def metalico(fs,dec,d):t=tt(d);return nz(sum(np.sin(2*np.pi*f*t+i)*np.exp(-t*dec*(1+i*.3)) for i,f in enumerate(fs)))
def vento(d):x=filt(ruido(d),[120,520],'band');t=tt(d);return nz(env(x*(.65+.35*np.sin(2*np.pi*.17*t)),1,1))
def fogo(d):
    x=filt(ruido(d),700)*.12
    for _ in range(int(d*14)):
        i=rng.integers(0,len(x)-600);x[i:i+500]+=filt(ruido(500/SR),1800,'high')*np.exp(-np.arange(500)/70)*rng.uniform(.3,1)
    return env(nz(x),.2,.3)
def passo():return bate(85,28,.25,1.1,900)
def casco():return bate(190,45,.18,.8,2500)
def sinos():return metalico([1320,1980,2710],5,1.2)
def porta(d=1.1):
    t=tt(d);f=95+60*t+14*np.sin(t*23);ph=np.cumsum(f)/SR;x=((ph%1)-.5)*(.5+.5*np.abs(filt(ruido(d),18))*8);return env(nz(filt(x,[250,1900],'band')),.08,.25)
def sopro(d=.9):t=tt(d);return nz(filt(ruido(d),[300,1300],'band')*np.sin(np.pi*t/d)**2)
def pano(d=.5):t=tt(d);return nz(filt(ruido(d),[900,4500],'band')*np.sin(np.pi*t/d)**3)
def madeira():return bate(130,14,.7,.7,1100)
def metal():return metalico([523,1247,1873,2960,4410],6,1.3)
def grave():t=tt(2.2);f=38+55*np.exp(-t*9);return nz(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.2)+.35*filt(ruido(2.2),160)*np.exp(-t*7))
def brilho():t=tt(2.0);return env(nz(sum(np.sin(2*np.pi*f*t) for f in[587,880,1175,1760])*np.exp(-t*1.3)),.5,.4)
FX=np.zeros(N+SR*3)
def p(x,t,g,bus=None):
    b=FX if bus is None else bus;i=int(t*SR);n=min(len(x),len(b)-i);b[i:i+n]+=x[:n]*g
spec=importlib.util.spec_from_file_location('sons',E/'sons.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
cues,silencios,musica=m.cues(T,DUR)
for nome,t,g,*a in cues:p(globals()[nome](*a),t,g)
# música: pad grave em ré menor, bem baixo
t=tt(DUR);MU=sum(np.sin(2*np.pi*f*t+i)*(.6+.4*np.sin(2*np.pi*(.07+.02*i)*t+i)) for i,f in enumerate([73.4,110,146.8,174.6,220]))
MU=env(nz(filt(MU,600)),2,2)
def porta_silencio(x):
    g=np.ones(len(x));tx=np.arange(len(x))/SR
    for a,b in silencios:g*=1-np.clip((tx-a)/.08,0,1)*np.clip((b-tx)/.01,0,1)
    return x*g
# voz: recorta o mp3 e insere as pausas
raw=subprocess.run(['ffmpeg','-v','error','-i',str(E/'narracao.mp3'),'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
v=np.frombuffer(raw,np.float32).astype(float);V=np.zeros(N)
cortes=[0]+[c for c,_ in D['pausas']]+[len(v)/SR]
for a,b in zip(cortes,cortes[1:]):p(env(v[int(a*SR):int(b*SR)],.01,.01),T(a),1,V)
V*=0.89/np.abs(V).max()
fala=V[np.abs(V)>.02];rv=np.sqrt(np.mean(fala**2))
MU*=rv*10**(-14/20)/np.sqrt(np.mean(MU**2))
for a,b,g in musica:i,j=int(a*SR),int(b*SR);MU[i:j]*=g
mix=V+porta_silencio(MU)+porta_silencio(FX[:N])
# efeitos permitidos dentro do silêncio (metal, grave, respiração)
for nome,t0,g,*a in m.depois(T):p(globals()[nome](*a),t0,g,mix)
mix=np.tanh(mix*1.05)
wavfile.write(E/'mix.wav',SR,(mix*32000).astype(np.int16))
print('voz rms',round(20*np.log10(rv),1),'dB | música -14 dB | ok')
