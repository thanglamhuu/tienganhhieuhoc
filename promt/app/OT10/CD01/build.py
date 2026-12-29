import json,csv,re,sys
sys.stdout.reconfigure(encoding='utf8')
de=json.load(open('de.json',encoding='utf8'))
L="ABCD"
fixhint={"A1":{
 3:"Nhớ: sau các âm /s/, /z/, /ʃ/, /tʃ/, /ʒ/, /dʒ/ thì -es đọc là /ɪz/; sau nguyên âm thì đọc /z/.",
 8:"Nhớ mẹo \"sáu sung sướng chạy xe SH rồi\": từ tận cùng bằng s, ce, ge, ss, ch, x, sh thì -s/-es đọc /ɪz/.",
 11:"Xác định âm cuối của từ gốc là vô thanh (đọc /s/) hay hữu thanh (đọc /z/).",
 12:"Từ nào tận cùng bằng âm xuýt (s, ss, ch, sh, x, ge, ce) thì -es đọc /ɪz/.",
 14:"Nhớ hai nhóm: âm xuýt → /ɪz/, âm vô thanh /p, t, k, f, θ/ → /s/.",
 17:"Âm cuối vô thanh /p, t, k, f, θ/ → /s/; âm cuối hữu thanh → /z/.",
 18:"Âm cuối vô thanh /p, t, k, f, θ/ → /s/; âm cuối hữu thanh → /z/.",
 20:"Âm cuối vô thanh /p, t, k, f, θ/ → /s/; nguyên âm và âm hữu thanh → /z/."}}
notes={("A1",7):"⚠️ Sách in đáp án B, nhưng chỉ có \"sees\" đọc /z/ nên đáp án đúng là C.\n",
 ("A2",4):"⚠️ Câu này đề sách chưa chặt: produced, checked đọc /t/; arranged, supplied đọc /d/ (hai cặp). Đáp án theo sách là D.\n",
 ("A2",8):"⚠️ Câu này đề sách chưa chặt: watched, parked đọc /t/; broadened, encouraged đọc /d/ (hai cặp). Đáp án theo sách là C.\n",
 ("B2",17):"⚠️ Câu này đề sách chưa chặt: advantage, apartment nhấn âm 2; musical, politics nhấn âm 1 (hai cặp). Đáp án theo sách là B.\n"}
qtext={"pron":"Chọn từ có phần gạch chân phát âm khác các từ còn lại.","stress":"Chọn từ có trọng âm khác các từ còn lại."}
def u(w): return re.sub(r"\[([^\]]+)\]",r"<u>\1</u>",w)
man=[]
for e in de['exercises']:
  g={x['n']:x for x in json.load(open(f"gemini/{e['id']}_gemini.json",encoding='utf8'))}
  ov=de['overrides'].get(e['id'],{})
  ans=[ov.get(str(i+1),a) for i,a in enumerate(e['answers'].split())]
  fn=f"{e['id']}_trac_nghiem.csv"
  with open(fn,'w',encoding='utf8',newline='') as f:
    w=csv.writer(f,quoting=csv.QUOTE_ALL,lineterminator='\n')
    w.writerow(["question","correct","choiceA","choiceB","choiceC","choiceD","explanation","hint","translation"])
    for i,(it,a) in enumerate(zip(e['items'],ans),1):
      x=g[i]; assert x['answer']==a,(e['id'],i)
      ch=[u(t) for t in it]
      hint=fixhint.get(e['id'],{}).get(i,x['hint'])
      expl=notes.get((e['id'],i),"")+"Giải thích: "+x['explain']
      tr="Nghĩa các từ:\n"+re.sub(r";\s*(?=[B-D]\. )","\n",x['vi'])
      w.writerow(["",ch[L.index(a)],*ch,expl,hint,tr])
  man.append({"file":fn,"card":"imported","title":e['title'],"count":len(e['items'])})
json.dump({"lesson":{"title":de['title'],"accessType":"inbox","description":"Phát âm đuôi -s/-es, -ed, nguyên âm, phụ âm và trọng âm"},"theory":"ly_thuyet.md","exercises":man,"notes":de['notes']},open('manifest.json','w',encoding='utf8'),ensure_ascii=False,indent=2)
print(man)
