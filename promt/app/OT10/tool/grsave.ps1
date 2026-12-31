param([string]$Root = 'E:\eng\srcEng\promt\app\OT10T')
# Lưu clipboard (kết quả GR EXPORT) vào _gem\res_all.json rồi apply cho mọi bài đã có đủ kết quả
Start-Sleep -Milliseconds 800
$t = Get-Clipboard -Raw
$out = Join-Path $Root '_gem\res_all.json'
[IO.File]::WriteAllText($out, $t, (New-Object Text.UTF8Encoding $false))
Set-Location $Root
$dirs = python -X utf8 -c "import json,sys;r=json.load(open(sys.argv[1],encoding='utf-8-sig'));import os;print(' '.join(sorted(d for d in {k.split('#')[0] for k in r} if os.path.exists(d+'/de.json'))))" $out
"saved $($t.Length) chars; lessons: $dirs"
python -X utf8 ..\OT10\tool\gem2.py apply $out $dirs.Split(' ')
