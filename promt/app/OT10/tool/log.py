import json,sys,glob,os
# python log.py CDxx CHATID PROMPT1 [PROMPT2 ...]   (tên prompt đã gửi thật, vd BT1+BT7)
cd,chat=sys.argv[1],sys.argv[2]; sent=sys.argv[3:]
d=json.load(open(f'{cd}/de.json',encoding='utf8'))
out=[f"\n\n## {d['lesson']} (Gemini web, chat {chat})\n"]
for s in sent:
    p=open(f"{cd}/gemini/{s}_prompt.txt",encoding='utf8').read()
    g=json.load(open(f"{cd}/gemini/{s}_gemini.json",encoding='utf8'))
    ch=[f"câu {x['n']}: {x['check']}" for x in g if x.get('check')]
    out.append(f"### Prompt {s}\n\n```\n{p}\n```\n\nKết quả: {len(g)} câu; lưu `promt/app/OT10/{cd}/gemini/{s}_gemini.json`."+("\nGemini lưu ý:\n"+"\n".join("- "+c for c in ch) if ch else "")+"\n")
nt=d.get('item_notes',{})
if nt: out.append("Xử lý: "+"; ".join(f"{k} câu {n}: {v}" for k,m in nt.items() for n,v in m.items())+"\n")
open('E:/eng/OnThi10Prompt.md','a',encoding='utf8').write("\n".join(out))
print('logged',cd,sent)
