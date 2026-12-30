"""python build.py [unit...]  → kiểm tra từng unit với key.json (chép độc lập từ sách giáo viên), vẽ ảnh kiểm tra vào
$MV_SCAN/check/, và khi đủ 10 unit thì ghi khoa_movers1.json để nhập ở trang Khoá học."""
import importlib, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mv import *
from PIL import ImageChops, ImageDraw

COURSE = dict(id='KH261230_MOVERS1', title='Movers 1 & 2 – Skills Builder (Tiếng Anh cấp 1 qua tranh)',
              description='Luyện thi Cambridge Movers cho học sinh tiểu học: nghe, đọc, viết và nói qua tranh. 10 unit (Movers 1 và Movers 2) và 4 bài ôn tập, có audio, lời thoại song ngữ và từ vựng bằng hình.',
              accessMode='inbox', isHidden=True, thumbnail=f'{URL}/thumb.webp')
KEY = json.load(open(os.path.join(HERE, 'key.json'), encoding='utf8'))
CHECK = os.path.join(SCANS[1] or SCANS[2], 'check'); os.makedirs(CHECK, exist_ok=True)
errs = []
RGB = dict(red='#ef4444', orange='#fb923c', yellow='#fde047', green='#4ade80', blue='#60a5fa', purple='#c084fc', pink='#f9a8d4', brown='#b07a4b', grey='#9ca3af', black='#4b5563')


def same(u, part, got, want):
    if [str(x).lower() for x in got] != [str(x).lower() for x in want]:
        errs.append(f'Unit {u} {part}: {got} khác sách {want}')


def local(url):
    return os.path.join(MEDIA, url[len(URL) + 1:])


def paint(s, out):
    """Tô thử như trong app (tô mảng rồi chồng nét gốc), để soát bằng mắt."""
    im = Image.open(local(s['imageUrl'])).convert('RGB'); w, h = im.size
    layer = Image.new('RGB', (w, h), 'white'); d = ImageDraw.Draw(layer)
    for q in s['questions']:
        if q.get('kind') != 'write' and not q.get('isExample') and not q['areas']: errs.append(f'{out}: {q["answer"]} chưa có areas')
        for ar in q['areas']:
            d.polygon([(p['x'] / 100 * w, p['y'] / 100 * h) for p in ar['points']], fill=RGB[q['answer']])
    mark(ImageChops.multiply(im, layer), s, out)


def mark(im, s, out):
    d = ImageDraw.Draw(im); w, h = im.size
    for q in s['questions']:
        x, y, r = q['x'] / 100 * w, q['y'] / 100 * h, q.get('r', 2.5) / 100 * w
        d.ellipse((x - r, y - r, x + r, y + r), outline='red', width=3); d.text((x + r, y - 6), q.get('answer') or ('?' if q.get('isDecoy') else q['id']), fill='red', font_size=20)
    im.save(f'{CHECK}/{out}.jpg')


def check(u, L):
    k = KEY[str(u)]; lis, rea, spe = L
    sc = lambda s: [q for q in s['questions'] if not q.get('isExample') and not q.get('isDecoy')]
    p = lis['exercises']
    same(u, 'L1', [q['answer'] for q in sc(p[0])], k['L1'])
    same(u, 'L2', [q['gaps'][0]['acceptedAnswers'][0] for q in p[1]['questions']], k['L2'])
    same(u, 'L3', sorted((q['question'], q['answer']) for q in sc(p[2])), sorted(k['L3'].items()))
    same(u, 'L4', [q['answer'] for q in sc(p[3])], k['L4'])
    same(u, 'L5', [q['answer'] for q in sc(p[4])], k['L5'])
    r = rea['exercises']; cap = {o['id']: o['text'] for o in r[0]['pictureOptions']}
    same(u, 'R1', [cap[q['answer']] for q in sc(r[0])], k['R1'])
    same(u, 'R2', ['ABC'[q['correctAnswerIndex']] for q in r[1]['questions']], k['R2'])
    same(u, 'R3', [g['acceptedAnswers'][0] for q in r[2]['questions'] for g in q['gaps']], k['R3'])
    same(u, 'R3b', [r[3]['questions'][0]['options'][r[3]['questions'][0]['correctAnswerIndex']]], [k['R3b']])
    same(u, 'R4', [o['text'] for g in r[4]['paragraphSegments'] for o in g.get('options', []) if o['isCorrect']], k['R4'])
    if len(r) != 8 or len(p) != 5 or len(spe['exercises']) != 4: errs.append(f'Unit {u}: thiếu phần bài tập')
    im = Image.open(local(p[0]['imageUrl'])).convert('RGB'); mark(im, p[0], f'u{u}_l1'); paint(p[4], f'u{u}_l5')
    f = spe['exercises'][0]; mark(Image.open(local(f['imageUrl2'])).convert('RGB'), f, f'u{u}_s1')
    for l in L:
        for m in re.findall(re.escape(URL) + r'[^"\')\s]+', json.dumps(l)):
            if not os.path.exists(local(m)): errs.append(f'Thiếu tệp {m}')
        if any(not w['thumbnail'] for _, ws in l['vocab'] for w in ws): errs.append(f"{l['title']}: có từ thiếu tranh")


def pack(num, l, title, access, seed_unit):
    """Ghép một bài: từ vựng, 2 bài học từ qua tranh cho mỗi nhóm từ, rồi các phần bài tập."""
    lid = f'BH261230MV{num + 1:02}'
    words, secs, quizzes = [], [], []
    for v, (name, ws) in enumerate(l['vocab']):
        sid = f'{lid}_tv{v + 1}'
        secs.append(dict(id=sid, title=name, sortOrder=v * 100))
        words += [dict(w, id=f'{sid}_{i + 1:02}', sectionId=sid) for i, w in enumerate(ws)]
        quizzes += [dict(q, id=f'{sid}_bt{i + 1}') for i, q in enumerate(picture_words(seed_unit, ws, sid, sid))]
    quizzes += [dict(q, id=f'{lid}_p{i + 1}') for i, q in enumerate(l['exercises'])]
    for i, q in enumerate(quizzes): q['sortOrder'] = i
    lessons.append(dict(id=lid, title=title, description=l['description'], thumbnail=l['thumbnail'], order=num,
                        accessType=access, readingContent=l['readingContent'], createdAt=f'2026-12-30T03:{num:02}:00.000Z',
                        words=words, vocabSections=secs, quizSections=quizzes))
    print(f'{lid} {title}: {len(words)} từ, {len(quizzes)} phần bài tập')


units = [int(a) for a in sys.argv[1:]] or list(range(1, 11))
lessons = []
for u in units:
    L = importlib.import_module(f'unit{u}').LESSONS
    check(u, L)
    for j, l in enumerate(L):
        pack((u - 1) * 3 + j, l, l['title'] if u > 5 else 'Movers 1 · ' + l['title'], 'free' if u == 1 else 'inbox', u)
if len(units) == 10:  # ôn tập lấy từ và tranh của cả 30 bài
    from ontap import make
    for j, l in enumerate(make(list(lessons))):
        for m in re.findall(re.escape(URL) + r'[^"\')\s]+', json.dumps(l)):
            if not os.path.exists(local(m)): errs.append(f'Thiếu tệp {m}')
        for q in l['exercises']:
            if q.get('wordBank') and q['type'] == 'word_bank_gap_fill':
                got = [g['acceptedAnswers'][0] for x in q['questions'] for g in x['gaps']]
                if len(set(got)) != len(got) or not set(got) <= set(q['wordBank']) or len(q['wordBank']) != len(got) + 2: errs.append(f"{l['title']}: hộp từ không khớp")
        pack(30 + j, l, l['title'], 'inbox', 0)
print('\n'.join('LỖI ' + e for e in errs) or 'KHỚP ĐÁP ÁN, 0 lỗi')
if not errs and len(units) == 10:
    cover = Image.open(f'{SCANS[1]}/sb/001.jpg').convert('RGB'); w, h = cover.size
    cover.crop((int(w * .13), int(h * .355), int(w * .83), int(h * .84))).save(f'{MEDIA}/thumb.webp', quality=85)
    json.dump(dict(course=COURSE, lessons=lessons), open(os.path.join(HERE, '..', 'khoa_movers1.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print('Đã ghi khoa_movers1.json')
sys.exit(bool(errs))
