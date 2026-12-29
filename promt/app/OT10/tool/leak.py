import json,sys,re,glob,csv
cd=sys.argv[1]
for f in sorted(glob.glob(f'{cd}/*_dien_tu.json')):
    d=json.load(open(f,encoding='utf8'))
    for i,q in enumerate(d['questions'],1):
        br=' '.join(re.findall(r'\(([^)]*)\)',q['sentence'])).lower()
        for g in q['gaps']:
            for a in g['acceptedAnswers']:
                al=a.lower()
                if al in br: continue
                if re.search(r"(?<![\w'])"+re.escape(al)+r"(?![\w'])",q['hint'].lower()): print(f[-18:],i,'LEAK',a,'|',q['hint'])
for f in sorted(glob.glob(f'{cd}/*_trac_nghiem.csv')):
    for i,r in enumerate(list(csv.reader(open(f,encoding='utf8')))[1:],1):
        c=r[1].lower()
        if len(c)>2 and re.search(r"(?<![\w'])"+re.escape(c)+r"(?![\w'])",r[7].lower()): print(f[-22:],i,'LEAK',r[1],'|',r[7])
