import subprocess,glob,re
A='../';D='./'  # D: 원본 글꼴이 있는 폴더
txt=''.join(open(f).read() for f in glob.glob(A+'js/*.js')+[A+'index.html']);ch=''.join(sorted(set(c for c in txt if ord(c)>31)))+'★☆◀▶'
open('/tmp/ch.txt','w').write(ch+''.join(chr(i) for i in range(32,127)))
for a,b in [('IBMPlexSansKR-Medium','plex-m'),('IBMPlexSansKR-Bold','plex-b'),('YeonSung-Regular','yeon')]:
    subprocess.run(['pyftsubset',D+a+'.ttf','--text-file=/tmp/ch.txt','--flavor=woff2','--output-file='+A+'fonts/'+b+'.woff2'],check=True)
