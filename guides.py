from pathlib import Path
import json,subprocess,os
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader
from reportlab.lib.utils import simpleSplit
from PIL import Image,ImageOps
from pypdf import PdfReader
out=Path('../output/pdf')
out.mkdir(parents=True,exist_ok=True)
faces='/usr/share/fonts/truetype/dejavu/'
for name,file in [('Text','DejaVuSans'),('Bold','DejaVuSans-Bold'),('Title','DejaVuSerif'),('Mono','DejaVuSansMono')]:
 pdfmetrics.registerFont(TTFont(name,faces+file+'.ttf'))
data=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e','import {manual,owner} from "./manual.ts";console.log(JSON.stringify([manual,owner]))']))
for name,pages in zip(['Player','Owner'],data):
 file=out/('Psychic-'+name+'-Guide.pdf')
 c=canvas.Canvas(str(file),pagesize=(612,792))
 c.setTitle('Psychic | '+name+' Guide')
 def fill(color):c.setFillColor(HexColor(color))
 def rect(x,y,w,h,color):fill(color);c.rect(x,792-y-h,w,h,stroke=0,fill=1)
 def line(x,y,text,font='Text',size=11,color='#233540'):
  fill(color);c.setFont(font,size);c.drawString(x,792-y,text)
 def paragraph(x,y,text,w,font='Text',size=11,leading=16,color='#233540'):
  for t in simpleSplit(text,font,size,w):
   line(x,y,t,font,size,color)
   y+=leading
  return y
 for j,(title,intro,pic,blocks,tip) in enumerate(pages):
  rect(0,0,612,792,'#fcfaf5');rect(0,0,612,123,'#0c181e')
  im=Image.open('assets/'+pic+'.webp').convert('RGB')
  crop=ImageOps.fit(im,(502,246),centering=(.75,.4))
  c.drawImage(ImageReader(crop),361,669,width=251,height=123)
  rect(358,0,3,123,'#c4a364')
  line(40,35,'G R E Y H A V E N     /     '+('DETECTIVE' if name=='Player' else 'OPERATIONS'),'Mono',9,'#e6c381')
  line(38,80,'P S Y C H I C','Title',36,'#fbf6e6')
  line(40,105,name.upper()+' GUIDE     /     '+('SPOILER FREE' if name=='Player' else 'LOCAL AI EDITION'),'Mono',10,'#e3e4e2')
  size=23
  while pdfmetrics.stringWidth(title,'Title',size)>525:size-=1
  line(40,163,title,'Title',size,'#11252d')
  start=paragraph(41,187,intro,525,'Text',11,15,'#475e65')+15
  for font in [11,10.7,10.4,10.1,9.8]:
   sizes=[len(simpleSplit(body,'Text',font,487)) for h,body in blocks]
   total=sum(sizes)*font*1.42+4*22
   if total+start+45<=644:break
  y=start
  for n,(head,body) in enumerate(blocks):
   line(42,y,'%02d'%(n+1),'Mono',11,'#966820')
   line(78,y,head[5:] if head[:2].isdigit() else head,'Bold',12,'#11272d')
   y+=19
   if head=='Commands':
    y=paragraph(78,y,body,487,'Mono',font,font*1.42)
   else:y=paragraph(78,y,body,487,'Text',font,font*1.42)
   y+=max(12,min(24,(642-total-start)/3))
  assert y-22<658,(title,y)
  rect(40,659,532,77,'#e5eeeb');rect(40,659,3,77,'#39746e')
  end=paragraph(57,680,tip,498,'Text',10.4,14,'#1d4040')
  assert end<=748,(title,end)
  line(40,766,'PSYCHIC    /    '+name.upper()+' GUIDE','Mono',9,'#5a6e72')
  line(526,766,'%02d / %02d'%(j+1,len(pages)),'Mono',9,'#5a6e72')
  c.showPage()
 c.save()
 pdf=PdfReader(file)
 assert len(pdf.pages)==len(pages)
 for pg,content in zip(pdf.pages,pages):assert content[0] in pg.extract_text()
 print(file,len(pages))

