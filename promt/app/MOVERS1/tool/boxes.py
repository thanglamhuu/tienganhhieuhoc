# do khung tranh tren tung trang -> boxes.json + anh danh so
import cv2,sys,glob,json,os
from concurrent.futures import ThreadPoolExecutor
S=sys.argv[1]
def f(p):
    im=cv2.imread(p); h,w=im.shape[:2]
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY); hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
    m=((g<205)|(hsv[...,1]>45)).astype('uint8')*255
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_RECT,(5,5)))
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
    B=[cv2.boundingRect(c) for c in cs]
    B=[b for b in B if b[2]>90 and b[3]>80 and b[1]>60 and b[1]+b[3]<h-20]
    B.sort(key=lambda b:(round(b[1]/60),b[0]))
    o=im.copy()
    for i,(x,y,a,b) in enumerate(B):
        cv2.rectangle(o,(x,y),(x+a,y+b),(0,0,255),3); cv2.putText(o,str(i),(x+6,y+38),0,1.3,(0,0,255),4)
    n=os.path.basename(p)[:3]; cv2.imwrite(f'{S}/ov/{n}.jpg',o)
    return n,B
with ThreadPoolExecutor(6) as ex: R=dict(ex.map(f,sorted(glob.glob(S+'/sb/*.jpg'))[2:]))
json.dump(R,open(S+'/boxes.json','w'))
print({k:len(v) for k,v in R.items()})
