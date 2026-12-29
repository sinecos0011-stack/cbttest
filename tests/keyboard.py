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
  key('2')
  assert not p.evaluate('Object.keys(srChecked).length')
  key('k')
  expect(p.locator('#sr-key-toggle')).to_have_attribute('aria-pressed','true')
  key('2')
  expect(p.locator('.sr-key-picked')).to_have_attribute('data-sr-opt','2')
  key('Escape');expect(p.locator('.sr-key-picked')).to_have_count(0)
  p.locator('#sr-trap-input').focus()
  p.keyboard.type('risk 123 gny')
  assert p.evaluate('srIndex===0 && !srLeitnerSession[0]')
  p.locator('#sr-trap-input').blur()
  key('j');key('ArrowRight')
  assert p.evaluate('document.activeElement.dataset.srIdx==="1"')
  key('Enter');assert p.evaluate('srIndex===1')
  key('p')
  key('2');key('1');key('s')
  assert not p.evaluate('Object.keys(srChecked).length || Object.keys(getStudyMeta().practiced).length')
  key('Enter')
  expect(p.locator('#sr-check-feedback')).to_contain_text('Correct!')
  key('Enter')
  expect(p.locator('#sr-q-counter')).to_have_text('2/6')
  key('1');key('Enter')
  expect(p.locator('#sr-check-feedback')).to_contain_text('Incorrect')
  key('2');key('Enter')
  expect(p.locator('#sr-check-feedback')).to_contain_text('Correct!')
  key('ArrowLeft');key('ArrowRight');key('h')
  assert p.evaluate('srIndex===1 && srRevealStage===1')
  key('y');key('n')
  expect(p.locator('#sr-q-counter')).to_have_text('3/6')
  key('g')
  expect(p.locator('#sr-q-counter')).to_have_text('4/6')
  key('4');key('Enter')
  expect(p.locator('#sr-check-feedback')).to_contain_text('Correct!')
  assert p.evaluate('srIndex===3')
  key('n');key('r')
  expect(p.locator('#sr-q-counter')).to_have_text('6/6')
  assert p.evaluate('srLeitnerSession[1]===2 && srLeitnerSession[2]===3 && srLeitnerSession[4]===1')
  key('1');key('Enter');key('Enter')
  expect(p.locator('#study-debrief-modal')).to_be_visible()
  key('2');key('p');assert p.evaluate('srIndex===5 && srChecked[5]==="CORRECT"')
  key('Enter')
  p.reload();p.click('[data-open-pack]')
  expect(p.locator('#sr-key-toggle')).to_have_attribute('aria-pressed','true')
  p.click('#sr-key-toggle')
  key('p');assert p.evaluate('srIndex===5')
  p.click('[data-sr-opt="2"]')
  expect(p.locator('#sr-check-feedback')).to_contain_text('Incorrect')
  assert not err,err
  print(width,'keyboard passed',flush=True)
  c.close()
 b.close()
