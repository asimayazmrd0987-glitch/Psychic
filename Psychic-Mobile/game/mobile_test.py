from playwright.sync_api import sync_playwright
from zipfile import ZipFile
from pathlib import Path
import sys
html=Path('dist/index.html').read_bytes()
if len(sys.argv)>1:
 with ZipFile(sys.argv[1]) as apk:
  assert apk.read('assets/index.html')==html
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(is_mobile=True,has_touch=True,viewport={'width':360,'height':780},reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.set_default_timeout(40000)
 p.route('https://psychic.invalid/**',lambda r:r.fulfill(body=html,content_type='text/html'))
 p.goto('https://psychic.invalid/index.html')
 p.get_by_label("Mute sound").tap()
 def tap(sel):p.locator(sel).first.tap()
 def move(square):tap('[data-square="'+str(square)+'"]')
 def ctrl(n):p.get_by_role('button',name=n,exact=True).tap()
 def saved():return p.evaluate("JSON.parse(localStorage.getItem('psychic.1')).trail")
 tap('.pursuitCard')
 move(8)
 assert saved()['cursor']==0
 move(17)
 ctrl('Undo')
 ctrl('Redo')
 assert saved()['cursor']==1
 p.reload()
 tap('.pursuitCard')
 assert p.locator('.knight').get_attribute('data-square')=='17'
 ctrl('Restart')
 for i in range(36):
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if i==24:p.set_viewport_size({'width':320,'height':568})
  for n in range(12):
   if p.locator('.victory').count():break
   p.locator('.moves button').nth(2).evaluate('b=>b.click()')
   p.locator('.hinted').evaluate('b=>b.click()')
  assert 'Perfect' in p.locator('.victory').inner_text()
  if i==0:
   ctrl('Undo')
   ctrl('Redo')
  tap('.victory button')
  if i%12==11:print('Completed',i+1,flush=True)
 assert len(saved()['best'])==36
 assert p.locator('.levels svg').count()==36
 p.reload()
 assert '36 / 36' in p.locator('.pursuitCard').inner_text()
 ctrl('Start investigation')
 ctrl('Interviews')
 p.get_by_label("Ask a question").fill("Where were you before the toast?")
 ctrl('Ask')
 p.locator('.spoken').first.wait_for()
 print('Offline reply',p.locator('.spoken').first.inner_text()[:100])
 assert not errors,errors
