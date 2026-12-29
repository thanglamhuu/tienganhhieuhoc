# ocr.py img... : Windows OCR, rows grouped by y
import sys,subprocess
for img in sys.argv[1:]:
    o=subprocess.run(['powershell','-NoProfile','-File',r'E:\eng\srcEng\promt\app\OT10\tool\ocr.ps1',img],capture_output=True).stdout.decode('utf8','replace')
    R=sorted((int(y),int(x),t) for y,x,t in (l.split('\t',2) for l in o.splitlines() if l.count('\t')>=2))
    rows=[]
    for y,x,t in R:
        if rows and abs(y-rows[-1][0])<14: rows[-1][1].append((x,t))
        else: rows.append([y,[(x,t)]])
    print(f'=== {img}')
    for y,c in rows: print('   '.join(t for x,t in sorted(c)))
