# 화면에 쓰는 글자만 남긴 글꼴을 vendor/에 만든다. google/fonts의 Hahmlet[wght].ttf, IBMPlexSansKR-Medium/Bold.ttf를 옆에 두고 실행
import re,glob,subprocess
t=''.join(open(f).read() for f in glob.glob('/home/user/apps/hop/js/*.js')+['/home/user/apps/hop/index.html'])
u=''.join(sorted(set(t)|set(map(chr,range(32,127)))|set('은는이가을를과와으로예요에요×÷…「」·')))
open('u.txt','w').write(u)
subprocess.run("fonttools varLib.instancer hahmlet_Hahmlet_wght.ttf wght=800 -o h8.ttf -q",shell=True,check=True)
for i,o in (('h8.ttf','hahmlet'),('ibmplexsanskr_IBMPlexSansKR-Medium.ttf','plex'),('ibmplexsanskr_IBMPlexSansKR-Bold.ttf','plexb')):
    subprocess.run(f"pyftsubset {i} --text-file=u.txt --flavor=woff2 --layout-features='*' --output-file=/home/user/apps/hop/vendor/{o}.woff2",shell=True,check=True)
