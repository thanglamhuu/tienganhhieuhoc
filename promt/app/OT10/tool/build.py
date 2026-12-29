"""python build.py CDxx -> CDxx/<EXID>_trac_nghiem.csv (mcq) or <EXID>_dien_tu.json (fill), manifest.json"""
import json,sys,csv,re,os
cd=sys.argv[1]
d=json.load(open(f'{cd}/de.json',encoding='utf8'))
fix=d.get('hint_fix',{})          # {"BT1":{"3":"hint mới"}}
notes=d.get('item_notes',{})      # {"BT5":{"36":"⚠️ ..."}}
L="ABCD"
CONTR={"doesn't":"does not","didn't":"did not","don't":"do not","hasn't":"has not","haven't":"have not","won't":"will not",
 "isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not","hadn't":"had not","can't":"cannot","couldn't":"could not",
 "shouldn't":"should not","wouldn't":"would not","mustn't":"must not"}
def variants(a):
    out=[]
    for x in a.split('/'):
        x=x.strip(); out.append(x)
        for k,v in CONTR.items():
            if k in x: out.append(x.replace(k,v))
            if v in x: out.append(x.replace(v,k))
        x2=x.replace('’',"'")
        if x2!=x: out.append(x2)
    seen=[];[seen.append(o) for o in out if o not in seen]; return seen
man={"lesson":d['lesson'],"description":d.get('description',''),"theory":"ly_thuyet.md","exercises":[]}
for ex in d['exercises']:
    gp=f"{cd}/gemini/{ex['id']}_gemini.json"
    g={x['n']:x for x in json.load(open(gp,encoding='utf8'))}
    assert len(g)==len(ex['items']),(ex['id'],len(g),len(ex['items']))
    hf=fix.get(ex['id'],{}); nt=notes.get(ex['id'],{})
    if ex['kind']=='mcq':
        fn=f"{ex['id']}_trac_nghiem.csv"
        with open(f'{cd}/{fn}','w',encoding='utf8',newline='') as f:
            P=ex.get('passage'); w=csv.writer(f); w.writerow(['question','correct','choiceA','choiceB','choiceC','choiceD','explanation','hint','translation']+(['passage'] if P else []))
            for i,(q,opts,a) in enumerate(ex['items'],1):
                x=g[i]; assert x.get('answer',a)==a or str(i) in nt,(ex['id'],i,x.get('answer'),a)
                cor=d.get('corrections',{}).get(ex['id'],{}).get(str(i))
                expl=(nt.get(str(i),'')+"\n" if str(i) in nt else '')+("Sửa lỗi: "+cor+"\n" if cor else '')+"Giải thích: "+x['explain']
                w.writerow([q,opts[L.index(a)],*(opts+['']*(4-len(opts))),expl,hf.get(str(i),x['hint']),"Dịch: "+x['vi']]+([P if i==1 else ''] if P else []))
        man['exercises'].append({"file":fn,"type":"csv","title":ex['title']})
    elif ex['kind']=='fill':
        qs=[]
        for i,(s,ans) in enumerate(ex['items'],1):
            x=g[i]; n=s.count('___'); assert n==len(ans)==len(x['explain']),(ex['id'],i,n,len(ans),len(x['explain']))
            _ao=d.get('alt_ok',{}).get(ex['id'],{}); alt=_ao.get(str(i),_ao.get('*'))   # chỉ nhận alt của Gemini khi đã duyệt: "all" hoặc danh sách
            gaps=[]
            for k,(a,e) in enumerate(zip(ans,x['explain'])):
                acc=variants(a)
                ga=(x.get('alt') or [[]]*n)[k] if k < len(x.get('alt') or []) else []
                if alt=='all' or (isinstance(alt,list) and alt):
                    for v in ga:
                        if alt=='all' or v in alt:
                            for vv in variants(v):
                                if vv not in acc: acc.append(vv)
                gaps.append({"id":f"gap_{k}","acceptedAnswers":acc,"explanation":e})
            if str(i) in nt: gaps[0]['explanation']=nt[str(i)]+" "+gaps[0]['explanation']
            qs.append({"id":f"{ex['id'].lower()}_{i}","sentence":s.replace('___','[gap]'),"gaps":gaps,
                       "hint":hf.get(str(i),x['hint']),"translation":"Dịch: "+x['vi']})
        fn=f"{ex['id']}_dien_tu.json"
        json.dump({"title":ex['title'],"type":"word_bank_gap_fill","instruction":ex.get('instruction',''),"wordBank":ex.get('wordBank',[]),
                   "reuseAllowed":True,"questions":qs},open(f'{cd}/{fn}','w',encoding='utf8'),ensure_ascii=False,indent=1)
        man['exercises'].append({"file":fn,"type":"wordbank","title":ex['title']})
    elif ex['kind']=='rewrite':
        qs=[]; _ao=d.get('alt_ok',{}).get(ex['id'],{})
        for i,(a,start,ans) in enumerate(ex['items'],1):
            x=g[i]; alt=_ao.get(str(i),_ao.get('*')); full=list(ans)
            for v in x.get('alt') or []:
                if (alt=='all' or (isinstance(alt,list) and v in alt)) and v not in full: full.append(v)
            acc=[]
            for f in full:
                for v in variants(f):
                    if v not in acc: acc.append(v)
                    if v.lower().startswith(start.lower()):
                        c=v[len(start):].strip()
                        if c and c not in acc: acc.append(c)
            q={"id":f"{ex['id'].lower()}_{i}","number":i,"firstSentence":a,"keyword":"","secondSentenceTemplate":start+" ______",
               "answer":full[0],"acceptedAnswers":acc,"explanation":(nt.get(str(i),'')+"\n" if str(i) in nt else '')+x['explain'],
               "hint":hf.get(str(i),x['hint']),"translation":"Dịch: "+x['vi']}
            qs.append(q)
        fn=f"{ex['id']}_viet_lai.json"
        json.dump({"title":ex['title'],"type":"key_word_transformation","instruction":ex.get('instruction','Viết lại câu sao cho nghĩa không đổi, bắt đầu bằng phần cho sẵn.'),"questions":qs},
                  open(f'{cd}/{fn}','w',encoding='utf8'),ensure_ascii=False,indent=1)
        man['exercises'].append({"file":fn,"type":"keyword","title":ex['title']})
    checks=[(n,x['check']) for n,x in g.items() if x.get('check')]
    if checks: print(ex['id'],'CHECK:',checks)
json.dump(man,open(f'{cd}/manifest.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print('built',[e['file'] for e in man['exercises']])
