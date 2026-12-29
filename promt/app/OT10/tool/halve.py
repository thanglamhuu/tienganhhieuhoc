# halve.py CDxx BTn  -> BTn_a_prompt.txt / BTn_b_prompt.txt ; merge: halve.py CDxx BTn merge
import sys,re,json
cd,bt=sys.argv[1],sys.argv[2]; g=f'{cd}/gemini/'
if len(sys.argv)>3:
    L=json.load(open(g+bt+'_a_gemini.json',encoding='utf8'))+json.load(open(g+bt+'_b_gemini.json',encoding='utf8'))
    L.sort(key=lambda x:x['n']); json.dump(L,open(g+bt+'_gemini.json','w',encoding='utf8'),ensure_ascii=False,indent=1); print('merged',len(L)); sys.exit()
s=open(g+bt+'_prompt.txt',encoding='utf8').read().split('\n')
i0=next(i for i,l in enumerate(s) if re.match(r'^1\. ',l)); head,items=s[:i0],[l for l in s[i0:] if l.strip()]
h=len(items)//2
for k,part in (('a',items[:h]),('b',items[h:])):
    t='\n'.join(head+part)+'\n'; open(g+f'{bt}_{k}_prompt.txt','w',encoding='utf8').write(t); print(bt,k,len(t))
