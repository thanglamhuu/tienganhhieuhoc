# usage: bash _gem/rv.sh ID...  (after grsave) apply vocab, cjobs, cycle, list issues
for id in "$@"; do python -X utf8 ../OT10/tool/vocab.py apply _gem/res_all.json $id | tail -1; done
python -X utf8 ../OT10/tool/vocab.py cjobs _gem/b_cj.json "$@"
python -X utf8 ../OT10/tool/cycle.py . > _gem/cycle_out.txt; grep -E "^ready|^review|^waiting" _gem/cycle_out.txt
for id in "$@"; do python -I -X utf8 -c "
import json,sys
id='$id'
for f in ['_mismatch.json','_missing.json','_doubt.json','_checks.json']:
  m=json.load(open(id+'/gemini/'+f,encoding='utf8'))
  for k,v in (m.items() if isinstance(m,dict) else enumerate(m)):
    if f=='_mismatch.json': print(id,'MIS',k,'key',v['key'],'gem',v['gemini'],'|',v['q'][:230].replace(chr(10),' '),'|',v['opts'])
    else: print(id,f[1:4],k,str(v)[:260].replace(chr(10),' '))"; done
