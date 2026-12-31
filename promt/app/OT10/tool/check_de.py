"""python check_de.py <dir> [<dir> ...]  -> kiểm tra de.json (chưa cần tệp gemini)"""
import json,sys,os,re
PUB=os.path.join(os.path.dirname(__file__),'..','..','..','..','public')
def chk(cd):
    errs=[]; p=os.path.join(cd,'de.json')
    try: d=json.load(open(p,encoding='utf8'))
    except Exception as e: return [f'JSON lỗi: {e}'],0,0
    for k in ('lesson','exercises'):
        if k not in d: errs.append(f'thiếu "{k}"')
    if not os.path.exists(os.path.join(cd,'ly_thuyet.md')): errs.append('thiếu ly_thuyet.md')
    ids=set(); nq=0
    for ex in d.get('exercises',[]):
        i=ex.get('id'); t=ex.get('title','')
        if i in ids: errs.append(f'id trùng {i}')
        ids.add(i)
        if not t: errs.append(f'{i}: thiếu title')
        if not ex.get('items'): errs.append(f'{i}: không có câu')
        txt=(ex.get('passage') or '')
        for n,it in enumerate(ex.get('items',[]),1):
            nq+=1; w=f'{i}.{n}'
            if ex['kind']=='mcq':
                if len(it)!=3: errs.append(f'{w}: mcq phải có 3 phần'); continue
                q,o,a=it
                if not (2<=len(o)<=4): errs.append(f'{w}: {len(o)} phương án')
                if len(set(x.strip() for x in o))!=len(o): errs.append(f'{w}: phương án trùng {o}')
                if a not in 'ABCD'[:len(o)] or len(a)!=1: errs.append(f'{w}: đáp án "{a}"')
                if any(re.match(r'^\s*[A-D][\.\)]\s',x) for x in o): errs.append(f'{w}: phương án còn chữ "A." ở đầu')
                if any(not x.strip() for x in o): errs.append(f'{w}: phương án rỗng')
                txt+=q+' '.join(o)
            elif ex['kind']=='fill':
                s,ans=it
                if s.count('___')!=len(ans) or not ans: errs.append(f'{w}: {s.count("___")} chỗ trống / {len(ans)} đáp án')
                if re.search(r'_{4,}',s): errs.append(f'{w}: chỗ trống phải là ___ (3 gạch)')
                txt+=s
            elif ex['kind']=='rewrite':
                a,start,ans=it
                if not ans: errs.append(f'{w}: thiếu đáp án')
                for x in ans:
                    if not x.lower().startswith(start.lower().strip()): errs.append(f'{w}: "{x}" không bắt đầu bằng "{start}"')
                txt+=a
            else: errs.append(f'{w}: kind lạ {ex["kind"]}')
        for m in re.findall(r'\[img:([^\]]+)\]|!\[[^\]]*\]\(([^)]+)\)',txt):
            u=(m[0] or m[1]).strip()
            if not os.path.exists(os.path.join(PUB,u.lstrip('/'))): errs.append(f'{i}: thiếu ảnh {u}')
        if txt.count('<u>')!=txt.count('</u>'): errs.append(f'{i}: thẻ <u> không cân')
    for e,v in d.get('item_notes',{}).items():
        if e not in ids: errs.append(f'item_notes trỏ tới {e} không có')
    return errs,len(ids),nq
bad=0
for cd in sys.argv[1:]:
    e,ne,nq=chk(cd.rstrip('/\\'))
    print(f'{cd}: {ne} exercise, {nq} câu', 'OK' if not e else f'{len(e)} LỖI')
    for x in e[:40]: print('   -',x)
    bad+=bool(e)
sys.exit(1 if bad else 0)
