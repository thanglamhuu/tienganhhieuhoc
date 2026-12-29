import json,sys
# python split.py CDxx BT2+BT3 : tách gemini/BT2+BT3_gemini.json thành từng file
cd,eid=sys.argv[1],sys.argv[2]
d=json.load(open(f"{cd}/gemini/{eid}_gemini.json",encoding="utf8"))
for i in eid.split("+"):
    part=[dict(x,n=int(str(x["n"]).split(".")[1])) for x in d if str(x["n"]).startswith(i+".")]
    json.dump(part,open(f"{cd}/gemini/{i}_gemini.json","w",encoding="utf8"),ensure_ascii=False,indent=1); print(i,len(part))
