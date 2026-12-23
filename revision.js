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
  let visualMode='Learn', weakVisuals=false, visualRatings={};
  try {visualRatings=JSON.parse(localStorage.getItem('nta_physics_visual_ratings')||'{}')||{};} catch {}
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
    const visual=ch.subject==='Physics' && ['All','Formulae','Concepts'].includes(mode);
    const vm=recall?'Recall':visualMode;
    const toolbar=visual?'<div style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0">'+['Learn','Recall','Reverse Recall','Rapid Revision'].map(v=>'<button type="button" class="rv-button" data-vmode="'+v+'" aria-pressed="'+(vm===v)+'">'+v+'</button>').join('')+'<button type="button" class="rv-button" data-weak aria-pressed="'+weakVisuals+'">Weak diagrams</button></div>':'';
    const figure=visual?toolbar+physicsAtlas(ch.name,null,weakVisuals?'Rapid Revision':vm):!recall&&mode==='All'?diagram(ch.name):'';
    host.innerHTML=`<div class="rv-sheet"><div class="rv-chapter"><div class="rv-eyebrow">${ch.subject} &nbsp; / &nbsp; Unit ${n2(ch.unit)}</div><h2>${esc(ch.name)}</h2><div class="rv-meta">${recall?'Try each prompt before revealing the answer.':summary.join(' · ')}</div></div>${figure}<div id="rv-entries"></div></div>
      <div class="rv-pager"><button type="button" class="rv-button" id="rv-prev">← Previous</button><span class="rv-meta">${where+1} / ${matches.length}</span><button type="button" class="rv-button" id="rv-next">Next →</button></div>`;
    const entries=el('entries');
    for (const row of (visual && (vm==='Rapid Revision'||weakVisuals)?[]:ch.rows)) {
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
      const inline=visual?physicsAtlas(ch.name,row.label,vm):'';
      if(inline) article.insertAdjacentHTML('beforeend',inline);
      if(recall || (visual && vm==='Recall')) {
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
    host.querySelectorAll('[data-vmode]').forEach(b=>b.onclick=()=>{visualMode=b.dataset.vmode;recall=false;weakVisuals=false;renderPage(ch);});
    const weak=host.querySelector('[data-weak]');if(weak)weak.onclick=()=>{weakVisuals=!weakVisuals;renderPage(ch);};
    host.querySelectorAll('[data-visual]').forEach(group=>{
      const id=group.dataset.visual;
      if(weakVisuals && !['Forgot','Partial'].includes(visualRatings[id])) group.closest('figure').hidden=true;
      const sync=()=>group.querySelectorAll('[data-rating]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.rating===visualRatings[id]));
      sync();group.querySelectorAll('[data-rating]').forEach(b=>b.onclick=()=>{visualRatings[id]=b.dataset.rating;try{localStorage.setItem('nta_physics_visual_ratings',JSON.stringify(visualRatings));}catch{};host.querySelectorAll('[data-visual]').forEach(g=>{if(g.dataset.visual===id)g.querySelectorAll('[data-rating]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.rating===visualRatings[id]));});if(weakVisuals)renderPage(ch);});
    });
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
    if(focus==='formulae'||focus==='methods'||focus==='visuals') {
      subject='Physics';
      mode=focus==='visuals'?'All':focus==='formulae'?'Formulae':'Methods';
      el('physics-new').checked=focus!=='visuals';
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

  function physicsAtlas(name, target=null, visualMode='Learn') {
    const bank=[["Units and measurements","Accuracy vs precision","target","Tight cluster can still be biased."],["Units and measurements","Error bars","error","Overlap alone does not prove equality."],["Linear motion and vectors","Position-time graph","parabola","Slope is velocity; curvature indicates acceleration."],["Linear motion and vectors","Velocity-time graph","area","Signed area gives displacement."],["Linear motion and vectors","Vector addition","vector","Diagonal is resultant, not scalar sum."],["Projectiles and circular motion","Projectile velocity","projectile","Horizontal velocity constant; vertical component changes."],["Projectiles and circular motion","Centripetal acceleration","circle","Velocity tangent; acceleration inward."],["Newton’s laws and friction","Inclined plane FBD","incline","Weight vertical, normal perpendicular, friction opposes slip tendency."],["Newton’s laws and friction","Atwood machine","pulley","Ideal string gives equal tension and equal acceleration magnitude."],["Circular dynamics","Banked road","bank","Horizontal component of normal supplies centripetal force without friction."],["Circular dynamics","Vertical circle","vertical","At top both weight and inward tension point down."],["Work, energy and power","Spring energy","springgraph","Area under F versus extension is stored energy."],["Work, energy and power","Potential well","well","Stable equilibrium at minimum; force is negative slope."],["Collisions and momentum","Head-on collision","collision","Total momentum conserved in isolated system."],["Collisions and momentum","Impulse","impulse","Area under force-time curve equals change in momentum."],["Centre of mass and rotation","Pure rolling","rolling","Contact velocity zero; top speed twice CM speed."],["Centre of mass and rotation","Angular momentum about contact","rollL","Spin and orbital contributions add."],["Centre of mass and rotation","Torque lever arm","torque","Torque magnitude equals force times perpendicular distance."],["Gravitation","Circular orbit","orbit","Gravity points inward, velocity tangent."],["Gravitation","Gravity inside and outside Earth","gravity","Uniform sphere: g rises linearly inside and falls as inverse square outside."],["Elasticity and fluid mechanics","Stress-strain elastic region","linear","Initial slope is Young modulus."],["Elasticity and fluid mechanics","Continuity equation","pipe","Narrow section has higher speed for steady incompressible flow."],["Elasticity and fluid mechanics","Buoyancy","float","Buoyant force equals displaced fluid weight."],["Thermal expansion and heat","Conduction through slab","slab","Steady heat flows from hot to cold."],["Thermal expansion and heat","Heating curve","heating","Temperature constant during ideal phase transition."],["Thermodynamics","PV work","pv","Area under expansion curve is work by gas."],["Thermodynamics","Isothermal vs adiabatic","pv2","Adiabatic expansion is steeper from same initial state."],["Kinetic theory of gases","Molecular collisions","gas","Random motion transfers momentum to walls."],["Kinetic theory of gases","Speed distribution","distribution","Most probable speed is at peak; tail extends to high speed."],["Simple harmonic motion","SHM energy","energy","Potential maximum at endpoints; kinetic maximum at centre."],["Simple harmonic motion","Phase circle","phase","Projection of uniform circular motion gives SHM."],["Simple harmonic motion","Pendulum restoring force","pendulum","Tangential gravity restores toward equilibrium."],["Waves and sound","Standing wave","standing","Nodes fixed; antinodes oscillate maximally."],["Waves and sound","Doppler wavefronts","doppler","Moving source compresses fronts ahead."],["Electric charge, field and potential","Electric dipole","dipole","Field points from positive to negative charge."],["Electric charge, field and potential","Gaussian sphere","gauss","Flux depends on enclosed charge."],["Electric charge, field and potential","Ring axial field","ringfield","Transverse components cancel on axis."],["Capacitance and dielectrics","Parallel plates","plates","Uniform field points from positive to negative plate."],["Capacitance and dielectrics","Series capacitors","capseries","Same charge magnitude on ideal series capacitors."],["Current electricity","Parallel resistors","parallel","Same voltage across branches."],["Current electricity","Ohmic characteristic","ohmic","Slope of V versus I equals resistance."],["Magnetic effects of current","Straight wire field","wire","Field circles wire by right-hand rule."],["Magnetic effects of current","Charged particle in B","magcircle","Magnetic force perpendicular to velocity, no work."],["Magnetism and matter","Bar magnet field","magnet","External field from N to S; loops close inside."],["Magnetism and matter","Dipole torque","torquedip","Torque tends to align moment with field."],["Electromagnetic induction","Motional EMF","rod","Positive charge force follows v cross B."],["Electromagnetic induction","Lenz law","lenz","Induced field opposes change in flux, not necessarily flux itself."],["Alternating current","RLC phasor","phasor","Net reactance is XL minus XC."],["Alternating current","Resonance","resonance","Series current peaks at resonance for fixed voltage."],["Electromagnetic waves","Transverse fields","em","E and B mutually perpendicular and in phase."],["Electromagnetic waves","Spectrum order","spectrum","Frequency increases from radio to gamma."],["Ray optics and instruments","Convex lens real image","lens","Parallel ray passes through far focus; central ray undeviated."],["Ray optics and instruments","Refraction","refraction","Entering higher index bends toward normal."],["Ray optics and instruments","Total internal reflection","tir","From higher to lower index above critical angle."],["Wave optics","Double slit","ydse","Path difference controls interference."],["Wave optics","Single slit diffraction","diffraction","Central maximum twice width of adjacent maxima between minima."],["Dual nature","Photoelectric stopping potential","photo","Slope of stopping potential versus frequency is h/e."],["Dual nature","de Broglie wavelength","inverse","Wavelength inversely proportional to momentum."],["Atoms and nuclei","Bohr transitions","levels","Downward transition emits photon equal to energy difference."],["Atoms and nuclei","Binding energy curve","binding","Fusion and fission can move toward higher binding per nucleon."],["Semiconductors and logic","Diode characteristic","diode","Forward current rises rapidly; reverse current small before breakdown."],["Semiconductors and logic","Half wave rectification","rectify","Ideal diode passes positive half cycles."],["Experimental skills","Vernier principle","vernier","Coincident mark identifies fractional main-scale division."],["Experimental skills","Screw gauge","screw","Pitch divided by circular divisions gives least count."],["Units and measurements","Positive zero error","scale","True reading = observed reading − zero error."],["Units and measurements","Rounding interval","interval","Rounding uncertainty is half the last digit increment."],["Units and measurements","Product error","bars","Maximum fractional errors add for products."],["Linear motion and vectors","Acceleration-time graph","flat","Area under acceleration-time graph gives velocity change."],["Linear motion and vectors","Vertical velocity reversal","downline","Slope is −g."],["Linear motion and vectors","Relative velocity triangle","triangle","Relative velocity = object velocity − observer velocity."],["Linear motion and vectors","Closest approach geometry","perp","At closest approach relative position is perpendicular to relative velocity."],["Projectiles and circular motion","Horizontal launch","launch","Horizontal velocity remains constant."],["Projectiles and circular motion","Complementary launch angles","twoarc","Complementary launch angles give equal range on level ground."],["Projectiles and circular motion","Acceleration components","radial","Radial and tangential acceleration are perpendicular."],["Newton’s laws and friction","Static and kinetic friction","friction","Static friction adjusts up to its limiting value."],["Newton’s laws and friction","Oblique pulling force","pull","Upward pull reduces normal reaction."],["Newton’s laws and friction","Pseudo force in accelerating lift","lift","Upward acceleration increases apparent weight."],["Newton’s laws and friction","Movable pulley","movable","Two supporting string segments change length."],["Circular dynamics","Conical pendulum force balance","cone","Horizontal tension supplies centripetal force."],["Circular dynamics","Hill crest","hill","N = mg − mv²/R."],["Circular dynamics","Valley bottom","valley","N = mg + mv²/R."],["Work, energy and power","Force displacement angle","work","W = Fs cos θ."],["Work, energy and power","Stopping distance","stop","Stopping distance scales as speed squared."],["Work, energy and power","Energy exchange during fall","fall","Without drag, loss of U equals gain of K."],["Work, energy and power","Loop threshold","loop","At the just-taut top, T = 0."],["Collisions and momentum","Equal mass elastic collision","exchange","Equal masses exchange velocities in a 1D elastic collision."],["Collisions and momentum","Rebound from fixed wall","bounce","Rebound normal speed = e times incident normal speed."],["Collisions and momentum","Oblique smooth wall collision","oblique","Tangential velocity is unchanged at a smooth wall."],["Centre of mass and rotation","Two mass balance","com","CM lies closer to heavier mass."],["Centre of mass and rotation","Parallel axes","axes","I = ICM + Md²."],["Centre of mass and rotation","Ring versus disc inertia","ringdisc","Ring inertia exceeds disc inertia for equal M and R."],["Centre of mass and rotation","Rolling acceleration comparison","rollrace","Smaller inertia factor gives greater acceleration."],["Centre of mass and rotation","Rotating rod velocity","rodvel","v = ωr."],["Gravitation","Gravitational potential","negcurve","Potential approaches zero from below."],["Gravitation","Elliptical orbit foci","ellipse","Central mass occupies one focus."],["Gravitation","Orbital energy partition","orbenergy","U = −2K for a circular orbit."],["Gravitation","Escape threshold","escape","Escape threshold has zero total energy."],["Elasticity and fluid mechanics","Pressure versus depth","depth","Gauge pressure = ρgh."],["Elasticity and fluid mechanics","Venturi pressure","venturi","At equal height faster flow has lower pressure."],["Elasticity and fluid mechanics","Capillary rise and depression","capillary","Wetting liquid rises; nonwetting liquid depresses."],["Elasticity and fluid mechanics","Drop and soap bubble","bubble","Soap bubble has two interfaces."],["Elasticity and fluid mechanics","Terminal speed approach","terminal","Terminal speed occurs when net force vanishes."],["Thermal expansion and heat","Expansion of hole","hole","A hole expands with its surrounding material."],["Thermal expansion and heat","Constrained rod","constraint","Prevented expansion creates compressive stress."],["Thermal expansion and heat","Blackbody peak shift","blackbody","Higher temperature shifts peak to shorter wavelength."],["Thermal expansion and heat","Newton cooling curve","cool","Temperature excess decays exponentially."],["Thermodynamics","Isochoric path","isoV","Boundary work is zero."],["Thermodynamics","Isobaric path","isoP","Work = PΔV."],["Thermodynamics","Clockwise PV cycle","cycle","Clockwise cycle gives positive work by gas."],["Thermodynamics","Refrigerator energy flow","fridge","Work input transfers heat from cold to hot."],["Kinetic theory of gases","Speed ordering","speedorder","Most probable < mean < RMS speed."],["Kinetic theory of gases","Diatomic rotation","diatomic","Rigid diatomic molecule has two rotational degrees."],["Kinetic theory of gases","Molecular free path","zigzag","Collisions interrupt free flights."],["Simple harmonic motion","Speed versus displacement","shmspeed","Speed maximum at equilibrium."],["Simple harmonic motion","Series springs","seriesSpring","Same force; extensions add."],["Simple harmonic motion","Parallel springs","parallelSpring","Same extension; forces add."],["Simple harmonic motion","Displacement and velocity phase","phasewave","Velocity leads displacement by π/2."],["Simple harmonic motion","Torsional oscillator","torsion","Restoring torque proportional to angular displacement."],["Waves and sound","Wavelength and amplitude","wavelength","Distance between successive crests."],["Waves and sound","Open pipe fundamental","openpipe","Displacement antinodes at both ends."],["Waves and sound","Closed pipe fundamental","closedpipe","Displacement node at closed end."],["Waves and sound","Beat envelope","beats","Beat frequency equals frequency difference."],["Waves and sound","Fixed end reflection","reflection","Fixed-end pulse inverts."],["Electric charge, field and potential","Like charge repulsion","repel","Like charges repel."],["Electric charge, field and potential","Point charge potential","positivecurve","Positive point charge potential varies as 1/r."],["Electric charge, field and potential","Infinite sheet field","sheet","Ideal infinite sheet field independent of distance."],["Electric charge, field and potential","Shell field graph","shell","Field zero inside shell."],["Electric charge, field and potential","Solid sphere field graph","solidfield","Interior field proportional to radius."],["Electric charge, field and potential","Equipotential surfaces","equip","Field perpendicular to equipotentials."],["Capacitance and dielectrics","Dielectric slab","dielectric","Full dielectric increases capacitance."],["Capacitance and dielectrics","Charge redistribution","sharing","Connected capacitors reach common voltage."],["Capacitance and dielectrics","RC charging","chargecurve","Voltage approaches supply exponentially."],["Capacitance and dielectrics","RC discharge","decay","Voltage decays exponentially."],["Current electricity","Electron drift","drift","Electron drift opposite conventional current."],["Current electricity","Balanced bridge","bridge","Galvanometer current zero at balance."],["Current electricity","Terminal voltage versus current","terminalV","V = ε − Ir."],["Current electricity","Load power maximum","powerpeak","Maximum power at RL = r."],["Current electricity","Junction rule","junction","Incoming current equals outgoing current."],["Magnetic effects of current","Long solenoid","solenoid","Interior field approximately uniform."],["Magnetic effects of current","Helical trajectory","helix","Parallel velocity unchanged."],["Magnetic effects of current","Velocity selector","selector","v = E/B for undeflected motion."],["Magnetic effects of current","Parallel currents","currents","Parallel currents in same direction attract."],["Magnetic effects of current","Galvanometer conversion","shunt","Low resistance shunt diverts current."],["Magnetism and matter","Diamagnetic response","dia","Magnetisation opposes field."],["Magnetism and matter","Paramagnetic response","para","Magnetisation aligns with field."],["Magnetism and matter","Hysteresis loop","hysteresis","Loop area is energy loss per volume per cycle."],["Electromagnetic induction","Flux angle","fluxangle","Flux = BA cos θ, θ measured from normal."],["Electromagnetic induction","Inductor current growth","lrRise","Current rises exponentially toward ε/R."],["Electromagnetic induction","Inductor current decay","lrDecay","Current decays exponentially."],["Electromagnetic induction","Coupled coils","coupled","Changing primary current induces secondary EMF."],["Alternating current","AC sine wave","acwave","RMS = peak/√2."],["Alternating current","Inductive reactance","xl","XL = ωL."],["Alternating current","Capacitive reactance","xc","XC = 1/(ωC)."],["Alternating current","Ideal transformer","transformer","Voltage ratio equals turns ratio."],["Electromagnetic waves","Radiation intensity distance","intensity","Isotropic intensity varies as 1/r²."],["Electromagnetic waves","Charging capacitor field","displacement","Changing electric flux supplies displacement current."],["Ray optics and instruments","Plane mirror image","mirror","Virtual image equally far behind mirror."],["Ray optics and instruments","Concave mirror object beyond C","concave","Object beyond C gives real inverted image between C and F."],["Ray optics and instruments","Concave lens virtual image","diverge","Virtual upright diminished image for real object."],["Ray optics and instruments","Glass slab lateral shift","glass","Emergent ray parallel to incident ray."],["Ray optics and instruments","Prism deviation","prism","Deviation toward base."],["Ray optics and instruments","Fibre internal reflection","fiber","Guiding by total internal reflection."],["Wave optics","Constructive superposition","construct","Equal in-phase waves double amplitude."],["Wave optics","Destructive superposition","destruct","Equal opposite-phase waves cancel."],["Wave optics","Malus law graph","malus","I = I₀ cos²θ."],["Wave optics","Fringe displacement","shift","Extra optical path shifts fringes."],["Dual nature","Photocurrent saturation","saturation","Collector current saturates at sufficiently positive voltage."],["Dual nature","Intensity and photocurrent","photocurrent","Above threshold saturation current increases with intensity."],["Dual nature","X-ray short wavelength cutoff","cutoff","λmin = hc/eV."],["Atoms and nuclei","Alpha scattering","scatter","Closer approach produces larger deflection."],["Atoms and nuclei","Nuclear radius scaling","radius","R ∝ A^(1/3)."],["Atoms and nuclei","Fission schematic","fission","Heavy nucleus splits into lighter fragments."],["Semiconductors and logic","Band gap comparison","bands","Insulator gap exceeds semiconductor gap."],["Semiconductors and logic","Depletion region","depletion","Fixed ions create internal field."],["Semiconductors and logic","Full-wave output","fullwave","Both half cycles have same output polarity."],["Semiconductors and logic","AND gate","and","Output high only when both inputs high."],["Experimental skills","Balanced metre scale","balance","Clockwise and anticlockwise moments balance."],["Experimental skills","Wire extension","wireext","Extension proportional to load in elastic range."],["Experimental skills","Resonance lengths","respipe","Successive resonances differ by λ/2."]];
    const targets={"target":"Accuracy and precision","error":"Absolute and relative error","parabola":"Kinematic graphs","area":"Kinematic graphs","vector":"Vector resolution","projectile":"Projectile components","circle":"Radial and tangential acceleration","incline":"Rough incline","pulley":"Atwood machine","bank":"Banked road","vertical":"Centripetal force","springgraph":"Spring work","well":"Conservative field","collision":"General 1D collision","impulse":"Energy loss and impulse","rolling":"Pure rolling","rollL":"Angular momentum of a rolling body","torque":"Torque and couple","orbit":"Circular orbit","gravity":"Height and depth","linear":"Stress and strain","pipe":"Continuity","float":"Buoyancy","slab":"Heat conduction","heating":"Heat capacity and latent heat","pv":"First law","pv2":"Adiabatic ideal gas","gas":"Molecular pressure","distribution":"Thermal speeds","energy":"SHM energy","phase":"Equation and initial conditions","pendulum":"Simple pendulum","standing":"Standing waves","doppler":"Doppler effect in sound · extension","dipole":"Dipole moment and exact field","gauss":"Flux and Gauss law","ringfield":"Ring on axis","plates":"Capacitance and plates","capseries":"Series and parallel","parallel":"Resistor networks","ohmic":"Ohm law and slopes","wire":"Straight wire","magcircle":"Circular motion in B","magnet":"Bar magnet and field lines","torquedip":"Dipole oscillations","rod":"Motional emf","lenz":"Lenz law and induced charge","phasor":"Series RLC impedance","resonance":"Resonance","em":"Plane wave","spectrum":"EM spectrum order","lens":"Thin lens","refraction":"Snell law","tir":"Total internal reflection","ydse":"YDSE fringe positions","diffraction":"Single-slit diffraction","photo":"Einstein equation","inverse":"Matter waves","levels":"Hydrogenic energy","binding":"Mass defect and binding","diode":"Diode I–V","rectify":"Half-wave rectifier","vernier":"Vernier calipers","screw":"Screw gauge","scale":"Least count and zero error","interval":"Significant figures","bars":"Maximum propagated error","flat":"Constant acceleration","downline":"Vertical throw","triangle":"Relative motion","perp":"Closest approach","launch":"Launch from height h","twoarc":"Level ground results","radial":"Radial and tangential acceleration","friction":"Friction laws","pull":"Oblique pull","lift":"Accelerating frames","movable":"String constraints","cone":"Conical pendulum","hill":"Convex and concave roads","valley":"Convex and concave roads","work":"Work by force","stop":"Friction and stopping","fall":"Mechanical energy","loop":"Critical loop speeds","exchange":"Elastic stationary target","bounce":"Restitution","oblique":"Oblique impacts","com":"Centre of mass","axes":"Axis theorems","ringdisc":"Ring, disc and annulus","rollrace":"Rolling down incline","rodvel":"Rigid body point velocity","negcurve":"Potential and energy","ellipse":"Elliptical orbit","orbenergy":"Satellite energy","escape":"Escape speed","depth":"Hydrostatic pressure","venturi":"Bernoulli equation","capillary":"Capillarity","bubble":"Laplace pressure","terminal":"Stokes drag and terminal speed","hole":"Thermal expansion","constraint":"Constrained expansion","blackbody":"Radiation and Wien law","cool":"Convection and cooling","isoV":"Isochoric and isobaric","isoP":"Isochoric and isobaric","cycle":"Cycles and engines","fridge":"Refrigerator and heat pump","speedorder":"Thermal speeds","diatomic":"Degrees of freedom","zigzag":"Mean free path","shmspeed":"Speed and extrema","seriesSpring":"Spring networks","parallelSpring":"Spring networks","phasewave":"Period and phase","torsion":"Angular and small oscillations","wavelength":"Progressive waves","openpipe":"String and open pipe","closedpipe":"Closed pipe and resonance","beats":"Beats","reflection":"Reflection and transmission","repel":"Coulomb force","positivecurve":"Point charge field and potential","sheet":"Infinite wire and sheet","shell":"Uniform spherical shell","solidfield":"Uniform solid sphere","equip":"Potential and gradient","dielectric":"Full dielectric insertion","sharing":"Charge sharing","chargecurve":"RC charging and discharge · extension","decay":"RC charging and discharge · extension","drift":"Current and drift","bridge":"Wheatstone and metre bridge","terminalV":"Cell and terminal voltage","powerpeak":"Maximum power transfer","junction":"Kirchhoff rules","solenoid":"Solenoid and toroid","helix":"Helix and selector","selector":"Helix and selector","currents":"Conductor force","shunt":"Moving coil galvanometer","dia":"Dia-, para- and ferromagnets","para":"Dia-, para- and ferromagnets","hysteresis":"Temperature and hysteresis","fluxangle":"Flux and Faraday law","lrRise":"Self-inductance","lrDecay":"LR transient","coupled":"Mutual induction","acwave":"Sinusoid and RMS","xl":"Reactance","xc":"Reactance","transformer":"Transformer","intensity":"Energy and intensity","displacement":"Displacement current","mirror":"Plane mirror","concave":"Mirror image cases","diverge":"Lens image cases","glass":"Parallel slab","prism":"Prism geometry","fiber":"Optical fibre","construct":"Interference intensity","destruct":"Interference intensity","malus":"Polarisation and Malus law","shift":"Fringe shifts","saturation":"Photoelectric threshold","photocurrent":"Einstein equation","cutoff":"X-ray cutoff · extension","scatter":"Rutherford scattering","radius":"Nuclear size and density","fission":"Fission, fusion and Q value","bands":"Bands and carriers","depletion":"PN junction","fullwave":"Full-wave rectifier","and":"AND, OR, NOT","balance":"Metre scale moments","wireext":"Young modulus by extension","respipe":"Resonance tube"};
    const list=bank.filter(x=>x[0]===name && (!target || targets[x[2]]===target));
    if(!list.length)return '';
    const p=(d,c='')=>'<path d="'+d+'" class="'+c+'"/>';
    const a=(x,y,X,Y)=>{const t=Math.atan2(Y-y,X-x),h=8;return p('M'+x+' '+y+'L'+X+' '+Y+'M'+(X-h*Math.cos(t-.5))+' '+(Y-h*Math.sin(t-.5))+'L'+X+' '+Y+'L'+(X-h*Math.cos(t+.5))+' '+(Y-h*Math.sin(t+.5)),'accent');};
    const t=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="12" fill="currentColor" stroke="none">'+s+'</text>';
    const c=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
    const b=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2"/>';
    const ax=(x='x',y='y')=>p('M35 12V125H300','gridline')+t(306,142,x)+t(19,17,y);
    const graph=(d,x,y)=>ax(x,y)+p(d,'accent');
    const wave=(fn,x0=35,x1=300)=>p(Array.from({length:100},(_,i)=>{let x=x0+(x1-x0)*i/99;return (i?'L':'M')+x.toFixed(1)+' '+fn(i/99).toFixed(1)}).join(' '),'accent');
    function draw(k){
      switch(k){
      case 'target':return c(90,72,48)+c(90,72,24)+c(235,72,48)+c(235,72,24)+[[-3,2],[3,-2],[1,4]].map(([x,y])=>c(90+x,72+y,2)+c(255+x,55+y,2)).join('')+t(90,139,'Accurate')+t(235,139,'Biased');
      case 'error':return ax('trial','value')+[70,130,190,250].map((x,i)=>{let y=[60,72,52,65][i];return c(x,y,3)+p('M'+x+' '+(y-15)+'v30m-6 0h12m-12 -30h12');}).join('');
      case 'parabola':return graph('M35 125Q165 125 285 25','t','x');
      case 'area':return ax('t','v')+'<path d="M35 125V95L280 25V125Z" fill="currentColor" opacity=".13"/>'+p('M35 95L280 25','accent')+t(170,108,'displacement');
      case 'vector':return a(50,115,190,115)+a(190,115,260,35)+a(50,115,260,35)+t(120,135,'A')+t(245,90,'B')+t(145,60,'A + B');
      case 'projectile':return p('M25 125Q165 -65 305 125')+a(165,30,230,30)+a(165,30,165,78)+t(230,20,'v')+t(180,76,'g');
      case 'circle':case 'orbit':case 'magcircle':return c(155,77,48)+a(203,77,203,22)+a(203,77,155,77)+t(225,25,'v')+t(180,96,k==='orbit'?'Fg':k==='magcircle'?'FB':'a')+c(155,77,3);
      case 'incline':return p('M30 130H280L280 30Z')+'<g transform="translate(155 80) rotate(-22)">'+b(-20,-20,40,30)+'</g>'+a(155,80,155,132)+a(155,80,130,20)+a(155,80,215,56)+t(170,135,'mg')+t(117,20,'N')+t(225,53,'f (if sliding down)');
      case 'pulley':return c(160,35,22)+p('M138 35V95M182 35V110')+b(122,95,32,30)+b(166,110,32,30)+a(110,110,110,65)+a(210,110,210,145)+t(95,65,'a')+t(225,143,'a');
      case 'bank':return p('M35 125L285 45')+'<g transform="translate(160 82) rotate(-18)">'+b(-20,-15,40,25)+'</g>'+a(160,82,160,135)+a(160,82,140,20)+t(177,136,'mg')+t(130,18,'N')+a(160,82,105,82)+t(85,76,'inward');
      case 'vertical':return c(160,82,48)+c(160,34,4)+a(156,34,156,77)+a(164,34,164,98)+t(145,78,'T')+t(182,98,'mg ↓');
      case 'springgraph':return ax('x','F')+'<path d="M35 125L275 25V125Z" fill="currentColor" opacity=".14"/>'+p('M35 125L275 25','accent')+t(220,108,'½kx²');
      case 'well':return graph('M45 25Q165 220 285 25','x','U')+t(165,116,'stable');
      case 'collision':return c(80,48,18)+c(240,48,18)+a(100,48,145,48)+a(220,48,175,48)+c(80,112,18)+c(240,112,18)+a(60,112,20,112)+a(260,112,300,112)+t(160,23,'Before')+t(160,95,'After (example)');
      case 'impulse':return ax('t','F')+'<path d="M35 125Q165 -65 295 125Z" fill="currentColor" opacity=".15"/>'+p('M35 125Q165 -65 295 125','accent')+t(165,95,'Impulse');
      case 'rolling':case 'rollL':return p('M30 128H300')+c(150,78,50)+c(150,78,3)+a(150,78,220,78)+a(150,28,290,28)+t(250,68,'vCM')+t(260,18,'2vCM')+t(150,145,k==='rollL'?'P: L = Iω + MvR':'P: v = 0')+p('M110 55A46 46 0 0 1 178 42','accent')+a(172,38,178,42);
      case 'torque':return p('M50 110H250')+c(50,110,5)+a(250,110,250,35)+t(260,30,'F')+t(150,130,'lever arm r')+t(50,100,'O');
      case 'gravity':return ax('r','g')+p('M35 125L140 25','accent')+wave(z=>125-100/Math.pow(1+1.5*z,2),140,300)+t(140,142,'R');
      case 'linear':return graph('M35 125L280 25','strain','stress');
      case 'pipe':return p('M20 30H100L180 55H310M20 120H100L180 95H310')+a(45,75,95,75)+a(195,75,290,75)+t(65,62,'v₁')+t(245,48,'v₂ > v₁');
      case 'float':return p('M20 75H300','gridline')+b(125,50,70,55)+a(160,77,160,15)+a(160,77,160,140)+t(182,20,'FB')+t(182,140,'mg');
      case 'slab':return b(100,30,120,90)+a(35,75,285,75)+t(50,50,'Hot')+t(275,50,'Cold')+t(160,142,'Heat flow');
      case 'heating':return graph('M35 125L90 85H150L205 45H265L295 20','heat','T');
      case 'pv':return ax('V','P')+'<path d="M55 125V25Q110 75 285 100V125Z" fill="currentColor" opacity=".15"/>'+p('M55 25Q110 75 285 100','accent')+t(170,115,'Work');
      case 'pv2':return ax('V','P')+wave(z=>125-100/(1+3*z),55,295)+wave(z=>125-100/Math.pow(1+3*z,1.4),55,295)+t(245,85,'isothermal')+t(245,117,'adiabatic');
      case 'gas':return b(35,15,250,115)+[[65,40,90,25],[130,75,160,50],[220,45,260,65],[80,100,55,75],[210,100,180,120]].map(([x,y,X,Y])=>c(x,y,4)+a(x,y,X,Y)).join('');
      case 'distribution':return ax('speed','f(v)')+wave(z=>125-95*(z*5)**2*Math.exp(1-(z*5)**2));
      case 'energy':return ax('x','E')+wave(z=>125-95*(2*z-1)**2)+wave(z=>30+95*(2*z-1)**2)+t(167,23,'K')+t(167,142,'0')+t(55,22,'U');
      case 'phase':return c(145,75,55)+a(145,75,184,36)+p('M184 36V75H145','gridline')+t(175,90,'x')+t(190,25,'A');
      case 'pendulum':return p('M95 15H225M160 15V125','gridline')+p('M160 15L215 110')+c(215,110,10)+a(215,110,215,145)+a(215,110,175,133)+t(235,145,'mg')+t(150,140,'restoring');
      case 'standing':return p('M35 75H295','gridline')+wave(z=>75-45*Math.sin(3*Math.PI*z))+wave(z=>75+45*Math.sin(3*Math.PI*z))+[35,122,208,300].map(x=>c(x,75,3)).join('')+t(165,145,'Nodes at intersections');
      case 'doppler':return [25,45,65,85].map((r,i)=>c(190-i*15,75,r)).join('')+a(190,75,250,75)+t(255,65,'source v');
      case 'dipole':case 'magnet':return c(85,75,12)+c(235,75,12)+t(85,79,k==='dipole'?'+':'N')+t(235,79,k==='dipole'?'−':'S')+p('M97 75H223M85 63C85 5 235 5 235 63M85 87C85 145 235 145 235 87')+a(150,75,175,75)+a(150,20,175,20)+a(150,130,175,130);
      case 'gauss':return c(160,75,55)+c(160,75,8)+t(160,79,'+')+Array.from({length:8},(_,i)=>{let q=i*Math.PI/4;return a(160+15*Math.cos(q),75+15*Math.sin(q),160+67*Math.cos(q),75+67*Math.sin(q));}).join('');
      case 'ringfield':return '<ellipse cx="80" cy="75" rx="25" ry="55"/>'+p('M80 75H290','gridline')+a(235,75,285,93)+a(235,75,285,57)+p('M80 20L235 75M80 130L235 75','gridline')+a(235,75,295,75)+t(270,65,'E net');
      case 'plates':return p('M80 15V135M240 15V135')+[35,60,85,110].map(y=>t(65,y,'+')+t(255,y,'−')+a(90,y,230,y)).join('');
      case 'capseries':return p('M25 75H90M90 40V110M105 40V110M105 75H215M215 40V110M230 40V110M230 75H300')+t(97,130,'C₁')+t(222,130,'C₂')+t(160,55,'Q equal');
      case 'parallel':return p('M30 75H60V35H115M60 75V115H115M205 35H260V115H205M260 75H300')+b(115,25,90,20)+b(115,105,90,20)+t(160,39,'R₁')+t(160,119,'R₂');
      case 'ohmic':return graph('M35 125L280 25','I','V');
      case 'wire':return c(160,75,8)+c(160,75,2)+c(160,75,32)+c(160,75,58)+a(160,17,145,19)+a(160,43,145,47)+t(250,75,'I out of page');
      case 'torquedip':return a(40,30,280,30)+a(40,120,280,120)+a(160,75,205,40)+t(220,45,'μ')+t(285,20,'B')+t(160,100,'τ aligns μ');
      case 'rod':return p('M35 35H290M35 115H290M35 35V115M190 35V115')+a(190,75,260,75)+t(270,65,'v')+t(205,28,'+')+t(205,130,'−')+t(100,75,'× B inward');
      case 'lenz':return c(205,75,50)+b(25,55,75,40)+t(82,79,'N')+a(100,75,145,75)+t(205,79,'N face')+t(205,140,'Approaching magnet');
      case 'phasor':return a(40,120,240,120)+a(240,120,240,35)+a(40,120,240,35)+t(145,140,'R')+t(275,75,'XL − XC')+t(140,65,'Z');
      case 'resonance':return ax('ω','I')+wave(z=>125-100/Math.sqrt(1+100*(z-.5)**2))+t(167,142,'ω₀');
      case 'em':return p('M20 90H300','gridline')+wave(z=>90-55*Math.sin(4*Math.PI*z),20,300)+wave(z=>90+20*Math.sin(4*Math.PI*z),20,300)+t(60,20,'E')+t(80,120,'B (perspective)')+a(265,90,305,90);
      case 'spectrum':return a(20,75,305,75)+['Radio','Micro','IR','Visible','UV','X','γ'].map((s,i)=>t(30+i*44,i%2?105:55,s)).join('')+t(160,140,'Frequency increases →');
      case 'lens':return p('M20 75H300','gridline')+p('M160 10Q130 75 160 140Q190 75 160 10')+a(60,75,60,35)+p('M60 35H160L260 115M60 35L260 115','accent')+a(260,75,260,115)+c(210,75,3)+t(210,90,'F');
      case 'refraction':return p('M20 75H300M160 10V140','gridline')+a(80,15,160,75)+a(160,75,195,135)+t(245,55,'n₁')+t(245,100,'n₂ > n₁');
      case 'tir':return p('M20 75H300M160 10V140','gridline')+a(65,135,160,75)+a(160,75,255,135)+t(250,45,'lower n')+t(160,145,'higher n');
      case 'ydse':return p('M70 10V45M70 52V98M70 105V140M280 10V140')+p('M70 48L280 35M70 102L280 35','accent')+t(50,48,'S₁')+t(50,105,'S₂')+t(295,35,'P');
      case 'diffraction':return ax('angle','I')+wave(z=>{let x=(z-.5)*6*Math.PI;return 125-100*(Math.abs(x)<.001?1:Math.sin(x)/x)**2;});
      case 'photo':return graph('M105 125L285 25','f','Vs')+t(105,142,'f₀');
      case 'inverse':return ax('p','λ')+wave(z=>125-100/(1+5*z));
      case 'levels':return p('M50 125H270M50 55H270M50 32H270M50 20H270')+a(155,32,155,125)+t(285,125,'1')+t(285,55,'2')+t(285,32,'3')+t(180,90,'hf');
      case 'binding':return graph('M35 125Q65 35 110 28Q160 20 295 48','A','BE/A')+t(125,18,'Fe region');
      case 'diode':return p('M20 90H300M150 10V145','gridline')+p('M25 96H150Q220 96 240 20','accent')+t(305,105,'V')+t(135,15,'I');
      case 'rectify':return p('M20 45H300M20 115H300','gridline')+wave(z=>45-28*Math.sin(4*Math.PI*z),20,300)+wave(z=>115-28*Math.max(0,Math.sin(4*Math.PI*z)),20,300)+t(35,15,'Input')+t(40,85,'Output');
      case 'vernier':return p('M30 50H290M50 100H280')+Array.from({length:11},(_,i)=>p('M'+(30+i*24)+' 50v15M'+(50+i*21.6)+' 100v-15')).join('')+t(160,30,'Main scale')+t(160,125,'Vernier scale');
      case 'screw':return b(40,50,160,45)+b(200,35,65,75)+p('M40 72H200')+Array.from({length:8},(_,i)=>p('M'+(55+i*18)+' 72v-10')).join('')+t(120,120,'Sleeve')+t(235,130,'Thimble');

      case 'scale':return p('M40 50H280M55 95H295')+Array.from({length:9},(_,i)=>p('M'+(40+i*30)+' 50v15M'+(55+i*27)+' 95v-15')).join('')+t(40,40,'0')+t(55,115,'0')+t(160,140,'Positive offset');
      case 'interval':return p('M35 75H285M80 65V85M160 60V90M240 65V85')+t(80,105,'1.45')+t(160,105,'1.5')+t(240,105,'1.55')+p('M80 55H240','accent');
      case 'bars':return b(50,90,45,35)+b(115,70,45,55)+b(210,35,45,90)+t(72,145,'Δa/a')+t(137,145,'Δb/b')+t(232,145,'Sum');
      case 'flat':return ax('t','a')+p('M35 65H280','accent')+t(160,55,'constant a');
      case 'downline':return p('M35 10V140M35 75H300','gridline')+p('M35 20L285 130','accent')+t(165,68,'v = 0')+t(300,90,'t')+t(20,15,'v');
      case 'triangle':return a(45,120,245,120)+a(45,120,120,40)+a(120,40,245,120)+t(145,140,'object')+t(65,55,'observer')+t(210,65,'relative');
      case 'perp':return p('M30 110H290M160 110V25M160 100H170V110')+c(160,25,5)+a(190,110,280,110)+t(175,60,'minimum r');
      case 'launch':return p('M35 30V130H300','gridline')+p('M35 30Q165 30 285 130','accent')+a(35,30,100,30)+t(75,20,'u');
      case 'twoarc':return p('M30 125H290','gridline')+p('M30 125Q160 35 290 125M30 125Q160 -95 290 125','accent')+t(160,140,'same range');
      case 'radial':return c(150,80,48)+a(198,80,150,80)+a(198,80,198,25)+t(170,98,'ar')+t(215,25,'at');
      case 'friction':return ax('applied F','f')+p('M35 125L160 25M160 48H285','accent')+p('M160 25V48','gridline')+t(165,17,'μsN')+t(260,40,'μkN');
      case 'pull':return p('M30 120H290')+b(125,80,60,40)+a(155,100,245,40)+a(155,100,155,30)+a(155,100,155,140)+t(255,35,'F')+t(140,25,'N')+t(170,140,'mg');
      case 'lift':return b(95,20,130,115)+b(140,90,40,35)+a(160,105,160,45)+a(240,95,240,35)+t(260,30,'a')+t(175,45,'N');
      case 'movable':return p('M60 20H260M100 20V85M180 85V20H240V110')+c(140,85,40)+b(125,125,30,18)+t(140,145,'load');
      case 'cone':return p('M160 15V110','gridline')+p('M160 15L225 110')+'<ellipse cx="160" cy="110" rx="65" ry="18"/>'+c(225,110,5)+a(225,110,190,59)+a(225,110,225,145)+t(195,55,'T')+t(245,145,'mg');
      case 'hill':case 'valley':return p(k==='hill'?'M25 125Q160 -65 295 125':'M25 25Q160 215 295 25')+b(140,k==='hill'?10:100,40,20)+a(160,k==='hill'?20:110,160,k==='hill'?65:145)+a(160,k==='hill'?20:110,160,k==='hill'?2:45)+t(180,k==='hill'?65:145,'mg')+t(180,k==='hill'?12:45,'N');
      case 'work':return b(50,90,40,30)+a(70,105,200,40)+a(70,125,250,125)+p('M70 105H200','gridline')+t(200,30,'F')+t(250,140,'s')+t(115,95,'θ');
      case 'stop':return ax('u','distance')+wave(z=>125-100*z*z);
      case 'fall':return b(65,25,35,100)+b(220,25,35,100)+p('M65 25H100M220 25H255')+'<rect x="65" y="25" width="35" height="100" fill="#64748b" opacity=".4"/><rect x="220" y="25" width="35" height="100" fill="#64748b" opacity=".4"/>'+t(82,145,'U initial')+t(237,145,'K final')+a(115,75,205,75);
      case 'loop':return c(160,80,55)+c(160,25,5)+a(160,25,160,70)+t(180,65,'mg')+t(230,25,'T = 0');
      case 'exchange':return c(65,40,15)+c(220,40,15)+a(80,40,145,40)+c(65,110,15)+c(220,110,15)+a(235,110,295,110)+t(160,20,'Before')+t(160,90,'After');
      case 'bounce':return p('M260 15V140')+c(180,50,12)+a(195,50,250,50)+c(180,105,12)+a(165,105,115,105)+t(130,40,'u')+t(110,95,'eu');
      case 'oblique':return p('M260 10V140')+a(120,20,260,75)+a(260,75,120,130)+p('M100 75H260','gridline')+t(145,65,'normal');
      case 'com':return c(60,75,15)+c(260,75,28)+p('M60 75H260')+c(205,75,4)+t(205,105,'CM')+t(60,115,'m')+t(260,115,'M');
      case 'axes':return b(80,35,160,90)+p('M130 10V145M220 10V145','gridline')+a(130,75,220,75)+t(175,65,'d')+t(130,15,'CM');
      case 'ringdisc':return c(85,75,50)+c(235,75,50)+'<circle cx="235" cy="75" r="49" fill="currentColor" opacity=".15"/>'+t(85,140,'MR²')+t(235,140,'MR²/2');
      case 'rollrace':return p('M30 20L290 130')+c(190,69,20)+c(110,35,20)+t(190,35,'disc')+t(110,10,'ring');
      case 'rodvel':return p('M45 100H275')+c(45,100,5)+a(120,100,120,75)+a(200,100,200,50)+a(275,100,275,20)+t(45,120,'axis');
      case 'negcurve':return p('M35 10V140M35 25H300','gridline')+wave(z=>25+105/(1+7*z))+t(20,20,'V')+t(300,40,'r');
      case 'ellipse':return '<ellipse cx="160" cy="75" rx="125" ry="55"/>'+c(48,75,5)+c(272,75,3)+c(160,20,4)+t(48,95,'focus')+t(160,12,'satellite');
      case 'orbenergy':return p('M35 60H290','gridline')+b(60,25,45,35)+b(135,60,45,70)+b(210,60,45,35)+t(82,18,'K')+t(157,145,'U')+t(232,110,'E');
      case 'escape':return p('M35 75H290','gridline')+t(160,65,'E = 0')+a(160,110,160,20)+t(225,30,'unbound')+t(225,125,'bound');
      case 'depth':return graph('M35 125L280 25','depth','P');
      case 'venturi':return p('M20 25H95L150 55H220L290 25M20 125H95L150 95H220L290 125M65 25V5M185 55V35')+a(45,75,90,75)+a(155,75,215,75)+t(65,15,'P₁')+t(185,30,'P₂ lower');
      case 'capillary':return p('M20 100H300M65 15V130M100 15V130M220 15V130M255 15V130M65 50Q82 65 100 50M220 120Q237 105 255 120')+t(82,35,'rise')+t(237,140,'depression');
      case 'bubble':return c(85,75,42)+c(235,75,42)+c(235,75,37)+t(85,135,'2S/R')+t(235,135,'4S/R');
      case 'terminal':case 'chargecurve':case 'lrRise':return ax('t',k==='terminal'?'v':k==='chargecurve'?'V':'I')+wave(z=>125-95*(1-Math.exp(-5*z)))+p('M35 30H300','gridline');
      case 'hole':return b(40,40,90,90)+c(85,85,18)+b(180,20,120,120)+c(240,80,24)+a(135,75,175,75);
      case 'constraint':return p('M45 25V125M275 25V125')+b(45,60,230,30)+a(15,75,45,75)+a(305,75,275,75)+t(160,110,'compression');
      case 'blackbody':return ax('λ','I')+wave(z=>125-95*(z*7)**3*Math.exp(3-3*z*7))+wave(z=>125-48*(z*3.5)**3*Math.exp(3-3*z*3.5))+t(85,20,'hotter');
      case 'cool':case 'decay':case 'lrDecay':return ax('t',k==='cool'?'ΔT':k==='decay'?'V':'I')+wave(z=>125-100*Math.exp(-5*z));
      case 'isoV':return ax('V','P')+a(160,110,160,25)+t(190,65,'V fixed');
      case 'isoP':return ax('V','P')+a(60,55,280,55)+t(170,45,'P fixed');
      case 'cycle':return ax('V','P')+a(75,35,255,35)+a(255,35,255,105)+a(255,105,75,105)+a(75,105,75,35)+t(165,75,'net work');
      case 'fridge':return b(20,55,75,45)+b(125,55,70,45)+b(225,55,75,45)+a(95,75,125,75)+a(195,75,225,75)+a(160,140,160,100)+t(57,80,'Cold')+t(262,80,'Hot')+t(160,80,'Pump')+t(180,140,'W');
      case 'speedorder':return a(25,75,300,75)+[80,155,230].map((x,i)=>p('M'+x+' 65v20')+t(x,105,['vp','mean','rms'][i])).join('');
      case 'diatomic':return c(110,75,25)+c(210,75,25)+p('M135 75H185M160 15V135','gridline')+p('M140 40Q160 20 180 40','accent')+t(160,145,'rotation axis');
      case 'zigzag':return p('M25 100L75 30L140 80L200 25L285 100','accent')+[[75,30],[140,80],[200,25]].map(([x,y])=>c(x,y,4)).join('');
      case 'shmspeed':return ax('x','speed')+wave(z=>125-100*Math.sqrt(Math.max(0,1-(2*z-1)**2)))+t(35,140,'−A')+t(300,140,'A');
      case 'seriesSpring':case 'parallelSpring':{const sp=(x,y,h)=>p(Array.from({length:13},(_,i)=>(i?'L':'M')+(x+(i===0||i===12?0:i%2?9:-9))+' '+(y+i*h/12)).join(' '));return p('M70 15H250')+(k==='seriesSpring'?sp(160,15,55)+sp(160,70,55)+b(140,125,40,18):sp(100,15,95)+sp(220,15,95)+b(80,110,160,25));}
      case 'phasewave':return p('M20 75H300','gridline')+wave(z=>75-45*Math.cos(4*Math.PI*z),20,300)+wave(z=>75+45*Math.sin(4*Math.PI*z),20,300)+t(40,20,'x')+t(75,135,'v');
      case 'torsion':return p('M120 15H200M160 15V75')+'<ellipse cx="160" cy="90" rx="90" ry="25"/>'+p('M95 120Q160 150 225 120','accent')+t(160,145,'restoring torque');
      case 'wavelength':return p('M20 75H300','gridline')+wave(z=>75-45*Math.sin(4*Math.PI*z),20,300)+a(55,20,195,20)+t(125,15,'λ');
      case 'openpipe':case 'closedpipe':return p('M30 25H290M30 125H290'+(k==='closedpipe'?'M30 25V125':''))+wave(z=>75-40*(k==='openpipe'?Math.cos(Math.PI*z):Math.sin(Math.PI*z/2)),30,290)+wave(z=>75+40*(k==='openpipe'?Math.cos(Math.PI*z):Math.sin(Math.PI*z/2)),30,290)+t(160,145,k==='openpipe'?'λ/2':'λ/4');
      case 'beats':return p('M20 75H300','gridline')+wave(z=>75-45*Math.cos(3*Math.PI*z)*Math.sin(30*Math.PI*z),20,300);
      case 'reflection':return p('M20 75H290M290 10V140','gridline')+p('M30 75Q65 -5 100 75M180 75Q215 155 250 75','accent')+a(100,35,160,35)+a(180,115,120,115);
      case 'repel':return c(100,75,18)+c(220,75,18)+t(100,79,'+')+t(220,79,'+')+a(80,75,25,75)+a(240,75,295,75);
      case 'positivecurve':case 'xc':return ax(k==='xc'?'ω':'r',k==='xc'?'XC':'V')+wave(z=>125-100/(1+7*z));
      case 'sheet':return p('M160 10V140')+[35,75,115].map(y=>a(150,y,50,y)+a(170,y,270,y)+t(160,y,'+')).join('');
      case 'shell':return ax('r','E')+p('M35 125H135M135 125V25','accent')+wave(z=>125-100/(1+2*z)**2,135,300)+t(135,142,'R');
      case 'solidfield':return ax('r','E')+p('M35 125L135 25','accent')+wave(z=>125-100/(1+2*z)**2,135,300)+t(135,142,'R');
      case 'equip':return [25,45,65].map(r=>c(160,75,r)).join('')+a(160,75,250,75)+t(255,65,'E');
      case 'dielectric':return p('M75 15V135M245 15V135')+b(100,20,120,110)+t(160,80,'κ')+t(55,75,'+')+t(265,75,'−');
      case 'sharing':return p('M60 30H260M60 120H260M60 30V65M60 85V120M260 30V65M260 85V120M40 65H80M40 85H80M240 65H280M240 85H280')+t(160,75,'same V');
      case 'drift':return b(25,45,270,60)+[70,150,230].map(x=>c(x,75,5)+a(x,75,x-30,75)).join('')+a(40,25,280,25)+t(160,15,'I');
      case 'bridge':return p('M30 75L160 15L290 75L160 135Z M160 15V135')+c(160,75,15)+t(160,79,'G')+t(80,35,'R₁')+t(240,35,'R₂')+t(80,125,'R₃')+t(240,125,'R₄');
      case 'terminalV':return graph('M35 25L285 125','I','V')+t(60,18,'ε');
      case 'powerpeak':return ax('RL/r','P')+wave(z=>125-100*4*(z*5)/(1+z*5)**2)+t(88,140,'1');
      case 'junction':return a(30,35,160,75)+a(30,115,160,75)+a(160,75,290,75)+t(60,25,'I₁')+t(60,135,'I₂')+t(250,65,'I₃');
      case 'solenoid':return p('M30 40H290M30 110H290')+Array.from({length:10},(_,i)=>'<ellipse cx="'+(40+i*26)+'" cy="75" rx="12" ry="40"/>').join('')+a(45,75,285,75);
      case 'helix':return p('M20 75H300','gridline')+wave(z=>75-45*Math.sin(8*Math.PI*z),20,300)+a(230,75,300,75)+t(160,140,'projection of helix');
      case 'selector':return p('M30 25H290M30 125H290')+a(60,75,270,75)+a(160,75,160,30)+a(160,75,160,120)+t(180,35,'FE')+t(180,120,'FB');
      case 'currents':return a(85,125,85,20)+a(235,125,235,20)+a(85,75,145,75)+a(235,75,175,75)+t(85,15,'I₁')+t(235,15,'I₂');
      case 'shunt':return p('M30 75H65V35H145M175 35H255V115H195M65 75V115H125M255 75H290')+c(160,35,15)+t(160,39,'G')+b(125,105,70,20)+t(160,119,'S');
      case 'dia':case 'para':return a(25,25,295,25)+b(95,50,130,70)+a(k==='dia'?205:115,85,k==='dia'?115:205,85)+t(160,15,'B')+t(160,140,'M');
      case 'hysteresis':return p('M20 75H300M160 10V140','gridline')+p('M35 120C110 120 110 25 285 25C210 25 210 120 35 120Z','accent')+t(300,90,'H')+t(145,15,'B');
      case 'fluxangle':return '<ellipse cx="150" cy="85" rx="90" ry="25"/>'+a(150,85,150,15)+a(150,85,245,25)+t(135,15,'n')+t(250,20,'B')+t(180,45,'θ');
      case 'coupled':case 'transformer':return p('M140 15V135M180 15V135')+[75,245].map((x,j)=>Array.from({length:j?6:4},(_,i)=>'<ellipse cx="'+x+'" cy="'+(30+i*(j?16:24))+'" rx="40" ry="8"/>').join('')).join('')+t(75,145,'Primary')+t(245,145,'Secondary');
      case 'acwave':return p('M20 75H300','gridline')+wave(z=>75-50*Math.sin(4*Math.PI*z),20,300)+t(55,15,'peak');
      case 'xl':return graph('M35 125L285 25','ω','XL');
      case 'intensity':return ax('r','I')+wave(z=>125-100/(1+4*z)**2);
      case 'displacement':return p('M100 20V130M220 20V130M20 75H100M220 75H300')+[40,75,110].map(y=>a(110,y,210,y)).join('')+t(160,145,'changing E');
      case 'mirror':return p('M160 10V140')+a(65,115,65,40)+p('M255 115V40','gridline')+t(65,135,'Object')+t(255,135,'Image');
      case 'concave':return p('M20 75H300','gridline')+p('M280 10Q310 75 280 140')+a(35,75,35,35)+p('M35 35H292L120 110M35 35L292 75L120 102','accent')+t(205,90,'F')+t(120,90,'C');
      case 'diverge':return p('M20 75H300','gridline')+p('M145 10Q175 75 145 140H175Q145 75 175 10Z')+a(45,75,45,35)+p('M45 35H160L290 5M45 35L290 120','accent')+p('M160 35L80 54','gridline')+t(80,90,'F');
      case 'glass':return p('M20 45H300M20 105H300')+p('M65 5L120 45L150 105L205 145','accent')+p('M120 15V75M150 75V135','gridline');
      case 'prism':return p('M160 15L65 125H255Z')+p('M20 45L115 67L205 80L300 125','accent')+t(160,145,'base');
      case 'fiber':return p('M20 30H300M20 120H300')+p('M20 75L80 30L170 120L260 30L300 70','accent');
      case 'construct':case 'destruct':return p('M20 35H300M20 85H300M20 130H300','gridline')+wave(z=>35-18*Math.sin(4*Math.PI*z),20,300)+wave(z=>85-(k==='construct'?18:-18)*Math.sin(4*Math.PI*z),20,300)+wave(z=>130-(k==='construct'?18:0)*Math.sin(4*Math.PI*z),20,300);
      case 'malus':return ax('θ','I')+wave(z=>125-100*Math.cos(Math.PI*z/2)**2)+t(300,140,'90°');
      case 'shift':return [0,1].map(j=>Array.from({length:6},(_,i)=>b(35+i*45+j*15,25+j*65,12,40)).join('')).join('')+t(160,145,'shifted fringes');
      case 'saturation':return ax('V','I')+wave(z=>125-90*(1-Math.exp(-5*z)))+t(230,25,'saturation');
      case 'photocurrent':return ax('intensity','Is')+p('M35 125L280 25','accent');
      case 'cutoff':return ax('λ','I')+p('M35 125H100Q150 -20 290 105','accent')+t(100,140,'λmin');
      case 'scatter':return c(160,75,8)+p('M20 35Q140 35 290 5M20 110Q150 110 290 135M20 70Q135 70 100 15','accent')+t(160,95,'nucleus');
      case 'radius':return ax('A','R')+wave(z=>125-100*Math.cbrt(z));
      case 'fission':return c(70,75,38)+a(115,75,180,75)+c(235,45,23)+c(235,110,19)+t(70,130,'heavy')+t(235,145,'fragments');
      case 'bands':return [65,160,255].map((x,i)=>b(x-30,20,60,25)+b(x-30,45+[0,20,55][i],60,25)+t(x,145,['Metal*','Semi','Insulator'][i])).join('')+t(65,15,'*no gap');
      case 'depletion':return b(30,35,130,80)+b(160,35,130,80)+p('M130 35V115M190 35V115','gridline')+t(80,75,'p')+t(240,75,'n')+t(145,60,'−')+t(175,60,'+')+a(185,90,135,90);
      case 'fullwave':return p('M20 45H300M20 115H300','gridline')+wave(z=>45-28*Math.sin(4*Math.PI*z),20,300)+wave(z=>115-28*Math.abs(Math.sin(4*Math.PI*z)),20,300);
      case 'and':return p('M30 50H100M30 100H100M100 25H160A50 50 0 0 1 160 125H100ZM210 75H290')+t(25,45,'A')+t(25,95,'B')+t(280,65,'Y');
      case 'balance':return p('M30 65H290M160 65L140 100H180Z')+p('M70 65V105M250 65V105')+b(50,105,40,25)+b(230,105,40,25)+t(160,145,'Στ = 0');
      case 'wireext':return p('M80 15H240M160 15V100')+b(140,100,40,35)+p('M190 15V80M185 80H195M185 100H195')+t(220,95,'ΔL');
      case 'respipe':return p('M65 15V135H255V15M65 100H255')+wave(z=>160,65,255)+p('M120 100Q200 65 120 15M200 100Q120 65 200 15','accent')+t(160,145,'water surface');
      default:return '';
      }
    }
    const questions=["What distinguishes accuracy from precision?","What does the error bar represent?","What does the slope represent?","What does the shaded area represent?","How do you construct the resultant?","Which velocity component vanishes at the peak?","Where does centripetal acceleration point?","Which direction does friction oppose?","How are the two accelerations related?","Which force component supplies centripetal acceleration?","Which forces point inward at the top?","What does the shaded area equal?","Where is stable equilibrium?","Which quantity is conserved?","What does the shaded area represent?","What are the top and contact velocities?","What two contributions form angular momentum?","Which distance determines torque?","What supplies centripetal force?","How does gravity vary with radius?","What is the initial slope?","Where is speed greater?","What determines buoyant force?","Which way does heat flow?","Why are there plateaus?","What does the area represent?","Which curve is steeper?","How does gas exert pressure?","What does the peak represent?","Where is kinetic energy maximum?","How does circular motion generate SHM?","Which component restores equilibrium?","Where are nodes and antinodes?","Where are wavefronts compressed?","Which way does the field point?","What determines net flux?","Which field components cancel?","Which way does the field point?","Which quantity is equal?","Which quantity is equal?","What is the slope?","Which way does the field circulate?","Why is speed unchanged?","How do field lines close?","Which way does torque act?","Which end becomes positive?","What change does induction oppose?","How do reactances combine?","When is current maximum?","How are E and B oriented?","Which end has higher frequency?","Where do the principal rays meet?","Which way does the ray bend?","What conditions produce total internal reflection?","What determines phase difference?","How wide is the central maximum?","What is the slope?","How does wavelength depend on momentum?","What determines emitted photon energy?","Why can fusion release energy?","How does forward current change?","Which half cycle passes?","How is the fractional reading obtained?","How is least count calculated?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?","What physical relationship does this diagram represent?"]; 
    const card=([_,title,k,cue])=>{
      const id=name+'/'+k, q=questions[bank.findIndex(x=>x[2]===k)];
      const svg='<svg viewBox="0 0 320 150" role="img" aria-label="'+esc(title)+'" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round" style="width:100%;height:auto">'+draw(k)+'</svg>';
      const rating='<div class="rv-visual-rating" data-visual="'+esc(id)+'">'+['Forgot','Partial','Remembered'].map(v=>'<button type="button" class="rv-button" data-rating="'+v+'">'+v+'</button>').join('')+'</div>';
      const prompt='<p><strong>'+esc(q)+'</strong></p>';
      const body=visualMode==='Reverse Recall'?'<details><summary>Reveal diagram</summary>'+svg+'<figcaption>'+esc(cue)+'</figcaption></details>':visualMode==='Recall'?svg.replace(/<text\b[^>]*>.*?<\/text>/g,'').replace(/aria-label="[^"]*"/,'aria-label="Unlabelled recall diagram"')+prompt+'<details><summary>Reveal labels and cue</summary>'+svg+'<figcaption>'+esc(cue)+'</figcaption></details>':svg+'<figcaption>'+esc(cue)+'</figcaption>'+(visualMode==='Learn'?'<details><summary>Test yourself</summary>'+prompt+'<details><summary>Answer</summary>'+esc(cue)+'</details></details>':'');
      return '<figure class="rv-diagram" style="margin:8px 0;min-width:0"><strong>'+esc(title)+'</strong>'+body+rating+'</figure>';
    };
    const grid='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:10px">'+list.map(card).join('')+'</div>';
    return target||visualMode==='Rapid Revision'?grid:'<details class="rv-atlas"><summary style="font-weight:700;padding:12px">Visual Physics Atlas · '+list.length+' diagrams</summary>'+grid+'</details>';
  }

  function diagram(name) {
    const atlas=physicsAtlas(name); if(atlas)return atlas;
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
