"""Gộp prompt mù của DE34/CD* thành vài prompt lớn; tách kết quả về từng CD.
python tool/blind_de34.py mk   -> DE34/blind_k_prompt.txt
python tool/blind_de34.py split -> DE34/CDxx/gemini/blind_1_result.json"""
import sys,glob,json,re,os
if sys.argv[1]=='mk':
    head=None; chunks=[]; cur=''; 
    for f in sorted(glob.glob('DE34/CD*/gemini/blind_1_prompt.txt')):
        cd=f.split(os.sep if os.sep in f else '/')[1] if False else re.search(r'CD\d+',f).group()
        t=open(f,encoding='utf8').read(); i=t.index('\n--- ')
        head=head or t[:i].replace('"BTx.n"','"CDxx/Tyy.n"').replace('dạng "BTx.n"','dạng "CDxx/Tyy.n"')
        body=re.sub(r'^(T\d+\.\d+)\. ',lambda m:f'{cd}/{m.group(1)}. ',t[i:],flags=re.M).replace('\n--- ',f'\n--- {cd}/')
        for j,c in enumerate(chunks):
            if len(c)+len(body)<9200: chunks[j]+=body; break
        else: chunks.append(body)
    for k,c in enumerate(chunks,1):
        open(f'DE34/blind_{k}_prompt.txt','w',encoding='utf8').write(head+c)
        print(k,len(head+c),re.findall(r'^(\S+?\.\d+)\. ',c,re.M)[-1]+'.')
else:
    by={}
    for f in sorted(glob.glob('DE34/blind_*_result.json')):
        for x in json.load(open(f,encoding='utf-8-sig')):
            cd,n=x['n'].split('/',1); x['n']=n; by.setdefault(cd,[]).append(x)
    for cd,L in by.items():
        json.dump(L,open(f'DE34/{cd}/gemini/blind_1_result.json','w',encoding='utf8'),ensure_ascii=False,indent=1); print(cd,len(L))
