from playwright.sync_api import sync_playwright
import subprocess,json,sys
from pathlib import Path
spec=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',"""import {cases,claims} from './cases.ts'; console.log(JSON.stringify([0,1,2,3].map(i=>({...cases[Math.min(2,i)],questions:claims(i)}))))"""]))
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 errors=[]
 for width in ([360] if sys.argv[1:] else [1280,360]):
  pg=b.new_page(viewport={'width':width,'height':810},reduced_motion='reduce')
  pg.on('pageerror',lambda e: (print(e),errors.append(str(e))))
  pg.set_default_timeout(12000)
  pg.route('https://psychic.invalid/**', lambda r:r.fulfill(path='dist/index.html',content_type='text/html'))
  pg.goto('https://psychic.invalid/')
  if width==360: pg.context.set_offline(True)
  def click(sel):pg.locator(sel).first.click()
  def btn(s):pg.get_by_role("button",name=s,exact=True).first.click()
  def text(s):pg.get_by_text(s,exact=True).first.click()
  def check():
   assert pg.evaluate('document.body.scrollWidth<=innerWidth+1')
  def save():return pg.evaluate("JSON.parse(localStorage.getItem('psychic.1'))")
  btn('Mute sound')
  for i in ([0,1,2,3] if width>500 else [0,1,2]):
   c=spec[i]
   print('starting',i,width,flush=True)
   check()
   if i<3:
    pg.locator('.case').nth(i).click()
    click('dialog .primary')
   else:
    btn('Challenges');text('Impossible Cases')
   def record(label,action):
    btn('Inspect '+label)
    btn(action)
    btn('Record evidence')
   for id,label,action,fact,*extra in c['items']:
    if extra and extra[0] in ['talk','link']:continue
    record(label,action)
   btn('Interviews')
   check()
   for n in (range(len(c['people'])) if width>500 else ([4,3,0,2,1] if i==1 else reversed(range(len(c["people"]))))):
    pg.locator('.list .line').nth(n).click()
    if n==0:
     click('.choices button:last-child');click('.choices button')
    if width>500:
     btn('Walk me through your evening.')
     btn(c['people'][n][5])
     btn('Tell me more about that.')
    else:
     pg.get_by_label('Select evidence').select_option(c['people'][n][7]);btn('Challenge')
   btn('Mind Palace')
   check()
   for j,id in enumerate(c['links'][0].split()):
    pg.get_by_label('Source '+str(j+1)).select_option(id)
   btn('Test link')
   pg.locator('textarea').fill('Maybe the other person?')
   if i==1:
    btn('Scene');record('Desk dictation','Request the recording')
   btn('Deduction')
   check()
   assert len(save()['runs'][str(i)]['found'])==len(c['items'])
   btn('File final report')
   assert save()['runs'][str(i)]['fails']==1
   for j,(q,opts,correct,proof,helptext) in enumerate(c['questions']):
    if j!=0 and not(i==1 and j==1):click('#q%d .bare'%j)
    box=pg.locator('#q%d'%j)
    box.get_by_text(opts.split('/')[correct],exact=True).click()
    for id in proof.split('|')[0 if width==1280 else -1].split():
     name=next(x[1] for x in c['items'] if x[0]==id)
     box.get_by_role('button',name=name,exact=True).click()
    if j==0 and i==1:btn('Dispatch team')
    if j==2:
     pg.context.set_offline(False);pg.reload()
     if width==360: pg.context.set_offline(True)
     btn('Continue investigation')
     assert save()['runs'][str(i)]['notes']=='Maybe the other person?'
   btn('Check draft');btn('File final report')
   assert save()['runs'][str(i)]['done'],save()['runs'][str(i)]
   check()
   btn('Skip');btn('Close')
   click('.brand')
   print('cleared',i,width,flush=True)
  btn('Challenges');text('The Mirror');text('Selected a matching letter afterward');btn('Back to challenges')
  text('Quick Cases')
  for n in [1,2,0]:
   for j in range(4):text('Inspect record '+str(j+1))
   pg.locator('.choices button').nth(n).click()
   btn('Next challenge' if n else 'Back to challenges')
  text('Mind Gym');btn('Cover scene')
  for j,n in enumerate([2,0,1,2,1,0,2,1,1,1]):
   pg.locator('.choices button').nth(n).click()
   btn('Next challenge' if j!=9 else 'Back to challenges')
  text('Interrogation Room')
  for n in [1,2]:
   click('.choices button');pg.locator('.choices button').nth(n).click()
   btn('Next challenge' if n==1 else 'Back to challenges')
  text('Daily Mystery')
  today=pg.locator('.report small').inner_text()[:10]
  order=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',"""import {daily} from './extra.ts';console.log(JSON.stringify(daily('%s').order))"""%today]))
  for j,x in enumerate(order):pg.locator('select').nth(j).select_option(x)
  btn('Check order');btn('Back to challenges')
  print('challenges cleared',width)
  pg.close()
 assert not errors,errors
