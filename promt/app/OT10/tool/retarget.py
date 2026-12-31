"""python retarget.py <pk_in.json> <pk_out.json> <courseId> <orderBase> <prefix>
Đổi gói sang khóa có sẵn: lấy nguyên title/description/accessMode của khóa trên Firestore, đặt tiền tố tên bài, dời order."""
import json,sys,urllib.request
i,o,cid,ob,pre=sys.argv[1:6]; ob=int(ob)
u=f'https://firestore.googleapis.com/v1/projects/tudiendich-db1fb/databases/(default)/documents/courses/{cid}'
f=json.load(urllib.request.urlopen(u))['fields']
p=json.load(open(i,encoding='utf8'))
p['course']={'id':cid,'title':f['title']['stringValue'],'description':f['description']['stringValue'],'accessMode':f.get('accessMode',{}).get('stringValue','free')}
for L in p['lessons']:
    t=L['title']
    if ':' in t and t.startswith('Chuyên đề'): t=t.split(':',1)[1].strip()
    L['title']=pre+t; L['order']=ob+L['order']
json.dump(p,open(o,'w',encoding='utf8'),ensure_ascii=False)
print([(L['order'],L['title']) for L in p['lessons']])
