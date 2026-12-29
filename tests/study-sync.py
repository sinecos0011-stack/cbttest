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
  p.click('[data-sr-opt="2"]')
  p.click('#btn-sr-next')
  p.click('[data-sr-opt="1"]')
  p.click('#btn-sr-back')
  expect(p.locator('#smart-mistakes-count')).to_have_text('2')
  p.click('#btn-smart-mistakes')
  expect(p.locator('#st-list article')).to_have_count(2)
  p.locator('#st-list [data-act="one"]').first.click()
  p.click('[data-sr-opt="1"]')
  p.click('#btn-sr-back')
  expect(p.locator('#smart-mistakes-count')).to_have_text('1')
  p.evaluate("""()=>{const qs=getStudyPacks()['study-reviewtest'].test.questions;rateStudyLeitner(qs[1],1);rateStudyLeitner(qs[2],1);rateStudyLeitner(qs[3],3);renderStudyHub()}""")
  p.click('#btn-due-list')
  expect(p.locator('#due-items article')).to_have_count(2)
  assert p.evaluate('document.querySelector("#study-tools").scrollWidth<=document.querySelector("#study-tools").clientWidth+1')
  p.locator('#due-items [data-act="one"]').first.click()
  p.click('[data-sr-opt="2"]')
  p.click('#btn-sr-next')
  p.click('#btn-debrief-hub')
  p.reload()
  expect(p.locator('#smart-due-count')).to_have_text('1')
  expect(p.locator('#smart-mistakes-count')).to_have_text('0')
  p.click('[data-open-pack]')
  expect(p.locator('#sr-stat-ok')).to_have_text('2')
  expect(p.locator('#sr-stat-err')).to_have_text('0')
  expect(p.locator('#sr-check-feedback')).to_contain_text('Correct!')
  assert p.evaluate('srResponses[0]=="1" && srResponses[1]=="2" && srIndex===1')
  p.click('[data-sr-opt="1"]')
  p.click('#btn-sr-back')
  expect(p.locator('#smart-mistakes-count')).to_have_text('1')
  p.evaluate("""()=>{const m=getStudyMeta(),q=getStudyPacks()['study-reviewtest'].test.questions[1],h=hashStudyQuestion(q);delete m.practiced[h];delete m.resolvedMistakes[h];writeStudyMeta(m)}""")
  p.reload()
  expect(p.locator('#smart-mistakes-count')).to_have_text('1')
  p.evaluate("""()=>{const packs=getStudyPacks(), copy=structuredClone(packs['study-reviewtest']);
    copy.id='study-copy';copy.test.meta.id=copy.id;copy.updatedAt=Date.now();
    copy.test.questions[0].options=['Joule','Pascal'];
    packs[copy.id]=copy;writeStudyPacks(packs);renderStudyHub();
    const [a,b]=Object.values(getStudyPacks()).map(p=>p.test.questions);
    if(hashStudyQuestion(a[0])===hashStudyQuestion(b[0]))throw Error('different choices merged');
    if(hashStudyQuestion(a[1])!==hashStudyQuestion(b[1]))throw Error('copies separated');
    startStudyRunnerDeck({title:'Retry',questions:[a[1]]})}""")
  p.click('[data-sr-opt="2"]')
  p.click('#btn-sr-back')
  p.reload()
  assert p.evaluate("""()=>{const m=getStudySessionsMap();return ['pack:study-reviewtest','pack:study-copy'].every(k=>m[k].checked[1]==='CORRECT' && m[k].responses[1]=='2') && !m['pack:study-copy'].checked[0]}""")
  assert not err,err
  print(width,'sync, due list, reopening, recovery passed',flush=True)
  c.close()
 b.close()
