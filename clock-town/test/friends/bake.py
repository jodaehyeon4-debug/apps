# 「작은 섬, 느린 하루」 이웃들의 점토 모형을 째깍마을용으로 묶는다.
# 쓰는 법: python3 test/friends/bake.py <slow-island 폴더>
import base64, json, re, struct, sys, math, glob
import numpy as np
src = sys.argv[1]; out = __file__.rsplit('/test/', 1)[0]
# 파티섬 번호 순서(앞 16자리는 예전 동물과 같은 자리)
IDS = 'nari nurungji momo pogeun acha dorang noeul kkultteok ppoya daetip gotgam deumjik oi kongi daon gureum saebyeok neuru challang sallang bamsong kkubeok mongsil gamtu kkami'.split()
js = ''.join(open(f, encoding='utf8').read() for f in glob.glob(src + '/js/c/k0[23].js'))
col = lambda k: (re.findall(r'[{,]"?%s"?:"(#[0-9A-Fa-f]{6})"' % re.escape(k), js) or ['#ffffff'])[0]
b = lambda s, t: np.frombuffer(base64.b64decode(s), t)
def pack(l):
    p, o, i, lab, ao, pt = b(l['pos'], '<i2'), b(l['oct'], '<i2'), b(l['idx'], '<u2'), b(l['lab'], 'u1'), b(l['ao'], 'u1'), b(l['part'], 'u1'); n = len(ao)
    assert len(p) == n * 3 and len(o) == n * 2 and len(lab) == n * 3 and len(pt) == n * 4
    r = struct.pack('<II', n, len(i)) + p.tobytes() + o.tobytes() + i.tobytes() + lab.tobytes() + ao.tobytes() + pt.tobytes(); return r + b'\0' * (-len(r) % 4)
# 눈 둘레의 털색(눈 구슬을 눕힌 자리에 칠할 색)과 얼굴을 그려도 되는 색
def eyes(d):
    f, l, H = d['face'], d['lod'][0], d['height']; P = b(l['pos'], '<i2').reshape(-1, 3) * (H * 1.25 / 32767); L = b(l['lab'], 'u1').reshape(-1, 3); pt = b(l['part'], 'u1').reshape(-1, 4) / 255
    F = np.array(f.get('forward') or [0, 0, 1], float); F /= np.linalg.norm(F); U = np.array(f.get('up') or [0, 1, 0], float); U -= F * U.dot(F); U /= np.linalg.norm(U); R = np.cross(U, F); E = f['eyeL']; r = f['eyeR3']
    c = np.zeros(8); u = np.zeros(8)
    for k in range(len(P)):
        if pt[k, 0] < .5: continue
        v = np.array([P[k, 0] - (-abs(E[0]) if P[k, 0] < 0 else abs(E[0])), P[k, 1] - E[1], P[k, 2] - E[2]])
        if abs(v.dot(F)) > .09: continue
        w = math.hypot(v.dot(R) / r[0], v.dot(U) / r[1])
        if w < 1.15 or w > 3: continue
        i = (L[k, 0] if L[k, 2] >= 128 else L[k, 1]) & 7
        if i == 7: continue
        if w < 1.6: c[i] += 1
        elif w > 2.1: u[i] += 1
    return int(c.argmax()), bool(c.max() > 0 and c.argmax() != u.argmax()), [int(x) for x in np.nonzero(c / max(1, c.sum()) > .1)[0]]
lo, meta = [], []
for id in IDS:
    d = json.load(open(f'{src}/assets/villagers/{id}.clay.json')); f = d['face']; a, z = pack(d['lod'][0]), pack(d['lod'][1]); open(f'{out}/assets/friends/{id}.bin', 'wb').write(a); lo.append(z)
    best, ring, ok = eyes(d); P = d['pivots']; g = lambda v: [round(x, 4) for x in v] if v else None
    meta.append(dict(id=id, H=d['height'], pal=[col(k) for k in d['palette']], best=best, ring=int(ring), ok=sorted(set(ok) | set(d.get('faceColors') or [0, 1])), sh=g(P['shoulder']), hip=g(P['hip']), nk=g(P['neck']), tl=g(P.get('tail')), er=g(P.get('ear')), hand=g(d['hand']['L']),
        c=g(f['center']), F=g(f.get('forward') or [0, 0, 1]), U=g(f.get('up') or [0, 1, 0]), w=f['headW'], h=f['headH'], cy=f['chinY'], e=g(f['eyeL']), er3=f['eyeR3'], m=g(f['mouth']), bl=g(f['blushL']), br=f['blushR3'], md=f.get('minDepth', -.3), nm=int(bool(f.get('noMouth'))), cm=int(bool(f.get('catMouth')))))
    print(id, len(a), len(z), best, ring, ok, f.get('noMouth'), f.get('catMouth'), f.get('jaw'))
open(out + '/assets/friends/lo.bin', 'wb').write(b''.join(lo))
open(out + '/js/friends.js', 'w', encoding='utf8').write('// test/friends/bake.py 가 만든 파일. 이웃마다 색, 뼈마디 자리, 얼굴 자리.\nexport const FR = [\n' + ''.join('  ' + json.dumps(m, separators=(',', ':')) + ',\n' for m in meta) + '];\n')
