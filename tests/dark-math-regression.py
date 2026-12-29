"""Run with Python Playwright and a Chromium executable (CHROMIUM_PATH optional)."""
import os
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=root))
Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"
formula = r"$E=\frac{1}{2\pi R}\left(\frac{d\Phi}{dt}\right)$ $\sqrt{\frac{a}{b}}$ $\left(\frac{\frac{a}{b}}{\frac{c}{d}}\right)$ $\overbrace{x+y+z}^{n}$ $A\xrightarrow{\text{heat}}B$"
with sync_playwright() as pw:
    launch = {"args": ["--no-sandbox"]}
    if os.environ.get("CHROMIUM_PATH"):
        launch["executable_path"] = os.environ["CHROMIUM_PATH"]
    browser = pw.chromium.launch(**launch)
    for width in (360, 1280):
        ctx = browser.new_context(viewport={"width": width, "height": 850})
        p = ctx.new_page()
        p.goto(url)
        p.wait_for_function("typeof renderMath === 'function' && typeof katex !== 'undefined'")
        result = p.evaluate("""formula => {
          const ids=['q-diagram','study-solution-box','res-solutions-list','qpaper-body','sr-q-stem','sr-step-content','sfc-body'];
          const root=document.createElement('div');
          root.style.cssText='position:absolute;top:0;left:0;right:0;z-index:99999;background:inherit;color:inherit';
          document.body.append(root);
          for(const id of ids) {
            const old=document.getElementById(id);
            if(old) old.id=id+'-original';
            const fixture=document.createElement('div');
            fixture.id=id;
            root.append(fixture);
          }
          const zoom=document.createElement('div');zoom.dataset.zoomContent='1';root.append(zoom);
          const card=document.createElement('div');card.className='diagram-box';root.append(card);
          const nodes=[...root.children];
          const rendition='<svg data-test-diagram="1" width="100" height="30" viewBox="0 0 100 30"><path d="M0 25 L100 5" stroke="currentColor"/></svg>';
          for(const n of nodes) {
            n.innerHTML='<span class="fixture-formula">'+formula+'</span>'+rendition;
            renderMath(n);
          }
          const out=[];
          for(const dark of [false,true]) {
            document.documentElement.classList.toggle('dark',dark);
            for(const n of nodes) {
              const glyphs=[...n.querySelectorAll('.katex svg')];
              if(!glyphs.length) throw Error('No KaTeX SVGs in '+n.id);
              const diagram=getComputedStyle(n.querySelector('[data-test-diagram]'));
              const math=getComputedStyle(n.querySelector('.katex'));
              const parent=getComputedStyle(n.querySelector('.fixture-formula'));
              out.push({dark,area:n.id||n.className||'zoom',count:glyphs.length,mathColor:math.color,parentColor:parent.color,diagram:diagram.backgroundColor,
                bad:glyphs.map(el=>getComputedStyle(el)).filter(s=>s.backgroundColor!=='rgba(0, 0, 0, 0)'||s.paddingTop!=='0px'||s.borderTopWidth!=='0px').length});
            }
          }
          return out;
        }""", formula)
        for r in result:
            assert r['bad']==0, f"Math SVG polluted: {r}"
            assert r['mathColor']==r['parentColor'], f"Incorrect foreground: {r}"
            if r['dark'] and r['area']!='diagram-box':
                assert r['diagram']=='rgb(248, 250, 252)', f"Diagram lost contrast: {r}"
        print(f"{width}px: {len(result)} cases passed ({sum(r['count'] for r in result)} SVG glyph checks)")
        ctx.close()
    browser.close()
server.shutdown()
