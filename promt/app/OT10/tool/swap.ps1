param([string]$SaveTo, [string]$NextPrompt)
# Lưu clipboard (JSON Gemini vừa copy) vào $SaveTo, kiểm tra JSON, rồi nạp prompt kế tiếp vào clipboard
Start-Sleep -Milliseconds 700
if ($SaveTo) {
  $t = Get-Clipboard -Raw
  [IO.File]::WriteAllText($SaveTo, $t, (New-Object Text.UTF8Encoding $false))
  python -X utf8 -c "import json,sys;d=json.load(open(sys.argv[1],encoding='utf8'));print(sys.argv[1][-20:],len(d),'items; check:',[(x['n'],x['check']) for x in d if x.get('check')])" $SaveTo
}
if ($NextPrompt) { Set-Clipboard -Value ([IO.File]::ReadAllText($NextPrompt, [Text.Encoding]::UTF8)); "next prompt loaded" }
