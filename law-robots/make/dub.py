# 녹음한 목소리를 게임에 넣는다. 로봇(r)과 법판(w)에는 기계음을 입힌다: node make/dump.mjs > lines.json, python make/dub.py lines.json 녹음폴더 voice
import json,sys,subprocess,os,numpy as np
from concurrent.futures import ThreadPoolExecutor
J,S,D=sys.argv[1:4]
def rd(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar','32000','-ac','1','-f','f32le','-'],capture_output=True).stdout,'<f4').astype('f8')
def robot(x,r):
    t=np.arange(len(x))/r;y=x*.55+x*np.sign(np.sin(2*np.pi*62*t))*.35
    for d,g in((.0045,.45),(.0091,.28)):
        n=int(d*r);z=np.zeros_like(y);z[n:]=y[:-n];y=y+z*g
    return y*.8
rms=lambda x:np.sqrt((x[np.abs(x)>.02]**2).mean())
def one(q):
    k,v,_=q;x=rd(f'{S}/{k}.mp3');a=rms(x)
    if v in'rw':x=robot(x,32000);x*=a*.8/rms(x)
    p=np.abs(x).max();x=x*min(1,.97/p)
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar','32000','-ac','1','-i','-','-af','highpass=f=80','-ar','32000','-b:a','56k','-map_metadata','-1',f'{D}/{k}.mp3'],input=x.astype('<f4').tobytes(),check=True);return k,round(len(x)/32000,2),a
r=list(ThreadPoolExecutor(4).map(one,json.load(open(J))))
json.dump({k:d for k,d,_ in r},open(D+'/list.json','w'),separators=(',',':'))
