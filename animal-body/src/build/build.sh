#!/bin/bash
# 전체 묶기: 모형 굽기는 node build/bake.mjs (모형을 고쳤을 때만)
set -e; cd "$(dirname "$0")/.."; mkdir -p dist/fonts
npx esbuild src/main.js --bundle --minify --format=esm --outfile=dist/game.js --log-level=warning
cp index.html dist/; cp src/style.css dist/style.css; cp build/models.bin.gz dist/
python3 build/fonts.py
