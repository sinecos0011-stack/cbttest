// The revision notebook reads only the bundled chapter bank. No dependency on question imports.
const revisionTab = (() => {
  'use strict';
  const el = name => document.getElementById('rv-' + name);
  const esc = escapeHtml;
  const subjects = ['Physics', 'Chemistry', 'Mathematics'];
  const views = ['All','Formulae','Concepts','Methods','Exceptions'];
  const key = 'nta_cbt_revision_v1';
  const plain = s => s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9\u0370-\u03ff]+/g,' ').trim();
  const aliases = {
    'Simple harmonic motion':'SHM',
    'Organic foundations & nomenclature':'GOC general organic chemistry stereochemistry',
    'Applications of derivatives':'AOD',
    'Centre of mass and rotation':'COM rotational motion',
    'Chemical bonding & molecular shape':'VSEPR MOT',
    'Alternating current':'AC RLC LCR',
    'Electromagnetic induction':'EMI',
    'Kinetic theory of gases':'KTG',
    'Permutations and combinations':'PnC',
    'Inverse trigonometric functions':'ITF',
    'Three-dimensional geometry':'3D',
    'Electric charge, field and potential':'Electrostatics',
    'Ionic equilibrium':'acid base pH salt hydrolysis',
    'Atomic structure':'structure of atom'
  };
  const byChapter=new Map();
  const physicsChapters=new Set(revisionBook.filter(([s])=>s==='Physics').map(c=>c[2]));
  for(const bank of [revisionMethods,revisionAdditions,physicsMethods]) {
    for(const [name,kind,label,prompt,cue,example,trap,alternate] of bank) {
      if(!byChapter.has(name)) byChapter.set(name,[]);
      const fresh=physicsChapters.has(name)?bank===physicsMethods:bank===revisionAdditions;
      byChapter.get(name).push({kind,label,prompt,cue,example,trap,alternate,eq:[],fresh});
    }
  }
  const chapters = revisionBook.map(([subject, unit, name, entries],index) => {
    const notes=entries.map(([label,eq,cue])=>({label,eq,cue}));
    for(const [chapter,label,eq,cue] of revisionNotes) {
      if(chapter===name) notes.push({label,eq,cue});
    }
    if(subject==='Physics') {
      for(const [chapter,label,eq,cue] of physicsNotes) {
        if(chapter===name) notes.push({label,eq,cue,fresh:true});
      }
    }
    const cards=byChapter.get(name)||[];
    const rows=[...notes,...cards].map((row,i)=>{
      const {label,eq,cue,kind,prompt,example,trap,alternate}=row;
      const tags=kind==='Method'?'methods tricks tips shortcut':kind?'exceptions traps':'';
      return {...row,number:i+1,id:[subject,name,label].join('/'),
        text:plain([name,aliases[name]||'',subject,label,cue,...eq,tags,prompt,example,trap,alternate,alternate?'another way alternative':''].join(' '))};
    });
    return {subject,unit,name,index,rows};
  });
  const all = chapters.flatMap(c=>c.rows);
  let preferences;
  try { preferences=JSON.parse(localStorage.getItem(key)) || {}; } catch { preferences={}; }
  const saved = new Set(Array.isArray(preferences.saved) ? preferences.saved : []);
  let current = chapters.find(c=>c.name===preferences.chapter) || chapters[0];
  let subject=current.subject, mode='All', recall=false, onlySaved=false, matches=[], results=[];
  const n2 = n=>String(n).padStart(2,'0');
  const count = (n,one,many=one+'s')=>n+' '+(n===1?one:many);
  const eqCount = rows=>rows.reduce((n,r)=>n+r.eq.length,0);
  el('summary').textContent = `JEE Main 2027  ·  ${chapters.length} chapters  ·  ${all.length} recall cues`;
  function storePrefs() {
    try { localStorage.setItem(key,JSON.stringify({chapter:current.name,saved:[...saved]})); }
    catch { showToast('Browser storage unavailable. Changes are temporary.', 'error'); }
  }
  function saveLabel() {
    el('saved').textContent = (onlySaved?'★':'☆') + ' Saved' + (saved.size?' '+saved.size:'');
    el('saved').setAttribute('aria-pressed',onlySaved);
  }
  function group(name,options,active,handler) {
    const parent=el(name);
    options.forEach((label,i)=>{
      const button=parent.children[i] || document.createElement('button');
      button.type='button';
      button.setAttribute('aria-pressed',active===label);
      button.textContent=label;
      if (name==='subjects') {
        const badge=document.createElement('span');
        badge.textContent=results.filter(c=>c.subject===label).length;
        button.append(badge);
      }
      button.onclick=()=>handler(label,i);
      if(!button.parentNode) parent.append(button);
    });
  }
  function select(index,jump=true) {
    const target=matches.find(c=>c.index===index);
    if (!target) return;
    current=chapters[index];
    el('picker').value=index;
    const list=el('list');
    for (const b of list.children) b.setAttribute('aria-current',Number(b.dataset.index)===index);
    const selected=list.querySelector('[aria-current=true]');
    if (selected) {
      const a=selected.getBoundingClientRect(),box=list.getBoundingClientRect();
      if(a.top<box.top || a.bottom>box.bottom) list.scrollTop+=a.top-box.top-45;
    }
    storePrefs();
    renderPage(target);
    if (jump) {
      const header=document.querySelector('#view-study-hub>header');
      const top=el('bar').getBoundingClientRect().top-header.getBoundingClientRect().height-10;
      if(top<0) window.scrollBy({top,behavior:'instant'});
    }
  }
  function inView(row) {
    if(mode==='All') return true;
    if(mode==='Methods' && el('paired').checked) return !!row.alternate;
    if(row.kind) return mode===row.kind+'s';
    return mode==='Concepts' || (mode==='Formulae' && row.eq.length>0);
  }
  function refresh(preferFirst=false,typing=false) {
    el('two').hidden=mode!=='Methods';
    const recent=el('physics-new');
    if(subject!=='Physics'||mode==='Exceptions') recent.checked=false;
    const terms=plain(el('search').value).split(' ').filter(Boolean);
    results=chapters.map(c=>({...c,rows:c.rows.filter(r=>
      (!recent.checked || c.subject!=='Physics' || r.fresh) &&
      (!onlySaved || saved.has(r.id)) && inView(r) &&
      terms.every(w=>r.text.includes(w)))})).filter(c=>c.rows.length);
    if (!recent.checked && preferFirst && results.length && !results.some(c=>c.subject===subject)) subject=results[0].subject;
    // A matching title is more helpful than scattered words in another chapter.
    if(!recent.checked && typing && terms.length) {
      const phrase=terms.join(' ');
      const hits=results.filter(c=>c.rows.some(r=>plain(r.label).includes(phrase)));
      const best=hits.find(c=>c.index===current.index) || hits.find(c=>c.subject===subject) || hits[0];
      if(best) {
        subject=best.subject;
        current=chapters[best.index];
      }
    }
    matches=results.filter(c=>c.subject===subject);
    el('physics-option').hidden=subject!=='Physics'||mode==='Exceptions';
    el('pair-label').textContent=subject==='Physics'?'Two solutions only':'Show only questions with two solutions';
    group('subjects',subjects,subject,s=>{subject=s;refresh();});
    group('views',views,mode,v=>{mode=v;refresh(true);});
    saveLabel();
    el('recall').setAttribute('aria-pressed',recall);
    el('recall').textContent=recall?'✓ Recall':'Recall';
    el('count').textContent=count(matches.length,'chapter');
    const picker=el('picker'), list=el('list');
    picker.replaceChildren();
    list.replaceChildren();
    matches.forEach(c=>{
      const b=document.createElement('button');
      b.type='button';
      b.dataset.index=c.index;
      b.innerHTML=`<small>${n2(c.unit)}</small><span>${esc(c.name)}</span><i>${c.rows.length}</i>`;
      b.onclick=()=>select(c.index);
      list.append(b);
      picker.add(new Option(`${n2(c.unit)} · ${c.name} (${c.rows.length})`,String(c.index)));
    });
    picker.disabled = !matches.length;
    if (matches.length) {
      const target=matches.find(c=>c.index===current.index) || matches[0];
      select(target.index,false);
    } else {
      picker.add(new Option('No matching chapters',''));
      const hint=onlySaved && !saved.size?'Star an entry to save it here.':results.length?'Try another subject.':'Try a shorter search or clear the filters.';
      el('content').innerHTML=`<div class="rv-sheet rv-empty"><strong>No matches in ${esc(subject)}</strong><p>${hint}</p><button class="rv-button" type="button">Clear filters</button></div>`;
      el('content').querySelector('button').onclick=()=>{el('search').value='';el('paired').checked=false;recent.checked=false;onlySaved=false;mode='All';refresh();};
    }
  }
  function updateStar(b,row) {
    const isSaved=saved.has(row.id);
    b.textContent=isSaved?'★':'☆';
    b.setAttribute('aria-pressed',isSaved);
    b.setAttribute('aria-label',(isSaved?'Unsave ':'Save ')+(recall && row.kind?'prompt '+row.number:row.label));
  }
  // Shrink modest overflows, keep long equations legible and individually scrollable.
  function fitMath() {
    const boxes = [...el('entries')?.querySelectorAll('.rv-eq') || []];
    for (const box of boxes) {
      box.style.fontSize='';
      box.classList.remove('wide');
    }
    el('content').querySelectorAll('.rv-scroll-tip').forEach(t=>t.remove());
    const sizes=boxes.map(box=>{
      const math=box.querySelector('.katex');
      const w=math?.getBoundingClientRect().width || 0;
      const maxWidth=box.parentElement.clientWidth-36;
      return w>maxWidth && maxWidth>0 ? [box,parseFloat(getComputedStyle(box).fontSize)*maxWidth/w] : null;
    });
    for (const size of sizes) {
      if (!size) continue;
      const [box,px]=size;
      box.style.fontSize=Math.max(12,px)+'px';
      if (px<12 && box.scrollWidth>box.clientWidth+2) {
        box.classList.add('wide');
        if(!box.parentElement.querySelector('.rv-scroll-tip')) {
          box.parentElement.insertAdjacentHTML('beforeend','<span class="rv-scroll-tip">Swipe the long formula ↔</span>');
        }
      }
    }
  }
  let frame;
  function queueFit() {
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(fitMath);
  }
  window.addEventListener('resize',()=>{ if(activeStudyTab==='revision') queueFit(); });
  document.fonts?.addEventListener('loadingdone',()=>{ if(activeStudyTab==='revision') queueFit(); });
  function note(node,style,label,value) {
    const block=document.createElement('div');
    block.className='rv-'+style;
    const p=document.createElement('p');
    p.textContent=value;
    if(label) {
      const head=document.createElement('strong');
      head.textContent=label;
      block.append(head);
    }
    block.append(p);
    if(value.includes('$')) renderMath(p);
    node.append(block);
  }
  function fillAnswer(node,row) {
    if(row.kind) {
      const answer=document.createElement('div');
      answer.className='rv-steps';
      note(answer,'reason',recall?row.label:'',row.cue);
      note(answer,'example','Worked example',row.example);
      if(row.alternate) note(answer,'alternate','Another way',row.alternate);
      note(answer,'trap','Watch out',row.trap);
      node.append(answer);
      return;
    }
    if(mode!=='Concepts' && row.eq.length) {
      const equations=document.createElement('div');
      equations.className='rv-eqs';
      for(const value of row.eq) {
        const eq=document.createElement('div');
        eq.className='rv-eq';
        if (window.katex) katex.render(value,eq,{displayMode:true,throwOnError:false,trust:false,strict:'ignore'});
        else eq.textContent=value;
        equations.append(eq);
      }
      node.append(equations);
      queueFit();
    }
    if(mode!=='Formulae') {
      const p=document.createElement('p');
      p.textContent=row.cue;
      if(row.cue.includes('$')) renderMath(p);
      node.append(p);
    } else if(row.fresh) {
      const use=document.createElement('details');
      use.className='rv-use';
      use.innerHTML='<summary>When to use</summary>';
      note(use,'condition','',row.cue);
      node.append(use);
    }
  }
  function renderPage(ch) {
    const host=el('content');
    const where=matches.indexOf(ch);
    const lines=eqCount(ch.rows);
    const summary=[count(ch.rows.length,'entry','entries')];
    if(lines && mode!=='Concepts') summary.push(count(lines,'formula line'));
    if(mode==='All') {
      for(const kind of ['Method','Exception']) {
        const n=ch.rows.filter(r=>r.kind===kind).length;
        if(n) summary.push(count(n,kind.toLowerCase()));
      }
    }
    const figure=!recall && mode==='All' && !onlySaved && !el('physics-new').checked && !el('search').value ? diagram(ch.name) : '';
    host.innerHTML=`<div class="rv-sheet"><div class="rv-chapter"><div class="rv-eyebrow">${ch.subject} &nbsp; / &nbsp; Unit ${n2(ch.unit)}</div><h2>${esc(ch.name)}</h2><div class="rv-meta">${recall?'Try each prompt before revealing the answer.':summary.join(' · ')}</div></div>${figure}<div id="rv-entries"></div></div>
      <div class="rv-pager"><button type="button" class="rv-button" id="rv-prev">← Previous</button><span class="rv-meta">${where+1} / ${matches.length}</span><button type="button" class="rv-button" id="rv-next">Next →</button></div>`;
    const entries=el('entries');
    for (const row of ch.rows) {
      const article=document.createElement('article');
      article.className='rv-entry';
      article.dataset.number=row.number;
      article.innerHTML=`<div class="rv-line"><h3><small>${n2(row.number)}</small>${esc(row.label)}</h3><button class="rv-star" type="button"></button></div>`;
      if(!row.kind && row.fresh) article.querySelector('h3').insertAdjacentHTML('beforeend','<span class="rv-new">New</span>');
      if(row.kind) {
        article.dataset.kind=row.kind;
        const title=article.querySelector('h3');
        title.innerHTML=`<small>${row.kind}</small>${row.fresh?'<span class="rv-new">New</span>':''}${recall?'':esc(row.label)}`;
        note(article,'prompt','',row.prompt);
      }
      const star=article.querySelector('button');
      updateStar(star,row);
      star.onclick=()=>{
        if(saved.has(row.id)) saved.delete(row.id); else saved.add(row.id);
        updateStar(star,row); saveLabel(); storePrefs();
        if(onlySaved) refresh(true);
      };
      if(recall) {
        const details=document.createElement('details');
        details.innerHTML='<summary>Reveal</summary>';
        details.ontoggle=()=>{
          if(details.open && details.children.length===1) fillAnswer(details,row);
          details.firstChild.textContent=details.open?'Hide':'Reveal';
        };
        article.append(details);
      } else fillAnswer(article,row);
      entries.append(article);
    }
    for (const [name,step] of [['prev',-1],['next',1]]) {
      const target=matches[where+step];
      el(name).disabled=!target;
      if(target) el(name).onclick=()=>select(target.index);
    }
  }
  // Reports use the same records as the chapter reader, regardless of its filters.
  const report=el('report'), reportList=el('report-list');
  let reportSubject, reportPosition=0;
  function closeReport() {
    reportPosition=reportList.scrollTop;
    report.close();
  }
  function openCard(ch,row) {
    closeReport();
    current=ch;
    subject=ch.subject;
    mode=row.kind+'s';
    onlySaved=false;
    el('physics-new').checked=false;
    el('paired').checked=false;
    el('search').value='';
    refresh();
    const card=el('entries').querySelector('[data-number="'+row.number+'"]');
    const back=document.createElement('button');
    back.type='button';
    back.className='rv-report-back';
    back.textContent='← Back to '+subject+' report';
    back.onclick=()=>openReport(ch.subject);
    card.prepend(back);
    card.tabIndex=-1;
    card.focus({preventScroll:true});
    card.scrollIntoView({block:'start',behavior:'instant'});
  }
  function showReportRows() {
    const terms=plain(el('report-search').value).split(' ').filter(Boolean);
    const fresh=el('report-new').checked;
    const list=document.createDocumentFragment();
    let size=0,methods=0,exceptions=0;
    for(const ch of chapters) {
      if(ch.subject!==reportSubject) continue;
      const rows=ch.rows.filter(r=>r.kind && (!fresh || r.fresh) && terms.every(t=>r.text.includes(t)));
      if(!rows.length) continue;
      const block=document.createElement('section');
      block.className='rv-report-chapter';
      size++;
      block.innerHTML='<h3><small>Unit '+n2(ch.unit)+'</small>'+esc(ch.name)+'</h3>';
      for(const kind of ['Method','Exception']) {
        const part=rows.filter(r=>r.kind===kind);
        if(!part.length) continue;
        if(kind==='Method') methods+=part.length;
        else exceptions+=part.length;
        const col=document.createElement('div');
        col.dataset.kind=kind;
        col.innerHTML='<h4>'+kind+'s</h4>';
        for(const row of part) {
          const b=document.createElement('button');
          b.type='button';
          const label=document.createElement('span');
          label.textContent=recall?row.prompt:row.label;
          if(recall && row.prompt.includes('$')) renderMath(label);
          b.append(label);
          if(row.fresh && !fresh) b.insertAdjacentHTML('beforeend','<span class="rv-new">New</span>');
          b.onclick=()=>openCard(ch,row);
          col.append(b);
        }
        block.append(col);
      }
      list.append(block);
    }
    el('report-count').textContent=[count(size,'chapter'),count(methods,'method'),count(exceptions,'exception')].join(' · ');
    reportList.replaceChildren(list);
    if(!size) {
      reportList.innerHTML='<div class="rv-empty">No matching cards. <button type="button" class="rv-button">Clear filters</button></div>';
      reportList.querySelector('button').onclick=()=>resetReport(reportSubject);
    }
    reportList.scrollTop=0;
  }
  function resetReport(name) {
    reportSubject=name;
    el('report-search').value='';
    el('report-new').checked=false;
    group('report-subjects',subjects,name,resetReport);
    showReportRows();
  }
  function openReport(name) {
    const resume=name===reportSubject;
    if(resume) showReportRows();
    else resetReport(name);
    report.showModal();
    reportList.scrollTop=resume?reportPosition:0;
  }
  el('report-search').oninput=showReportRows;
  el('report-new').onchange=showReportRows;
  el('report-close').onclick=closeReport;
  report.oncancel=()=>{reportPosition=reportList.scrollTop;};
  el('open-report').onclick=()=>openReport(subject);
  window.addEventListener('DOMContentLoaded',()=>{
    const url=new URL(location.href);
    const focus=url.searchParams.get('physics')?.toLowerCase();
    if(focus==='formulae'||focus==='methods') {
      subject='Physics';
      mode=focus==='formulae'?'Formulae':'Methods';
      el('physics-new').checked=true;
      switchStudyTab('revision');
      url.searchParams.delete('physics');
      history.replaceState(history.state,'',url);
      return;
    }
    const requested=url.searchParams.get('report')?.toLowerCase();
    const name=subjects.find(s=>s.toLowerCase()===requested);
    if(!name) return;
    subject=name;
    switchStudyTab('revision');
    openReport(name);
    url.searchParams.delete('report');
    history.replaceState(history.state,'',url);
  });
  el('picker').onchange=e=>select(Number(e.target.value));
  el('search').oninput=()=>refresh(true,true);
  el('paired').onchange=()=>refresh(true);
  el('physics-new').onchange=()=>refresh();
  el('saved').onclick=()=>{onlySaved=!onlySaved;refresh(true);};
  el('recall').onclick=()=>{recall=!recall;refresh();};
  return {open:()=>{refresh();window.scrollTo({top:0,behavior:'instant'});}};


  // Geometry is drawn in a shared coordinate system so labels and curves scale together.
  function diagram(name) {
    const path=(d,c='')=>`<path d="${d}" class="${c}"/>`;
    const grid=d=>path(d,'gridline'), warm=d=>path(d,'accent');
    const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
    const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="currentColor"/>`;
    const circle=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
    const axes=grid('M42 9V125H393');
    let shape='', caption='';
    switch(name) {
      case 'Units and measurements':
        for (const [x,spread,bias,title] of [[77,2,0,'Accurate & precise'],[210,2,18,'Precise only'],[343,8,0,'Large scatter']]) {
          shape+=circle(x,64,39)+circle(x,64,22)+grid(`M${x-44} 64h88M${x} 20v88`)+label(x,131,title);
          for(const [dx,dy] of [[1,2],[-2,1],[2,-1],[-1,-2]]) shape+=`<circle cx="${x+bias+dx*spread}" cy="${64+dy*spread}" r="3" fill="var(--study-warn)" stroke="none"/>`;
        }
        caption='Centre se offset bias dikhata hai. Readings ka spread precision batata hai.';
        break;
      case 'Projectiles and circular motion':
        shape=axes+path('M42 125Q210 -65 378 125')+grid('M210 30V125M42 30H210')+
          warm('M42 125L103 56M90 60L103 56L101 70M210 30H285M275 24L285 30L275 36')+
          dot(210,30)+label(100,42,'u')+label(260,19,'u cos θ')+label(232,80,'H')+label(210,144,'Range R');
        caption='Peak par vertical velocity zero hai. Gravity tab bhi neeche lagti hai.';
        break;
      case 'Simple harmonic motion':
        shape=grid('M51 25H369M210 15V125M51 25V125H369V25')+path('M51 25Q210 225 369 25')+warm('M51 125Q210 -75 369 125')+
          label(24,29,'E')+label(51,144,'−A')+label(210,144,'0')+label(369,144,'A')+label(246,19,'K')+label(324,51,'U');
        caption='Centre par kinetic energy maximum hai. Endpoints par poori energy potential hai.';
        break;
      case 'Thermodynamics':
        shape=axes+`<path d="M83 125V28Q144 89 333 101V125Z" fill="currentColor" stroke="none" opacity=".14"/>`+
          path('M83 28Q144 89 333 101')+warm('M163 73L184 80L172 67')+grid('M83 28V125M333 101V125')+
          label(23,20,'P')+label(397,143,'V')+label(83,143,'V₁')+label(333,143,'V₂')+label(151,108,'Work')+label(247,41,'Expansion');
        caption='Quasi-static expansion mein P–V curve ke neeche ka area gas ka work hai.';
        break;
      case 'Alternating current':
        shape=grid('M59 116H343M316 116V29')+path('M59 116L316 29M304 26L316 29L309 39')+warm('M59 116H316V29')+
          label(167,62,'Z')+label(183,137,'R')+label(355,78,'Xʟ − Xᴄ')+label(119,109,'φ');
        caption='Inductive series circuit mein reactance positive hai. Resonance par triangle ki height zero hoti hai.';
        break;
      case 'Wave optics':
        shape=path('M82 9V43M82 51V95M82 103V142M336 9V142')+grid('M82 73H336')+
          warm('M82 47L336 31M82 99L336 31')+label(58,51,'S₁')+label(58,103,'S₂')+label(362,34,'P')+label(362,78,'O')+label(209,122,'Screen distance D');
        caption='P par dono paths ka difference phase decide karta hai. Central point O par paths equal hain.';
        break;
      case 'Chemical kinetics':
        for(const [x,title] of [[37,'Zero order'],[242,'First order']]) {
          shape+=grid(`M${x} 16V118h141`)+path(`M${x} 28l120 74`)+label(x+65,141,title)+label(x+142,133,'t')+
            label(x+37,19,x===37?'[A]':'ln [A]')+label(x+102,52,'Slope −k');
        }
        caption='Straight line ke liye zero order mein concentration, first order mein natural log plot karo.';
        break;
      case 'Chemical thermodynamics':
        shape=axes+path('M42 66H86C142 66 139 16 200 16S265 105 310 105H375')+warm('M86 66C146 66 146 44 200 44S261 105 310 105')+
          label(90,55,'Reactants')+label(339,94,'Products')+label(196,75,'Catalysed')+label(24,22,'E')+label(226,144,'Reaction coordinate');
        caption='Catalyst barrier kam karta hai. Reactants aur products ke energy levels same rehte hain.';
        break;
      case 'Coordination compounds':
        shape=grid('M38 73H382M132 73L216 27M132 73L216 104')+path('M30 73h14m7 0h14m7 0h14m7 0h14m7 0h14M216 104h32m12 0h32m12 0h32')+
          warm('M237 27h32m14 0h32')+label(82,56,'Free ion')+label(353,31,'eg')+label(366,110,'t₂g')+label(274,136,'Octahedral field')+label(175,67,'Δₒ');
        caption='Octahedral field mein do orbitals axes par ligands ko face karte hain. Unki energy badhti hai.';
        break;
      case 'Complex numbers':
      case 'Trigonometric functions & identities':
        shape=grid('M87 75H332M191 6V144M239 39V75')+circle(191,75,60)+warm('M191 75L239 39')+path('M211 75A20 20 0 0 0 207 63')+
          dot(239,39)+label(311,32,name==='Complex numbers'?'z = x + iy':'(cos θ, sin θ)')+label(225,67,'θ')+label(180,93,'O')+label(325,95,'x')+label(174,14,'y');
        caption=name==='Complex numbers'?'Origin se length modulus hai. Positive real axis se angle argument hai.':'Unit circle mein horizontal projection cosine, vertical projection sine hai.';
        break;
      case 'Parabola':
        shape=grid('M47 78H378M144 9V145')+path('M212 10Q144 78 212 146')+warm('M144 44H186.5L212 78')+dot(212,78)+dot(186.5,44)+label(102,29,'Directrix')+label(212,47,'P')+label(242,97,'Focus')+label(178,102,'V');
        caption='Point P se focus ki distance aur directrix par perpendicular distance equal hain.';
        break;
      case 'Ellipse':
        shape=`<ellipse cx="210" cy="75" rx="100" ry="60"/>`+grid('M73 75H347M210 8V142')+warm('M130 75L270 27L290 75')+
          dot(130,75)+dot(290,75)+dot(270,27)+label(130,98,'F₁')+label(290,98,'F₂')+label(287,21,'P')+label(196,57,'PF₁')+label(302,47,'PF₂');
        caption='Dono focal distances ka sum major axis ki length ke barabar hai.';
        break;
      case 'Definite integrals and area':
        shape=grid('M32 73H394M52 9V140')+`<path d="M52 73Q127 -30 202 73Z" fill="currentColor" opacity=".18"/><path d="M202 73Q277 176 352 73Z" fill="var(--study-warn)" stroke="none" opacity=".2"/>`+
          path('M52 73Q127 -30 202 73')+warm('M202 73Q277 176 352 73')+label(127,57,'+A')+label(277,101,'−A')+label(371,65,'x');
        caption='Equal lobes ka signed integral zero hai. Geometric area 2A hai.';
        break;
      default:return '';
    }
    return `<figure class="rv-diagram"><svg viewBox="0 0 420 155" role="img" aria-label="${esc(name)}" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" fill="none">${shape}</svg><figcaption>${caption}</figcaption></figure>`;
  }
})();
