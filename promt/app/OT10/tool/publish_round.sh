#!/bin/bash
# Sau khi đã nhập các gói _gem/pk_round_*.json lên web: kiểm tra từng đề trên web, đúng thì đánh dấu đã đăng.
# Dùng: bash ../OT10/tool/publish_round.sh DT21,DT23,...   (chạy trong OT10T)
cd "$(dirname "$0")/../../OT10T" || exit 1
bad=""
for id in ${1//,/ }; do
  L=$(grep "^$id " lesson_ids.txt | cut -d' ' -f2)
  r=$(node ../OT10/tool/verify_live.cjs "$id" "$L" KH261231133000 2>&1 | tail -1)
  if echo "$r" | grep -q "errors \[\]"; then python -X utf8 ../OT10/tool/cycle.py . mark "$id" >/dev/null; else bad="$bad $id"; echo "$id $r"; fi
done
echo "LỖI:${bad:- không}"
python -X utf8 -c "import json;print('đã đăng', len(json.load(open('_gem/published.json',encoding='utf8'))))"
