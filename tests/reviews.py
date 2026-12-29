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
  p.evaluate("""()=>{const qs=getStudyPacks()['study-reviewtest'].test.questions;
  rateStudyLeitner(qs[0],1); rateStudyLeitner(qs[1],2); rateStudyLeitner(qs[2],3);
  const m=getStudyMeta();m.practiced[hashStudyQuestion(qs[3])]={correct:true,updatedAt:Date.now()-864e5};writeStudyMeta(m);renderStudyHub()}""")
  p.click('#btn-due-list')
  for key,count,term in [('today',1,'energy'),('three',1,'power'),('seven',1,'force'),('scheduled',3,'force'),('past',4,'2+2')]:
   p.click('[data-review="'+key+'"]')
   expect(p.locator('#due-items article')).to_have_count(count)
   expect(p.locator('#due-items')).to_contain_text(term)
  p.fill('#review-search','power')
  expect(p.locator('#due-items article')).to_have_count(1)
  p.click('#due-items [data-act=one]')
  p.click('[data-sr-opt="2"]');p.click('#btn-sr-back')
  p.click('#btn-due-list');p.click('[data-review=three]')
  expect(p.locator('#due-items article')).to_have_count(0)
  p.click('[data-review=past]');expect(p.locator('#due-items article').first).to_contain_text('Correct')
  p.click('#study-tools [data-close]')
  for target in [1,37,1,37]:
   p.click('#btn-daily-goal-edit')
   p.fill('#daily-target','0');p.click('#daily-target-form [type=submit]')
   expect(p.locator('#daily-target')).to_be_visible()
   p.fill('#daily-target',str(target));p.click('#daily-target-form [type=submit]')
   expect(p.locator('#daily-solved-text')).to_have_text('1 / '+str(target)+' Qs')
   assert p.evaluate('getDailyGoalState().streak')==int(target==1)
  p.reload()
  expect(p.locator('#daily-solved-text')).to_have_text('1 / 37 Qs')
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert not err,err
  print(width,'passed',flush=True)
  c.close()
 b.close()
