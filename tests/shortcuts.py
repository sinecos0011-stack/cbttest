from playwright.sync_api import sync_playwright, expect
import os, json
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
srv=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory='.'))
Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{srv.server_port}/' 
PACK={'meta':{'title':'Due review test','id':'reviewtest'},'questions':[
 {'id':1,'type':'mcq','subject':'Physics','question':'Which is the SI unit of energy?','options':['Joule','Watt'],'answer':1},
 {'id':2,'type':'mcq','subject':'Physics','question':'Which is the SI unit of power?','options':['Volt','Watt'],'answer':2},
 {'id':3,'type':'mcq','subject':'Physics','question':'Which is the SI unit of force?','options':['Newton','Watt'],'answer':1},
 {'id':4,'type':'numerical','subject':'Physics','question':'Find 2+2.','answer':4},
 {'id':5,'type':'mcq','subject':'Physics','question':'Which is the SI unit of charge?','options':['Joule','Coulomb'],'answer':2},
 {'id':6,'type':'mcq','subject':'Physics','question':'Which unit measures length?','options':['Meter','Watt'],'answer':1}]}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 for width in (360,1280):
  c=b.new_context(viewport={'width':width,'height':850})
  p=c.new_page();p.set_default_timeout(6500);err=[]
  p.on('pageerror',lambda e:err.append(str(e)))
  p.goto(url)
  p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
  p.click('#btn-study-add-pack');p.fill('#study-json-paste',json.dumps(PACK));p.click('#btn-study-load-pasted')
  expect(p.locator('[data-open-pack]')).to_be_visible()
  p.click('[data-open-pack]')
  key=p.keyboard.press
  p.click('#sr-key-edit')
  assert p.evaluate('document.querySelector("#sr-key-editor").scrollWidth<=innerWidth')
  expect(p.locator('#sr-key-fields select')).to_have_count(19)
  p.select_option('#binding-next','p')
  expect(p.locator('#sr-key-save')).to_be_disabled()
  expect(p.locator('#sr-key-error')).to_contain_text('Previous')
  for action,value in [('next','x'),('check',' '),('toggle','t'),('opt1','a'),('opt2','d'),('star','v'),('help','z')]:
   p.select_option('#binding-'+action,value)
  p.click('#sr-key-save')
  key('k');expect(p.locator('#sr-key-toggle')).to_have_attribute('aria-pressed','false')
  key('t');key('z')
  expect(p.locator('#sr-help-list')).to_be_visible()
  key('z');key('1');expect(p.locator('.sr-key-picked')).to_have_count(0)
  key('a');key('Enter')
  assert p.evaluate('!srChecked[0]')
  key('Space');expect(p.locator('#sr-check-feedback')).to_contain_text('Correct!')
  key('n');assert p.evaluate('srIndex===0')
  key('x');key('d');key('Space')
  assert p.evaluate('srChecked[1]==="CORRECT"')
  key('x');key('x');key('4');key('Space')
  assert p.evaluate('srChecked[3]==="CORRECT"')
  p.reload();p.click('[data-open-pack]')
  p.click('#sr-key-edit')
  expect(p.locator('#binding-next')).to_have_value('x')
  p.click('#sr-key-reset');key('Escape')
  p.click('#sr-key-edit')
  expect(p.locator('#binding-next')).to_have_value('x')
  p.click('#sr-key-reset');p.click('#sr-key-save')
  key('n');assert p.evaluate('srIndex===4')
  assert not err,err
  print(width,'bindings passed',flush=True)
  c.close()
 b.close()
