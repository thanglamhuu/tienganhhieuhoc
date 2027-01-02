from PIL import Image, ImageDraw, ImageFont
W,H=1200,560
F='C:/Windows/Fonts/'
def font(n,s): return ImageFont.truetype(F+n,s)
def grad(c1,c2):
    im=Image.new('RGB',(W,H)); d=ImageDraw.Draw(im)
    for x in range(W):
        t=x/W; d.line([(x,0),(x,H)],fill=tuple(int(c1[i]+(c2[i]-c1[i])*t) for i in range(3)))
    return im
def card(out,c1,c2,acc,tag,title,sub,chips,big):
    im=grad(c1,c2).convert('RGBA')
    ov=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(ov)
    d.ellipse((780,-160,1360,420),fill=acc+(40,)); d.ellipse((900,300,1300,700),fill=(255,255,255,18))
    px,py=830,95
    d.rounded_rectangle((px+18,py+18,px+318,py+408),24,fill=(0,0,0,70))
    d.rounded_rectangle((px,py,px+300,py+390),24,fill=(255,255,255,245))
    d.rounded_rectangle((px,py,px+300,py+70),24,fill=acc+(255,)); d.rectangle((px,py+40,px+300,py+70),fill=acc+(255,))
    d.text((px+150,py+35),big,font=font('arialbd.ttf',36),fill=(255,255,255),anchor='mm')
    for k in range(6):
        y=py+105+k*45
        d.ellipse((px+28,y-11,px+50,y+11),outline=acc+(255,),width=4)
        if k in (1,3): d.ellipse((px+33,y-6,px+45,y+6),fill=acc+(255,))
        d.rounded_rectangle((px+66,y-7,px+66+[200,170,190,150,205,120][k],y+7),7,fill=(205,213,225,255))
    im=Image.alpha_composite(im,ov); d=ImageDraw.Draw(im)
    f=font('arialbd.ttf',26); w=d.textlength(tag,font=f)
    d.rounded_rectangle((60,60,60+w+40,108),24,fill=acc+(255,)); d.text((80,84),tag,font=f,fill=(255,255,255),anchor='lm')
    y=135
    for line,s in title:
        d.text((60,y),line,font=font('arialbd.ttf',s),fill=(255,255,255)); y+=s+14
    d.text((62,y+6),sub,font=font('segoeui.ttf',30),fill=(225,240,235)); y+=66
    x=60
    for c in chips:
        f=font('segoeuib.ttf',25); w=d.textlength(c,font=f)
        if x+w+36>800: x=60; y+=60
        d.rounded_rectangle((x,y,x+w+36,y+46),23,outline=(255,255,255),width=2)
        d.text((x+18,y+23),c,font=f,fill=(255,255,255),anchor='lm'); x+=w+50
    d.text((W-40,H-28),'tienganhhieuhoc.com',font=font('segoeui.ttf',24),fill=(255,255,255),anchor='rm')
    im.convert('RGB').save(out,quality=90)
o='E:/eng/srcEng/public/img/thumb/'
card(o+'ot10_luyen_de.jpg',(6,78,59),(13,148,136),(245,158,11),'ĐẠI TRÀ · LUYỆN ĐỀ',[('Ôn thi vào 10',80),('Luyện đề Tiếng Anh',58)],'Làm như thi thật · chấm thang 10 · giải thích từng câu',['Đề các tỉnh 2021–2027','Bộ đề luyện','Theo dạng bài'],'ĐỀ THI')
card(o+'ot10_chuyen_de.jpg',(30,27,75),(79,70,229),(236,72,153),'30 CHUYÊN ĐỀ',[('Ôn thi vào 10',80),('Tiếng Anh theo chuyên đề',52)],'Lý thuyết dễ hiểu · bài tập có gợi ý và giải thích',['Ngữ âm','Ngữ pháp','Từ vựng','Đọc hiểu','Viết lại câu'],'CHUYÊN ĐỀ')
card(o+'ot10_truong_chuyen.jpg',(76,5,25),(190,18,60),(234,179,8),'TRƯỜNG CHUYÊN',[('Ôn thi vào 10',80),('Tiếng Anh Trường Chuyên',52)],'Đề các tỉnh · chấm thang 10 · giải thích từng câu',['Tiếng Anh chung','Tiếng Anh chuyên','Đề chính thức'],'ĐỀ CHUYÊN')
print('ok')
