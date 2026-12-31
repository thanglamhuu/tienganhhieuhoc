#!/usr/bin/env bash
# Một vòng "xong đề nào đăng đề đó" cho OT10T (chạy sau khi bấm GR EXPORT trên tab Gemini).
#  1) lưu kết quả Gemini, áp dụng vào từng đề (gem2 apply nằm trong grsave)
#  2) áp dụng từ vựng (#v) và kết quả rà CEFR (#c); tạo job #c cho đề vừa có vocab -> _gem/b_cefr_round.json
#  3) cycle: đề nào đủ và sạch thì build, đóng gói những đề chưa đăng -> _gem/pk_round_*.json (+ _gem/pkcd_round_ot10.json cho CD)
set -e
cd "$(dirname "$0")/../../OT10T"
T="Ôn thi vào 10 (đại trà) – Luyện đề"
D="Đề thi tuyển sinh vào 10 các tỉnh 2026–2027 và hơn 180 đề luyện môn Tiếng Anh (đại trà). Mỗi bài là trọn một đề: làm như thi thật, bấm Nộp bài để xem điểm thang 10, câu sai và giải thích từng câu. Đầu mỗi đề có từ vựng, cụm từ B1+."
CL=$(powershell -NoProfile -Command "(Get-Clipboard -Raw).Length")
if [ "${CL:-0}" -lt 100000 ] 2>/dev/null; then echo "clipboard chỉ có $CL ký tự: chưa bấm GR EXPORT, giữ nguyên res_all.json"; exit 1; fi
powershell -NoProfile -File ../OT10/tool/grsave.ps1 | grep -E "^saved" || { echo "grsave lỗi"; exit 1; }
DIRS=$(ls -d [A-Z][A-Z][0-9][0-9] [A-Z][A-Z][0-9][0-9][0-9] 2>/dev/null)
python -X utf8 ../OT10/tool/vocab.py apply _gem/res_all.json $DIRS
python -X utf8 ../OT10/tool/vocab.py capply _gem/res_all.json $DIRS
python -X utf8 ../OT10/tool/vocab.py cjobs _gem/b_cefr_round.json $DIRS
python -X utf8 ../OT10/tool/cycle.py . > _gem/cycle_out.txt; cat _gem/cycle_out.txt
READY=$(grep '^ready:' _gem/cycle_out.txt | sed 's/ready: *//')
PUB=$(python -X utf8 -c "import json,os;print(','.join(json.load(open('_gem/published.json',encoding='utf8'))) if os.path.exists('_gem/published.json') else '')")
NEW=$(python -X utf8 -c "
r=[x for x in '$READY'.split(',') if x and x!='-']; p=set('$PUB'.split(','))
print(','.join(x for x in r if x not in p))")
EX=$(echo "$NEW" | tr ',' '\n' | grep -v '^CD' | grep -v '^HD' | paste -sd, || true)
CD=$(echo "$NEW" | tr ',' '\n' | grep '^CD' | paste -sd, || true)
rm -f _gem/pk_round_*.json _gem/pkcd_round_*.json
for d in ${NEW//,/ }; do [[ $d == HD* ]] && continue; python -X utf8 ../OT10/tool/build.py $d >/dev/null 2>&1 || echo "BUILDFAIL $d"; done
[ -n "$EX" ] && python -X utf8 ../OT10/tool/pack.py . KH261231133000 "$T" "$D" _gem/pk_round 0.6 "$EX"
[ -n "$CD" ] && python -X utf8 ../OT10/tool/pack.py . X X X _gem/pkcd_round 8 "$CD" && python -X utf8 ../OT10/tool/retarget.py _gem/pkcd_round_1.json _gem/pkcd_round_ot10.json KH261229191515 38 "HN - "
echo "NEW_EXAM=$EX"
echo "NEW_CD=$CD"
