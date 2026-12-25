from playwright.sync_api import sync_playwright
from pathlib import Path
import json,tempfile
with sync_playwright() as pw, tempfile.TemporaryDirectory() as folder:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=browser.new_page(viewport={'width':390,'height':844})
 p.set_default_timeout(3000)
 p.goto('http://localhost:3000')
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def press(x):p.get_by_role('button',name=x,exact=True).first.click()
 press('Start investigation')
 press('Inspect Cracked watch')
 press('Turn it over')
 press('Record evidence')
 assert p.evaluate('document.body.scrollWidth<=innerWidth')
 assert p.evaluate("performance.getEntriesByType('resource').every(x=>!x.name.includes('http')||x.name.includes('favicon'))")
 press('Settings')
 p.get_by_label("Reduce motion").check()
 p.get_by_label("High contrast").check()
 with p.expect_download() as dl:press('Export save')
 path=Path(folder)/'export.json';dl.value.save_as(path)
 d=json.loads(path.read_text())
 assert d['runs']['0']['found']==['A1']
 p.on('dialog',lambda d:d.accept())
 press('Reset')
 assert not p.get_by_text('Continue investigation').count()
 press('Settings')
 p.locator('input[type=file]').set_input_files(str(path))
 press('Continue investigation')
 assert p.get_by_text('Easy · 1/10 clues').is_visible()
 press('Evidence')
 press('Interviews')
 p.keyboard.press('Tab')
 press('Mind Palace')
 p.get_by_label('Field notes').fill('remember the ledger')
 p.reload()
 press('Continue investigation')
 assert p.get_by_label('Field notes').input_value()=='remember the ledger'
 assert not errors,errors
 print('Settings, download, reset, import, local notes passed')
