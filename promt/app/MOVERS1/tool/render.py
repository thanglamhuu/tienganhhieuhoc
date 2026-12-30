import pymupdf as fitz,sys
from PIL import Image,ImageDraw
S=sys.argv[1]; B='E:/eng/KhoDe/SKILL BUILDER MOVERS 1/'
for tag,f in (('sb','Skills Builder Movers 1 (2018) SB.pdf'),('tb','Skills Builder Movers 1 (2018) TB.pdf')):
    d=fitz.open(B+f)
    im0=d[5].get_images()[0]; print(tag,im0[2:4])
    for i,p in enumerate(d):
        z=1650/p.rect.height
        p.get_pixmap(matrix=fitz.Matrix(z,z)).save(f'{S}/{tag}/{i+1:03}.jpg')
import glob
fs=sorted(glob.glob(S+'/sb/*.jpg'))
for k in range(0,len(fs),12):
    W=Image.new('RGB',(6*330,2*470),'white')
    for j,f in enumerate(fs[k:k+12]):
        im=Image.open(f).convert('RGB'); im.thumbnail((326,466)); W.paste(im,((j%6)*330,(j//6)*470)); ImageDraw.Draw(W).text(((j%6)*330+4,(j//6)*470+4),str(k+j+1),fill='red')
    W.save(f'{S}/sheets/sb{k//12:02}.jpg',quality=85)
