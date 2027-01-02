# usage: bash _gem/mk.sh TAG ID...
T=$1; shift
python -X utf8 ../OT10/tool/gem2.py jobs _gem/b_${T}_g.json "$@" | tail -1
python -X utf8 ../OT10/tool/vocab.py jobs _gem/b_${T}_v.json "$@" | tail -1
python -I -X utf8 -c "
import json;a=json.load(open('_gem/b_${T}_g.json',encoding='utf8'));b=json.load(open('_gem/b_${T}_v.json',encoding='utf8'));a['jobs']+=b['jobs'];a['reset']=False;json.dump(a,open('_gem/b_${T}.json','w',encoding='utf8'),ensure_ascii=False);print(len(a['jobs']),'jobs')"
