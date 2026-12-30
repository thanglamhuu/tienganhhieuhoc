"""Thư viện soạn khóa Skills Builder Movers (unit 1–5: sách Movers 1; unit 6–10: Unit 1–5 của sách Movers 2).

Mỗi unit là một file unitN.py gọi các hàm dưới đây; build.py gộp thành khoa_movers1.json.
Biến môi trường MV_SCAN trỏ tới thư mục có sb/NNN.jpg (trang sách) và boxes.json (khung tranh) của Movers 1,
MV_SCAN2 trỏ tới thư mục cùng cấu trúc của Movers 2.
Mọi tọa độ x, y, r trên tranh tính theo % (x, r theo chiều rộng; y theo chiều cao).
"""
import functools, json, os, random, re
from PIL import Image

SCANS = {1: os.environ.get('MV_SCAN'), 2: os.environ.get('MV_SCAN2')}
HERE = os.path.dirname(os.path.abspath(__file__))
MEDIA = os.path.abspath(os.path.join(HERE, '../../../../../tienganhhieuhoc.github.io/public/img-khoahoc/movers1'))
URL = '/public/img-khoahoc/movers1'
BOXES = {k: json.load(open(os.path.join(v, 'boxes.json'))) for k, v in SCANS.items() if v}
book = lambda unit: 1 if unit <= 5 else 2


@functools.lru_cache(4)
def page_image(b, page):
    return Image.open(f'{SCANS[b]}/sb/{page:03}.jpg').convert('RGB')


def crop(page, box, trim=(0, 0, 0, 0), unit=1):
    """box: số thứ tự khung trong ảnh ov/NNN.jpg, hoặc (x, y, w, h) pixel trên trang.
    trim: cắt bớt (trái, trên, phải, dưới) theo % của khung."""
    x, y, w, h = BOXES[book(unit)][f'{page:03}'][box] if isinstance(box, int) else box
    l, t, r, b = trim
    im = page_image(book(unit), page)
    return im.crop((int(x + w * l / 100), int(y + h * t / 100), int(x + w - w * r / 100), int(y + h - h * b / 100)))


def pic(unit, name, page, box, trim=(0, 0, 0, 0), rotate=0):
    """Cắt tranh, lưu .webp, trả về đường dẫn trên web. rotate=90/-90 cho trang Speaking in ngang (độ, ngược kim đồng hồ)."""
    im = crop(page, box, trim, unit)
    if rotate:
        im = im.rotate(rotate, expand=True)
    os.makedirs(f'{MEDIA}/u{unit}', exist_ok=True)
    # Movers 2 nén mạnh hơn (mức 75, method 6): nhẹ hơn khoảng 1/4, nhìn không khác bản gốc.
    opt = dict(quality=82, method=4) if book(unit) == 1 else dict(quality=75, method=6, use_sharp_yuv=True)
    im.save(f'{MEDIA}/u{unit}/{name}.webp', **opt)
    return f'{URL}/u{unit}/{name}.webp'


def audio(unit, part):
    if book(unit) == 2:  # Movers 2: CD1 có 11 track, track 1 là lời giới thiệu
        n = (unit - 6) * 5 + part + 1
        return f'{URL}/audio/' + (f'M2-CD1-{n:02}.mp3' if n <= 11 else f'M2-CD2-{n - 11:02}.mp3')
    n = (unit - 1) * 5 + part + 1  # CD1 track 1 là lời giới thiệu
    return f'{URL}/audio/' + (f'CD1-{n:02}.mp3' if n <= 16 else f'CD2-{n - 16:02}.mp3')


def script(text):
    """Lời thoại. Mỗi dòng: 'Boy: English || tiếng Việt'; dòng '# One' là tiêu đề nhỏ."""
    out = []
    for line in text.strip().splitlines():
        line = line.strip()
        if not line:
            continue
        if line.startswith('#'):
            out.append(f'**— {line[1:].strip()} —**')
            continue
        en, sep, vi = line.partition('||')
        assert sep and vi.strip(), f'Lời thoại thiếu bản dịch: {line}'
        m = re.match(r'^(\w+):\s*(.*)$', en.strip())
        en = f'**{m[1]}:** {m[2]}' if m else en.strip()
        out.append(f'{en}<br>*{vi.strip()}*')
    return '\n\n'.join(out)


def ex(dich, giai):
    return f'Dịch nghĩa: {dich}\nGiải thích: {giai}'


def word(en, vi, ipa, pos, image=None, example='', viexample='', level='A1'):
    return dict(english=en, vietnamese=vi, ipa=ipa, partsOfSpeech=pos, thumbnail=image or '',
                example=example, viexample=viexample, exampleIpa='', explanation='', difficulty=level)


# ---- Các dạng bài (trả về dict QuizSection) ----

def section(type_, title, instruction, questions, **kw):
    for i, q in enumerate(questions):
        q.setdefault('id', f'q{i + 1}')
        q.setdefault('question', '')
        q.setdefault('options', [])
        q.setdefault('correctAnswerIndex', 0)
    return dict(type=type_, title=title, instruction=instruction, questions=questions, **kw)


def mcq(title, instruction, rows, **kw):
    """rows: (câu hỏi, [lựa chọn], 'A'|'B'|'C', giải thích, gợi ý, dịch câu hỏi)."""
    qs = [dict(question=q, options=o, correctAnswerIndex='ABCD'.index(a), explanation=e, hint=h, translation=t)
          for q, o, a, e, h, t in rows]
    return section('imported', title, instruction, qs, **kw)


def gaps(title, instruction, rows, bank=None, bank_images=None, paragraph=False, **kw):
    """rows: (câu có [gap], [[đáp án chấp nhận] hoặc (đáp án, giải thích)...], gợi ý, dịch)."""
    qs = []
    for i, (sentence, answers, hint, trans) in enumerate(rows):
        assert sentence.count('[gap]') == len(answers), sentence
        gs = [dict(id=f'g{k}', acceptedAnswers=a, explanation=e) for k, (a, e) in enumerate(answers)]
        qs.append(dict(sentence=sentence, gaps=gs, hint=hint, translation=trans))
    s = section('word_bank_gap_fill', title, instruction, qs, wordBank=bank or [], reuseAllowed=True,
                isParagraphMode=paragraph, **kw)
    if bank_images:
        s['wordBankImages'] = bank_images
    return s


def choice_text(title, instruction, parts, **kw):
    """Đoạn văn có chỗ chọn (grammar_tense_choice). parts: chuỗi, hoặc ([lựa chọn], đáp án đúng, giải thích)."""
    segs, n = [], 0
    for p in parts:
        if isinstance(p, str):
            segs.append(dict(type='text', value=p))
        else:
            n += 1
            opts, right, why = p
            assert right in opts, p
            segs.append(dict(type='choice', id=f'c{n}', choiceGroupId=f'c{n}', explanation=why,
                             options=[dict(id=f'c{n}_{k}', text=o, isCorrect=o == right, explanation=why if o == right else '')
                                      for k, o in enumerate(opts)]))
    return section('grammar_tense_choice', title, instruction, [], paragraphSegments=segs, **kw)


def picture_words(unit, words, seed, parent):
    """Sinh 2 bài học từ qua tranh từ danh sách từ có ảnh: nghe/đọc từ → chọn tranh; nhìn tranh → chọn từ."""
    ws = [w for w in words if w['thumbnail']]
    assert len(ws) >= 4
    rnd = random.Random(seed)
    a, b = [], []
    for w in ws:
        pool = [x for x in ws if x is not w and x['vietnamese'] != w['vietnamese']]
        for out, by_picture in ((a, False), (b, True)):
            four = rnd.sample(pool, 3) + [w]
            rnd.shuffle(four)
            key = 'ABCD'[four.index(w)]
            why = f"{w['english']} {w['ipa']}: {w['vietnamese']}"
            if by_picture:
                out.append(dict(question='Đây là gì?', imageUrl=w['thumbnail'], answer=key, explanation=why,
                                pictureOptions=[dict(id='ABCD'[k], text=x['english']) for k, x in enumerate(four)]))
            else:
                out.append(dict(question=w['english'], speak=w['english'], answer=key, explanation=why,
                                pictureOptions=[dict(id='ABCD'[k], imageUrl=x['thumbnail']) for k, x in enumerate(four)]))
    return [section('picture_choice', '🎧 Nghe từ, chọn tranh đúng', 'Bấm loa để nghe từ, rồi chọn tranh đúng.', a, parentSectionId=parent),
            section('picture_choice', '🖼️ Nhìn tranh, chọn từ đúng', 'Nhìn tranh rồi chọn từ tiếng Anh đúng.', b, parentSectionId=parent)]


def lesson(title, description, thumbnail, vocab, exercises, reading=''):
    """vocab: [(tên nhóm từ, [word(...)])]"""
    return dict(title=title, description=description, thumbnail=thumbnail, vocab=vocab, exercises=exercises, readingContent=reading)


def label_task(unit, page, box, trim, names, spots, script_text, title=None):
    """Listening Part 1. spots: (x, y, tên hoặc '' nếu là người gây nhiễu, giải thích); người ví dụ thêm 'VD' ở cuối.
    x, y là chỗ đặt nhãn: ngay DƯỚI chân nhân vật, không che quần áo, đồ cầm tay hay vật dùng để tìm câu trả lời.
    x, y đọc trên ảnh lưới grid/<trang>_<khung>.jpg (trước khi trim)."""
    l, t, r, b = trim
    qs = []
    for i, s in enumerate(spots):
        q = dict(id=f'p{i + 1}', answer=s[2], explanation=s[3],
                 x=round((s[0] - l) / (100 - l - r) * 100, 1), y=round((s[1] - t) / (100 - t - b) * 100, 1))
        if not s[2]:
            q['isDecoy'] = True
        if s[-1] == 'VD':
            q['isExample'] = True
        qs.append(q)
    return section('picture_label', title or 'Part 1. Listen and draw lines.',
                   'Nghe rồi nối tên với đúng người trong tranh: chạm vào **tên**, sau đó chạm vào dấu **?** ngay dưới người đó. Có một tên không dùng đến.',
                   qs, wordBank=names, imageUrl=pic(unit, 'l1', page, box, trim), audioUrl=audio(unit, 1), transcript=script(script_text))


def colour_task(unit, page, box, items, script_text):
    """Listening Part 5. items: dict(kind, answer, x, y, r, areas=[[(x, y)...], ...], explanation[, acceptedAnswers]).
    areas: các đa giác men theo đường viền của vật cần tô, đọc trên ảnh lưới grid/<trang>_<khung>.jpg.
    x, y, r: tâm và bán kính vùng chạm (nên phủ gần hết vật)."""
    qs = []
    for i, it in enumerate(items):
        it = dict(it, id=f't{i + 1}')
        it['areas'] = [dict(points=[dict(x=a, y=b) for a, b in p]) for p in it.get('areas', [])]
        qs.append(it)
    return section('picture_colour', 'Part 5. Listen and colour and write.',
                   'Nghe rồi chọn **màu** và chạm vào đúng vật trong tranh để tô. Gõ từ nghe được vào **ô trắng** trên tranh.',
                   qs, imageUrl=pic(unit, 'l5', page, box), audioUrl=audio(unit, 5), transcript=script(script_text))


def find_task(unit, page, example, rows):
    """Speaking Part 1. Mỗi dòng (x, y, r, câu tiếng Anh, dịch): vị trí trên tranh DƯỚI (khung 1)."""
    qs = [dict(id='vd', isExample=True, x=example[0], y=example[1], r=example[2], explanation=f'{example[3]}\n{example[4]}')]
    qs += [dict(id=f'd{i + 1}', x=x, y=y, r=r, explanation=f'{en}\n{vi}') for i, (x, y, r, en, vi) in enumerate(rows)]
    return section('picture_find', 'Part 1. Find the differences.',
                   'Hai tranh gần giống nhau. Chạm vào các chỗ **khác nhau** ở tranh thứ hai, rồi đọc to câu tiếng Anh hiện ra.',
                   qs, imageUrl=pic(unit, 's1a', page, 0), imageUrl2=pic(unit, 's1b', page, 1))


def odd_task(unit, page, rows, example):
    """Speaking Part 3. Trang in ngang: hàng k gồm các khung (12+k, 8+k, 4+k, k). rows: (đáp án A-D, câu tiếng Anh, dịch)."""
    qs = []
    for k, (key, en, vi) in enumerate([example] + rows):
        opts = [dict(id='ABCD'[i], imageUrl=pic(unit, f's3_{b}', page, b, (2, 2, 2, 2), rotate=-90)) for i, b in enumerate((12 + k, 8 + k, 4 + k, k))]
        q = dict(id=f'o{k}', question='Which one is different? Why?', answer=key, explanation=f'{en}\n{vi}', pictureOptions=opts)
        if k == 0:
            q['isExample'] = True
            q['question'] = f'{en}\n{vi}'
        qs.append(q)
    return section('picture_choice', 'Part 3. Odd one out.', 'Chọn tranh **khác loại** với ba tranh còn lại, rồi nói vì sao.', qs)
