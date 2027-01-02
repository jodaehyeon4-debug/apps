#!/bin/bash
# 전체 묶기: 모형 굽기는 node build/bake.mjs (모형을 고쳤을 때만)
set -e; cd "$(dirname "$0")/.."; mkdir -p dist/fonts
npx esbuild src/main.js --bundle --minify --format=esm --outfile=dist/game.js --log-level=warning
cp index.html dist/; cp src/style.css dist/style.css; cp build/models.bin.gz dist/
python3 build/fonts.py; python3 build/paper.py
# 새 판을 올렸을 때 예전 파일과 섞이지 않게 내용으로 만든 번호를 붙인다
B=$(md5sum build/models.bin.gz | cut -c1-8); sed -i "s/models\.bin\.gz/models.bin.gz?v=$B/" dist/game.js
G=$(cat dist/game.js dist/style.css | md5sum | cut -c1-8); sed -i "s/game\.js\"/game.js?v=$G\"/;s/style\.css\"/style.css?v=$G\"/" dist/index.html
