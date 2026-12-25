import bgm,subprocess,re,sys,os
src=open('bgm.py').read()
def lufs(n,chs):
    o=bgm.build.__globals__;b=open(f'{n}.mid','rb').read()
    return b
for n in sys.argv[1:]:
    r=[]
    for keep in ({0,1},{2,3,4,6},{5},{9}):
        ns={'__name__':'x','sys':type('s',(),{'argv':['x','_none']})}
        s=src.replace("ev.append((a,1,bytes([0x90|c,p,v])))","ev.append((a,1,bytes([0x90|c,p,v if c in KEEP else 0])))").replace("f'{n}.mid','wb'","f'st_{n}.mid','wb'")
        ns['KEEP']=keep;exec(s,ns);ns['build'](n,1);w=f'st_{n}.wav'
        subprocess.run(['fluidsynth','-ni','-q','-g','.22','-r','22050','-F',w,'/usr/share/sounds/sf2/FluidR3_GM.sf2',f'st_{n}.mid'],capture_output=True)
        e=subprocess.run(['ffmpeg','-hide_banner','-i',w,'-af','ebur128=peak=sample','-f','null','-'],capture_output=True,text=True).stderr;r.append(float(re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1]));os.remove(w)
    print(n,'가락/반주/베이스/북',r,flush=True)
