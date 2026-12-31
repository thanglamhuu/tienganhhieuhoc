"""python cycle.py <root>  (chạy sau grsave.ps1)
- bài đủ kết quả (thiếu 0, lệch 0, không nghi ngờ) và chưa đăng (hoặc đã sửa sau lần đăng) → build + leak
- ghi <root>/_gem/review.json: câu lệch / nghi ngờ / lộ đáp án cần soát
- ghi <root>/_gem/ready.txt: danh sách bài build xong, sẵn sàng đóng gói"""
import json,os,sys,subprocess,hashlib
root=sys.argv[1]; T=os.path.join(os.path.dirname(__file__))
pub_f=os.path.join(root,'_gem','published.json')
pub=json.load(open(pub_f,encoding='utf8')) if os.path.exists(pub_f) else {}
def J(p,dflt): return json.load(open(p,encoding='utf8')) if os.path.exists(p) else dflt
def digest(d):
    h=hashlib.md5(open(os.path.join(root,d,'de.json'),'rb').read())
    g=os.path.join(root,d,'gemini')
    for f in sorted(os.listdir(g)):
        if f.endswith('_gemini.json') or f in('vocab.json','vocab_cefr.json'): h.update(open(os.path.join(g,f),'rb').read())
    return h.hexdigest()
if len(sys.argv)>2 and sys.argv[2]=='mark':   # sau khi nhập thành công: python cycle.py <root> mark ID,ID (chỉ ghi dấu, không chạy lại vòng build)
    for d in sys.argv[3].split(','): pub[d]=digest(d)
    json.dump(pub,open(pub_f,'w',encoding='utf8'),indent=1); print('marked',sys.argv[3]); sys.exit(0)
review={}; ready=[]; waiting=[]
for d in sorted(os.listdir(root)):
    if not os.path.exists(os.path.join(root,d,'de.json')) or not os.path.isdir(os.path.join(root,d,'gemini')): continue
    g=os.path.join(root,d,'gemini')
    miss=J(g+'/_missing.json',None); mm=J(g+'/_mismatch.json',{}); db=J(g+'/_doubt.json',[])
    if miss is None or miss: waiting.append(d); continue
    if not d.startswith('CD') and not (os.path.exists(g+'/vocab.json') and os.path.exists(g+'/vocab_cefr.json')): waiting.append(d); continue
    if mm or db: review[d]={'mismatch':mm,'doubt':db}; continue
    dg=digest(d)
    if pub.get(d)==dg: continue
    r=subprocess.run([sys.executable,'-X','utf8',os.path.join(T,'build.py'),d],cwd=root,capture_output=True,text=True,encoding='utf8')
    if r.returncode: review[d]={'build_error':r.stderr[-600:]}; continue
    lk=subprocess.run([sys.executable,'-X','utf8',os.path.join(T,'leak.py'),d],cwd=root,capture_output=True,text=True,encoding='utf8').stdout
    leaks=[l for l in lk.splitlines() if 'LEAK' in l]
    if leaks: review[d]={'leak':leaks}; continue
    ready.append(d)
json.dump(review,open(os.path.join(root,'_gem','review.json'),'w',encoding='utf8'),ensure_ascii=False,indent=1)
open(os.path.join(root,'_gem','ready.txt'),'w').write(','.join(ready))
print('ready:',','.join(ready) or '-'); print('review:',{k:{a:len(b) for a,b in v.items()} for k,v in review.items()}); print('waiting:',len(waiting))
if len(sys.argv)>2 and sys.argv[2]=='mark':   # sau khi nhập thành công: python cycle.py <root> mark ID,ID
    for d in sys.argv[3].split(','): pub[d]=digest(d)
    json.dump(pub,open(pub_f,'w',encoding='utf8'),indent=1); print('marked',sys.argv[3])
