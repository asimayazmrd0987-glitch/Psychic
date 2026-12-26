from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(viewport={'width':360,'height':800})
 p.set_default_timeout(3000)
 p.route('https://psychic.invalid/**', lambda r:r.fulfill(path='dist/index.html',content_type='text/html'))
 p.goto('https://psychic.invalid/')
 p.get_by_label('Mute sound').click()
 p.get_by_text('Stages',exact=True).click()
 p.get_by_text('The red umbrella').click()
 for j,k in enumerate([2,1,0,2,0,1,1,2,0,1,2,1,0,2,0,1,1,2,0,1,2,0,1,2]):
  for n in [2,3]:p.get_by_text(f'Reveal clue {n} of 3').click()
  p.locator('.choices button').nth(k).click()
  assert p.locator('.result').count(),j
  assert p.evaluate('document.body.scrollWidth<=innerWidth+1')
  p.get_by_text('Next stage' if j!=23 else 'Stage list',exact=True).click()
 print(p.locator('progress').get_attribute('value'))
 p.reload()
 p.get_by_text('Stages',exact=True).click()
 assert p.locator('progress').get_attribute('value')=='24'
