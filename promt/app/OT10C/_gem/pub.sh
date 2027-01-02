# usage: bash _gem/pub.sh TAG ID...  -> build + pack _gem/pk_TAG_1.json (thumbnail kept), check leaks
T=$1; shift
for id in "$@"; do python -X utf8 ../OT10/tool/build.py $id >/dev/null || { echo BUILD FAIL $id; exit 1; }; grep -q "^$id " lesson_ids.txt || echo "$id BH2701020000${id#CH}" >> lesson_ids.txt; done
IFS='|' read TT DD < _gem/course_td.txt; rm -f _gem/pk_${T}_*.json
python -X utf8 ../OT10/tool/pack.py . KH270102000000 "$TT" "$DD" _gem/pk_$T 0.6 "$(IFS=,; echo "$*")" | tail -1
python -I -X utf8 -c "
import json,glob,re
for f in sorted(glob.glob('_gem/pk_${T}_*.json')):
  p=json.load(open(f,encoding='utf8'));p['course']['thumbnail']='/img/thumb/ot10_truong_chuyen.jpg';json.dump(p,open(f,'w',encoding='utf8'),ensure_ascii=False)
  t=json.dumps(p,ensure_ascii=False).lower()
  print(f,[(l['id'],l['title'][:40]) for l in p['lessons']],[w for w in ['vietjack','tuyensinh','thuvienhoclieu','tham khảo','springboard','tailieudieuky','nhà xuân','mentor','cambridge','ielts'] if w in t])"
