#!/bin/bash
# 글을 고치면 다시 돌린다: 쓰인 글자만 담은 글꼴을 만든다
cd "$(dirname "$0")/.."; F=/mnt/project-files/anti-slop/fonts
cat index.html main.js story.js | python3 -c "import sys;print(''.join(sorted(set(sys.stdin.read())|set(map(chr,range(32,127)))|set('‘’“”·…')-set('\n'))))" > /tmp/chars.txt
for a in "gowun-batang batang" "song-myung myung"; do set -- $a; pyftsubset $F/$1.woff2 --text-file=/tmp/chars.txt --flavor=woff2 --output-file=fonts/$2.woff2; done
pyftsubset $F/gowun-batang-latin.woff2 --unicodes=20-ff,2013-2026 --flavor=woff2 --output-file=fonts/batang-latin.woff2; ls -la fonts
