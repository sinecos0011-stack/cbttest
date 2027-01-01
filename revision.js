// The revision notebook reads only the bundled chapter bank. No dependency on question imports.
const revisionTab = (() => {
  'use strict';
  const el = name => document.getElementById('rv-' + name);
  const esc = escapeHtml;
  const subjects = ['Physics', 'Chemistry', 'Mathematics'];
  const views = ['All','Formulae','Concepts','Methods','Exceptions'];
  const physicsMnemonics = {
    ...physicsMnemonicsMechanics,
    ...physicsMnemonicsThermal,
    ...physicsMnemonicsElectricity,
    ...physicsMnemonicsModern
  };
  const mnemonicMode = 'Image mnemonics';
  const isMnemonicView = () => ['Physics','Mathematics'].includes(subject) && visualMode===mnemonicMode;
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
  const extraOrganicMethods=typeof organicMethods!=='undefined'?organicMethods:[];
  const organicChapters=new Set(typeof organicNotes!=='undefined'?organicNotes.map(x=>x[0]):[]);
  const physicalChapters=new Set(typeof physicalNotes!=='undefined'?physicalNotes.map(x=>x[0]):[]);
  const extraPhysicalMethods=typeof physicalMethods!=='undefined'?physicalMethods:[];
  const extraMathematicsMethods=typeof mathematicsMethods!=='undefined'?mathematicsMethods:[];
  // Preserve legacy saved-card IDs while flagging enrichment not explicitly listed in NTA 2027.
  const legacyMathExtensions={
    'Applications of derivatives':['Tangent and normal','Rolle and mean value','Stationary inflection test'],
    'Coordinates & straight lines':['Incentre and excentre'],
    'Circles':['Power and tangent length','Tangent at a point','Tangent with given slope','Chord with given midpoint','Pair of tangents','Radical axis and family','Two circles and common tangents','Orthogonal circles','Radical axis without a common chord','Intersect a family of contact chords'],
    'Parabola':['Focal chord','Tangent forms','Normal and cubic','Intersection of tangents','Contact and midpoint chords','Reflection property','Normals can merge','The vertex tangent has no finite slope'],
    'Ellipse':['Tangent forms','Slope and support','Normal','Chord midpoint','Director circle'],
    'Hyperbola':['Conjugate hyperbola','Tangent forms','Normal','Midpoint chord','Director circle','Rectangular hyperbola','Product form tangent and normal','Use the asymptotes as intercept axes','Distance product to asymptotes'],
    'Probability & random variables':['Covariance in a sum','Linear combinations','Binomial distribution','Parity without summing every case'],
    'Trigonometric functions & identities':['Sine and cosine rules','Triangle area','Triangle half angles']
  };
  const isExtension=(label,cue)=>/^Extension\s*[·:—–-]/i.test(label)||/^(?:\s*\(?Extension\b|\s*\(?JEE Advanced only\b)/i.test(cue||'');
  let chemistryScope='all';
  const inChemistryScope=c=>c.subject!=='Chemistry'||chemistryScope==='all'||(chemistryScope==='physical'?physicalChapters.has(c.name):chemistryScope==='organic'?organicChapters.has(c.name):!physicalChapters.has(c.name)&&!organicChapters.has(c.name));
  for(const bank of [revisionMethods,revisionAdditions,physicsMethods,extraOrganicMethods,extraPhysicalMethods,extraMathematicsMethods]) {
    for(const [name,kind,label,prompt,cue,example,trap,alternate] of bank) {
      if(!byChapter.has(name)) byChapter.set(name,[]);
      const fresh=bank===extraOrganicMethods || bank===extraPhysicalMethods || bank===extraMathematicsMethods || (physicsChapters.has(name)?bank===physicsMethods:bank===revisionAdditions);
      byChapter.get(name).push({kind,label,prompt,cue,example,trap,alternate,eq:[],fresh,physical:bank===extraPhysicalMethods,organic:bank===extraOrganicMethods,mathematics:bank===extraMathematicsMethods,extension:(bank===extraPhysicalMethods||bank===extraMathematicsMethods)&&isExtension(label,cue)});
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
    if(subject==='Chemistry' && typeof organicNotes!=='undefined') {
      for(const [chapter,label,eq,cue] of organicNotes) {
        if(chapter===name) notes.push({label,eq,cue,fresh:true,organic:true});
      }
    }
    if(subject==='Chemistry' && typeof physicalNotes!=='undefined') {
      for(const [chapter,label,eq,cue] of physicalNotes) {
        if(chapter===name) notes.push({label,eq,cue,fresh:true,physical:true,extension:isExtension(label,cue)});
      }
    }
    if(subject==='Mathematics' && typeof mathematicsNotes!=='undefined') {
      for(const [chapter,label,eq,cue] of mathematicsNotes) {
        if(chapter===name) notes.push({label,eq,cue,fresh:true,mathematics:true,extension:isExtension(label,cue)});
      }
    }
    const cards=byChapter.get(name)||[];
    // Organize existing Mathematics notes in place; never recreate card IDs or discard an equation.
    const orderedNotes=subject==='Mathematics'&&typeof organizeMathematicsNotes==='function'
      ? organizeMathematicsNotes(name,notes.map(row=>({...row,extension:row.extension||legacyMathExtensions[name]?.includes(row.label)||false})))
      : notes;
    const rows=[...orderedNotes,...cards].map((row,i)=>{
      const {label,eq,cue,kind,prompt,example,trap,alternate}=row;
      const tags=kind==='Method'?'methods tricks tips shortcut':kind?'exceptions traps':'';
      return {...row,extension:row.extension||(subject==='Mathematics'&&legacyMathExtensions[name]?.includes(label))||false,number:i+1,id:[subject,name,label].join('/'),
        text:plain([name,aliases[name]||'',subject,label,row.memory?.family||'',cue,...eq,tags,prompt,example,trap,alternate,alternate?'another way alternative':''].join(' '))};
    });
    return {subject,unit,name,index,rows};
  });
  const mathematicsMnemonics = Object.fromEntries(chapters.filter(ch=>ch.subject==='Mathematics').map(ch=>{
    const linked = new Map((typeof mathematicsDiagrams!=='undefined'&&mathematicsDiagrams[ch.name]||[]).map(([entry,, , , ,art])=>[entry,art]));
    const cards = ch.rows.map((row,index)=>{
      const known=linked.get(row.label);
      const hook=(row.cue||row.label).replace(/\s+/g,' ').trim();
      const rule=(row.eq&&row.eq.length?row.eq.join('   ·   ')+'   |   ':'')+(row.cue||row.label);
      return [row.label,'math_mn_'+String(index+1).padStart(2,'0'),hook,rule,known||mathMnemonicArt(ch.name,row.label,index),known?'0 0 340 165':'0 0 320 150'];
    });
    return [ch.name,cards];
  }));
  function mathMnemonicArt(chapter,label,index) {
    const motifs=[
      '<circle cx="125" cy="76" r="42" class="fill-soft"/><circle cx="185" cy="76" r="42" class="fill-warn"/><path d="M150 43Q160 35 170 43M150 109Q160 117 170 109" class="accent"/>',
      '<rect x="35" y="50" width="72" height="45" rx="6" class="fill-soft"/><rect x="213" y="50" width="72" height="45" rx="6" class="fill-warn"/><path d="M108 72H212M198 66L212 72L198 78" class="accent"/>',
      '<path d="M160 18V132M38 76H282" class="gridline"/><path d="M160 76L221 37" class="accent"/><circle cx="221" cy="37" r="5" class="fill-warn"/>',
      '<path d="M42 118Q160 -20 278 118" class="accent"/><path d="M72 76H250" class="gridline"/><circle cx="104" cy="76" r="5" class="fill-warn"/><circle cx="216" cy="76" r="5" class="fill-warn"/>',
      '<rect x="102" y="20" width="38" height="32" class="fill-soft"/><rect x="145" y="20" width="38" height="32" class="fill-warn"/><rect x="102" y="56" width="38" height="32" class="fill-warn"/><rect x="145" y="56" width="38" height="32" class="fill-soft"/><path d="M112 111H208M160 94V126" class="accent"/>',
      '<circle cx="62" cy="30" r="5" class="fill-warn"/><circle cx="62" cy="74" r="5" class="fill-warn"/><circle cx="62" cy="118" r="5" class="fill-warn"/><path d="M67 30L151 72M67 74H151M67 118L151 76M151 74L245 42M151 74L245 106" class="accent"/><circle cx="250" cy="42" r="5" class="fill-soft"/><circle cx="250" cy="106" r="5" class="fill-soft"/>',
      '<path d="M42 112L110 78L178 45L278 22M110 78L178 112M178 45L238 77" class="accent"/><circle cx="42" cy="112" r="5" class="fill-warn"/><circle cx="110" cy="78" r="5" class="fill-warn"/><circle cx="178" cy="45" r="5" class="fill-warn"/>',
      '<path d="M43 117H280M57 105V117M102 90V117M147 72V117M192 51V117M237 27V117" class="accent"/><path d="M57 105L102 90L147 72L192 51L237 27" class="gridline"/>',
      '<path d="M40 118H282M55 128V20" class="gridline"/><path d="M58 108Q94 102 124 76T190 46T268 30" class="accent"/>',
      '<path d="M40 118H282M55 128V20" class="gridline"/><path d="M69 22V116M261 22V116" class="gridline"/><path d="M74 100Q114 85 158 70T250 43" class="accent"/><path d="M138 69H198" class="warn"/>',
      '<path d="M40 118H282M55 128V20" class="gridline"/><path d="M68 110Q160 110 246 25" class="accent"/><path d="M139 78L204 38" class="warn"/>',
      '<path d="M40 118H282M55 128V20" class="gridline"/><path d="M68 107Q105 98 133 66T192 28T260 54" class="accent"/><circle cx="133" cy="66" r="5" class="fill-warn"/><circle cx="192" cy="28" r="5" class="fill-warn"/>',
      '<path d="M40 118H282M55 128V20" class="gridline"/><path d="M67 105Q120 99 160 54T258 25L258 118Z" class="fill-soft"/>',
      '<path d="M45 76H130M190 76H275" class="gridline"/><circle cx="160" cy="76" r="29" class="fill-soft"/><path d="M144 76H176M160 60V92" class="accent"/>',
      '<path d="M40 118H282M55 128V20" class="gridline"/><path d="M68 106Q117 99 152 52T256 30" class="accent"/><path d="M72 42H245" class="warn"/>',
      '<path d="M40 118H282M55 128V20" class="gridline"/><path d="M75 104Q120 24 160 104T245 104" class="accent"/><path d="M75 104H245" class="warn"/>',
      '<circle cx="160" cy="76" r="52" class="gridline"/><path d="M160 76L206 50M160 76L205 76" class="accent"/><path d="M160 76A45 45 0 0 0 199 53" class="warn"/>',
      '<path d="M57 76H263M160 20V132" class="gridline"/><path d="M85 109Q160 26 235 109" class="accent"/><path d="M91 76H229" class="warn"/>',
      '<path d="M45 115H278M59 126V20" class="gridline"/><path d="M80 104L214 45" class="accent"/><path d="M102 104V77H160" class="warn"/>',
      '<circle cx="160" cy="76" r="52" class="gridline"/><path d="M108 76H212" class="gridline"/><circle cx="160" cy="24" r="4" class="fill-warn"/><path d="M160 24L215 58" class="accent"/>',
      '<path d="M45 76H275M160 22V130" class="gridline"/><path d="M160 76L217 44M160 76L216 110" class="accent"/><circle cx="160" cy="76" r="4" class="fill-warn"/>',
      '<path d="M160 75Q77 15 74 76Q77 136 160 76Q243 15 246 76Q243 136 160 76Z" class="accent"/><circle cx="116" cy="76" r="4" class="fill-warn"/><circle cx="204" cy="76" r="4" class="fill-warn"/>',
      '<path d="M160 76Q101 18 71 30M160 76Q218 18 249 30M160 76V132M160 76L81 116M160 76L239 116" class="accent"/><circle cx="160" cy="76" r="5" class="fill-warn"/>',
      '<path d="M65 104L114 55L160 85L211 32L258 75L213 119L160 85L114 55" class="accent"/><path d="M65 104L160 85L258 75M114 55L213 119" class="gridline"/>',
      '<path d="M57 75H261M75 48V102M104 38V112M223 47V101" class="gridline"/><path d="M75 75H223" class="accent"/><rect x="104" y="58" width="119" height="34" rx="5" class="fill-soft"/><path d="M164 56V94" class="warn"/>',
      '<circle cx="57" cy="30" r="5" class="fill-warn"/><path d="M62 30L140 70M62 30L140 116" class="accent"/><circle cx="145" cy="70" r="5" class="fill-soft"/><circle cx="145" cy="116" r="5" class="fill-soft"/><path d="M150 70L240 49M150 70L240 88M150 116L240 101M150 116L240 127" class="gridline"/>'
    ];
    const hash=Array.from(chapter+'|'+label).reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
    const motif=motifs[(index+hash)%motifs.length];
    const marks=(index%5)+1;
    return motif+'<path d="M270 132H'+(270+marks*7)+'" class="accent"/><circle cx="'+(278+marks*5)+'" cy="132" r="3" class="fill-warn"/>';
  }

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
        badge.textContent=(isMnemonicView()?chapters:results).filter(c=>c.subject===label).length;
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
    const coreOnly=(subject==='Mathematics'||(subject==='Chemistry' && ['all','physical'].includes(chemistryScope))) && el('core-only').checked;
    const mnView=isMnemonicView();
    const query=el('search').value;
    const terms=plain(query).split(' ').filter(Boolean);
    results=mnView?chapters.filter(c=>c.subject===subject).map(c=>({...c,mnemonics:mnemonicRows(c.name,query)})).filter(c=>c.mnemonics.length):chapters.map(c=>({...c,rows:c.rows.filter(r=>
      inChemistryScope(c) &&
      (!(c.subject==='Chemistry' && chemistryScope==='physical' && r.organic) && !(c.subject==='Chemistry' && chemistryScope==='organic' && r.physical)) &&
      (!coreOnly||c.subject!==subject||!r.extension) &&
      (!recent.checked || c.subject!==subject || (r.fresh && (subject==='Mathematics'?r.mathematics:subject!=='Chemistry'||chemistryScope==='all'||(chemistryScope==='physical'?r.physical:chemistryScope==='organic'?r.organic:true)))) &&
      (!onlySaved || saved.has(r.id)) && inView(r) &&
      terms.every(w=>r.text.includes(w)))})).filter(c=>c.rows.length);
    if (!mnView && !recent.checked && preferFirst && results.length && !results.some(c=>c.subject===subject)) subject=results[0].subject;
    // A matching title is more helpful than scattered words in another chapter.
    if(!mnView && !recent.checked && typing && terms.length) {
      const phrase=terms.join(' ');
      const hits=results.filter(c=>c.rows.some(r=>plain(r.label).includes(phrase)));
      const best=hits.find(c=>c.index===current.index) || hits.find(c=>c.subject===subject) || hits[0];
      if(best) {
        subject=best.subject;
        current=chapters[best.index];
      }
    }
    matches=results.filter(c=>c.subject===subject);
    el('gallery-open').hidden=subject!=='Chemistry';
    el('chemistry-scope-wrap').hidden=subject!=='Chemistry';
    el('chemistry-scope').value=chemistryScope;
    el('core-wrap').hidden=subject!=='Mathematics'&&(subject!=='Chemistry'||!['all','physical'].includes(chemistryScope));
    el('options-panel').hidden=[...el('options').querySelectorAll('label')].every(label=>label.hidden);
    el('physics-option').hidden=mnView;
    el('saved').hidden=mnView;
    el('search').placeholder=mnView?'Search image mnemonics':'Search all chapters';
    el('search').setAttribute('aria-label',el('search').placeholder);
    const recentLabel=el('physics-option');
    if(recentLabel.lastChild?.nodeType===3) recentLabel.lastChild.nodeValue=subject==='Chemistry'?' New updates only':subject==='Mathematics'?' New in Mathematics':' New in Physics';
    el('pair-label').textContent=subject==='Physics'?'Two solutions only':'Show only questions with two solutions';
    group('subjects',subjects,subject,s=>{if(mnView){el('search').value='';recall=false;}if(subject!==s){el('physics-new').checked=false;el('core-only').checked=false;}subject=s;weakVisuals=false;visualMode='Learn';refresh();});
    group('views',views,mode,v=>{if(mnView){visualMode='Learn';weakVisuals=false;recall=false;el('search').value='';}mode=v;refresh(true);});
    saveLabel();
    el('recall').setAttribute('aria-pressed',recall);
    el('recall').textContent=mnView?(recall?'✓ Image recall':'Image recall'):(recall?'✓ Recall':'Recall');
    el('count').textContent=count(matches.length,'chapter');
    const picker=el('picker'), list=el('list');
    picker.replaceChildren();
    list.replaceChildren();
    matches.forEach(c=>{
      const b=document.createElement('button');
      b.type='button';
      b.dataset.index=c.index;
      const shown=mnView?c.mnemonics.length:subject==='Physics'&&visualMode==='Solve by diagram'?(physicsSolvers[c.name]?.length||0):c.rows.length;
      b.innerHTML=`<small>${n2(c.unit)}</small><span>${esc(c.name)}</span><i>${shown}</i>`;
      b.onclick=()=>select(c.index);
      list.append(b);
      picker.add(new Option(`${n2(c.unit)} · ${c.name} (${shown})`,String(c.index)));
    });
    picker.disabled = !matches.length;
    if (matches.length) {
      const target=matches.find(c=>c.index===current.index) || matches[0];
      select(target.index,false);
    } else {
      picker.add(new Option('No matching chapters',''));
      if(mnView){
        el('content').innerHTML='<div class="rv-sheet rv-empty"><strong>No matching image mnemonics</strong><p>Try a chapter, topic or formula name.</p><button class="rv-button" type="button">Clear search</button></div>';
        el('content').querySelector('button').onclick=()=>{el('search').value='';refresh();el('search').focus();};
        return;
      }
      const hint=onlySaved && !saved.size?'Star an entry to save it here.':results.length?'Try another subject.':'Try a shorter search or clear the filters.';
      el('content').innerHTML=`<div class="rv-sheet rv-empty"><strong>No matches in ${esc(subject)}</strong><p>${hint}</p><button class="rv-button" type="button">Clear filters</button></div>`;
      el('content').querySelector('button').onclick=()=>{el('search').value='';el('paired').checked=false;recent.checked=false;el('core-only').checked=false;chemistryScope='all';onlySaved=false;mode='All';refresh();};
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
    if(row.memory) {
      // Keep every formula-specific condition visible in the existing formula card,
      // including older notes that formerly had no cue in Formulae mode.
      if(row.cue) note(node,'math-cue','Recall & conditions',row.cue);
    } else if(mode!=='Formulae') {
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
    const mnView=isMnemonicView();
    const summary=[mnView?count(ch.mnemonics.length,'image mnemonic'):subject==='Physics'&&visualMode==='Solve by diagram'?count(physicsSolvers[ch.name]?.length||0,'worked diagram'):count(ch.rows.length,'entry','entries')];
    if(!mnView && lines && mode!=='Concepts') summary.push(count(lines,'formula line'));
    if(!mnView && mode==='All') {
      for(const kind of ['Method','Exception']) {
        const n=ch.rows.filter(r=>r.kind===kind).length;
        if(n) summary.push(count(n,kind.toLowerCase()));
      }
    }
    const hasOrgAtlas=ch.subject==='Chemistry' && chemistryScope!=='physical' && typeof organicDiagrams!=='undefined' && Array.isArray(organicDiagrams[ch.name]) && organicDiagrams[ch.name].length>0;
    const hasPhysicalAtlas=ch.subject==='Chemistry' && chemistryScope!=='organic' && typeof physicalDiagrams!=='undefined' && Array.isArray(physicalDiagrams[ch.name]) && physicalDiagrams[ch.name].length>0;
    const chapterLabels=new Set(ch.rows.filter(r=>!r.kind).map(r=>r.label));
    const hasMathAtlas=ch.subject==='Mathematics' && typeof mathematicsDiagrams!=='undefined' && Array.isArray(mathematicsDiagrams[ch.name]) && mathematicsDiagrams[ch.name].some(([entry])=>chapterLabels.has(entry));
    const visual=(ch.subject==='Physics' || hasOrgAtlas || hasPhysicalAtlas || hasMathAtlas) && ['All','Formulae','Concepts'].includes(mode);
    const allowed=new Set(ch.rows.filter(r=>!r.kind).map(r=>r.label));
    const vm=mnView?mnemonicMode:recall?'Recall':visualMode;
    const visualModes=mnView?(ch.subject==='Physics'?['Learn','Solve by diagram',mnemonicMode]:['Learn',mnemonicMode]):['Learn','Recall','Reverse Recall','Rapid Revision',...(ch.subject==='Physics'?['Solve by diagram',mnemonicMode]:ch.subject==='Mathematics'?[mnemonicMode]:[])];
    const toolbar=visual?'<details class="rv-visual-tools"'+(weakVisuals?' open':'')+'><summary><span>Visual aids</span><small>'+esc(vm)+(weakVisuals?' · Weak only':'')+'</small></summary><div class="rv-visual-options">'+visualModes.map(v=>'<button type="button" class="rv-button" data-vmode="'+esc(v)+'" aria-pressed="'+(vm===v)+'">'+esc(v)+'</button>').join('')+'<button type="button" class="rv-button" data-weak aria-pressed="'+weakVisuals+'">Weak only</button></div></details>':'';
    const getAtlas=(n,t,m)=>ch.subject==='Physics'?physicsAtlas(n,t,m):
      (hasPhysicalAtlas?chemistryAtlas(n,t,m,physicalDiagrams,'Physical',allowed):'')+
      (hasOrgAtlas && typeof reactionDiagrams!=='undefined'?chemistryAtlas(n,t,m,reactionDiagrams,'Reaction',allowed):'')+
      (hasOrgAtlas?organicAtlas(n,t,m):'')+
      (hasMathAtlas?chemistryAtlas(n,t,m,mathematicsDiagrams,'Mathematics',allowed):'');
    const figure=mnView?toolbar+mnemonicAtlas(ch.name,ch.mnemonics):visual?toolbar+getAtlas(ch.name,null,weakVisuals&&vm!=='Solve by diagram'?'Rapid Revision':vm):!recall&&mode==='All'?diagram(ch.name):'';
    host.innerHTML=`<div class="rv-sheet"><div class="rv-chapter"><div class="rv-eyebrow">${ch.subject} &nbsp; / &nbsp; Unit ${n2(ch.unit)}</div><h2>${esc(ch.name)}</h2><div class="rv-meta">${recall?'Try each prompt before revealing the answer.':summary.join(' · ')}</div></div>${figure}<div id="rv-entries"></div></div>
      <div class="rv-pager"><button type="button" class="rv-button" id="rv-prev">← Previous</button><span class="rv-meta">${where+1} / ${matches.length}</span><button type="button" class="rv-button" id="rv-next">Next →</button></div>`;
    if(ch.subject==='Mathematics' && ['All','Formulae'].includes(mode) && !recall && vm==='Learn' && !weakVisuals && !el('search').value && !onlySaved && typeof mathematicsRebuild!=='undefined' && mathematicsRebuild[ch.name]){
      host.querySelector('.rv-chapter').insertAdjacentHTML('afterend','<details class="rv-rebuild"><summary>Formula bhool gaye? Rebuild it</summary><p>'+esc(mathematicsRebuild[ch.name])+'</p></details>');
    }
    const entries=el('entries');
    let lastMemoryFamily=-1;
    for (const row of (visual && (vm==='Rapid Revision'||vm==='Solve by diagram'||mnView||weakVisuals)?[]:ch.rows)) {
      if(row.memory && row.memory.familyIndex!==lastMemoryFamily) {
        lastMemoryFamily=row.memory.familyIndex;
        const family=document.createElement('section');
        family.className='rv-memory-family';
        const head=document.createElement('h3');
        head.textContent=row.memory.family;
        family.append(head);
        // The pattern is intentionally hidden before recall/reverse-recall to avoid revealing answers.
        if(!recall && vm==='Learn') {
          const pattern=document.createElement('p');
          pattern.textContent=row.memory.pattern;
          family.append(pattern);
        }
        entries.append(family);
      }
      const article=document.createElement('article');
      article.className='rv-entry'+(row.memory?' rv-math-memory':'')+(row.memory?.master?' rv-memory-master':'');
      article.dataset.number=row.number;
      article.innerHTML=`<div class="rv-line"><h3>${row.memory?'':'<small>'+n2(row.number)+'</small>'}${esc(row.label)}</h3><button class="rv-star" type="button"></button></div>`;
      if(row.memory?.master) article.querySelector('h3').insertAdjacentHTML('beforeend','<span class="rv-memory-start">Start here</span>');
      if(!row.kind && row.fresh && !row.physical && !row.mathematics) article.querySelector('h3').insertAdjacentHTML('beforeend','<span class="rv-new">New</span>');
      if(row.physical) article.dataset.physical='true';
      if(row.mathematics) article.dataset.mathematics='true';
      if(row.extension) article.dataset.extension='true';
      if(row.kind) {
        article.dataset.kind=row.kind;
        const title=article.querySelector('h3');
        title.innerHTML=`<small>${row.kind}</small>${row.fresh&&!row.physical&&!row.mathematics?'<span class="rv-new">New</span>':''}${recall?'':esc(row.label)}`;
        note(article,'prompt','',row.prompt);
      }
      if(row.extension && !/^Extension/i.test(row.label) && !(row.kind&&recall)) article.querySelector('h3').insertAdjacentHTML('beforeend','<span class="rv-extension">Extension</span>');
      const star=article.querySelector('button');
      updateStar(star,row);
      star.onclick=()=>{
        if(saved.has(row.id)) saved.delete(row.id); else saved.add(row.id);
        updateStar(star,row); saveLabel(); storePrefs();
        if(onlySaved) refresh(true);
      };
      const inline=visual?getAtlas(ch.name,row.label,vm):'';
      const formulaFirst=row.memory && vm==='Learn' && !recall && mode!=='Concepts';
      if(inline && !formulaFirst) article.insertAdjacentHTML('beforeend',inline);
      if(recall || (visual && vm==='Recall')) {
        const details=document.createElement('details');
        details.innerHTML='<summary>Reveal</summary>';
        details.ontoggle=()=>{
          if(details.open && details.children.length===1) fillAnswer(details,row);
          details.firstChild.textContent=details.open?'Hide':'Reveal';
        };
        article.append(details);
      } else fillAnswer(article,row);
      if(inline && formulaFirst) article.insertAdjacentHTML('beforeend',inline);
      entries.append(article);
    }
    host.querySelectorAll('[data-vmode]').forEach(button=>{
      button.onclick=()=>{
        const wasCatalogue = ['Solve by diagram',mnemonicMode].includes(visualMode);
        visualMode=button.dataset.vmode;
        recall=false;
        weakVisuals=false;
        if(mnView || isMnemonicView()) el('search').value='';
        if(isMnemonicView()){
          mode='All';
          onlySaved=false;
          el('physics-new').checked=false;
          el('paired').checked=false;
        }
        if(wasCatalogue || ['Solve by diagram',mnemonicMode].includes(visualMode)) refresh();
        else renderPage(ch);
      };
    });
    const weak=host.querySelector('[data-weak]');if(weak)weak.onclick=()=>{weakVisuals=!weakVisuals;renderPage(ch);};
    bindRatings(host,()=>{if(weakVisuals)renderPage(ch);});
    for (const [name,step] of [['prev',-1],['next',1]]) {
      const target=matches[where+step];
      el(name).disabled=!target;
      if(target) el(name).onclick=()=>select(target.index);
    }
  }
  function bindRatings(host,onRate){
    host.querySelectorAll('[data-visual]').forEach(group=>{
      const id=group.dataset.visual;
      if(host!==grid && weakVisuals && !['Forgot','Partial'].includes(visualRatings[id])) group.closest('figure').hidden=true;
      const sync=()=>group.querySelectorAll('[data-rating]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.rating===visualRatings[id]));
      sync();group.querySelectorAll('[data-rating]').forEach(b=>b.onclick=()=>{visualRatings[id]=b.dataset.rating;try{localStorage.setItem('nta_physics_visual_ratings',JSON.stringify(visualRatings));}catch{};host.querySelectorAll('[data-visual]').forEach(g=>{if(g.dataset.visual===id)g.querySelectorAll('[data-rating]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.rating===visualRatings[id]));});onRate();});
    });
  }
  // Browse visual cards independently of the notebook's text and chapter filters.
  const gallery=el('gallery'), grid=el('g-grid'), chapterMenu=el('g-chapter');
  let galleryType='All', galleryPage=0, galleryWeak=false, catalog, changedRatings=false;
  const normalized=value=>plain(value.normalize('NFKC')).replace(/ /g,'');
  function buildCatalog(){
    const items=[];
    for(const [type,bank] of [['Reaction',reactionDiagrams],['Organic',organicDiagrams],['Physical',physicalDiagrams]]){
      for(const [name,entries] of Object.entries(bank)){
        for(const row of entries){
          const [label,title,k,cue,question,graphic]=row;
          const extra=type==='Reaction'?Object.values(graphic).join(' '):graphic.replace(/<[^>]+>/g,' ');
          items.push({name,type,row,id:name+'/'+k,search:normalized([name,label,title,cue,question,extra].join(' '))});
        }
      }
    }
    return items;
  }
  function showGallery(reset=false){
    if(reset) galleryPage=0;
    const terms=el('g-search').value.trim().split(/\s+/).map(normalized).filter(Boolean);
    const filtered=catalog.filter(item=>(galleryType==='All'||item.type===galleryType)
      && (!galleryWeak||['Forgot','Partial'].includes(visualRatings[item.id]))
      && terms.every(term=>item.search.includes(term)));
    const names=new Set(filtered.map(item=>item.name));
    const chapter=chapterMenu.value;
    chapterMenu.replaceChildren(new Option('All chapters',''));
    for(const name of [...names].sort()) chapterMenu.add(new Option(name,name));
    if(names.has(chapter))chapterMenu.value=chapter;
    const items=filtered.filter(item=>!chapterMenu.value||item.name===chapterMenu.value);
    group('g-types',['All','Reactions','Organic','Physical'],galleryType==='Reaction'?'Reactions':galleryType,label=>{
      galleryType=label==='Reactions'?'Reaction':label;
      chapterMenu.value='';
      showGallery(true);
    });
    el('g-weak').setAttribute('aria-pressed',galleryWeak);
    const size=6;
    galleryPage=Math.min(galleryPage,Math.max(0,Math.ceil(items.length/size)-1));
    const start=galleryPage*size;
    el('g-prev').disabled=!start;
    el('g-next').disabled=start+size>=items.length;
    el('g-total').textContent=items.length?(start+1)+'–'+Math.min(start+size,items.length)+' of '+items.length:'0 diagrams';
    grid.innerHTML=items.slice(start,start+size).map(({name,type,row})=>
      '<section><small>'+esc(type)+' · '+esc(name)+'</small>'+
      chemistryAtlas(name,row[0],el('g-mode').value,{[name]:[row]},type,null,true)+'</section>'
    ).join('');
    if(!items.length){
      grid.innerHTML='<section><p>'+(galleryWeak?'No matches. Rate a diagram Forgot or Partial to review it here.':'No diagrams found. Try a shorter search.')+'</p><button type="button" class="rv-button">Reset filters</button></section>';
      grid.querySelector('button').onclick=()=>{galleryWeak=false;galleryType='All';chapterMenu.value='';el('g-search').value='';showGallery(true);};
    }
    grid.scrollTop=0;
    bindRatings(grid,()=>{changedRatings=true;if(galleryWeak)showGallery();});
  }
  function openGallery(){
    if(!catalog)catalog=buildCatalog();
    showGallery();
    gallery.showModal();
  }
  el('gallery-open').onclick=openGallery;
  el('gallery-close').onclick=()=>gallery.close();
  gallery.onclose=()=>{if(changedRatings)refresh();changedRatings=false;};
  el('g-search').oninput=()=>showGallery(true);
  chapterMenu.onchange=()=>showGallery(true);
  el('g-mode').onchange=()=>showGallery();
  el('g-weak').onclick=()=>{galleryWeak=!galleryWeak;showGallery(true);};
  el('g-prev').onclick=()=>{galleryPage--;showGallery();};
  el('g-next').onclick=()=>{galleryPage++;showGallery();};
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
    chemistryScope='all';
    el('core-only').checked=false;
    weakVisuals=false;visualMode='Learn';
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
      const rows=ch.rows.filter(r=>r.kind && (!fresh || (ch.subject==='Mathematics'?r.mathematics:r.fresh)) && terms.every(t=>r.text.includes(t)));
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
    if(url.searchParams.get('chemistry')==='diagrams'){
      subject='Chemistry';
      switchStudyTab('revision');
      openGallery();
      return;
    }
    const mathFocus=url.searchParams.get('mathematics')?.toLowerCase();
    if(['visuals','mnemonics','formulae','methods','exceptions','concepts','all'].includes(mathFocus)) {
      subject='Mathematics'; chemistryScope='all';
      mode=['visuals','mnemonics'].includes(mathFocus)?'All':mathFocus==='formulae'?'Formulae':mathFocus==='methods'?'Methods':mathFocus==='exceptions'?'Exceptions':mathFocus==='concepts'?'Concepts':'All';
      visualMode=mathFocus==='mnemonics'?mnemonicMode:mathFocus==='visuals'?'Rapid Revision':'Learn';
      el('physics-new').checked=false;
      current=current.subject==='Mathematics'?current:chapters.find(c=>c.subject==='Mathematics');
      switchStudyTab('revision');
      url.searchParams.delete('mathematics');
      history.replaceState(history.state,'',url);
      return;
    }
    const physicalFocus=url.searchParams.get('physical')?.toLowerCase();
    if(['visuals','formulae','methods','exceptions','concepts','all'].includes(physicalFocus)) {
      subject='Chemistry'; chemistryScope='physical';
      mode=physicalFocus==='formulae'?'Formulae':physicalFocus==='methods'?'Methods':physicalFocus==='exceptions'?'Exceptions':physicalFocus==='concepts'?'Concepts':'All';
      visualMode=physicalFocus==='visuals'?'Rapid Revision':'Learn';
      current=chapters.find(c=>c.name==='Mole concept & stoichiometry')||current;
      switchStudyTab('revision');
      url.searchParams.delete('physical');
      history.replaceState(history.state,'',url);
      return;
    }
    const orgFocus=url.searchParams.get('organic')?.toLowerCase();
    if(['visuals','formulae','methods','exceptions','all'].includes(orgFocus)) {
      subject='Chemistry';chemistryScope='organic';
      mode=orgFocus==='formulae'?'Formulae':orgFocus==='methods'?'Methods':orgFocus==='exceptions'?'Exceptions':'All';
      el('physics-new').checked=true;
      current=chapters.find(c=>c.name==='Organic foundations & nomenclature')||current;
      switchStudyTab('revision');
      url.searchParams.delete('organic');
      history.replaceState(history.state,'',url);
      return;
    }
    const focus=url.searchParams.get('physics')?.toLowerCase();
    if(['formulae','methods','visuals','solve','mnemonics'].includes(focus)) {
      subject='Physics';
      mode=['visuals','solve','mnemonics'].includes(focus)?'All':focus==='formulae'?'Formulae':'Methods';
      current=current.subject==='Physics'?current:chapters.find(c=>c.subject==='Physics');
      visualMode=focus==='mnemonics'?mnemonicMode:focus==='solve'?'Solve by diagram':focus==='visuals'?'Rapid Revision':'Learn';
      el('physics-new').checked=!['visuals','solve','mnemonics'].includes(focus);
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
  el('chemistry-scope').onchange=e=>{chemistryScope=e.target.value;weakVisuals=false;visualMode='Learn';refresh(true);};
  el('core-only').onchange=()=>refresh(true);
  el('saved').onclick=()=>{onlySaved=!onlySaved;refresh(true);};
  el('recall').onclick=()=>{recall=!recall;refresh();};
  return {open:()=>{refresh();window.scrollTo({top:0,behavior:'instant'});}};


  // Geometry is drawn in a shared coordinate system so labels and curves scale together.

  function mnemonicRows(name, query) {
    const terms = plain(query.normalize('NFKC')).split(' ').filter(Boolean);
    const cards = subject==='Mathematics' ? (mathematicsMnemonics[name]||[]) : (physicsMnemonics[name] || []);
    if (!terms.length) return cards;
    return cards.filter(([title, , hook, rule]) => {
      const description = plain([name, aliases[name], title, hook, rule].join(' ').normalize('NFKC'));
      return terms.every(term => description.includes(term));
    });
  }

  function mnemonicAtlas(chapter, cards) {
    const weak = card => ['Forgot','Partial'].includes(visualRatings[chapter+'/'+card[1]]);
    if (weakVisuals) cards = cards.filter(weak);
    if (!cards.length) return '<p class="rv-meta">Rate an image mnemonic Forgot or Partial to review it here.</p>';
    const figures = cards.map(([title, key, hook, rule, art, viewBox]) => {
      const image = (labelled) => '<svg viewBox="'+esc(viewBox||'0 0 320 150')+'" width="320" height="150" role="img" aria-label="'+esc(labelled?title:'Unlabelled memory image')+'" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round">'+
        (labelled?art:art.replace(/<text\b[^>]*>[\s\S]*?<\/text>/g,''))+'</svg>';
      const takeaway = '<p class="rv-mnemonic-rule">'+esc(rule)+'</p>';
      const memoryHook = '<p class="rv-mnemonic-hook">'+esc(hook)+'</p>';
      const heading = '<strong>'+esc(title)+'</strong>';
      const content = recall
        ? image(false)+'<details><summary>Reveal mnemonic</summary>'+heading+image(true)+memoryHook+takeaway+'</details>'
         : heading+image(true)+memoryHook+'<details><summary>'+(subject==='Mathematics'?'Math rule':'Physics rule')+'</summary>'+takeaway+'</details>';
      const id = esc(chapter+'/'+key);
      const buttons = ['Forgot','Partial','Remembered'].map(rating => '<button type="button" class="rv-button" data-rating="'+rating+'">'+rating+'</button>').join('');
      return '<figure class="rv-diagram rv-mnemonic">'+content+'<div class="rv-visual-rating" data-visual="'+id+'">'+buttons+'</div></figure>';
    });
    return '<div class="rv-mnemonic-grid">'+figures.join('')+'</div>';
  }

  function physicsAtlas(name, target=null, visualMode='Learn') {
    const bank=[["Units and measurements", "Accuracy vs precision", "target", "Tight cluster can still be biased."], ["Units and measurements", "Error bars", "error", "Overlap alone does not prove equality."], ["Linear motion and vectors", "Position-time graph", "parabola", "Slope is velocity; curvature indicates acceleration."], ["Linear motion and vectors", "Velocity-time graph", "area", "Signed area gives displacement."], ["Linear motion and vectors", "Vector addition", "vector", "Diagonal is resultant, not scalar sum."], ["Projectiles and circular motion", "Projectile velocity", "projectile", "Horizontal velocity constant; vertical component changes."], ["Projectiles and circular motion", "Centripetal acceleration", "circle", "Velocity tangent; acceleration inward."], ["Newton’s laws and friction", "Inclined plane FBD", "incline", "Weight vertical, normal perpendicular, friction opposes slip tendency."], ["Newton’s laws and friction", "Atwood machine", "pulley", "Ideal string gives equal tension and equal acceleration magnitude."], ["Circular dynamics", "Banked road", "bank", "Horizontal component of normal supplies centripetal force without friction."], ["Circular dynamics", "Vertical circle", "vertical", "At top both weight and inward tension point down."], ["Work, energy and power", "Spring energy", "springgraph", "Area under F versus extension is stored energy."], ["Work, energy and power", "Potential well", "well", "Stable equilibrium at minimum; force is negative slope."], ["Collisions and momentum", "Head-on collision", "collision", "Total momentum conserved in isolated system."], ["Collisions and momentum", "Impulse", "impulse", "Area under force-time curve equals change in momentum."], ["Centre of mass and rotation", "Pure rolling", "rolling", "Contact velocity zero; top speed twice CM speed."], ["Centre of mass and rotation", "Angular momentum about contact", "rollL", "Spin and orbital contributions add about ground contact."], ["Centre of mass and rotation", "Torque lever arm", "torque", "Torque magnitude equals force times perpendicular distance."], ["Gravitation", "Circular orbit", "orbit", "Gravity points inward, velocity tangent."], ["Gravitation", "Gravity inside and outside Earth", "gravity", "Uniform sphere: g rises linearly inside and falls as inverse square outside."], ["Elasticity and fluid mechanics", "Stress-strain elastic region", "linear", "Initial slope is Young modulus."], ["Elasticity and fluid mechanics", "Continuity equation", "pipe", "Narrow section has higher speed for steady incompressible flow."], ["Elasticity and fluid mechanics", "Buoyancy", "float", "Buoyant force equals displaced fluid weight."], ["Thermal expansion and heat", "Conduction through slab", "slab", "Steady heat flows from hot to cold."], ["Thermal expansion and heat", "Heating curve", "heating", "Temperature constant during ideal phase transition."], ["Thermodynamics", "PV work", "pv", "Area under expansion curve is work by gas."], ["Thermodynamics", "Isothermal vs adiabatic", "pv2", "Adiabatic expansion is steeper from same initial state."], ["Kinetic theory of gases", "Molecular collisions", "gas", "Random motion transfers momentum to walls."], ["Kinetic theory of gases", "Speed distribution", "distribution", "Most probable speed is at peak; tail extends to high speed."], ["Simple harmonic motion", "SHM energy", "energy", "Potential maximum at endpoints; kinetic maximum at centre."], ["Simple harmonic motion", "Phase circle", "phase", "Projection of uniform circular motion gives SHM."], ["Simple harmonic motion", "Pendulum restoring force", "pendulum", "Tangential gravity restores toward equilibrium."], ["Waves and sound", "Standing wave", "standing", "Nodes fixed; antinodes oscillate maximally."], ["Waves and sound", "Doppler wavefronts", "doppler", "Moving source compresses fronts ahead."], ["Electric charge, field and potential", "Electric dipole", "dipole", "Field points from positive to negative charge."], ["Electric charge, field and potential", "Gaussian sphere", "gauss", "Flux depends only on enclosed charge."], ["Electric charge, field and potential", "Ring axial field", "ringfield", "Transverse components cancel on axis."], ["Capacitance and dielectrics", "Parallel plates", "plates", "Uniform field points from positive to negative plate."], ["Capacitance and dielectrics", "Series capacitors", "capseries", "Same charge magnitude on ideal series capacitors."], ["Current electricity", "Parallel resistors", "parallel", "Same voltage across parallel branches."], ["Current electricity", "Ohmic characteristic", "ohmic", "Slope of V versus I equals resistance."], ["Magnetic effects of current", "Straight wire field", "wire", "Field circles wire by right-hand rule."], ["Magnetic effects of current", "Charged particle in B", "magcircle", "Magnetic force perpendicular to velocity, does no work."], ["Magnetism and matter", "Bar magnet field", "magnet", "External field from N to S; loops close inside from S to N."], ["Magnetism and matter", "Dipole torque", "torquedip", "Torque tends to align magnetic moment with field."], ["Electromagnetic induction", "Motional EMF", "rod", "Positive charge force follows v × B."], ["Electromagnetic induction", "Lenz law", "lenz", "Induced field opposes change in flux, not necessarily flux itself."], ["Alternating current", "RLC phasor", "phasor", "Net reactance is XL − XC perpendicular to R."], ["Alternating current", "Resonance", "resonance", "Series current peaks at resonance for fixed voltage."], ["Electromagnetic waves", "Transverse fields", "em", "E and B mutually perpendicular and in phase."], ["Electromagnetic waves", "Spectrum order", "spectrum", "Frequency increases from radio to gamma."], ["Ray optics and instruments", "Convex lens real image", "lens", "Parallel ray passes through far focus; optical-centre ray undeviated."], ["Ray optics and instruments", "Refraction", "refraction", "Entering higher index bends ray toward normal."], ["Ray optics and instruments", "Total internal reflection", "tir", "Occurs from denser to rarer medium above critical angle."], ["Wave optics", "Double slit", "ydse", "Path difference d sin θ controls interference."], ["Wave optics", "Single slit diffraction", "diffraction", "Central maximum is twice as wide as secondary maxima."], ["Dual nature", "Photoelectric stopping potential", "photo", "Slope of stopping potential versus frequency is h/e."], ["Dual nature", "de Broglie wavelength", "inverse", "Wavelength is inversely proportional to momentum."], ["Atoms and nuclei", "Bohr transitions", "levels", "Downward transition emits photon equal to energy gap."], ["Atoms and nuclei", "Binding energy curve", "binding", "Both fusion and fission move nuclei toward higher BE/A."], ["Semiconductors and logic", "Diode characteristic", "diode", "Forward current rises sharply past knee; reverse current tiny."], ["Semiconductors and logic", "Half wave rectification", "rectify", "Ideal diode passes only positive half cycles."], ["Experimental skills", "Vernier principle", "vernier", "Coincident mark gives fractional main-scale reading."], ["Experimental skills", "Screw gauge", "screw", "Pitch divided by circular divisions gives least count."], ["Units and measurements", "Positive zero error", "scale", "True reading = observed reading − zero error."], ["Units and measurements", "Rounding interval", "interval", "Rounding uncertainty is half the last digit increment."], ["Units and measurements", "Product error", "bars", "Maximum fractional errors add for products and quotients."], ["Linear motion and vectors", "Acceleration-time graph", "flat", "Area under acceleration-time graph gives velocity change."], ["Linear motion and vectors", "Vertical velocity reversal", "downline", "Slope of v–t is −g; crossing t-axis marks maximum height."], ["Linear motion and vectors", "Relative velocity triangle", "triangle", "Relative velocity = object velocity − observer velocity."], ["Linear motion and vectors", "Closest approach geometry", "perp", "At closest approach relative position is perpendicular to relative velocity."], ["Projectiles and circular motion", "Horizontal launch", "launch", "Horizontal velocity stays constant while vertical fall is free fall."], ["Projectiles and circular motion", "Complementary launch angles", "twoarc", "Angles θ and 90°−θ give equal range on level ground."], ["Projectiles and circular motion", "Acceleration components", "radial", "Radial (v²/R) and tangential (dv/dt) accelerations are perpendicular."], ["Newton’s laws and friction", "Static and kinetic friction", "friction", "Static friction matches applied force up to μsN, then drops to μkN."], ["Newton’s laws and friction", "Oblique pulling force", "pull", "Upward pull component F sin θ reduces normal reaction N."], ["Newton’s laws and friction", "Pseudo force in accelerating lift", "lift", "Upward acceleration adds downward pseudo force ma, raising N."], ["Newton’s laws and friction", "Movable pulley", "movable", "Two supporting string segments halve load acceleration."], ["Circular dynamics", "Conical pendulum force balance", "cone", "T sin θ supplies centripetal force while T cos θ balances mg."], ["Circular dynamics", "Hill crest", "hill", "At crest, mg − N = mv²/R so N = mg − mv²/R."], ["Circular dynamics", "Valley bottom", "valley", "At bottom, N − mg = mv²/R so N = mg + mv²/R."], ["Work, energy and power", "Force displacement angle", "work", "Only the force component along displacement does work: W = Fs cos θ."], ["Work, energy and power", "Stopping distance", "stop", "Under constant braking deceleration, stopping distance scales as u²."], ["Work, energy and power", "Energy exchange during fall", "fall", "Without drag, loss of gravitational potential equals gain in K."], ["Work, energy and power", "Loop threshold", "loop", "At minimum speed to loop the loop, tension T vanishes at top."], ["Collisions and momentum", "Equal mass elastic collision", "exchange", "Equal masses swap velocities in a 1D elastic collision."], ["Collisions and momentum", "Rebound from fixed wall", "bounce", "Rebound normal speed equals e times incident normal speed."], ["Collisions and momentum", "Oblique smooth wall collision", "oblique", "Tangential velocity stays unchanged; normal component reverses as e·vn."], ["Centre of mass and rotation", "Two mass balance", "com", "Centre of mass divides separation inversely as masses (closer to heavier)."], ["Centre of mass and rotation", "Parallel axes", "axes", "I = I_CM + Md² for an axis parallel to the CM axis at distance d."], ["Centre of mass and rotation", "Ring versus disc inertia", "ringdisc", "Ring has all mass at radius R (MR²); disc is MR²/2."], ["Centre of mass and rotation", "Rolling acceleration comparison", "rollrace", "Smaller k = I/(MR²) gives larger rolling acceleration g sin θ/(1+k)."], ["Centre of mass and rotation", "Rotating rod velocity", "rodvel", "Linear speed of each point increases linearly with distance: v = ωr."], ["Gravitation", "Gravitational potential", "negcurve", "Potential V = −GM/r is negative and approaches zero at infinity."], ["Gravitation", "Elliptical orbit foci", "ellipse", "Central mass sits at one focus; speed is greatest at perihelion."], ["Gravitation", "Orbital energy partition", "orbenergy", "For a circular orbit, U = −2K and total energy E = −K."], ["Gravitation", "Escape threshold", "escape", "Escape corresponds to zero total mechanical energy (K + U = 0)."], ["Elasticity and fluid mechanics", "Pressure versus depth", "depth", "Gauge pressure increases linearly with depth: ΔP = ρgh."], ["Elasticity and fluid mechanics", "Venturi pressure", "venturi", "At equal height, higher speed in throat means lower static pressure."], ["Elasticity and fluid mechanics", "Capillary rise and depression", "capillary", "Acute contact angle (wetting) rises; obtuse angle depresses."], ["Elasticity and fluid mechanics", "Drop and soap bubble", "bubble", "Liquid drop has one interface (2S/R); soap bubble has two (4S/R)."], ["Elasticity and fluid mechanics", "Terminal speed approach", "terminal", "Speed approaches vt asymptotically when drag + buoyancy balance mg."], ["Thermal expansion and heat", "Expansion of hole", "hole", "A cavity in a heated plate expands at the same rate as the solid."], ["Thermal expansion and heat", "Constrained rod", "constraint", "Prevented thermal expansion develops compressive stress YαΔT."], ["Thermal expansion and heat", "Blackbody peak shift", "blackbody", "Higher temperature raises total power (T⁴) and shifts λm shorter."], ["Thermal expansion and heat", "Newton cooling curve", "cool", "Temperature excess ΔT decays exponentially toward ambient."], ["Thermodynamics", "Isochoric path", "isoV", "At constant volume (vertical PV line), boundary work W = 0."], ["Thermodynamics", "Isobaric path", "isoP", "At constant pressure (horizontal PV line), W = PΔV."], ["Thermodynamics", "Clockwise PV cycle", "cycle", "Enclosed area of a clockwise PV cycle is positive net work by gas."], ["Thermodynamics", "Refrigerator energy flow", "fridge", "External work W pumps heat QL from cold to hot (QH = QL + W)."], ["Kinetic theory of gases", "Speed ordering", "speedorder", "For any temperature, v_p < v_avg < v_rms (1 : 1.128 : 1.225)."], ["Kinetic theory of gases", "Diatomic rotation", "diatomic", "Rigid diatomic molecule has 3 translational + 2 rotational DOF."], ["Kinetic theory of gases", "Molecular free path", "zigzag", "Mean free path λ is average distance travelled between collisions."], ["Simple harmonic motion", "Speed versus displacement", "shmspeed", "v = ω√(A² − x²) forms a semi-ellipse, peaking at x = 0."], ["Simple harmonic motion", "Series springs", "seriesSpring", "Same tension in both springs; extensions add so 1/keq = 1/k1 + 1/k2."], ["Simple harmonic motion", "Parallel springs", "parallelSpring", "Same extension x; restoring forces add so keq = k1 + k2."], ["Simple harmonic motion", "Displacement and velocity phase", "phasewave", "Velocity leads displacement by π/2 (one quarter cycle)."], ["Simple harmonic motion", "Torsional oscillator", "torsion", "Restoring torque τ = −Cθ gives T = 2π√(I/C)."], ["Waves and sound", "Wavelength and amplitude", "wavelength", "Wavelength λ is distance between successive in-phase crests."], ["Waves and sound", "Open pipe fundamental", "openpipe", "Displacement antinodes at both open ends give L = λ/2."], ["Waves and sound", "Closed pipe fundamental", "closedpipe", "Node at closed end and antinode at open end give L = λ/4."], ["Waves and sound", "Beat envelope", "beats", "Superposing close frequencies produces beat frequency |f1 − f2|."], ["Waves and sound", "Fixed end reflection", "reflection", "Pulse reflecting from a rigid boundary undergoes a π phase inversion."], ["Electric charge, field and potential", "Like charge repulsion", "repel", "Like charges exert equal and opposite repulsive Coulomb forces."], ["Electric charge, field and potential", "Point charge potential", "positivecurve", "Potential of a positive point charge falls as 1/r."], ["Electric charge, field and potential", "Infinite sheet field", "sheet", "Ideal infinite sheet produces uniform field E = σ/(2ε₀)."], ["Electric charge, field and potential", "Shell field graph", "shell", "Field is zero inside a uniform spherical shell and kQ/r² outside."], ["Electric charge, field and potential", "Solid sphere field graph", "solidfield", "Field rises linearly inside (∝ r) and falls as 1/r² outside."], ["Electric charge, field and potential", "Equipotential surfaces", "equip", "Electric field lines are always perpendicular to equipotentials."], ["Capacitance and dielectrics", "Dielectric slab", "dielectric", "Full dielectric insertion multiplies capacitance by κ."], ["Capacitance and dielectrics", "Charge redistribution", "sharing", "Connected capacitors reach common potential V = (C1V1+C2V2)/(C1+C2)."], ["Capacitance and dielectrics", "RC charging", "chargecurve", "Capacitor voltage rises as ε(1 − e^(−t/RC)) toward supply ε."], ["Capacitance and dielectrics", "RC discharge", "decay", "Voltage decays exponentially as V₀e^(−t/RC)."], ["Current electricity", "Electron drift", "drift", "Free electrons drift opposite to conventional current I."], ["Current electricity", "Balanced bridge", "bridge", "At R1/R2 = R3/R4, bridge is balanced and galvanometer current is zero."], ["Current electricity", "Terminal voltage versus current", "terminalV", "V = ε − Ir: y-intercept is EMF ε and negative slope is −r."], ["Current electricity", "Load power maximum", "powerpeak", "Power delivered to load RL peaks when RL equals internal resistance r."], ["Current electricity", "Junction rule", "junction", "Charge conservation requires sum of incoming currents = outgoing."], ["Magnetic effects of current", "Long solenoid", "solenoid", "Interior magnetic field is nearly uniform: B = μ₀nI."], ["Magnetic effects of current", "Helical trajectory", "helix", "v∥ stays constant while v⊥ curves into a circle of pitch v∥T."], ["Magnetic effects of current", "Velocity selector", "selector", "Crossed E and B pass only particles with speed v = E/B undeflected."], ["Magnetic effects of current", "Parallel currents", "currents", "Parallel wires carrying currents in the same direction attract."], ["Magnetic effects of current", "Galvanometer conversion", "shunt", "Low-resistance shunt S in parallel converts galvanometer into ammeter."], ["Magnetism and matter", "Diamagnetic response", "dia", "Induced magnetisation M weakly opposes applied field B (χ < 0)."], ["Magnetism and matter", "Paramagnetic response", "para", "Magnetisation M aligns weakly with applied field B (χ > 0)."], ["Magnetism and matter", "Hysteresis loop", "hysteresis", "Area of B–H hysteresis loop equals energy lost per unit volume per cycle."], ["Electromagnetic induction", "Flux angle", "fluxangle", "Magnetic flux Φ = BA cos θ where θ is angle with area normal n̂."], ["Electromagnetic induction", "Inductor current growth", "lrRise", "Current grows as (ε/R)(1 − e^(−Rt/L)) with time constant τ = L/R."], ["Electromagnetic induction", "Inductor current decay", "lrDecay", "Current decays exponentially as I₀e^(−Rt/L)."], ["Electromagnetic induction", "Coupled coils", "coupled", "Changing primary current induces ε₂ = −M dI₁/dt in secondary."], ["Alternating current", "AC sine wave", "acwave", "For a pure sinusoid, RMS value equals peak divided by √2."], ["Alternating current", "Inductive reactance", "xl", "Inductive reactance XL = ωL rises linearly with frequency."], ["Alternating current", "Capacitive reactance", "xc", "Capacitive reactance XC = 1/(ωC) decreases inversely with ω."], ["Alternating current", "Ideal transformer", "transformer", "Voltage ratio equals turns ratio: Vs/Vp = Ns/Np = Ip/Is."], ["Electromagnetic waves", "Radiation intensity distance", "intensity", "Point-source intensity falls inversely as square of distance (1/r²)."], ["Electromagnetic waves", "Charging capacitor field", "displacement", "Time-varying electric flux produces displacement current Id = ε₀ dΦE/dt."], ["Ray optics and instruments", "Plane mirror image", "mirror", "Virtual upright image lies as far behind mirror as object in front."], ["Ray optics and instruments", "Concave mirror object beyond C", "concave", "Object beyond C produces real, inverted, diminished image between C and F."], ["Ray optics and instruments", "Concave lens virtual image", "diverge", "Diverging lens always forms virtual, upright, diminished image for real object."], ["Ray optics and instruments", "Glass slab lateral shift", "glass", "Emergent ray is parallel to incident ray but laterally displaced."], ["Ray optics and instruments", "Prism deviation", "prism", "Light refracting through a glass prism bends toward the base."], ["Ray optics and instruments", "Fibre internal reflection", "fiber", "Light propagates along higher-index core via repeated TIR."], ["Wave optics", "Constructive superposition", "construct", "In-phase waves (Δφ = 2nπ) add to double amplitude (4I₀)."], ["Wave optics", "Destructive superposition", "destruct", "Opposite-phase waves (Δφ = (2n+1)π) cancel completely."], ["Wave optics", "Malus law graph", "malus", "Transmitted intensity follows I = I₀ cos²θ, vanishing at 90°."], ["Wave optics", "Fringe displacement", "shift", "Inserting a thin slab of thickness t shifts fringes by (μ−1)tD/d."], ["Dual nature", "Photocurrent saturation", "saturation", "At high positive collector potential, all emitted photoelectrons are collected."], ["Dual nature", "Intensity and photocurrent", "photocurrent", "Above threshold frequency, saturation current is proportional to intensity."], ["Dual nature", "X-ray short wavelength cutoff", "cutoff", "Minimum X-ray wavelength λmin = hc/(eV) depends only on accelerating voltage V."], ["Atoms and nuclei", "Alpha scattering", "scatter", "Smaller impact parameter produces larger Coulomb deflection."], ["Atoms and nuclei", "Nuclear radius scaling", "radius", "Nuclear radius scales as R = R₀A^(1/3), implying constant nuclear density."], ["Atoms and nuclei", "Fission schematic", "fission", "Heavy nucleus absorbs neutron and splits into lighter fragments plus neutrons."], ["Semiconductors and logic", "Band gap comparison", "bands", "Metals overlap, semiconductors have ~1 eV gap, insulators have >3 eV gap."], ["Semiconductors and logic", "Depletion region", "depletion", "Immobile donor/acceptor ions build an internal electric field from n to p."], ["Semiconductors and logic", "Full-wave output", "fullwave", "Both half cycles are rectified to the same polarity at double ripple frequency."], ["Semiconductors and logic", "AND gate", "and", "Output Y = A·B is high only when both inputs A and B are high."], ["Experimental skills", "Balanced metre scale", "balance", "Clockwise and anticlockwise moments balance about the knife-edge fulcrum."], ["Experimental skills", "Wire extension", "wireext", "Within elastic limit, extension ΔL = FL/(AY) is proportional to load."], ["Experimental skills", "Resonance lengths", "respipe", "Successive air-column resonances differ by λ/2, eliminating end error."], ["Units and measurements", "Graph slope & area dimensions", "dimgraph", "[slope] = [Y]/[X] and [area] = [Y][X]."], ["Units and measurements", "Angular error propagation", "angleerr", "Δ(sin θ) ≈ |cos θ|Δθ with Δθ strictly in radians."], ["Units and measurements", "Electrical dimensions tree", "elecdim", "Start from [q] = IT to derive [V], [R], [B], and [ε₀]."], ["Units and measurements", "Unit scaling n₁u₁ = n₂u₂", "unitscale", "Larger unit size gives proportionally smaller numerical value."], ["Linear motion and vectors", "Distance vs displacement", "pathdisp", "Path length ≥ |displacement|; equality only for unidirectional straight motion."], ["Linear motion and vectors", "River crossing (shortest path vs time)", "river", "Head perpendicular for minimum time; upstream at sin θ = vr/vb for zero drift."], ["Linear motion and vectors", "Rain-umbrella relative angle", "rain", "Tilt umbrella into incoming v_rain/person: tan θ = vp/vr."], ["Linear motion and vectors", "Reaction delay + braking distance", "braking", "Total stopping distance D = u·tr + u²/(2b)."], ["Linear motion and vectors", "Dot vs cross product geometry", "dotcross", "A·B = AB cos θ (projection); |A×B| = AB sin θ (parallelogram area)."], ["Projectiles and circular motion", "Projectile on inclined plane", "inclinedproj", "Resolve g into g sin β along incline and g cos β normal to incline."], ["Projectiles and circular motion", "Radius of curvature at peak", "curvproj", "At apex v = u cos θ and a⊥ = g, so ρ_top = u²cos²θ / g."], ["Projectiles and circular motion", "Safety parabola envelope", "safetyparab", "Envelope y_max = u²/(2g) − gx²/(2u²) encloses all reachable points."], ["Projectiles and circular motion", "Velocity change chord in UCM", "deltavcirc", "For uniform speed v turning by Δθ, |Δv| = 2v sin(Δθ/2)."], ["Newton’s laws and friction", "Block pinned to accelerating wall", "wallblock", "Horizontal normal N = ma; block stays put when μs·ma ≥ mg."], ["Newton’s laws and friction", "Two contacting blocks", "twoblocks", "System acceleration a = F/(m1+m2); contact force drives only the trailing block."], ["Newton’s laws and friction", "Accelerating smooth wedge", "accwedge", "Block stays at relative rest on smooth wedge when a = g tan θ."], ["Newton’s laws and friction", "Lami's theorem (3 concurrent forces)", "concur", "In equilibrium, F1/sin α = F2/sin β = F3/sin γ."], ["Newton’s laws and friction", "Downward push friction lock", "pushwedge", "Pushing down increases N = mg + F sin θ; if θ exceeds friction angle, block locks."], ["Circular dynamics", "Rotating turntable slip threshold", "rotplat", "Coin slips outward once mω²r exceeds μs mg (r_max = μs g/ω²)."], ["Circular dynamics", "Vertical loop tension difference", "verttens", "In a vertical circle, T_bottom − T_top = 6mg independent of speed."], ["Circular dynamics", "Banked road with friction", "bankfric", "Friction acts down-incline above optimum speed, up-incline below it."], ["Circular dynamics", "Friction circle (cornering + braking)", "combbrake", "Net acceleration √(ar² + at²) cannot exceed μs g."], ["Work, energy and power", "Cutting a spring into segments", "springcut", "Spring constant scales inversely with length: k'L' = kL."], ["Work, energy and power", "Lifting a hanging chain", "chainlift", "Raise CM of hanging length L/n by L/(2n): W = mgL/(2n²)."], ["Work, energy and power", "Constant power motion", "constpow", "At constant power P, v ∝ t^(1/2) and x ∝ t^(3/2)."], ["Work, energy and power", "Reading a U(x) potential curve", "wellread", "F = −dU/dx: minima are stable, maxima unstable, crossings are turning points."], ["Collisions and momentum", "Ballistic pendulum", "ballistic", "Momentum conserved at impact; mechanical energy conserved during swing."], ["Collisions and momentum", "Maximum spring compression", "maxcomp", "At maximum compression both blocks share common velocity v_CM."], ["Collisions and momentum", "Repeated elastic/inelastic bounces", "repbounce", "After n bounces, height hn = e^(2n) h0; total distance = h0(1+e²)/(1−e²)."], ["Collisions and momentum", "Collision in CM frame", "comframe", "In CM frame total momentum is zero; speeds reverse scaled by e."], ["Centre of mass and rotation", "Rolling with slipping transition", "rollslip", "Kinetic friction slows v and spins up ω until v = ωR."], ["Centre of mass and rotation", "Two coaxial discs locking together", "twodiscs", "Angular momentum conserved: ωf = (I1ω1 + I2ω2)/(I1 + I2); KE is lost."], ["Centre of mass and rotation", "Toppling vs slipping of a block", "tiltslip", "Normal shifts to front edge; topples before slipping if F·h > mg·b/2 first."], ["Centre of mass and rotation", "Cutout disc inertia (negative mass)", "cutout", "Subtract cavity inertia about target axis using parallel-axis theorem."], ["Centre of mass and rotation", "Atwood with massive pulley", "massivepul", "Tensions differ (T2 ≠ T1) so (T2 − T1)R = Iα."], ["Centre of mass and rotation", "Centre of percussion (sweet spot)", "sweetspot", "Impulse at h = I_CM/(MR) below pivot produces zero hinge reaction."], ["Gravitation", "Earth chord tunnel SHM", "tunnel", "Restoring gravity F ∝ −x gives T = 2π√(R/g) ≈ 84.6 min along any chord."], ["Gravitation", "Binary star circular orbit", "binary", "Both stars orbit their common CM with same ω: r1/r2 = m2/m1."], ["Gravitation", "Kepler's equal areas law", "kepler2", "Constant angular momentum L makes areal velocity dA/dt = L/(2m) constant."], ["Gravitation", "Geostationary equatorial orbit", "geostat", "Period 24 h in equatorial plane at height ~36,000 km above surface."], ["Elasticity and fluid mechanics", "Torricelli efflux & range", "efflux", "Efflux speed v = √(2gh); horizontal range x = 2√(h(H−h)) peaks at h = H/2."], ["Elasticity and fluid mechanics", "Liquid surface under acceleration", "accliquid", "Free surface tilts perpendicular to g_eff: tan θ = a/g."], ["Elasticity and fluid mechanics", "Shear vs bulk deformation", "shearbulk", "Shear changes shape at constant volume (G); bulk changes volume uniformly (K)."], ["Elasticity and fluid mechanics", "Stress-strain curve landmarks", "stressland", "Proportional limit → elastic limit → yield point → UTS → fracture."], ["Elasticity and fluid mechanics", "Wire extension under own weight", "wirewt", "Average tension is Mg/2, giving half the extension of an end load: MgL/(2AY)."], ["Elasticity and fluid mechanics", "Metacentre & floating stability", "metacentre", "Stable tilt requires metacentre M above centre of gravity G (GM > 0)."], ["Thermal expansion and heat", "Thermal gap between two rods", "thermgap", "Rods touch when sum of expansions L1α1ΔT + L2α2ΔT equals gap g."], ["Thermal expansion and heat", "Series & parallel thermal slabs", "slabnet", "Thermal resistance R_th = L/(kA) adds in series and reciprocally in parallel."], ["Thermal expansion and heat", "Heated metal measuring scale", "heatedscale", "Expanded scale markings read low: L_true = L_read(1 + α_scale ΔT)."], ["Thermal expansion and heat", "Bimetallic strip bending", "bimetallic", "Higher-α metal expands more and forms the outer convex side on heating."], ["Thermodynamics", "Straight-line PV process peak T", "straightpv", "Along a negative-slope straight PV line, temperature peaks at the midpoint."], ["Thermodynamics", "Two Carnot engines in cascade", "cascade", "Equal work gives T_mid = (T1+T2)/2; equal efficiency gives T_mid = √(T1T2)."], ["Thermodynamics", "Polytropic process family", "polytropic", "PV^n = const spans isobaric (0), isothermal (1), adiabatic (γ), isochoric (∞)."], ["Thermodynamics", "Carnot cycle (4 reversible steps)", "carnot", "Two isotherms + two adiabats give maximum efficiency η = 1 − TC/TH."], ["Kinetic theory of gases", "Equipartition of energy", "equipart", "Each quadratic degree of freedom carries average energy ½kBT."], ["Kinetic theory of gases", "Wall impulse from molecular round trip", "gaswall", "Momentum transfer 2mvx per round trip 2L/vx yields P = (1/3)ρv²_rms."], ["Kinetic theory of gases", "Isotropic velocity components", "vcomp", "By isotropy, ⟨vx²⟩ = ⟨vy²⟩ = ⟨vz²⟩ = v²_rms / 3."], ["Kinetic theory of gases", "Non-reacting gas mixture", "gasmix", "CV_mix = (n1CV1 + n2CV2)/(n1+n2) and γ_mix = 1 + R/CV_mix."], ["Simple harmonic motion", "Two masses coupled by a spring", "coupledshm", "Oscillate about CM with reduced mass μ = m1m2/(m1+m2): T = 2π√(μ/k)."], ["Simple harmonic motion", "Floating cylinder vertical SHM", "floatshm", "Extra buoyancy ρ_l g A x restores equilibrium: T = 2π√(h_sub / g)."], ["Simple harmonic motion", "Pendulum in effective gravity", "effgpend", "Equilibrium aligns with g_eff = g − a0 + qE/m; T = 2π√(l/|g_eff|)."], ["Simple harmonic motion", "KE & PE oscillate at 2ω", "ketwice", "sin²(ωt) = ½(1 − cos 2ωt): K and U oscillate at double the SHM frequency."], ["Simple harmonic motion", "Phasor superposition of SHM", "phasorshm", "Same-frequency SHMs add like vectors: A² = A1² + A2² + 2A1A2 cos φ."], ["Waves and sound", "Wave at string junction", "wavejunc", "Transmitted pulse is never inverted; reflected pulse inverts at denser string."], ["Waves and sound", "Doppler echo from moving reflector", "doppecho", "Moving reflector acts first as receiver then source: f_echo = f(c+u)/(c−u)."], ["Waves and sound", "Particle velocity vs wave slope", "partvel", "Transverse particle velocity vp = −v_wave (∂y/∂x)."], ["Waves and sound", "End correction in organ pipes", "endcorr", "Antinode lies ~0.6r outside each open end: L_eff = L + 0.6r·N_open."], ["Waves and sound", "Harmonics on a stretched string", "stringharm", "Both ends fixed allow all integer harmonics: fn = n·v/(2L)."], ["Electric charge, field and potential", "Charged disc axial field", "discfield", "E = (σ/2ε₀)(1 − cos θ); approaches σ/(2ε₀) close to disc."], ["Electric charge, field and potential", "Charged circular arc field", "arcfield", "Field at centre bisects the arc: E = (2kλ/R) sin(α/2)."], ["Electric charge, field and potential", "Conductor cavity & shielding", "shielding", "Interior conductor bulk has E = 0; induced charges shield cavity from outside."], ["Electric charge, field and potential", "Flux through a circular disc", "fluxdisc", "Solid angle Ω = 2π(1 − cos θ) gives Φ = (q/2ε₀)(1 − cos θ)."], ["Electric charge, field and potential", "Finite uniformly charged rod", "rodField", "E⊥ = (kλ/d)(sin θ1 + sin θ2) and E∥ = (kλ/d)(cos θ2 − cos θ1)."], ["Electric charge, field and potential", "Charge deflected in uniform E", "unifmotion", "Constant force qE produces parabolic deflection y = (qE/2m)(x/v₀)²."], ["Capacitance and dielectrics", "Spherical & cylindrical capacitors", "coaxcap", "Spherical: 4πε₀ab/(b−a); cylindrical: 2πε₀L / ln(b/a)."], ["Capacitance and dielectrics", "Series vs parallel dielectric slabs", "mixedslab", "Thickness split acts as capacitors in series; area split acts in parallel."], ["Capacitance and dielectrics", "Sliding dielectric (Q vs V fixed)", "slidediel", "Dielectric is pulled inward in both cases; energy drops at fixed Q, rises at fixed V."], ["Capacitance and dielectrics", "Multiple parallel plates", "multiplate", "Label plate potentials; N plates form N−1 adjacent gaps."], ["Capacitance and dielectrics", "Battery work & heat dissipated", "battwork", "Charging from 0 to V: battery does CV², capacitor stores ½CV², half lost as heat."], ["Current electricity", "Potentiometer null balance", "potentiometer", "At null deflection, unknown EMF ε = k·l draws zero current."], ["Current electricity", "Infinite resistor ladder", "ladder", "Self-similarity gives X = r + RX/(R+X) for repeating r–R ladder."], ["Current electricity", "Delta–Star (Δ–Y) conversion", "deltastar", "Each star branch equals product of adjacent delta arms divided by delta sum."], ["Current electricity", "Source load line & operating point", "loadline", "Intersection of V = ε − Ir with nonlinear element I–V gives operating point."], ["Current electricity", "Stretching wire at constant volume", "wirestretch", "Constant volume (AL = const) makes R ∝ L² ∝ 1/A² ∝ 1/r⁴."], ["Magnetic effects of current", "Circular loop axial field", "loopaxis", "B(x) = μ₀IR² / [2(R²+x²)^(3/2)], peaking at the loop centre x = 0."], ["Magnetic effects of current", "Circular arc centre field", "arcB", "Arc subtending angle θ gives B = (μ₀I/4πR)·θ at its centre."], ["Magnetic effects of current", "Regular polygon centre field", "polyB", "Sum n straight sides: B = n·(μ₀I / 2πd) sin(π/n)."], ["Magnetic effects of current", "Galvanometer to voltmeter", "voltmeter", "High resistance R in series limits full-scale current: R = V/Ig − G."], ["Magnetic effects of current", "Ampère's circuital law loop", "ampere", "∮B·dl = μ₀I_enc; currents outside the loop contribute zero net circulation."], ["Magnetism and matter", "Short bar magnet axial vs equatorial", "shortmag", "Axial field B_ax = 2(μ₀/4π)M/r³ is twice equatorial B_eq and opposite in sign."], ["Magnetism and matter", "Curie's law (χ vs 1/T)", "curie", "Paramagnetic susceptibility χ = C/T is inversely proportional to absolute T."], ["Magnetism and matter", "Dipole field at general angle θ", "magangle", "B = (μ₀M/4πr³)√(1+3cos²θ); angle α with radius satisfies tan α = ½ tan θ."], ["Magnetism and matter", "Gyromagnetic ratio of orbiting charge", "gyromag", "Orbital magnetic moment μ = (q/2m)L; opposite to L for electrons."], ["Electromagnetic induction", "Rotating rod EMF in uniform B", "rotrod", "Rod of length l spinning at ω generates ε = ½Bωl² between pivot and tip."], ["Electromagnetic induction", "Induced E around changing B patch", "indE", "Circular non-conservative E: E = (r/2)|dB/dt| inside, (R²/2r)|dB/dt| outside."], ["Electromagnetic induction", "Nested coaxial solenoids", "nestedsol", "Mutual inductance M = μ₀n1n2A_inner·l depends on the smaller cross-section."], ["Electromagnetic induction", "Electromagnetic braking on rails", "magbrake", "Induced current creates retarding force F = B²l²v/R, slowing rod exponentially."], ["Alternating current", "AC generator coil rotation", "acgen", "Flux Φ = NBA cos ωt produces sinusoidal EMF ε = NBAω sin ωt."], ["Alternating current", "Half-power bandwidth & Q-factor", "bandwidth", "Current drops to I_max/√2 at ω±; Δω = R/L and Q = ω₀L/R."], ["Alternating current", "Parallel RLC branch currents", "parallelac", "Same voltage across all branches; IL and IC cancel at parallel resonance."], ["Alternating current", "RMS of rectangular pulse wave", "rectrms", "Square the waveform, average over period T, then take square root."], ["Electromagnetic waves", "Radiation pressure (absorb vs reflect)", "radpress", "Normal incidence: P_abs = I/c, while perfect reflection doubles it to 2I/c."], ["Electromagnetic waves", "Poynting vector energy flow", "poynting", "S = (E × B)/μ₀ points along wave propagation and equals instantaneous intensity."], ["Electromagnetic waves", "EM wave at medium boundary", "embound", "Frequency f stays constant across a boundary; v and λ both scale by 1/n."], ["Ray optics and instruments", "Apparent depth in denser medium", "appdepth", "Normal viewing shifts image upward: d_app = d_real / n."], ["Ray optics and instruments", "Compound microscope ray diagram", "microscope", "Objective forms magnified real image; eyepiece magnifies it into virtual image."], ["Ray optics and instruments", "Astronomical telescope (normal adj.)", "telescope", "Parallel rays focus at shared focal plane; L = fo + fe and M = −fo/fe."], ["Ray optics and instruments", "Cutting a biconvex lens", "lenscut", "Vertical cut halves power (f → 2f); horizontal cut keeps focal length f same."], ["Ray optics and instruments", "Bessel displacement method", "dispMethod", "Two lens positions separated by d for D > 4f give f = (D² − d²)/(4D)."], ["Ray optics and instruments", "No-transmission prism condition", "prismnotx", "If prism apex angle A > 2C, every ray undergoes TIR at the second face."], ["Wave optics", "Brewster angle polarisation", "brewster", "At tan iB = n2/n1, reflected and refracted rays are 90° apart; reflected ray is polarised."], ["Wave optics", "Huygens secondary wavelets", "huygens", "Every wavefront point emits spherical wavelets; forward envelope forms next front."], ["Wave optics", "Off-axis source in YDSE", "offaxis", "Source shifted up moves central maximum downward to match optical paths."], ["Wave optics", "Missing YDSE orders", "missingord", "Bright fringe m is missing when it lands on a single-slit diffraction minimum (m = jd/a)."], ["Dual nature", "de Broglie wavelength across potential step", "potstep", "Higher kinetic energy lowers λ = h/√(2m(E−U)); wavelength stretches over a barrier."], ["Dual nature", "Davisson-Germer electron diffraction", "ediff", "Constructive Bragg scattering peaks confirm wave nature of electrons."], ["Dual nature", "Photon energy & momentum", "photonmom", "Zero rest mass gives E = pc = hc/λ and momentum p = h/λ."], ["Dual nature", "Lenard stopping potential vs frequency", "lenard", "Higher frequency shifts stopping potential more negative; intensity only scales saturation."], ["Atoms and nuclei", "Hydrogen spectral series", "series", "Lyman (→1, UV), Balmer (→2, visible), Paschen (→3, IR)."], ["Atoms and nuclei", "Bohr orbit radius & speed scaling", "bohrorbit", "Radius scales as r_n ∝ n²/Z while orbital speed scales as v_n ∝ Z/n."], ["Atoms and nuclei", "Radioactive exponential decay", "decaylaw", "N(t) = N₀e^(−λt) halves every half-life T½ = ln 2 / λ."], ["Atoms and nuclei", "Atomic recoil on photon emission", "recoil", "Momentum conservation gives recoil atom p = h/λ and E_recoil = p²/(2M)."], ["Semiconductors and logic", "Zener voltage regulator", "zener", "Reverse-biased Zener clamps load voltage at VZ across changing load or input."], ["Semiconductors and logic", "NAND & NOR universal gates", "nandnor", "De Morgan: (A·B)' = A'+B' and (A+B)' = A'·B'."], ["Semiconductors and logic", "Solar cell 4th-quadrant I–V", "solar", "Operates in 4th quadrant (power output); fill factor = (VmIm)/(VocIsc)."], ["Semiconductors and logic", "Bridge rectifier current path", "bridgeRect", "Two diagonal diodes conduct each half-cycle, requiring no centre-tap."], ["Semiconductors and logic", "LED forward bias emission", "led", "Forward bias injects carriers that recombine across Eg, emitting hν ≈ Eg."], ["Experimental skills", "Metre bridge null point", "metrebridge", "At balance length l, unknown R/S = l/(100−l)."], ["Experimental skills", "Half-deflection galvanometer", "halfdefl", "Closing shunt S halves deflection θ → θ/2, giving G = RS/(R−S) ≈ S."], ["Experimental skills", "Prism deviation δ vs incidence i", "prismplot", "Asymmetric U-curve: minimum deviation δm occurs at symmetric i = e."], ["Experimental skills", "Negative zero error in Vernier", "negvernier", "Vernier zero left of main zero means negative e₀; subtract (−|e₀|) to add."], ["Experimental skills", "Optical bench parallax removal", "parallax", "When pin and inverted image move together sideways, parallax is eliminated."], ["Centre of mass and rotation", "Variable-density rod", "pdfDensity", "COM shifts toward denser end."], ["Centre of mass and rotation", "Triangle centroid", "pdfTriangle", "Centroid lies h/3 from base."], ["Centre of mass and rotation", "Solid versus hollow cone", "pdfCone", "Solid h/4; lateral shell h/3 from base."], ["Centre of mass and rotation", "Disc cut-out", "pdfCut", "COM shifts away from missing material."], ["Centre of mass and rotation", "Square corner cut-out", "pdfSquare", "COM shifts diagonally away from cut-out."], ["Centre of mass and rotation", "Three-square L shape", "pdfL", "Average the centres of three equal squares."], ["Centre of mass and rotation", "Man on boat", "pdfBoat", "Horizontal COM stays fixed; boat moves opposite walk."], ["Collisions and momentum", "Explosion at projectile apex", "pdfExplosion", "Equal fragments land at R/2 and 3R/2 under stated conditions."], ["Linear motion and vectors", "Acceleration and braking triangle", "pdfBrake", "Triangle area gives distance."], ["Newton’s laws and friction", "Massive rope tension", "pdfRope", "Tension grows linearly from free end to top."], ["Newton’s laws and friction", "Sliding rigid rod", "pdfRod", "Differentiate fixed length constraint."], ["Newton’s laws and friction", "Accelerating pendulum", "pdfPend", "Bob leans opposite horizontal acceleration."], ["Thermal expansion and heat", "Anisotropic plate", "pdfAniso", "Area strain equals sum of principal strains."], ["Wave optics", "Two plates on YDSE slits", "pdfYDSE", "Difference in extra optical paths shifts fringes."], ["Wave optics", "Thin-film reflected rays", "pdfFilm", "With one phase reversal, bright reflection needs half-integer optical path."], ["Ray optics and instruments", "Minimum plane mirror", "pdfMirror", "Mirror spans midpoints from eye to head and feet."], ["Ray optics and instruments", "Normal dispersion", "pdfCauchy", "Index decreases with wavelength."], ["Elasticity and fluid mechanics", "Rotating liquid paraboloid", "pdfLiquidSpin", "Free surface rises quadratically with radius."], ["Elasticity and fluid mechanics", "Pressure on a vertical wall", "pdfWall", "Pressure triangle gives resultant at 2h/3 below surface."], ["Elasticity and fluid mechanics", "Falling liquid jet", "pdfJet", "Flow accelerates and area decreases by continuity."], ["Thermal expansion and heat", "Radial heat conduction", "pdfRadial", "Cylindrical conduction area is 2πrL; spherical is 4πr²."], ["Thermal expansion and heat", "Freezing layer", "pdfFreeze", "Layer thickness grows as square root of time for this ideal model."], ["Thermal expansion and heat", "Thermal junction", "pdfJunction", "Conductance-weighted temperature follows heat-current balance."], ["Projectiles and circular motion", "Equal heights", "atlas25_6", "Reflect either crossing about the apex time."], ["Newton’s laws and friction", "Hanging chain", "atlas25_8", "Only the supported length supplies the normal force."], ["Circular dynamics", "Rotating drum", "atlas25_10", "Static friction balances weight. The normal points inward."], ["Circular dynamics", "Dome release", "atlas25_11", "At the last contact gravity alone supplies the inward acceleration."], ["Centre of mass and rotation", "Spring release", "atlas25_15", "Equal and opposite momenta give the smaller mass more speed."], ["Gravitation", "Horizon tangency", "atlas25_18", "The limiting line of sight is perpendicular to the radius at the horizon."], ["Elasticity and fluid mechanics", "Venturi throat", "atlas25_21", "The smaller area raises speed and lowers static pressure at equal height."], ["Elasticity and fluid mechanics", "Two water jets", "atlas25_22", "Complementary depths exchange launch speed and fall time."], ["Thermodynamics", "Insulated expansion", "atlas25_27", "Removing the partition allows expansion with no external pressure."], ["Thermodynamics", "Two expansion paths", "atlas25_28", "The reversible adiabat lies below the isotherm during expansion."], ["Simple harmonic motion", "Gas spring", "atlas25_31", "Less volume raises pressure. The net force restores the piston."], ["Simple harmonic motion", "Damped oscillation", "atlas25_32", "The amplitude decays exponentially while zero crossings stay evenly spaced."], ["Simple harmonic motion", "Phase gap", "atlas25_33", "Equal amplitudes turn a line into a circle at quadrature."], ["Waves and sound", "Beat envelope", "atlas25_39", "Loudness follows the magnitude. The nodes are silent."], ["Electric charge, field and potential", "Cavity by subtraction", "atlas25_40", "The centre displacement sets a uniform field inside the hole."], ["Electric charge, field and potential", "Image charge", "atlas25_44", "The image lies one equal distance behind the grounded plane."], ["Capacitance and dielectrics", "Tapered capacitor", "atlas25_46", "Narrower gaps contribute greater capacitance in parallel."], ["Current electricity", "Body diagonal symmetry", "atlas25_50", "Equal potential nodes reduce the paths to three, six and three parallel edges."], ["Magnetic effects of current", "Solid wire field", "atlas25_54", "Enclosed current grows with area inside. Outside all current is enclosed."], ["Magnetic effects of current", "Crossed field drift", "atlas25_56", "One gyration advances the charge by the drift speed times its period."], ["Electromagnetic induction", "Terminal speed", "atlas25_61", "Magnetic drag grows with speed until it balances the drive."], ["Electromagnetic waves", "AM sidebands", "atlas25_66", "The two outer peaks are separated by twice the tone frequency."], ["Wave optics", "Polarizer axes", "atlas25_77", "Each step rotates the transmission axis by 45 degrees."], ["Dual nature", "Stopping potential", "atlas25_79", "The frequency intercept is the threshold. Multiply it by Planck’s constant."], ["Atoms and nuclei", "Competing decays", "atlas25_80", "Both routes deplete the same population, so their rates add."], ["Semiconductors and logic", "Shallow impurity levels", "atlas25_86", "Donors release electrons into the conduction band. Acceptors leave holes in the valence band."]];
    const targets={"target": "Accuracy and precision", "error": "Absolute and relative error", "parabola": "Kinematic graphs", "area": "Kinematic graphs", "vector": "Vector resolution", "projectile": "Projectile components", "circle": "Radial and tangential acceleration", "incline": "Rough incline", "pulley": "Atwood machine", "bank": "Banked road", "vertical": "Centripetal force", "springgraph": "Spring work", "well": "Conservative field", "collision": "General 1D collision", "impulse": "Energy loss and impulse", "rolling": "Pure rolling", "rollL": "Angular momentum of a rolling body", "torque": "Torque and couple", "orbit": "Circular orbit", "gravity": "Height and depth", "linear": "Stress and strain", "pipe": "Continuity", "float": "Buoyancy", "slab": "Heat conduction", "heating": "Heat capacity and latent heat", "pv": "First law", "pv2": "Adiabatic ideal gas", "gas": "Molecular pressure", "distribution": "Thermal speeds", "energy": "SHM energy", "phase": "Equation and initial conditions", "pendulum": "Simple pendulum", "standing": "Standing waves", "doppler": "Doppler effect in sound · extension", "dipole": "Dipole moment and exact field", "gauss": "Flux and Gauss law", "ringfield": "Ring on axis", "plates": "Capacitance and plates", "capseries": "Series and parallel", "parallel": "Resistor networks", "ohmic": "Ohm law and slopes", "wire": "Straight wire", "magcircle": "Circular motion in B", "magnet": "Bar magnet and field lines", "torquedip": "Dipole oscillations", "rod": "Motional emf", "lenz": "Lenz law and induced charge", "phasor": "Series RLC impedance", "resonance": "Resonance", "em": "Plane wave", "spectrum": "EM spectrum order", "lens": "Thin lens", "refraction": "Snell law", "tir": "Total internal reflection", "ydse": "YDSE fringe positions", "diffraction": "Single-slit diffraction", "photo": "Einstein equation", "inverse": "Matter waves", "levels": "Hydrogenic energy", "binding": "Mass defect and binding", "diode": "Diode I–V", "rectify": "Half-wave rectifier", "vernier": "Vernier calipers", "screw": "Screw gauge", "scale": "Least count and zero error", "interval": "Significant figures", "bars": "Maximum propagated error", "flat": "Constant acceleration", "downline": "Vertical throw", "triangle": "Relative motion", "perp": "Closest approach", "launch": "Launch from height h", "twoarc": "Level ground results", "radial": "Radial and tangential acceleration", "friction": "Friction laws", "pull": "Oblique pull", "lift": "Accelerating frames", "movable": "String constraints", "cone": "Conical pendulum", "hill": "Convex and concave roads", "valley": "Convex and concave roads", "work": "Work by force", "stop": "Friction and stopping", "fall": "Mechanical energy", "loop": "Critical loop speeds", "exchange": "Elastic stationary target", "bounce": "Restitution", "oblique": "Oblique impacts", "com": "Centre of mass", "axes": "Axis theorems", "ringdisc": "Ring, disc and annulus", "rollrace": "Rolling down incline", "rodvel": "Rigid body point velocity", "negcurve": "Potential and energy", "ellipse": "Elliptical orbit", "orbenergy": "Satellite energy", "escape": "Escape speed", "depth": "Hydrostatic pressure", "venturi": "Bernoulli equation", "capillary": "Capillarity", "bubble": "Laplace pressure", "terminal": "Stokes drag and terminal speed", "hole": "Thermal expansion", "constraint": "Constrained expansion", "blackbody": "Radiation and Wien law", "cool": "Convection and cooling", "isoV": "Isochoric and isobaric", "isoP": "Isochoric and isobaric", "cycle": "Cycles and engines", "fridge": "Refrigerator and heat pump", "speedorder": "Thermal speeds", "diatomic": "Degrees of freedom", "zigzag": "Mean free path", "shmspeed": "Speed and extrema", "seriesSpring": "Spring networks", "parallelSpring": "Spring networks", "phasewave": "Period and phase", "torsion": "Angular and small oscillations", "wavelength": "Progressive waves", "openpipe": "String and open pipe", "closedpipe": "Closed pipe and resonance", "beats": "Beats", "reflection": "Reflection and transmission", "repel": "Coulomb force", "positivecurve": "Point charge field and potential", "sheet": "Infinite wire and sheet", "shell": "Uniform spherical shell", "solidfield": "Uniform solid sphere", "equip": "Potential and gradient", "dielectric": "Full dielectric insertion", "sharing": "Charge sharing", "chargecurve": "RC charging and discharge · extension", "decay": "RC charging and discharge · extension", "drift": "Current and drift", "bridge": "Wheatstone and metre bridge", "terminalV": "Cell and terminal voltage", "powerpeak": "Maximum power transfer", "junction": "Kirchhoff rules", "solenoid": "Solenoid and toroid", "helix": "Helix and selector", "selector": "Helix and selector", "currents": "Conductor force", "shunt": "Moving coil galvanometer", "dia": "Dia-, para- and ferromagnets", "para": "Dia-, para- and ferromagnets", "hysteresis": "Temperature and hysteresis", "fluxangle": "Flux and Faraday law", "lrRise": "Self-inductance", "lrDecay": "LR transient", "coupled": "Mutual induction", "acwave": "Sinusoid and RMS", "xl": "Reactance", "xc": "Reactance", "transformer": "Transformer", "intensity": "Energy and intensity", "displacement": "Displacement current", "mirror": "Plane mirror", "concave": "Mirror image cases", "diverge": "Lens image cases", "glass": "Parallel slab", "prism": "Prism geometry", "fiber": "Optical fibre", "construct": "Interference intensity", "destruct": "Interference intensity", "malus": "Polarisation and Malus law", "shift": "Fringe shifts", "saturation": "Photoelectric threshold", "photocurrent": "Einstein equation", "cutoff": "X-ray cutoff · extension", "scatter": "Rutherford scattering", "radius": "Nuclear size and density", "fission": "Fission, fusion and Q value", "bands": "Bands and carriers", "depletion": "PN junction", "fullwave": "Full-wave rectifier", "and": "AND, OR, NOT", "balance": "Metre scale moments", "wireext": "Young modulus by extension", "respipe": "Resonance tube", "dimgraph": "Dimensions of graph features", "angleerr": "Error through angle functions", "elecdim": "Electrical dimensions from current", "unitscale": "Units and scaling", "pathdisp": "Displacement and path length", "river": "River crossing", "rain": "Rain and relative velocity", "braking": "Braking with a reaction delay", "dotcross": "Scalar and vector products", "inclinedproj": "Inclined target", "curvproj": "Projectile curvature", "safetyparab": "Safety parabola and launch angles", "deltavcirc": "Velocity change around a circle", "wallblock": "Block held against an accelerating wall", "twoblocks": "Two contacting blocks", "accwedge": "Accelerating smooth wedge", "concur": "Concurrent equilibrium", "pushwedge": "Pulley constraints and inclined push", "rotplat": "Rotating platform and rigid rod", "verttens": "Tension changes in a vertical loop", "bankfric": "Banking and the direction of friction", "combbrake": "Combined cornering and braking", "springcut": "Power and spring cutting", "chainlift": "Work needed to lift a hanging chain", "constpow": "Constant net power over distance", "wellread": "Conservative field", "ballistic": "Ballistic pendulum and rotating impact", "maxcomp": "Maximum compression during impact", "repbounce": "Repeated bounce", "comframe": "Rebound in the centre-of-mass frame", "rollslip": "Rolling with slipping", "twodiscs": "Two rotating discs lock together", "tiltslip": "Tilting versus slipping", "cutout": "Cutout inertia about a common axis", "massivepul": "Massive pulley", "sweetspot": "Angular impulse and moving surface", "tunnel": "Earth tunnel and effective gravity", "binary": "Two stars in a circular binary", "kepler2": "Kepler’s laws", "geostat": "Geostationary orbit above the surface", "efflux": "Efflux and apparent weight", "accliquid": "Accelerated liquid", "shearbulk": "Bulk and shear moduli", "stressland": "Stress versus strain landmarks", "wirewt": "Extension under a wire’s own weight", "metacentre": "Floating stability", "thermgap": "A thermal gap between rods", "slabnet": "Thermal network of slabs", "heatedscale": "Error of a heated measuring scale", "bimetallic": "Apparent expansion and radiation balance", "straightpv": "Ideal gas along a straight PV segment", "cascade": "Two reversible engines in cascade", "polytropic": "Polytropic path", "carnot": "Second law and entropy", "equipart": "Equipartition", "gaswall": "Pressure from molecular round trips", "vcomp": "Speed of one velocity component", "gasmix": "Gas mixtures", "coupledshm": "Two coupled masses", "floatshm": "A floating cylinder oscillates", "effgpend": "Effective gravity pendulum", "ketwice": "Kinetic energy oscillates twice as fast", "phasorshm": "Superposition of SHM", "wavejunc": "Wave at a junction of strings", "doppecho": "Doppler with wind and reflection", "partvel": "Particle velocity and wave speed", "endcorr": "Phase, acceleration and end correction", "stringharm": "Stretched string", "discfield": "Uniform disc on axis", "arcfield": "Uniform line and arc", "shielding": "Conductors and shielding", "fluxdisc": "Flux intercepted by a circular disc", "rodField": "Outside a finite uniformly charged rod", "unifmotion": "Uniform field motion", "coaxcap": "Spheres and coaxial cylinders", "mixedslab": "Mixed slabs", "slidediel": "Sliding dielectric at fixed charge or voltage", "multiplate": "Multiple plates", "battwork": "Work when a battery stays connected", "potentiometer": "Potentiometer null method · extension", "ladder": "Infinite ladder and galvanometer sensitivity", "deltastar": "Delta to star conversion", "loadline": "Source load line for a nonlinear element", "wirestretch": "Stretching and recutting a wire", "loopaxis": "Circular loop axis", "arcB": "Arc and loop centre", "polyB": "Field at the centre of a regular polygon", "voltmeter": "Voltmeter conversion", "ampere": "Ampere law", "shortmag": "Short magnet field", "curie": "Curie law at two temperatures", "magangle": "Magnetic dipole at a general angle", "gyromag": "Gyromagnetic ratio", "rotrod": "Rotating rod and moving loop", "indE": "Induced electric field around a magnetic patch", "nestedsol": "Flux linkage of nested solenoids", "magbrake": "Sliding rod and braking", "acgen": "AC generator", "bandwidth": "Bandwidth and quality factor", "parallelac": "Parallel AC branches", "rectrms": "RMS of rectangular steps", "radpress": "Radiation pressure and momentum", "poynting": "Energy flow in a travelling plane wave", "embound": "Spectrum order and boundary changes", "appdepth": "Apparent depth", "microscope": "Compound microscope", "telescope": "Astronomical telescope", "lenscut": "Lens cutting and immersion", "dispMethod": "Displacement method", "prismnotx": "When a prism cannot transmit", "brewster": "Brewster angle", "huygens": "Wavefront and Huygens", "offaxis": "Off-axis source in a double slit", "missingord": "Missing orders and medium", "potstep": "Matter wavelength across a potential step", "ediff": "Electron diffraction", "photonmom": "Photon energy and momentum", "lenard": "Photocurrent and Lenard observations", "series": "Spectral series", "bohrorbit": "Orbit radius and speed", "decaylaw": "Threshold and radioactive decay", "recoil": "Atomic recoil and orbital current", "zener": "Zener regulator", "nandnor": "NAND, NOR and De Morgan", "solar": "Solar cell fill factor", "bridgeRect": "Bridge versus centre-tapped rectifiers", "led": "LED", "metrebridge": "Metre bridge resistivity", "halfdefl": "Half-deflection galvanometer", "prismplot": "Prism deviation plot", "negvernier": "Negative zero in a direct Vernier", "parallax": "Parallax and focal length", "pdfDensity": "COM of a variable-density rod", "pdfTriangle": "COM of triangle and cones", "pdfCone": "COM of triangle and cones", "pdfCut": "COM of disc and square cutouts", "pdfSquare": "COM of disc and square cutouts", "pdfL": "COM of three-square L plate", "pdfBoat": "Boat and wedge horizontal displacement", "pdfExplosion": "Projectile explosion at apex", "pdfBrake": "Acceleration then braking to rest", "pdfRope": "Tension in uniform massive hanging rope", "pdfRod": "Sliding rigid rod constraint", "pdfPend": "Pendulum in horizontally accelerating frame", "pdfAniso": "Anisotropic rectangular plate expansion", "pdfYDSE": "Thin films on both YDSE slits", "pdfFilm": "Thin film reflection interference", "pdfMirror": "Minimum plane mirror height", "pdfCauchy": "Cauchy dispersion relation", "pdfLiquidSpin": "Rotating liquid free surface", "pdfWall": "Hydrostatic force on rectangular wall", "pdfJet": "Area of a freely falling liquid jet", "pdfRadial": "Radial conduction through hollow cylinder and sphere", "pdfFreeze": "Freezing layer grows as square root of time", "pdfJunction": "Steady thermal junction temperature", "atlas25_6": "Two times at a given height", "atlas25_8": "Chain just slipping off a table", "atlas25_10": "Rotating drum without a floor", "atlas25_11": "Leaving the outside of a sphere", "atlas25_15": "Two blocks released by a compressed spring", "atlas25_18": "Satellite footprint on a spherical planet", "atlas25_21": "Venturimeter and Pitot tube", "atlas25_22": "Two holes and maximum jet range", "atlas25_27": "Free expansion into a vacuum", "atlas25_28": "Adiabatic versus isothermal slope", "atlas25_31": "Piston oscillating on trapped gas", "atlas25_32": "Damping and envelope decay · extension", "atlas25_33": "Perpendicular SHM at equal frequency", "atlas25_39": "Beat envelope and successive maxima", "atlas25_40": "Uniform field in a spherical cavity", "atlas25_44": "Grounded plane and image charge", "atlas25_46": "Wedge capacitor with changing gap", "atlas25_50": "Cube of twelve equal resistors", "atlas25_54": "Field inside a current carrying wire", "atlas25_56": "Cycloid in crossed electric and magnetic fields", "atlas25_61": "Rod sliding under constant force", "atlas25_66": "AM spectrum and envelope · extension", "atlas25_77": "Three polarizers between crossed axes", "atlas25_79": "Photoelectric graph slopes", "atlas25_80": "Radioactive branching · extension", "atlas25_86": "Band gap and intrinsic carriers"};
    const questions={"target": "What distinguishes accuracy from precision?", "error": "What does the error bar represent?", "parabola": "What does the slope of an x–t curve represent?", "area": "What does the shaded area under a v–t graph give?", "vector": "How do you construct the resultant vector?", "projectile": "Which velocity component vanishes at the peak?", "circle": "Where does centripetal acceleration point?", "incline": "Which direction does friction act along the incline?", "pulley": "How are the two block accelerations related?", "bank": "Which force component supplies centripetal acceleration?", "vertical": "Which forces point inward at the highest point?", "springgraph": "What does the shaded triangle area equal?", "well": "Where is stable equilibrium on a U(x) curve?", "collision": "Which quantity is always conserved in an isolated collision?", "impulse": "What does the shaded area under F(t) represent?", "rolling": "What are the top and bottom contact speeds in pure rolling?", "rollL": "What two contributions form angular momentum about contact P?", "torque": "Which distance determines the torque about pivot O?", "orbit": "What supplies the centripetal force for a satellite?", "gravity": "How does g vary inside vs outside a uniform Earth?", "linear": "What does the initial linear slope represent?", "pipe": "Where is fluid speed greater in a tapering pipe?", "float": "What determines the upward buoyant force?", "slab": "Which way does heat flow in steady state?", "heating": "Why are there flat horizontal plateaus on the heating curve?", "pv": "What does the shaded area under a P–V curve represent?", "pv2": "Which expansion curve is steeper from the same state?", "gas": "How does an ideal gas exert pressure on container walls?", "distribution": "What speed corresponds to the peak of the distribution?", "energy": "Where is kinetic energy maximum in SHM?", "phase": "How does uniform circular motion generate SHM?", "pendulum": "Which component of weight restores the bob?", "standing": "Where are nodes and antinodes located?", "doppler": "Where are wavefronts compressed for a moving source?", "dipole": "Which way do field lines run between +q and −q?", "gauss": "What determines the net electric flux through a closed surface?", "ringfield": "Which field components cancel along the ring axis?", "plates": "Which way does the uniform field point between plates?", "capseries": "Which quantity is equal on capacitors in series?", "parallel": "Which electrical quantity is identical across parallel branches?", "ohmic": "What does the slope of a V–I graph equal?", "wire": "Which way does B circulate around current out of the page?", "magcircle": "Why does a uniform magnetic field not change particle speed?", "magnet": "How do magnetic field lines close inside a bar magnet?", "torquedip": "Which way does torque rotate a magnetic dipole in uniform B?", "rod": "Which end of the moving rod becomes positively charged?", "lenz": "What change does the induced current oppose?", "phasor": "How do inductive and capacitive reactances combine?", "resonance": "At what angular frequency does series RLC current peak?", "em": "How are E, B, and propagation direction oriented?", "spectrum": "Which end of the EM spectrum has higher frequency?", "lens": "Where do the principal rays converge to form the real image?", "refraction": "Which way does light bend entering a denser medium?", "tir": "What two conditions are required for total internal reflection?", "ydse": "What determines constructive vs destructive interference at P?", "diffraction": "How wide is the central maximum compared to side maxima?", "photo": "What does the slope of Vs vs f represent?", "inverse": "How does de Broglie wavelength vary with momentum?", "levels": "What determines the emitted photon energy in a transition?", "binding": "Why can both light fusion and heavy fission release energy?", "diode": "How does forward current behave beyond the knee voltage?", "rectify": "Which half of the AC cycle appears across the load?", "vernier": "How do you read the fractional part on a Vernier caliper?", "screw": "How is the least count of a screw gauge calculated?", "scale": "How is positive zero error corrected in the final reading?", "interval": "What range of true values rounds to 1.5?", "bars": "How do relative errors combine in a product ab?", "flat": "What does the area under an a–t graph represent?", "downline": "What happens at the point where the v–t line crosses zero?", "triangle": "How do you obtain v_AB from v_A and v_B?", "perp": "What angle exists between r_rel and v_rel at minimum separation?", "launch": "What determines the time of flight for a horizontal launch?", "twoarc": "Which two launch angles produce the same horizontal range?", "radial": "How do you find net acceleration from ar and at?", "friction": "Why does friction drop slightly once sliding begins?", "pull": "Why is pulling a block at an angle easier than pushing it?", "lift": "What is the apparent weight when a lift accelerates upward?", "movable": "How is the load displacement related to string pull?", "cone": "Which component of tension provides the centripetal force?", "hill": "What happens to normal force as speed increases over a crest?", "valley": "Why is normal force greater than mg at a dip?", "work": "For what angle θ does a nonzero force do zero work?", "stop": "If initial speed doubles, how does stopping distance change?", "fall": "How does total mechanical energy change during free fall?", "loop": "What is the string tension at the top for critical loop speed?", "exchange": "What happens to the incoming ball after hitting an equal stationary mass?", "bounce": "How does rebound speed depend on coefficient of restitution e?", "oblique": "Which velocity component is unchanged at a smooth wall?", "com": "Which mass is the centre of mass closer to?", "axes": "What is the minimum moment of inertia among parallel axes?", "ringdisc": "Why does a ring have twice the inertia of an equal-mass disc?", "rollrace": "Between a solid disc and a ring, which reaches the bottom first?", "rodvel": "How does speed vary along a rod rotating about one end?", "negcurve": "Why is gravitational potential negative for bound systems?", "ellipse": "Where is the central star located in an elliptical orbit?", "orbenergy": "How are K, U, and total energy E related in a circular orbit?", "escape": "What is the minimum total energy needed to escape to infinity?", "depth": "Does hydrostatic pressure depend on container shape?", "venturi": "Why is the liquid column lower above the narrow throat?", "capillary": "What determines whether a liquid rises or falls in a capillary?", "bubble": "Why is excess pressure inside a soap bubble twice that of a drop?", "terminal": "What is the net acceleration once terminal velocity is reached?", "hole": "Does a hole in a metal plate shrink or expand when heated?", "constraint": "What stress develops when a heated rod is held between rigid walls?", "blackbody": "Which way does the blackbody peak shift as temperature increases?", "cool": "How does cooling rate change as the body approaches room temperature?", "isoV": "How much work is done during an isochoric process?", "isoP": "How is work calculated for an isobaric expansion?", "cycle": "What is the sign of net work for a clockwise PV cycle?", "fridge": "How is heat rejected QH related to QL and work W?", "speedorder": "What is the ascending order of vp, v_avg, and v_rms?", "diatomic": "How many active rotational degrees of freedom does a rigid diatomic gas have?", "zigzag": "How does mean free path depend on number density n?", "shmspeed": "What shape is the v vs x graph of an SHM oscillator?", "seriesSpring": "Do series springs share the same force or the same extension?", "parallelSpring": "How do spring constants combine in parallel?", "phasewave": "What is the phase difference between velocity and displacement in SHM?", "torsion": "What determines the time period of a torsional pendulum?", "wavelength": "What distance equals one full wavelength λ?", "openpipe": "What fraction of a wavelength fits in an open pipe's fundamental mode?", "closedpipe": "Why does a closed pipe produce only odd harmonics?", "beats": "How is beat frequency related to the two source frequencies?", "reflection": "What happens to a transverse pulse upon reflecting from a fixed end?", "repel": "How do forces on two unequal like charges compare in magnitude?", "positivecurve": "Does point-charge potential fall faster or slower than field E?", "sheet": "How does the field of an infinite charged sheet depend on distance?", "shell": "What is the electric field inside a uniformly charged spherical shell?", "solidfield": "Where is the electric field maximum for a uniform solid sphere?", "equip": "What is the angle between E and an equipotential surface?", "dielectric": "How does filling a capacitor completely with dielectric κ change C?", "sharing": "What quantity becomes equal when two capacitors are connected in parallel?", "chargecurve": "What percentage of final voltage is reached at t = RC?", "decay": "What governs the decay rate of a discharging RC circuit?", "drift": "In which direction do electrons drift relative to conventional current?", "bridge": "What resistance ratio balances a Wheatstone bridge?", "terminalV": "What do the intercept and slope of a V–I cell graph give?", "powerpeak": "For what load resistance RL is power transfer maximum?", "junction": "Which conservation law underlies Kirchhoff's junction rule?", "solenoid": "What determines the interior field of a long ideal solenoid?", "helix": "Which velocity component determines the pitch of the helix?", "selector": "What speed passes straight through a crossed E–B velocity selector?", "currents": "Do parallel currents in the same direction attract or repel?", "shunt": "How is a shunt connected to convert a galvanometer into an ammeter?", "dia": "How does a diamagnetic material align relative to an external field?", "para": "How does susceptibility χ behave for a paramagnetic substance?", "hysteresis": "What does the area enclosed by a B–H hysteresis loop represent?", "fluxangle": "From which vector is angle θ measured in Φ = BA cos θ?", "lrRise": "What is the time constant of an LR growth circuit?", "lrDecay": "Why cannot inductor current drop instantaneously to zero?", "coupled": "What induces EMF in the secondary coil of a coupled pair?", "acwave": "How is RMS voltage related to peak voltage for a sine wave?", "xl": "How does inductive reactance vary with angular frequency ω?", "xc": "How does a capacitor behave at very high AC frequency?", "transformer": "How are primary and secondary currents related in an ideal transformer?", "intensity": "How does radiation intensity change if distance doubles?", "displacement": "What bridges the gap between capacitor plates in Ampère–Maxwell law?", "mirror": "How does image distance compare to object distance in a plane mirror?", "concave": "Where is the image formed when an object is placed beyond C?", "diverge": "What is the nature of the image formed by a concave lens for a real object?", "glass": "What is the net angular deviation through a parallel-sided glass slab?", "prism": "Which way does a prism bend an incident light ray?", "fiber": "Which refractive index must be higher in an optical fibre: core or cladding?", "construct": "What is the resultant intensity when two equal in-phase waves interfere?", "destruct": "What phase difference produces complete destructive interference?", "malus": "At what analyser angle θ does transmitted intensity drop to zero?", "shift": "Which way do YDSE fringes shift when a glass plate covers one slit?", "saturation": "Why does photocurrent saturate at positive collector voltage?", "photocurrent": "Does increasing intensity raise stopping potential or saturation current?", "cutoff": "What controls the short-wavelength cutoff λmin of continuous X-rays?", "scatter": "How does deflection angle depend on impact parameter b?", "radius": "Why is nuclear density nearly independent of mass number A?", "fission": "Why does uranium fission release large kinetic energy?", "bands": "How do band gaps compare across metals, semiconductors, and insulators?", "depletion": "Which way does the built-in electric field point across a p–n junction?", "fullwave": "What is the output ripple frequency of a full-wave rectifier?", "and": "When is the output of a 2-input AND gate equal to 1?", "balance": "What condition holds when a metre scale balances horizontally?", "wireext": "How does wire extension ΔL scale with suspended load F?", "respipe": "Why do we take L2 − L1 instead of just L1 to find wavelength?", "dimgraph": "How do you obtain the dimensions of slope and area from a Y–X graph?", "angleerr": "What unit must Δθ be in when computing Δ(sin θ)?", "elecdim": "Which base quantities build [V] and [R] in SI?", "unitscale": "If the unit size doubles, how does the numerical measure change?", "pathdisp": "When does distance equal the magnitude of displacement?", "river": "Which heading minimizes crossing time across a flowing river?", "rain": "Which way should a walking person tilt their umbrella in vertical rain?", "braking": "Which part of stopping distance scales linearly vs quadratically with u?", "dotcross": "What geometric quantity equals |A × B|?", "inclinedproj": "Which component of g governs time of flight on an inclined plane?", "curvproj": "What is the radius of curvature at the highest point of a projectile?", "safetyparab": "How many launch angles reach a target strictly inside the safety parabola?", "deltavcirc": "What is |Δv| after a quarter-circle turn at constant speed v?", "wallblock": "What minimum horizontal acceleration holds the block against the wall?", "twoblocks": "Why does the contact force change if F is applied from the opposite end?", "accwedge": "What horizontal wedge acceleration keeps a block stationary on a smooth incline?", "concur": "How do three concurrent forces in equilibrium relate to opposite angles?", "pushwedge": "Why can a steep downward push fail to move a block regardless of F?", "rotplat": "What limits the maximum radius without slipping on a spinning turntable?", "verttens": "What is T_bottom − T_top for a bob completing a vertical circle?", "bankfric": "Which way does friction point if a car exceeds the ideal banking speed?", "combbrake": "What bounds the vector sum of radial and tangential accelerations?", "springcut": "If a spring is cut in half, what happens to each half's stiffness k?", "chainlift": "How far does the centre of mass of the hanging portion rise?", "constpow": "How does velocity scale with time under constant net power?", "wellread": "How do you identify turning points on a U(x) vs E line?", "ballistic": "Which conservation law applies during impact vs during the upward swing?", "maxcomp": "What is the relative velocity between the blocks at maximum compression?", "repbounce": "How does rebound height scale after each bounce with restitution e?", "comframe": "What is the total momentum in the centre-of-mass frame?", "rollslip": "When does kinetic friction vanish for a sliding-and-spinning disc?", "twodiscs": "Which quantity is conserved when two spinning coaxial discs clutch together?", "tiltslip": "Where does the normal reaction act at the verge of toppling?", "cutout": "How do you compute the inertia of a disc with an off-centre circular hole?", "massivepul": "Why are the two string tensions unequal when the pulley has mass?", "sweetspot": "Where must a horizontal impulse hit a hanging rod for zero hinge reaction?", "tunnel": "Does the oscillation period change for an off-centre straight Earth tunnel?", "binary": "How do the orbital radii of two binary stars relate to their masses?", "kepler2": "Which conservation law explains Kepler's second law?", "geostat": "In which plane must a geostationary satellite orbit?", "efflux": "At what depth h is the horizontal water jet range maximum?", "accliquid": "How is the tilted free surface oriented relative to effective gravity?", "shearbulk": "Which modulus measures resistance to uniform volume compression?", "stressland": "Which point marks the onset of permanent plastic deformation?", "wirewt": "How does self-weight extension compare to hanging mass M at the bottom?", "metacentre": "Where must metacentre M lie relative to G for stable flotation?", "thermgap": "How do you find the ΔT at which two facing rods just touch?", "slabnet": "What is the thermal resistance of a slab of length L and conductivity k?", "heatedscale": "Does a heated metal ruler read higher or lower than true length?", "bimetallic": "Which metal forms the outer arc when a bimetallic strip is heated?", "straightpv": "Where does temperature reach its maximum on a straight PV segment?", "cascade": "What intermediate temperature makes two cascaded Carnot engines equally efficient?", "polytropic": "What values of n correspond to isothermal and isobaric processes?", "carnot": "Which four processes form a Carnot cycle?", "equipart": "How much average energy belongs to each quadratic degree of freedom?", "gaswall": "What momentum is transferred when a molecule reflects elastically off a wall?", "vcomp": "How is ⟨vx²⟩ related to v²_rms in an isotropic gas?", "gasmix": "How do you compute γ for a mixture of two ideal gases?", "coupledshm": "Which effective mass appears in the period of two spring-coupled blocks?", "floatshm": "What length plays the role of l in a bobbing cylinder's period?", "effgpend": "How does accelerating horizontally affect a simple pendulum's period?", "ketwice": "What is the oscillation frequency of kinetic energy in SHM of frequency f?", "phasorshm": "How do you find the resultant amplitude of two same-frequency SHMs?", "wavejunc": "When does a pulse invert upon reflection at a string junction?", "doppecho": "Why does a moving wall shift the echo frequency twice?", "partvel": "How is particle velocity related to the instantaneous wave slope?", "endcorr": "Why is the effective acoustic length slightly longer than the physical pipe?", "stringharm": "How many loops appear in the 3rd harmonic of a stretched string?", "discfield": "What does the axial field of a charged disc approach as x → 0?", "arcfield": "Which direction does the centre field of a uniformly charged arc point?", "shielding": "What is the electrostatic field inside the metal bulk of a conductor?", "fluxdisc": "How does electric flux through a disc depend on its half-cone angle θ?", "rodField": "When does the parallel field component of a finite charged rod vanish?", "unifmotion": "What trajectory does a charge follow entering a uniform E field perpendicularly?", "coaxcap": "How does coaxial capacitance depend on the ratio of outer to inner radii?", "mixedslab": "Do stacked dielectric layers combine like series or parallel capacitors?", "slidediel": "Which way does a capacitor pull a partially inserted dielectric slab?", "multiplate": "How many elementary capacitors do N parallel plates form?", "battwork": "What fraction of battery work is dissipated as heat while charging from 0?", "potentiometer": "Why is a potentiometer more accurate than a voltmeter for measuring EMF?", "ladder": "How do you solve an infinite repeating resistor ladder?", "deltastar": "What is the denominator in every Δ → Y branch resistance formula?", "loadline": "How do you find the operating point of a nonlinear resistor?", "wirestretch": "If a wire is stretched to double its length, how does R change?", "loopaxis": "Where is the axial magnetic field of a circular current loop maximum?", "arcB": "How does the centre field of a circular arc depend on subtended angle θ?", "polyB": "How do the n sides of a regular polygon contribute to B at the centre?", "voltmeter": "How is a multiplier resistor connected to build a voltmeter?", "ampere": "Which currents contribute to ∮B·dl around a closed Amperian loop?", "shortmag": "What is the ratio of axial to equatorial field at equal distance r?", "curie": "How does paramagnetic susceptibility change as temperature rises?", "magangle": "How is the field angle α related to polar angle θ?", "gyromag": "What is the ratio μ/L for a classically orbiting charge q of mass m?", "rotrod": "Why does a rotating rod's EMF have a factor of ½ compared to Blv?", "indE": "How does the induced electric field vary inside vs outside a cylindrical B patch?", "nestedsol": "Which cross-sectional area determines M for two coaxial solenoids?", "magbrake": "What causes the retarding force on a sliding rod in a closed rail loop?", "acgen": "At what coil orientation is the induced EMF maximum in an AC generator?", "bandwidth": "What is the current value at the two half-power frequencies?", "parallelac": "How do branch currents combine in a parallel RLC circuit?", "rectrms": "What is the RMS value of a pulse of height V₀ with 50% duty cycle?", "radpress": "Why is radiation pressure doubled for a perfectly reflecting mirror?", "poynting": "Which direction does the Poynting vector E × B point?", "embound": "Which wave property stays unchanged when light enters glass from air?", "appdepth": "Why does a coin at the bottom of a water tank appear raised?", "microscope": "What kind of intermediate image does a microscope objective form?", "telescope": "What is the tube length of an astronomical telescope in normal adjustment?", "lenscut": "How does focal length change for vertical vs horizontal lens cuts?", "dispMethod": "What minimum object-to-screen distance D is required for two sharp images?", "prismnotx": "For what apex angle A can no ray emerge from the second face of a prism?", "brewster": "What angle separates reflected and refracted rays at Brewster's angle?", "huygens": "How is the new wavefront constructed from secondary wavelets?", "offaxis": "Which way does the central bright fringe move if the source shifts upward?", "missingord": "When is a YDSE interference maximum missing from the screen?", "potstep": "Does matter wavelength increase or decrease entering a higher potential region?", "ediff": "What physical phenomenon did the Davisson–Germer peak prove?", "photonmom": "How is a photon's momentum related to its wavelength λ?", "lenard": "Which light parameter shifts the stopping potential intercept?", "series": "Which hydrogen spectral series falls in the visible region?", "bohrorbit": "How do Bohr orbit radius and speed scale with principal quantum number n?", "decaylaw": "What fraction of nuclei remains after two half-lives?", "recoil": "Why does an emitting atom recoil opposite to the emitted photon?", "zener": "In which bias mode does a Zener diode regulate voltage?", "nandnor": "Why are NAND and NOR called universal logic gates?", "solar": "In which quadrant does an illuminated solar cell deliver power?", "bridgeRect": "How many diodes conduct simultaneously during one half-cycle in a bridge rectifier?", "led": "What determines the colour (wavelength) of light emitted by an LED?", "metrebridge": "How is unknown resistance R found from null length l on a metre bridge?", "halfdefl": "When R ≫ S, what is the galvanometer resistance G in half-deflection?", "prismplot": "What condition holds at the minimum of the δ vs i prism curve?", "negvernier": "When the Vernier zero lies left of the main zero, do you add or subtract |e₀|?", "parallax": "How do you confirm zero parallax between an image and a search pin?", "pdfDensity": "Where is COM for λ proportional to x?", "pdfTriangle": "How far from base is centroid?", "pdfCone": "Which COM is farther from base?", "pdfCut": "Which direction does COM shift?", "pdfSquare": "What are signs of COM coordinates?", "pdfL": "What are COM coordinates?", "pdfBoat": "Which displacement is relative to ground?", "pdfExplosion": "Where does the other fragment land?", "pdfBrake": "What are the two slopes?", "pdfRope": "Where is tension maximum?", "pdfRod": "How are endpoint velocities related?", "pdfPend": "What is tan θ?", "pdfAniso": "How does area expansion depend on αx and αy?", "pdfYDSE": "What sets the direction of shift?", "pdfFilm": "What is the condition for bright reflection?", "pdfMirror": "How tall must mirror be?", "pdfCauchy": "Which has higher index, violet or red?", "pdfLiquidSpin": "How does height vary with radius?", "pdfWall": "Where does the resultant force act?", "pdfJet": "Why does the jet narrow?", "pdfRadial": "How does radial area change with radius?", "pdfFreeze": "Why does freezing slow as the layer thickens?", "pdfJunction": "What is the heat-current balance at the junction?", "atlas25_6": "Where is the apex time?", "atlas25_8": "Which part sets the friction limit?", "atlas25_10": "Which force prevents vertical slipping?", "atlas25_11": "What becomes zero at separation?", "atlas25_15": "Which block leaves faster?", "atlas25_18": "Where is the right angle?", "atlas25_21": "Where is static pressure lower?", "atlas25_22": "Which two depths give equal range?", "atlas25_27": "How much work is done against vacuum?", "atlas25_28": "Which path cools the gas?", "atlas25_31": "Why does compression push back?", "atlas25_32": "What determines the envelope decay?", "atlas25_33": "What changes when phase increases from zero to a quarter cycle?", "atlas25_39": "Do negative lobes sound quiet?", "atlas25_40": "Which way does the field point for positive density?", "atlas25_44": "How far apart are the real and image charges?", "atlas25_46": "Which end contributes more per unit width?", "atlas25_50": "How many resistors join the middle groups?", "atlas25_54": "Where does the field peak?", "atlas25_56": "What is the spacing between cusps?", "atlas25_61": "What limits the final speed?", "atlas25_66": "Which peaks set the bandwidth?", "atlas25_77": "Which middle axis maximizes transmission?", "atlas25_79": "What gives the work function?", "atlas25_80": "Which rates contribute to parent loss?", "atlas25_86": "Which level is nearest the conduction band?"};
    // Static recall plates. These use the same viewBox, theme and rating keys as the atlas.
    const plates = {};
    const plate=(chapter,key,title,question,cue,art)=>{
      if(chapter!==name)return;
      bank.unshift([name,title,key,cue]);
      questions[key]=question;
      plates[key]=art;
    };
    const strip=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" class="fill-warn"/>';
    const dot=(x,y,r=4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="head"/>';
    const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
    const pair=(l,r)=>dl('M160 12V138')+t(80,20,l)+t(240,20,r);
    const ink=(d)=>p(d,'accent');
    const box=(x,y,w,h,s)=>fb(x,y,w,h)+t(x+w/2,y+h/2+4,s);
    if(name==="Units and measurements") plate("Units and measurements","zeroBias","Zero error has a sign","How do you correct a reading that starts below zero?","Subtract the signed zero reading. Here 4.6 − (−0.2) = 4.8 mm. The span is what matters.",
      ()=>p('M26 76H298')+many(26,i=>p('M'+(32+10*i)+' 76v'+(i%5===1?16:8)))+a(32,50,272,50)+dl('M42 92V121M32 50V98M272 50V98')+t(152,38,'true span = 4.8 mm')+t(34,114,'−0.2')+t(272,114,'4.6')+t(42,136,'0'));
    if(name==="Linear motion and vectors") plate("Linear motion and vectors","pursuit","Closest approach on a moving map","Which part of relative velocity changes the gap right now?","Freeze A. Draw B’s straight relative path. The shortest gap is perpendicular to it. If the foot is in the past, the future minimum is now.",
      ()=>a(30,40,288,40)+dot(58,40)+t(58,28,'B now')+dot(195,121)+t(216,126,'A')+dl('M58 40L195 121')+ink('M195 40V121')+ra(195,40,10,10)+t(231,87,'d min')+t(231,28,'v relative'));
    if(name==="Newton\u2019s laws and friction") plate("Newton’s laws and friction","stackFloor","Which contact slips first?","When the bottom block is pulled, how much friction does the top block need?","On a smooth floor, the only horizontal force on the top mass is static friction ma. It can follow up to a = μₛg. Use the top mass for the normal force.",
      ()=>box(62,80,152,37,'M')+box(95,42,80,38,'m')+p('M23 118H297')+a(175,62,237,62)+a(214,99,293,99)+t(211,48,'f = ma')+t(267,88,'pull')+t(145,137,'smooth floor'));
    if(name==="Circular dynamics") plate("Circular dynamics","hangingTurn","Car on a flat bend","Which way does a hanging charm tilt in the turning car?","In the car frame the bob tilts outward. Resolve effective gravity into g down and v²/r outward. Thus tan θ = v²/(rg).",
      ()=>p('M43 23H267M124 23L191 97')+dl('M124 23V124')+dot(191,97,8)+a(191,97,191,139)+a(191,97,274,97)+t(210,134,'g')+t(249,84,'v²/r')+t(137,63,'θ')+t(246,43,'outside'));
    if(name==="Work, energy and power") plate("Work, energy and power","forceTurn","Signed work on a return trip","Why is the return trip positive work here?","The force is negative on the return, and dx is negative too. For this rectangular cycle the two positive areas add to 2FL.",
      ()=>p('M46 14V138M24 75H299')+strip(46,31,217,44)+fb(46,75,217,44)+a(49,31,261,31)+a(261,119,49,119,'ink')+t(157,60,'outward')+t(157,102,'return')+t(24,35,'+F')+t(24,123,'−F')+t(279,69,'L')+t(302,89,'x'));
    if(name==="Collisions and momentum") plate("Collisions and momentum","rocketPair","Rocket exhaust and recoil","Can internal forces move the centre of mass of an isolated system?","In the initial rest frame, total momentum stays zero. A small exhaust mass can carry the same momentum magnitude at much higher speed.",
      ()=>p('M176 53H237L270 75L237 97H176Z M176 58L158 48V102L176 92')+many(4,i=>dot(133-15*i,61+9*i,3))+a(136,39,44,39)+a(176,39,268,39)+t(92,25,'−p')+t(222,25,'+p')+t(98,121,'exhaust')+t(219,121,'rocket'));
    if(name==="Centre of mass and rotation") plate("Centre of mass and rotation","instantPivot","Rolling wheel velocity ladder","At which rim point is speed √2 times the speed of the centre?","For pure rolling, speed is ω times distance from the contact point P. Top, side and centre are 2R, √2R and R away. P is instantaneously at rest.",
      ()=>c(122,73,50)+p('M28 123H291')+dot(122,123)+t(122,140,'P')+dl('M122 23V123L172 73')+a(122,23,222,23)+a(122,73,172,73)+a(172,73,222,23)+t(244,27,'2v')+t(141,65,'v')+t(222,64,'√2v'));
    if(name==="Gravitation") plate("Gravitation","shellOff","An off-centre point inside a shell","Why does the nearby patch fail to dominate?","Inside a uniform thin spherical shell, equal narrow solid angles intercept areas proportional to distance squared. The inverse-square force cancels that factor. Opposite cones balance.",
      ()=>c(160,75,62)+dot(126,75)+dl('M99 68L218 99M99 82L218 51')+ink('M99 68A62 62 0 0 0 99 82M218 52A62 62 0 0 1 218 98')+a(126,75,102,75)+a(126,75,150,75)+t(53,79,'near')+t(272,79,'far'));
    if(name==="Elasticity and fluid mechanics") plate("Elasticity and fluid mechanics","deepSphere","Compressed ball at depth","Does a submerged ball get larger or smaller on resurfacing?","For a homogeneous elastic solid under a small uniform pressure change, ΔV/V ≈ −Δp/K. Descending adds ρgh. Resurfacing reverses elastic compression. Size change exaggerated.",
      ()=>pair('Surface','At depth')+c(80,82,40)+dl('M240 42A40 40 0 1 1 239.99 42')+'<circle cx="240" cy="82" r="29" class="fill-warn"/>'+many(8,i=>{let u=i*Math.PI/4;return a(240+53*Math.cos(u),82+53*Math.sin(u),240+31*Math.cos(u),82+31*Math.sin(u))}));
    if(name==="Thermal expansion and heat") plate("Thermal expansion and heat","iceLevel","Floating ice with a trapped stone","After the ice melts and the stone sinks, which way does the water level move?","Floating ice supports the stone by displacing its weight in water. A sunk dense stone displaces only its smaller volume. The level falls.",
      ()=>pair('Before melting','After melting')+p('M23 35V132H136V35M183 35V132H296V35')+fb(24,65,111,66)+fb(184,68,111,63)+dl('M144 65H297')+p('M49 62H110V121H49Z')+strip(70,76,12,12)+strip(230,119,12,12)+a(273,43,273,67));
    if(name==="Thermodynamics") plate("Thermodynamics","isobarCool","Two ways to lose the same heat","Why does a gas cool less at constant pressure?","For equal moles of monatomic ideal gas with only PV work, Cₚ:Cᵥ = 5:3. Compression supplies part of the energy lost as heat at constant pressure.",
      ()=>t(156,21,'Temperature drop for equal heat loss')+t(51,56,'Fixed V')+strip(90,38,190,26)+t(185,56,'5 parts')+t(51,99,'Fixed P')+fb(90,81,114,26)+t(147,99,'3 parts')+t(156,133,'ΔT magnitude ∝ 1/C'));
    if(name==="Kinetic theory of gases") plate("Kinetic theory of gases","effuse","A pinhole sorts gases","Which gas escapes faster at the same temperature and pressure?","In molecular effusion into vacuum, number rate ∝ 1/√M at equal pressure and temperature. Hydrogen molecules escape four times as fast as oxygen molecules.",
      ()=>pair('H₂','O₂')+many(2,i=>'<g transform="translate('+160*i+' 0)">'+p('M88 69V40H16V118H88V85')+many(6,j=>dot(30+j%3*20,59+35*Math.floor(j/3),3))+a(72,77,145,77)+'</g>')+many(4,i=>dot(99+i*14,65,3))+dot(260,65,3)+t(80,137,'4')+t(240,137,'1'));
    if(name==="Simple harmonic motion") plate("Simple harmonic motion","halfAmplitude","Half the amplitude, how much time?","Does the first half of the distance take half the time?","Starting at equilibrium, x = A sin ωt. Reaching A/2 takes T/12. The remaining half takes T/6. The oscillator slows as it approaches the end.",
      ()=>p('M36 77H284M36 66V88M160 66V88M284 66V88')+a(36,51,160,51)+a(160,51,284,51,'ink')+t(98,37,'T/12')+t(222,37,'T/6')+t(36,106,'0')+t(160,106,'A/2')+t(284,106,'A')+many(7,i=>dot(36+248*Math.sin(i*Math.PI/12),77,3))+t(160,134,'Dots at equal time intervals'));
    if(name==="Waves and sound") plate("Waves and sound","pulsePass","Cancellation lasts an instant","Where does the energy go when two opposite pulses overlap?","On an ideal string, opposite identical pulses can flatten the string momentarily. Transverse velocities add at the slopes. The pulses continue through one another.",
      ()=>p('M22 40H298M22 78H298M22 116H298')+ink('M50 40L80 15L110 40M210 40L240 65L270 40M50 116L80 141L110 116M210 116L240 91L270 116')+a(98,19,145,19)+a(222,19,175,19)+a(145,129,98,129)+a(175,129,222,129)+t(160,69,'flat now'));
    if(name==="Electric charge, field and potential") plate("Electric charge, field and potential","arcCompare","Close the gap in an arc","What survives when a semicircle becomes a complete circle?","At fixed positive λ, opposite electric contributions cancel as the ring closes. For fixed counterclockwise current every magnetic contribution at the centre points out of the page. Leads excluded.",
      ()=>pair('Positive charge','CCW current')+c(80,82,42)+c(240,82,42)+many(8,i=>t(80+30*Math.cos(i*Math.PI/4),86+30*Math.sin(i*Math.PI/4),'+'))+a(80,82,98,82)+a(80,82,62,82)+a(252,41,229,41)+c(240,82,11)+dot(240,82)+t(80,139,'E = 0')+t(240,139,'B ≠ 0'));
    if(name==="Capacitance and dielectrics") plate("Capacitance and dielectrics","isolatedGap","Pull the plates apart","Who pays for the increase in energy?","Disconnect first. Doubling d halves C. Fixed Q makes V and stored energy double. External work supplies the gain. Neglect fringing.",
      ()=>pair('Gap d','Gap 2d')+many(2,i=>{let x=80+160*i,w=17*(1+i);return p('M'+(x-w)+' 38v76M'+(x+w)+' 38v76')+many(3,j=>a(x-13,51+24*j,x+13,51+24*j))+t(x,135,i?'2U':'U')}));
    if(name==="Current electricity") plate("Current electricity","bypass","A shorted resistor","Which branch has zero voltage even with current in the circuit?","An ideal wire joins both ends of R. They are the same node, so V across R and current through R vanish. The series resistor still limits the current.",
      ()=>p('M18 75H40M91 75H122V38H170M222 38H263V75H302')+box(40,60,51,30,'Rₛ')+box(170,23,52,30,'R')+ink('M122 75V110H263V75')+dot(122,75)+dot(263,75)+a(153,110,228,110)+t(194,137,'ideal wire')+t(193,75,'ΔV = 0'));
    if(name==="Magnetic effects of current") plate("Magnetic effects of current","pitchRadius","Helix radius vs curvature radius","Which radius grows when only parallel speed increases?","Uniform B, fixed nonzero v⊥. Orbit radius r = mv⊥/(∣q∣B) stays fixed. Curvature radius is r[1 + (v∥/v⊥)²]. The projection shown is side-on.",
      ()=>wave(u=>39+20*Math.sin(10*Math.PI*u),26,294)+wave(u=>108+20*Math.sin(4*Math.PI*u),26,294,'ink')+dl('M26 19H294M26 59H294M26 88H294M26 128H294')+t(160,77,'same width · longer pitch'));
    if(name==="Magnetism and matter") plate("Magnetism and matter","cutMag","Cut along or across?","Which cut changes pole strength?","For uniform magnetisation, pole strength scales with end area. A lengthwise split halves area. A transverse split halves length. Either equal cut halves dipole moment.",
      ()=>pair('Lengthwise','Transverse')+many(2,i=>fb(20,46+i*32,120,23)+t(33,62+i*32,'S')+t(127,62+i*32,'N')+fb(179+i*64,46,57,55)+t(190+i*64,78,'S')+t(225+i*64,78,'N'))+t(80,127,'half area')+t(240,127,'half length'));
    if(name==="Electromagnetic induction") plate("Electromagnetic induction","loopWindow","A loop crosses a field strip","Why does the induced emf disappear while the loop is still moving?","A rectangular loop enters, travels inside and leaves a wider uniform field at constant speed. Flux first rises, then stays fixed, then falls. Entry and exit emfs have opposite signs.",
      ()=>fb(78,12,164,61)+many(7,i=>t(90+i*23,45,'×'))+many(3,i=>p('M'+(57+82*i)+' 24h42v37h-42Z'))+a(274,42,308,42)+p('M25 110H295')+ink('M28 110H57V88H99V110H221V132H263V110H289')+t(160,101,'zero emf')+t(20,98,'ε')+t(300,125,'t'));
    if(name==="Alternating current") plate("Alternating current","voltageRise","Large voltages at resonance","Can each reactive voltage exceed the source voltage?","At series resonance, Vₗ and V꜀ cancel as phasors. For Q = 3 each is three times the source voltage. Use RMS values consistently.",
      ()=>a(117,75,117,15)+a(117,75,117,135)+a(117,75,137,75,'ink')+t(79,28,'Vₗ = 3V')+t(79,130,'V꜀ = 3V')+t(193,79,'Vᵣ = V')+dot(117,75));
    if(name==="Electromagnetic waves") plate("Electromagnetic waves","radiatingCharge","When does a charge radiate?","Which motion sends energy away in free space?","A stationary charge or one in uniform straight motion does not radiate in vacuum. Acceleration produces radiation. For slow linear oscillation the far-field intensity varies as sin²θ.",
      ()=>pair('Constant velocity','Oscillating charge')+dot(54,78,7)+a(64,78,119,78)+t(80,129,'no radiation')+dot(240,78)+a(240,71,240,39)+a(240,85,240,117)+ink('M240 78C177 9 147 147 240 78C303 9 333 147 240 78')+t(240,137,'strongest sideways'));
    if(name==="Ray optics and instruments") plate("Ray optics and instruments","mirrorTwist","Rotate a plane mirror","How far does the reflected spot turn?","Hold the incoming ray fixed. Turning the mirror by θ turns its normal by θ and the reflected ray by 2θ in the same sense.",
      ()=>p('M44 115H276M73 65L160 115L247 65')+dl('M160 115V17M160 115L135 22')+ink('M50 144L270 86')+a(160,115,210,28)+t(227,52,'2θ')+t(94,130,'θ')+t(54,54,'incident'));
    if(name==="Wave optics") plate("Wave optics","unequalLight","Why dark fringes glow","What happens if the slit intensities are 9 and 1?","Add amplitudes before squaring. For coherent waves of the same polarisation, I max = (3 + 1)² = 16 and I min = (3 − 1)² = 4. Visibility = 0.6.",
      ()=>pair('In phase','Opposite phase')+a(20,57,110,57)+a(110,57,140,57,'ink')+a(181,57,271,57)+a(271,73,241,73,'ink')+strip(20,94,120,14)+strip(181,94,60,14)+t(80,132,'amplitude 4')+t(240,132,'amplitude 2'));
    if(name==="Dual nature") plate("Dual nature","matterPair","Same wavelength, different energy","Which particle has more kinetic energy at the same wavelength?","Equal de Broglie wavelengths mean equal momentum magnitude. At nonrelativistic speeds K = p²/(2m), so the lighter electron has more kinetic energy.",
      ()=>wave(u=>40+13*Math.sin(8*Math.PI*u),84,295)+wave(u=>98+13*Math.sin(8*Math.PI*u),84,295,'ink')+t(43,44,'electron')+t(43,102,'proton')+dl('M84 20V120M137 20V120')+t(182,137,'same λ → same p'));
    if(name==="Atoms and nuclei") plate("Atoms and nuclei","cascadeLines","Count the spectral routes","Can one atom emit all six lines on its way from level 4 to 1?","Four levels give six possible downward pairs across an ensemble if all routes occur. A single monotonic cascade emits at most three photons. Ignore selection rules and fine structure.",
      ()=>many(4,i=>p('M45 '+(24+34*i)+'H294')+t(24,28+34*i,'n'+(4-i)))+a(66,24,66,58)+a(99,58,99,92)+a(132,92,132,126)+a(176,24,176,92,'ink')+a(219,58,219,126,'ink')+a(265,24,265,126,'ink'));
    if(name==="Semiconductors and logic") plate("Semiconductors and logic","lightPair","LED vs photodiode","Which way do the light arrows point?","An LED emits light under forward bias. A photodiode usually detects light under reverse bias. Optical arrows show photon travel, not conventional current.",
      ()=>pair('LED','Photodiode')+many(2,i=>'<g transform="translate('+160*i+' 0)">'+p('M22 85H138M60 65L97 85L60 105ZM97 65V105')+(i?a(114,35,86,63)+a(135,35,107,63):a(86,63,114,35)+a(107,63,135,35))+'</g>')+t(80,132,'light out')+t(240,132,'light in'));
    if(name==="Experimental skills") plate("Experimental skills","swingTiming","Count intervals, not sightings","How many periods separate the first and sixth same-direction crossing?","Start at crossing zero. Six sightings in the same direction enclose five periods. Counting both directions would give half-period intervals.",
      ()=>p('M30 76H290')+many(6,i=>dot(30+i*52,76)+t(30+i*52,99,String(i+1)))+many(5,i=>a(30+i*52,53,82+i*52,53)+t(56+i*52,40,'T'))+t(160,130,'6 sightings · 5 periods'));
    if(name==="Projectiles and circular motion") plate("Projectiles and circular motion","dropAim","Aim at a falling target","Why does aiming straight at the target work if it drops at launch?","Gravity lowers both objects by the same ½gt² from their gravity-free positions. The projectile must reach the target before either hits the ground. Ignore drag.",
      ()=>dl('M28 126L274 24V86')+ink('M28 126Q151 75 274 86')+dot(28,126)+c(274,24,7)+dot(274,86,7)+a(292,24,292,86)+t(165,47,'aim line')+t(225,111,'meeting point'));
    if(name==="Centre of mass and rotation") plate("Centre of mass and rotation","ladderIC","Sliding ladder speed ratio","Which end moves faster as the ladder becomes horizontal?","Differentiate x² + y² = L². Then speed of the top divided by speed of the foot is x/y. Near the floor a small horizontal motion gives a large vertical drop.",
      ()=>p('M56 12V124H294')+ink('M56 36L231 124')+a(40,36,40,106)+a(231,108,266,108)+t(19,76,'vᵧ')+t(250,97,'vₓ')+t(145,141,'x')+t(70,85,'y')+dot(56,36)+dot(231,124));
    if(name==="Elasticity and fluid mechanics") plate("Elasticity and fluid mechanics","soapFrame","Why a soap film pulls twice","How many surfaces change area when the wire moves?","A sliding wire of length L bounds two free faces of a soap film. A shift dx adds 2L dx of surface area. The balancing pull is 2γL.",
      ()=>fb(38,29,146,91)+p('M250 29H38V120H250')+ink('M184 18V130')+dl('M230 18V130')+a(184,75,295,75)+many(3,i=>a(182,47+i*28,122,47+i*28))+t(20,79,'L')+t(266,63,'2γL')+t(207,141,'dx')+t(81,80,'film'));
    if(name==="Electric charge, field and potential") plate("Electric charge, field and potential","potentialZero","Zero potential, finite field","What adds at the midpoint of opposite equal charges?","Potential is a signed scalar. The two potentials cancel, while both fields point toward the negative charge. Each charge is a distance a away.",
      ()=>c(44,72,17)+c(276,72,17)+t(44,76,'+q')+t(276,76,'−q')+dot(160,72)+a(160,60,219,60)+a(160,84,219,84)+dl('M44 99H276M160 95V105')+t(102,115,'a')+t(218,115,'a')+t(160,31,'V = 0')+t(160,139,'E = 2kq/a² →'));
    if(name==="Magnetic effects of current") plate("Magnetic effects of current","loopTorque","A loop with no net force can turn","Why do equal and opposite magnetic forces fail to cancel torque?","In a uniform field the forces on opposite sides form a couple. Here the loop is edge-on, B points right, current comes out on the left and goes in on the right. Torque is clockwise.",
      ()=>many(2,i=>a(36,31+86*i,283,31+86*i,'ink'))+p('M106 74H214')+c(96,74,10)+dot(96,74,3)+c(224,74,10)+p('M218 68L230 80M218 80L230 68')+a(96,63,96,13)+a(224,85,224,135)+t(297,35,'B')+t(77,23,'F')+t(244,137,'F'));
    if(name==="Ray optics and instruments") plate("Ray optics and instruments","underwaterCone","The circular sky underwater","How much of the surface lets light from a point source escape?","At depth h in water below air, the limiting ray meets the surface at the critical angle measured from the normal. The escape circle has radius h tan θ꜀.",
      ()=>fb(17,37,286,101)+p('M17 37H303')+dl('M160 37V125')+ink('M62 37L160 125L258 37')+dot(160,125)+a(258,37,302,37)+t(210,26,'radius')+t(145,76,'h')+t(174,96,'θ꜀')+t(51,116,'water'));
    if(name==="Atoms and nuclei") plate("Atoms and nuclei","massBudget","A missing mass becomes energy","Which side of a bound system has more rest mass?","For a nucleus, add free proton and neutron masses. Subtract the nuclear mass. The gap times c² is the binding energy. Do not mix atomic and nuclear masses.",
      ()=>t(160,24,'Mass on the same scale')+fb(32,38,256,27)+t(160,56,'separate nucleons')+strip(32,84,188,27)+t(126,102,'bound nucleus')+dl('M220 74V124M288 74V124')+a(220,97,288,97)+t(254,137,'Δm'));
    if(name==="Experimental skills") plate("Experimental skills","pendGraph","Read g from a straight line","What changes when the axes are swapped?","Small angles, simple pendulum. Plot T² vertically against L to get 4π²/g. Reverse the axes and the slope is g/(4π²). Use SI units.",
      ()=>pair('T² vs L','L vs T²')+many(2,i=>'<g transform="translate('+160*i+' 0)">'+p('M28 33V110H136')+ink('M28 110L126 40')+many(4,j=>dot(42+j*24,100-j*24*5/7,3))+'</g>')+t(80,134,'4π² / g')+t(240,134,'g / 4π²'));
    if (!target) for(const [title,id,question,solution,art] of [...(physicsSolvers[name]||[])].reverse()) {
      plate(name,id,title,question,solution,()=>art);
    }
    const list=bank.filter(x=>(visualMode!=='Solve by diagram'||x[2].startsWith('solve')) && x[0]===name && (!target || targets[x[2]]===target));
    if(!list.length)return '';
    const p=(d,c='')=>'<path d="'+d+'"'+(c?' class="'+c+'"':'')+'/>';
    const dl=d=>p(d,'dash');
    const a=(x,y,X,Y,tone='accent')=>{
      const ang=Math.atan2(Y-y,X-x),h=7.5,w=0.42;
      const bx=X-h*Math.cos(ang),by=Y-h*Math.sin(ang);
      const p1x=(X-h*Math.cos(ang-w)).toFixed(1),p1y=(Y-h*Math.sin(ang-w)).toFixed(1);
      const p2x=(X-h*Math.cos(ang+w)).toFixed(1),p2y=(Y-h*Math.sin(ang+w)).toFixed(1);
      const cls=tone==='ink'?'':'accent', hcls=tone==='ink'?'head-ink':'head';
      return p('M'+x+' '+y+'L'+bx.toFixed(1)+' '+by.toFixed(1),cls)+'<polygon points="'+X+','+Y+' '+p1x+','+p1y+' '+p2x+','+p2y+'" class="'+hcls+'"/>';
    };
    const t=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+esc(s)+'</text>';
    const c=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
    const fb=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" class="fill-soft"/>';
    const ra=(x,y,dx,dy)=>p('M'+(x+dx)+' '+y+'L'+(x+dx)+' '+(y+dy)+'L'+x+' '+(y+dy),'dash');
    const ax=(x='x',y='y')=>p('M35 14V125H296','gridline')+t(302,140,x)+t(19,18,y);
    const graph=(d,x,y)=>ax(x,y)+p(d,'accent');
    const wave=(fn,x0=35,x1=295,tone='accent')=>p(Array.from({length:90},(_,i)=>{let x=x0+(x1-x0)*i/89;return (i?'L':'M')+x.toFixed(1)+' '+fn(i/89).toFixed(1)}).join(' '),tone==='ink'?'':'accent');

    function draw(k){
      if(plates[k])return plates[k]();
      switch(k){
      // === EXISTING 179 (BUG-FIXED & UPGRADED) ===
      case 'target':return c(90,70,46)+c(90,70,24)+dl('M40 70H140M90 20V120')+c(230,70,46)+c(230,70,24)+dl('M180 70H280M230 20V120')+[[-4,3],[4,-2],[1,5],[-2,-4]].map(([x,y])=>'<circle cx="'+(90+x)+'" cy="'+(70+y)+'" r="2.6" class="head"/><circle cx="'+(252+x)+'" cy="'+(52+y)+'" r="2.6" class="head"/>').join('')+t(90,136,'Accurate & precise')+t(230,136,'Precise, biased');
      case 'error':return ax('trial','value')+dl('M35 63H295')+[75,135,195,255].map((x,i)=>{let y=[58,72,50,66][i];return p('M'+x+' '+(y-16)+'v32m-6 0h12m-12 -32h12','accent')+c(x,y,3.2);}).join('');
      case 'parabola':return graph('M35 125Q165 125 285 24','t','x')+dl('M160 100L250 52')+t(225,92,'slope = v');
      case 'area':return ax('t','v')+'<path d="M35 125V95L280 25V125Z" class="warn-fill"/>'+p('M35 95L280 25','accent')+t(175,105,'Area = Δx');
      case 'vector':return dl('M50 115L120 35L260 35')+a(50,115,190,115,'ink')+a(190,115,260,35,'ink')+a(50,115,260,35)+t(120,135,'A')+t(245,86,'B')+t(145,56,'A + B');
      case 'projectile':return dl('M25 125H305M165 32V125')+p('M25 125Q165 -60 305 125','accent')+a(25,125,75,70,'ink')+a(165,32,225,32)+a(165,32,165,78,'ink')+c(165,32,3)+t(65,65,'u')+t(232,24,'u cos θ')+t(182,74,'g')+t(178,108,'H');
      case 'circle':case 'orbit':case 'magcircle':return c(155,77,46)+dl('M155 77H201')+ra(195,77,6,-6)+a(201,77,201,22,'ink')+a(201,77,158,77)+t(217,30,'v')+t(176,97,k==='orbit'?'Fg':k==='magcircle'?'FB':'ac')+c(155,77,3.5);
      case 'incline':return '<path d="M30 130H285V30Z" class="muted-fill"/>'+p('M30 130H285V30Z')+'<g transform="translate(155 81) rotate(-21.4)">'+fb(-20,-24,40,24)+'</g>'+a(155,78,155,134,'ink')+a(155,78,134,24)+a(155,78,214,55)+t(173,134,'mg')+t(120,24,'N')+t(238,54,'f (up)');
      case 'pulley':return p('M120 12H200')+p('M160 12V36')+c(160,36,20)+p('M140 36V90M180 36V106')+fb(124,90,32,28)+fb(164,106,32,28)+a(108,112,108,68)+a(212,96,212,140)+t(140,108,'m₁')+t(180,124,'m₂')+t(96,86,'a')+t(224,124,'a');
      case 'bank':return '<path d="M35 128L285 48V128Z" class="muted-fill"/>'+p('M35 128L285 48')+dl('M160 88H92')+'<g transform="translate(160 88) rotate(-17.7)">'+fb(-20,-22,40,22)+'</g>'+a(160,84,160,138,'ink')+a(160,84,142,24)+a(160,84,100,84)+t(178,138,'mg')+t(130,22,'N')+t(72,82,'N sin θ');
      case 'vertical':return c(160,82,46)+dl('M160 36V128')+c(160,36,4.5)+a(154,36,154,74)+a(166,36,166,94,'ink')+t(138,72,'T')+t(186,92,'mg');
      case 'springgraph':return ax('x','F')+'<path d="M35 125L275 25V125Z" class="warn-fill"/>'+p('M35 125L275 25','accent')+t(210,106,'U = ½kx²');
      case 'well':return ax('x','U')+p('M48 24Q165 215 282 24','accent')+c(165,120,3.5)+dl('M165 24V125')+t(165,140,'x₀ (stable)');
      case 'collision':return c(85,44,16)+c(235,44,16)+a(103,44,150,44)+a(217,44,170,44,'ink')+c(85,108,16)+c(235,108,16)+a(67,108,24,108)+a(253,108,296,108,'ink')+t(160,20,'Before')+t(160,86,'After');
      case 'impulse':return ax('t','F')+'<path d="M40 125Q165 -55 290 125Z" class="warn-fill"/>'+p('M40 125Q165 -55 290 125','accent')+t(165,98,'J = Δp');
      case 'rolling':case 'rollL':return p('M25 126H295')+c(145,78,48)+c(145,78,3)+a(145,78,215,78,'ink')+a(145,30,275,30)+t(240,70,'vCM')+t(252,20,'2vCM')+t(145,143,k==='rollL'?'P: L = Iω + MvR':'P: v = 0')+p('M108 55A44 44 0 0 1 174 43','accent')+a(168,39,176,44);
      case 'torque':return p('M48 108H252')+c(48,108,5)+ra(244,108,8,-8)+a(252,108,252,32)+t(266,34,'F')+t(150,128,'lever arm r⊥')+t(48,96,'O');
      case 'gravity':return ax('r','g')+dl('M140 25V125')+p('M35 125L140 25','accent')+wave(z=>125-100/Math.pow(1+1.5*z,2),140,295)+t(140,141,'R')+t(82,64,'∝ r')+t(225,70,'∝ 1/r²');
      case 'linear':return graph('M35 125L278 24','strain','stress')+t(185,96,'slope = Y');
      case 'pipe':return '<path d="M20 30H100L180 55H305V95H180L100 120H20Z" class="muted-fill"/>'+p('M20 30H100L180 55H305M20 120H100L180 95H305')+a(40,75,92,75,'ink')+a(192,75,288,75)+t(66,62,'A₁, v₁')+t(240,46,'A₂, v₂ > v₁');
      case 'float':return '<rect x="20" y="74" width="280" height="62" class="muted-fill"/>'+p('M20 74H300')+fb(125,48,70,56)+a(160,76,160,16)+a(160,76,160,138,'ink')+t(184,24,'FB')+t(184,136,'mg');
      case 'slab':return fb(100,28,120,90)+a(32,73,288,73)+t(55,48,'Hot T₁')+t(265,48,'Cold T₂')+t(160,138,'Steady heat flow');
      case 'heating':return graph('M35 125L88 86H148L204 46H262L295 20','heat','T')+t(118,78,'melt')+t(233,38,'boil');
      case 'pv':return ax('V','P')+'<path d="M55 125V26Q115 76 282 100V125Z" class="warn-fill"/>'+p('M55 26Q115 76 282 100','accent')+t(170,114,'W = ∫PdV');
      case 'pv2':return ax('V','P')+wave(z=>125-98/(1+2.8*z),55,292,'ink')+wave(z=>125-98/Math.pow(1+2.8*z,1.45),55,292)+t(242,78,'isothermal')+t(236,115,'adiabatic');
      case 'gas':return fb(35,16,250,114)+[[70,42,102,26],[140,74,175,48],[225,46,262,68],[88,102,58,76],[210,104,178,122]].map(([x,y,X,Y])=>c(x,y,3.5)+a(x,y,X,Y)).join('');
      case 'distribution':return ax('v','f(v)')+wave(z=>125-96*(z*4.8)**2*Math.exp(1-(z*4.8)**2))+dl('M90 29V125')+t(90,141,'vp');
      case 'energy':return ax('x','E')+dl('M35 30H295M165 30V125')+wave(z=>125-95*(2*z-1)**2,35,295,'ink')+wave(z=>30+95*(2*z-1)**2,35,295)+t(165,22,'K max')+t(165,141,'0')+t(55,22,'U max');
      case 'phase':return c(140,76,52)+dl('M140 20V132M82 76H202M177 39V76')+a(140,76,177,39)+c(177,76,3)+t(160,92,'x')+t(192,34,'A')+t(245,78,'x = A cos θ');
      case 'pendulum':return p('M100 14H220')+dl('M160 14V125')+p('M160 14L214 106')+c(214,106,9)+a(214,106,214,142,'ink')+a(214,106,174,129)+t(234,142,'mg')+t(144,138,'mg sin θ');
      case 'standing':return dl('M35 75H300')+wave(z=>75-42*Math.sin(3*Math.PI*z),35,300)+wave(z=>75+42*Math.sin(3*Math.PI*z),35,300,'ink')+[35,123.3,211.7,300].map(x=>'<circle cx="'+x+'" cy="75" r="3.5" class="head"/>').join('')+t(167,142,'Nodes (fixed) · Antinodes (max)');
      case 'doppler':return [22,40,58,76].map((r,i)=>c(188-i*14,75,r)).join('')+c(188,75,3.5)+a(188,75,248,75)+t(256,64,'v_s');
      case 'dipole':case 'magnet':return c(85,75,13)+c(235,75,13)+t(85,79,k==='dipole'?'+':'N')+t(235,79,k==='dipole'?'−':'S')+p('M98 75H222M85 62C85 10 235 10 235 62M85 88C85 140 235 140 235 88')+a(145,75,175,75)+a(145,23,175,23)+a(145,127,175,127);
      case 'gauss':return '<circle cx="160" cy="75" r="52" class="muted-fill"/>'+dl('M160 23A52 52 0 1 1 159.9 23Z')+c(160,75,9)+t(160,79,'+')+Array.from({length:8},(_,i)=>{let q=i*Math.PI/4;return a(160+14*Math.cos(q),75+14*Math.sin(q),160+65*Math.cos(q),75+65*Math.sin(q));}).join('');
      case 'ringfield':return '<ellipse cx="80" cy="75" rx="22" ry="52" class="fill-soft"/>'+dl('M80 75H295M80 23L230 75M80 127L230 75')+a(230,75,278,92,'ink')+a(230,75,278,58,'ink')+a(230,75,292,75)+t(266,64,'E net');
      case 'plates':return p('M82 18V132M238 18V132')+[36,62,88,114].map(y=>t(66,y+4,'+')+t(254,y+4,'−')+a(92,y,228,y)).join('');
      case 'capseries':return p('M25 75H92M92 42V108M106 42V108M106 75H212M212 42V108M226 42V108M226 75H295')+t(99,128,'C₁')+t(219,128,'C₂')+t(159,56,'same Q');
      case 'parallel':return p('M28 75H62V36H114M62 75V114H114M204 36H258V114H204M258 75H294')+fb(114,26,90,20)+fb(114,104,90,20)+t(159,40,'R₁')+t(159,118,'R₂')+t(159,79,'same V');
      case 'ohmic':return graph('M35 125L278 24','I','V')+t(190,94,'slope = R');
      case 'wire':return c(160,75,8)+'<circle cx="160" cy="75" r="2.5" fill="currentColor"/>'+c(160,75,30)+c(160,75,54)+a(164,21,148,22)+a(164,45,148,47)+t(252,79,'I out (⊙)');
      case 'torquedip':return a(35,28,285,28,'ink')+a(35,122,285,122,'ink')+a(160,75,212,38)+t(224,42,'μ')+t(286,19,'B')+t(160,104,'τ aligns μ → B');
      case 'rod':return p('M35 35H285M35 115H285M35 35V115')+p('M185 35V115','accent')+a(185,75,252,75)+t(262,66,'v')+t(185,26,'+')+t(185,134,'−')+t(108,79,'× B inward');
      case 'lenz':return c(208,75,46)+fb(24,55,74,40)+t(80,79,'N')+a(102,75,148,75)+t(208,79,'N face')+t(208,139,'opposes approach');
      case 'phasor':return ra(230,120,8,-8)+a(42,120,238,120,'ink')+a(238,120,238,34,'ink')+a(42,120,238,34)+t(140,138,'R')+t(274,76,'XL−XC')+t(130,66,'Z');
      case 'resonance':return ax('ω','I')+dl('M167 25V125')+wave(z=>125-98/Math.sqrt(1+100*(z-.5)**2),35,295)+t(167,141,'ω₀');
      case 'em':return dl('M20 82H295')+wave(z=>82-52*Math.sin(3*Math.PI*z),25,275)+wave(z=>82+22*Math.sin(3*Math.PI*z),25,275,'ink')+a(270,82,302,82)+t(66,22,'E (y)')+t(90,126,'B (z)')+t(290,70,'c');
      case 'spectrum':return a(20,75,302,75)+['Radio','Micro','IR','Vis','UV','X','γ'].map((s,i)=>p('M'+(34+i*42)+' 69v12')+t(34+i*42,i%2?102:54,s)).join('')+t(160,138,'Frequency increases →');
      case 'lens':return dl('M20 75H300')+'<path d="M160 14Q138 75 160 136Q182 75 160 14Z" class="fill-soft"/>'+a(60,75,60,35,'ink')+p('M60 35H160L260 115M60 35L260 115','accent')+a(260,75,260,115)+c(210,75,3)+c(110,75,3)+t(110,92,'F₁')+t(210,92,'F₂');
      case 'refraction':return dl('M20 75H300M160 12V138')+'<rect x="20" y="75" width="280" height="63" class="muted-fill"/>'+a(80,18,160,75)+a(160,75,196,134)+t(248,54,'n₁')+t(248,104,'n₂ > n₁');
      case 'tir':return dl('M20 75H300M160 12V138')+'<rect x="20" y="75" width="280" height="63" class="muted-fill"/>'+a(65,134,160,75)+a(160,75,255,134)+t(248,46,'rarer n₂')+t(248,108,'denser n₁');
      case 'ydse':return p('M68 12V46M68 54V96M68 104V138M278 12V138')+dl('M68 75H278')+p('M68 50L278 34M68 100L278 34','accent')+t(48,54,'S₁')+t(48,104,'S₂')+t(292,38,'P')+t(172,132,'D');
      case 'diffraction':return ax('θ','I')+wave(z=>{let x=(z-.5)*6*Math.PI;return 125-98*(Math.abs(x)<.001?1:Math.sin(x)/x)**2;},35,295)+t(165,20,'2λ/a');
      case 'photo':return graph('M105 125L282 24','f','Vs')+dl('M105 125L35 165')+t(105,141,'f₀')+t(225,94,'slope = h/e');
      case 'inverse':return ax('p','λ')+wave(z=>125-98/(1+5*z),35,295)+t(175,55,'λ = h/p');
      case 'levels':return p('M55 124H260M55 58H260M55 34H260M55 20H260')+a(158,34,158,122)+t(278,128,'n=1')+t(278,62,'n=2')+t(278,38,'n=3')+t(188,88,'hf');
      case 'binding':return graph('M35 125Q68 35 114 28Q165 20 292 48','A','BE/A')+c(126,25,3)+t(130,17,'Fe-56');
      case 'diode':return dl('M22 92H298M150 12V142')+p('M26 97H150Q218 97 238 20','accent')+t(296,108,'V')+t(136,18,'I')+t(248,68,'knee');
      case 'rectify':return dl('M22 44H298M22 114H298')+wave(z=>44-26*Math.sin(4*Math.PI*z),22,298,'ink')+wave(z=>114-26*Math.max(0,Math.sin(4*Math.PI*z)),22,298)+t(42,16,'AC In')+t(48,86,'DC Out');
      case 'vernier':return p('M30 48H290M52 98H272')+Array.from({length:11},(_,i)=>p('M'+(30+i*24)+' 48v16M'+(52+i*21.6)+' 98v-16')).join('')+t(160,28,'Main scale (MSD)')+t(160,126,'Vernier scale (VSD)');
      case 'screw':return fb(40,48,158,46)+fb(198,34,68,74)+p('M40 71H198')+Array.from({length:8},(_,i)=>p('M'+(54+i*18)+' 71v-11')).join('')+t(118,118,'Sleeve')+t(232,128,'Thimble');
      case 'scale':return p('M36 48H284M54 96H294')+Array.from({length:9},(_,i)=>p('M'+(36+i*30)+' 48v16M'+(54+i*27)+' 96v-16')).join('')+t(36,36,'0')+t(54,116,'0')+t(165,140,'Positive zero error');
      case 'interval':return p('M35 76H285M80 66V86M160 60V92M240 66V86')+t(80,108,'1.45')+t(160,108,'1.5')+t(240,108,'1.55')+p('M80 52H240','accent')+t(160,42,'±0.05');
      case 'bars':return fb(50,88,46,36)+fb(116,68,46,56)+'<rect x="208" y="34" width="46" height="90" rx="2" class="fill-warn"/>'+t(73,142,'Δa/a')+t(139,142,'Δb/b')+t(231,142,'Total');
      case 'flat':return ax('t','a')+'<rect x="35" y="62" width="245" height="63" class="warn-fill"/>'+p('M35 62H280','accent')+t(160,52,'constant a')+t(160,98,'Area = Δv');
      case 'downline':return dl('M35 12V138M35 75H296')+p('M35 22L282 128','accent')+c(158,75,3.5)+t(168,64,'v = 0 (top)')+t(296,90,'t')+t(20,18,'v');
      case 'triangle':return a(45,120,245,120,'ink')+a(45,120,120,38,'ink')+a(120,38,245,120)+t(145,138,'v_obj')+t(62,62,'v_obs')+t(214,66,'v_rel');
      case 'perp':return dl('M30 112H290')+p('M160 112V28','accent')+ra(160,112,10,-10)+c(160,28,4.5)+a(192,112,282,112,'ink')+t(178,66,'r min')+t(245,100,'v rel');
      case 'launch':return dl('M35 28V128H296')+p('M35 28Q165 28 282 128','accent')+a(35,28,100,28)+t(74,18,'u')+t(20,78,'h');
      case 'twoarc':return dl('M30 124H290')+p('M30 124Q160 40 290 124','ink')+p('M30 124Q160 -88 290 124','accent')+t(160,141,'θ & 90°−θ: same R');
      case 'radial':return c(150,80,46)+a(196,80,150,80)+a(196,80,196,26,'ink')+t(170,98,'ar')+t(214,32,'at');
      case 'friction':return ax('F','f')+p('M35 125L158 26M158 48H285','accent')+dl('M158 26V125')+t(160,18,'μsN')+t(252,40,'μkN');
      case 'pull':return p('M30 120H290')+fb(125,80,60,40)+a(155,100,242,42)+a(155,100,155,32,'ink')+a(155,100,155,140,'ink')+t(254,40,'F')+t(138,34,'N')+t(174,138,'mg');
      case 'lift':return fb(95,20,130,114)+fb(140,90,40,34)+a(160,105,160,46)+a(244,98,244,36,'ink')+t(262,36,'a ↑')+t(176,48,'N');
      case 'movable':return p('M60 18H260M102 18V82M178 82V18H238V108')+c(140,82,38)+fb(124,120,32,20)+a(238,65,238,108)+t(140,134,'W');
      case 'cone':return dl('M160 16V108')+p('M160 16L222 108')+'<ellipse cx="160" cy="108" rx="62" ry="16" class="dash"/>'+c(222,108,5)+a(222,108,190,60)+a(222,108,222,142,'ink')+t(194,54,'T')+t(244,140,'mg');
      case 'hill':return p('M25 130Q160 -20 295 130')+fb(140,44,40,18)+a(160,53,160,104,'ink')+a(160,44,160,14)+t(182,102,'mg')+t(178,22,'N');
      case 'valley':return p('M25 26Q160 190 295 26')+fb(140,90,40,18)+a(160,108,160,142,'ink')+a(160,90,160,36)+t(182,140,'mg')+t(178,42,'N');
      case 'work':return fb(48,88,42,30)+a(70,103,202,42)+a(70,124,252,124,'ink')+dl('M70 103H202')+t(214,38,'F')+t(256,138,'s')+t(120,94,'θ');
      case 'stop':return ax('u','s')+wave(z=>125-98*z*z,35,295)+t(195,95,'s ∝ u²');
      case 'fall':return fb(58,28,38,96)+'<rect x="58" y="28" width="38" height="96" class="muted-fill"/>'+fb(220,28,38,96)+'<rect x="220" y="28" width="38" height="96" class="warn-fill"/>'+a(112,76,204,76)+t(77,140,'U₀ → 0')+t(239,140,'0 → K')+t(158,64,'ΔK = −ΔU');
      case 'loop':return c(160,82,52)+c(160,30,4.5)+a(160,30,160,76)+t(182,70,'mg')+t(232,32,'T = 0');
      case 'exchange':return c(68,42,15)+c(218,42,15)+a(85,42,150,42)+c(68,108,15)+c(218,108,15)+a(235,108,295,108)+t(160,20,'Before (m = m)')+t(160,86,'After (swap)');
      case 'bounce':return p('M262 14V138')+c(178,48,12)+a(194,48,254,48)+c(178,104,12)+a(162,104,114,104,'ink')+t(145,44,'u')+t(96,100,'eu');
      case 'oblique':return p('M262 12V138')+dl('M95 75H262')+a(118,22,260,75)+a(260,75,118,128,'ink')+t(145,66,'normal');
      case 'com':return c(62,75,14)+c(256,75,26)+p('M76 75H230')+'<circle cx="200" cy="75" r="4" class="head"/>'+t(200,104,'CM')+t(62,114,'m')+t(256,118,'M');
      case 'axes':return fb(82,36,156,86)+dl('M132 14V142M218 14V142')+a(132,78,218,78)+t(175,68,'d')+t(132,14,'CM');
      case 'ringdisc':return c(85,72,46)+c(85,72,38)+'<circle cx="235" cy="72" r="46" class="fill-soft"/>'+t(85,138,'Ring: MR²')+t(235,138,'Disc: ½MR²');
      case 'rollrace':return p('M28 32L292 132')+c(196,74,18)+c(114,43,18)+t(214,50,'disc (faster)')+t(114,18,'ring');
      case 'rodvel':return p('M46 106H276')+c(46,106,5)+a(122,106,122,82,'ink')+a(198,106,198,54,'ink')+a(276,106,276,22)+t(46,126,'pivot')+t(254,18,'ωL');
      case 'negcurve':return dl('M35 12V138M35 28H296')+wave(z=>28+102/(1+6*z),35,295)+t(20,22,'V')+t(296,44,'r')+t(190,74,'−GM/r');
      case 'ellipse':return '<ellipse cx="160" cy="76" rx="122" ry="52"/>'+'<circle cx="52" cy="76" r="5" class="head"/>'+c(268,76,2.5)+c(160,24,4)+t(54,96,'M (focus)')+t(160,15,'satellite');
      case 'orbenergy':return dl('M35 60H290')+'<rect x="60" y="25" width="46" height="35" rx="2" class="fill-warn"/>'+fb(135,60,46,70)+fb(210,60,46,35)+t(83,18,'+K')+t(158,144,'U = −2K')+t(233,110,'E = −K');
      case 'escape':return dl('M35 75H290')+t(100,66,'E = 0')+a(160,112,160,24)+t(230,36,'unbound (E>0)')+t(230,122,'bound (E<0)');
      case 'depth':return graph('M35 125L278 24','h','P')+t(185,96,'P = P₀ + ρgh');
      case 'venturi':return '<path d="M20 34H95L150 60H220L290 34V122H220L150 96H95L20 122Z" class="muted-fill"/>'+p('M20 34H95L150 60H220L290 34M20 122H95L150 96H220L290 122M62 34V12M185 60V38')+a(42,78,90,78,'ink')+a(155,78,216,78)+t(82,22,'P₁')+t(214,44,'P₂ < P₁');
      case 'capillary':return '<rect x="20" y="98" width="280" height="36" class="muted-fill"/>'+p('M20 98H300M66 16V128M100 16V128M220 16V128M254 16V128')+p('M66 48Q83 62 100 48M220 116Q237 104 254 116','accent')+t(83,34,'rise (θ<90°)')+t(237,144,'fall (θ>90°)');
      case 'bubble':return '<circle cx="85" cy="72" r="40" class="fill-soft"/>'+c(235,72,40)+c(235,72,34)+t(85,134,'Drop: 2S/R')+t(235,134,'Bubble: 4S/R');
      case 'terminal':case 'chargecurve':case 'lrRise':return ax('t',k==='terminal'?'v':k==='chargecurve'?'V':'I')+wave(z=>125-94*(1-Math.exp(-5*z)),35,295)+dl('M35 31H295')+t(248,24,k==='terminal'?'vt':k==='chargecurve'?'ε':'ε/R');
      case 'hole':return fb(38,38,88,88)+c(82,82,16)+fb(178,20,116,116)+c(236,78,23)+a(132,78,172,78)+t(152,66,'ΔT');
      case 'constraint':return p('M44 26V124M276 26V124')+fb(44,60,232,30)+a(14,75,42,75)+a(306,75,278,75)+t(160,112,'compressive stress YαΔT');
      case 'blackbody':return ax('λ','I')+wave(z=>125-95*(z*7)**3*Math.exp(3-3*z*7),35,295)+wave(z=>125-48*(z*3.5)**3*Math.exp(3-3*z*3.5),35,295,'ink')+t(96,24,'T₂ > T₁');
      case 'cool':case 'decay':case 'lrDecay':return ax('t',k==='cool'?'ΔT':k==='decay'?'V':'I')+wave(z=>125-98*Math.exp(-5*z),35,295);
      case 'isoV':return ax('V','P')+a(160,110,160,28)+t(196,68,'W = 0');
      case 'isoP':return ax('V','P')+'<rect x="65" y="54" width="210" height="71" class="warn-fill"/>'+a(65,54,275,54)+t(170,44,'P const')+t(170,96,'W = PΔV');
      case 'cycle':return ax('V','P')+'<rect x="75" y="34" width="180" height="70" class="warn-fill"/>'+a(75,34,255,34)+a(255,34,255,104)+a(255,104,75,104)+a(75,104,75,34)+t(165,74,'W_net > 0');
      case 'fridge':return fb(20,52,72,44)+fb(124,52,72,44)+fb(228,52,72,44)+a(92,74,122,74)+a(196,74,226,74)+a(160,138,160,98)+t(56,78,'Cold')+t(264,78,'Hot')+t(160,78,'Refrig.')+t(176,136,'W');
      case 'speedorder':return a(24,75,298,75,'ink')+[84,158,232].map((x,i)=>p('M'+x+' 65v20','accent')+t(x,104,['vp','v_avg','v_rms'][i])).join('');
      case 'diatomic':return c(110,75,23)+c(210,75,23)+p('M133 75H187')+dl('M160 16V134')+p('M140 38Q160 22 180 38','accent')+t(160,145,'2 rot. DOF');
      case 'zigzag':return p('M28 102L80 34L142 82L204 28L284 98','accent')+[[80,34],[142,82],[204,28]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3.5" class="head"/>').join('')+t(160,136,'mean free path λ');
      case 'shmspeed':return ax('x','v')+wave(z=>125-96*Math.sqrt(Math.max(0,1-(2*z-1)**2)),35,295)+t(42,141,'−A')+t(290,141,'+A');
      case 'seriesSpring':case 'parallelSpring':{const sp=(x,y,h)=>p(Array.from({length:13},(_,i)=>(i?'L':'M')+(x+(i===0||i===12?0:i%2?9:-9))+' '+(y+i*h/12)).join(' '));return p('M65 14H255')+(k==='seriesSpring'?sp(160,14,54)+sp(160,68,54)+fb(138,122,44,20)+t(190,42,'k₁')+t(190,98,'k₂'):sp(102,14,94)+sp(218,14,94)+fb(80,108,160,26)+t(74,64,'k₁')+t(246,64,'k₂'));}
      case 'phasewave':return dl('M22 75H298')+wave(z=>75-42*Math.cos(4*Math.PI*z),22,298,'ink')+wave(z=>75+42*Math.sin(4*Math.PI*z),22,298)+t(44,22,'x')+t(82,134,'v (leads π/2)');
      case 'torsion':return p('M120 14H200M160 14V76')+'<ellipse cx="160" cy="88" rx="88" ry="22" class="fill-soft"/>'+p('M96 118Q160 144 224 118','accent')+t(160,144,'τ = −Cθ');
      case 'wavelength':return dl('M22 75H298')+wave(z=>75-42*Math.sin(4*Math.PI*z),22,298)+a(56,22,194,22)+t(125,15,'λ');
      case 'openpipe':case 'closedpipe':return p('M30 26H290M30 124H290'+(k==='closedpipe'?'M30 26V124':''))+wave(z=>75-38*(k==='openpipe'?Math.cos(Math.PI*z):Math.sin(Math.PI*z/2)),30,290)+wave(z=>75+38*(k==='openpipe'?Math.cos(Math.PI*z):Math.sin(Math.PI*z/2)),30,290,'ink')+t(160,143,k==='openpipe'?'L = λ/2':'L = λ/4');
      case 'beats':return dl('M22 75H298')+wave(z=>75-44*Math.cos(3*Math.PI*z)*Math.sin(28*Math.PI*z),22,298)+t(160,142,'f_beat = |f₁ − f₂|');
      case 'reflection':return dl('M20 75H286')+p('M286 12V138')+p('M32 75Q66 0 100 75M178 75Q212 150 246 75','accent')+a(102,36,158,36)+a(176,114,120,114,'ink');
      case 'repel':return c(102,75,16)+c(218,75,16)+t(102,79,'+')+t(218,79,'+')+a(82,75,28,75)+a(238,75,292,75);
      case 'positivecurve':case 'xc':return ax(k==='xc'?'ω':'r',k==='xc'?'XC':'V')+wave(z=>125-98/(1+7*z),35,295)+t(190,62,k==='xc'?'1/(ωC)':'kQ/r');
      case 'sheet':return p('M160 12V138')+[36,75,114].map(y=>a(150,y,54,y)+a(170,y,266,y)+t(160,y+4,'+')).join('');
      case 'shell':return ax('r','E')+dl('M135 25V125')+p('M35 125H135','accent')+wave(z=>125-98/(1+2*z)**2,135,295)+t(135,141,'R')+t(82,112,'E = 0');
      case 'solidfield':return ax('r','E')+dl('M135 25V125')+p('M35 125L135 27','accent')+wave(z=>125-98/(1+2*z)**2,135,295)+t(135,141,'R');
      case 'equip':return [24,44,64].map(r=>'<circle cx="160" cy="75" r="'+r+'" class="dash"/>').join('')+a(160,75,256,75)+t(266,68,'E ⊥ V');
      case 'dielectric':return p('M76 16V134M244 16V134')+fb(98,22,124,106)+t(160,80,'κ')+t(58,78,'+')+t(262,78,'−');
      case 'sharing':return p('M62 30H258M62 120H258M62 30V66M62 84V120M258 30V66M258 84V120M42 66H82M42 84H82M238 66H278M238 84H278')+t(160,78,'common V');
      case 'drift':return fb(26,46,268,58)+[74,152,230].map(x=>c(x,75,4.5)+a(x,75,x-32,75)).join('')+a(44,24,276,24,'ink')+t(160,16,'I (conventional)');
      case 'bridge':return p('M34 75L160 18L286 75L160 132Z M160 18V132')+c(160,75,14)+t(160,79,'G')+t(82,36,'R₁')+t(238,36,'R₂')+t(82,122,'R₃')+t(238,122,'R₄');
      case 'terminalV':return graph('M35 26L282 125','I','V')+t(56,22,'ε')+t(196,72,'slope = −r');
      case 'powerpeak':return ax('RL/r','P')+dl('M88 25V125')+wave(z=>125-98*4*(z*5)/(1+z*5)**2,35,295)+t(88,141,'1');
      case 'junction':return a(32,36,158,75)+a(32,114,158,75)+a(162,75,288,75,'ink')+c(160,75,3.5)+t(66,28,'I₁')+t(66,132,'I₂')+t(245,64,'I₁+I₂');
      case 'solenoid':return p('M30 40H290M30 110H290')+Array.from({length:10},(_,i)=>'<ellipse cx="'+(42+i*26)+'" cy="75" rx="11" ry="38"/>').join('')+a(44,75,286,75);
      case 'helix':return dl('M22 75H298')+wave(z=>75-42*Math.sin(8*Math.PI*z),22,275)+a(235,75,298,75)+t(160,140,'pitch = v∥ T');
      case 'selector':return p('M30 26H290M30 124H290')+a(54,75,274,75,'ink')+a(160,75,160,34)+a(160,75,160,116)+t(182,42,'FE')+t(182,114,'FB');
      case 'currents':return a(85,126,85,22,'ink')+a(235,126,235,22,'ink')+a(85,75,142,75)+a(235,75,178,75)+t(85,15,'I₁')+t(235,15,'I₂');
      case 'shunt':return p('M28 75H66V36H145M175 36H254V114H196M66 75V114H124M254 75H292')+c(160,36,14)+t(160,40,'G')+fb(124,104,72,20)+t(160,118,'Shunt S');
      case 'dia':case 'para':return a(28,24,292,24,'ink')+fb(95,48,130,68)+a(k==='dia'?205:115,82,k==='dia'?115:205,82)+t(160,16,'B external')+t(160,136,k==='dia'?'M opposes B':'M aligns B');
      case 'hysteresis':return dl('M22 75H298M160 12V138')+'<path d="M38 118C112 118 112 26 282 26C208 26 208 118 38 118Z" class="fill-warn"/>'+t(294,90,'H')+t(146,18,'B');
      case 'fluxangle':return '<ellipse cx="148" cy="88" rx="88" ry="24" class="fill-soft"/>'+a(148,88,148,18,'ink')+a(148,88,242,28)+t(134,20,'n̂')+t(252,26,'B')+t(178,48,'θ');
      case 'coupled':case 'transformer':return p('M144 16V134M176 16V134')+[76,244].map((x,j)=>Array.from({length:j?6:4},(_,i)=>'<ellipse cx="'+x+'" cy="'+(30+i*(j?16:24))+'" rx="38" ry="8"/>').join('')).join('')+t(76,146,'Np')+t(244,146,'Ns');
      case 'acwave':return dl('M22 75H298M22 40H298')+wave(z=>75-48*Math.sin(4*Math.PI*z),22,298)+t(62,18,'V₀')+t(268,36,'Vrms');
      case 'xl':return graph('M35 125L282 25','ω','XL')+t(190,94,'XL = ωL');
      case 'intensity':return ax('r','I')+wave(z=>125-98/(1+4*z)**2,35,295)+t(190,64,'I ∝ 1/r²');
      case 'displacement':return p('M102 20V130M218 20V130M22 75H102M218 75H298')+[42,75,108].map(y=>a(112,y,208,y)).join('')+t(160,144,'Id = ε₀ dΦE/dt');
      case 'mirror':return p('M160 12V138')+a(66,114,66,40,'ink')+p('M254 114V40','accent-dash')+t(66,134,'Object')+t(254,134,'Virtual');
      case 'concave':return dl('M18 75H295')+p('M276 12Q298 75 276 138')+a(46,75,46,35,'ink')+p('M46 35H286L158 101M46 35L176 75L260 101','accent')+a(158,75,158,101)+c(222,75,3)+c(138,75,3)+t(222,92,'F')+t(138,92,'C');
      case 'diverge':return dl('M18 75H296')+'<path d="M148 14Q170 75 148 136H172Q150 75 172 14Z" class="fill-soft"/>'+a(48,75,48,32,'ink')+p('M48 32H160L285 6M48 32L285 123','accent')+dl('M160 32L88 47')+a(115,75,115,58)+c(88,75,3)+t(88,92,'F')+t(115,92,'I');
      case 'glass':return '<rect x="20" y="46" width="280" height="58" class="muted-fill"/>'+p('M20 46H300M20 104H300')+p('M66 10L120 46L148 104L202 140','accent')+dl('M120 16V76M148 74V134')+t(248,79,'lateral shift');
      case 'prism':return '<path d="M160 16L68 126H252Z" class="fill-soft"/>'+p('M22 48L114 68L206 80L298 124','accent')+t(160,144,'base');
      case 'fiber':return '<rect x="20" y="32" width="280" height="86" class="muted-fill"/>'+p('M20 32H300M20 118H300')+p('M20 75L82 32L170 118L258 32L300 68','accent')+t(160,136,'TIR inside core');
      case 'construct':case 'destruct':return dl('M22 34H298M22 82H298M22 128H298')+wave(z=>34-16*Math.sin(4*Math.PI*z),22,298,'ink')+wave(z=>82-(k==='construct'?16:-16)*Math.sin(4*Math.PI*z),22,298,'ink')+wave(z=>128-(k==='construct'?22:0)*Math.sin(4*Math.PI*z),22,298);
      case 'malus':return ax('θ','I')+wave(z=>125-98*Math.cos(Math.PI*z/2)**2,35,295)+t(290,141,'90°');
      case 'shift':return [0,1].map(j=>Array.from({length:6},(_,i)=>'<rect x="'+(34+i*44+j*16)+'" y="'+(22+j*64)+'" width="12" height="38" rx="2" class="'+(j?'fill-warn':'fill-soft')+'"/>').join('')).join('')+t(160,143,'fringes shift by Δx');
      case 'saturation':return ax('V','I')+wave(z=>125-90*(1-Math.exp(-5*z)),35,295)+dl('M35 35H295')+t(232,26,'Is (sat.)');
      case 'photocurrent':return graph('M35 125L280 25','intensity','Is');
      case 'cutoff':return ax('λ','I')+p('M35 125H100Q150 -15 288 104','accent')+t(100,141,'λmin');
      case 'scatter':return '<circle cx="160" cy="75" r="8" class="fill-warn"/>'+p('M22 35Q140 35 288 8M22 112Q145 112 288 134M22 70Q132 70 100 16','accent')+t(160,98,'nucleus');
      case 'radius':return ax('A','R')+wave(z=>125-96*Math.cbrt(z),35,295)+t(195,55,'R = R₀ A^(1/3)');
      case 'fission':return '<circle cx="68" cy="75" r="34" class="fill-soft"/>'+a(108,75,176,75)+'<circle cx="232" cy="46" r="22" class="fill-warn"/><circle cx="232" cy="108" r="18" class="fill-warn"/>'+t(68,128,'heavy')+t(232,143,'fragments');
      case 'bands':return [64,160,256].map((x,i)=>fb(x-28,22,56,22)+'<rect x="'+(x-28)+'" y="'+(46+[0,22,52][i])+'" width="56" height="22" rx="2" class="fill-warn"/>'+t(x,142,['Metal','Semi','Insul.'][i])).join('')+t(160,14,'Conduction / Valence bands');
      case 'depletion':return fb(30,36,130,78)+fb(160,36,130,78)+'<rect x="130" y="36" width="60" height="78" class="warn-fill"/>'+dl('M130 36V114M190 36V114')+t(80,78,'p')+t(240,78,'n')+t(145,62,'−')+t(175,62,'+')+a(184,92,136,92);
      case 'fullwave':return dl('M22 44H298M22 114H298')+wave(z=>44-26*Math.sin(4*Math.PI*z),22,298,'ink')+wave(z=>114-26*Math.abs(Math.sin(4*Math.PI*z)),22,298)+t(42,16,'AC In')+t(52,86,'Full-wave');
      case 'and':return p('M34 50H102M34 100H102M102 26H160A49 49 0 0 1 160 124H102ZM209 75H286')+t(24,54,'A')+t(24,104,'B')+t(294,79,'Y');
      case 'balance':return p('M30 64H290M160 64L142 98H178Z')+p('M72 64V102M248 64V102')+fb(52,102,40,24)+fb(228,102,40,24)+t(160,142,'Στ = 0');
      case 'wireext':return p('M84 14H236M160 14V98')+fb(140,98,40,34)+dl('M192 14V78')+p('M186 78H198M186 98H198','accent')+t(218,92,'ΔL');
      case 'respipe':return '<rect x="115" y="96" width="90" height="36" class="muted-fill"/>'+p('M115 16V132H205V16M115 96H205')+p('M160 96Q196 56 128 16M160 96Q124 56 192 16','accent')+t(160,146,'water level (node)')+t(252,56,'air column');

      // === 132 NEW PHYSICS SVGS ACROSS ALL 29 CHAPTERS ===
      case 'dimgraph':return ax('X','Y')+'<path d="M55 125V92L255 30V125Z" class="warn-fill"/>'+p('M55 92L255 30','accent')+t(150,50,'slope [Y/X]')+t(165,108,'area [XY]');
      case 'angleerr':return ax('θ (rad)','sin θ')+wave(z=>125-95*Math.sin(Math.PI*z/2),35,290)+dl('M130 125V58H35M156 125V46H35')+t(143,142,'Δθ')+t(82,52,'Δy');
      case 'elecdim':return fb(120,16,80,26)+t(160,33,'[q] = IT')+a(135,42,68,78)+a(160,42,160,78)+a(185,42,252,78)+fb(26,80,82,28)+fb(119,80,82,28)+fb(212,80,82,28)+t(67,98,'[V]=W/q')+t(160,98,'[R]=V/I')+t(253,98,'[B]=F/qv');
      case 'unitscale':return fb(30,36,260,24)+Array.from({length:6},(_,i)=>p('M'+(30+i*52)+' 36v24')).join('')+fb(30,84,260,24)+p('M160 84v24')+t(160,26,'Small unit → large n₁')+t(160,130,'Large unit → small n₂');
      case 'pathdisp':return p('M42 108Q110 18 165 78T278 44','ink')+a(42,108,278,44)+c(42,108,3.5)+c(278,44,3.5)+t(125,36,'path length')+t(186,98,'displacement');
      case 'river':return '<rect x="20" y="34" width="280" height="82" class="muted-fill"/>'+p('M20 34H300M20 116H300')+a(160,116,160,38,'ink')+a(160,116,105,38)+a(160,76,225,76)+t(225,66,'vr')+t(100,26,'zero drift')+t(178,26,'min t');
      case 'rain':return a(160,24,160,118,'ink')+a(160,118,245,118,'ink')+a(160,24,245,118)+t(142,74,'vr')+t(204,134,'−vp')+t(228,68,'v_rel');
      case 'braking':return ax('t','v')+'<rect x="35" y="42" width="75" height="83" class="muted-fill"/><path d="M110 42L275 125H110Z" class="warn-fill"/>'+p('M35 42H110L275 125','accent')+t(72,90,'u·tr')+t(170,112,'u²/2b');
      case 'dotcross':return '<path d="M55 112L175 112L235 42L115 42Z" class="warn-fill"/>'+a(55,112,175,112,'ink')+a(55,112,115,42,'ink')+dl('M115 42V112')+t(145,82,'|A×B|')+t(85,130,'A cos θ');
      case 'inclinedproj':return '<path d="M35 128L285 48V128Z" class="muted-fill"/>'+p('M35 128L285 48')+p('M35 128Q135 -10 235 64','accent')+a(160,88,160,124,'ink')+t(180,122,'g')+t(248,44,'incline β');
      case 'curvproj':return p('M35 124Q160 -20 285 124','ink')+dl('M160 52A36 36 0 1 1 159.9 52Z')+c(160,88,3)+a(160,52,222,52)+a(160,52,160,88,'ink')+t(194,42,'v')+t(178,74,'ρ');
      case 'safetyparab':return dl('M25 128H295')+p('M35 128Q160 -52 285 128','accent-dash')+p('M160 128Q210 20 265 128','ink')+c(212,78,3.5)+t(160,24,'Envelope y_max')+t(236,74,'2 angles');
      case 'deltavcirc':return c(92,76,42)+a(134,76,134,36,'ink')+a(92,34,52,34,'ink')+a(205,108,205,46,'ink')+a(205,108,267,108,'ink')+a(205,46,267,108)+t(248,68,'|Δv|=2v sin(θ/2)');
      case 'wallblock':return fb(48,22,42,106)+fb(90,54,42,42)+a(132,75,182,75)+a(111,54,111,22)+a(111,96,111,134,'ink')+a(210,75,275,75,'ink')+t(162,64,'N=ma')+t(126,28,'f')+t(244,64,'a →');
      case 'twoblocks':return p('M24 114H296')+fb(84,64,74,50)+fb(158,76,56,38)+a(30,89,82,89)+t(48,76,'F')+t(121,94,'m₁')+t(186,100,'m₂')+t(158,52,'N');
      case 'accwedge':return '<path d="M55 124H235L235 42Z" class="muted-fill"/>'+p('M55 124H235V42Z')+'<g transform="translate(148 82) rotate(-24.5)">'+fb(-16,-20,32,20)+'</g>'+a(246,84,296,84)+t(272,72,'a = g tan θ');
      case 'concur':return c(160,76,4)+a(160,76,255,76)+a(160,76,105,28,'ink')+a(160,76,105,128,'ink')+t(266,79,'F₁')+t(92,26,'F₂')+t(92,136,'F₃');
      case 'pushwedge':return p('M24 118H296')+fb(128,74,64,44)+a(64,30,128,74)+a(160,74,160,34,'ink')+a(160,118,160,144,'ink')+t(82,30,'F (down)')+t(178,40,'N↑');
      case 'rotplat':return '<ellipse cx="160" cy="88" rx="110" ry="30" class="fill-soft"/>'+dl('M160 22V132')+fb(205,72,22,16)+a(205,80,166,80)+t(188,68,'f = mω²r')+t(178,30,'ω');
      case 'verttens':return c(160,76,48)+c(160,28,4)+c(160,124,4)+a(160,28,160,56)+a(160,124,160,72)+t(222,34,'T_top')+t(232,126,'T_bot = T_top + 6mg');
      case 'bankfric':return p('M35 126L285 48')+'<g transform="translate(160 87) rotate(-17.3)">'+fb(-18,-20,36,20)+'</g>'+a(160,84,112,99)+a(160,84,210,68,'ink')+t(92,120,'v > v₀: f down')+t(234,62,'v < v₀: f up');
      case 'combbrake':return c(160,75,48)+a(160,75,160,35,'ink')+a(160,75,194,75,'ink')+a(160,75,194,35)+t(145,48,'at')+t(186,90,'ar')+t(234,34,'≤ μsg');
      case 'springcut':{const sp=(x,y,w)=>p(Array.from({length:11},(_,i)=>(i?'L':'M')+(x+i*w/10)+' '+(y+(i===0||i===10?0:i%2?8:-8))).join(' '));return sp(30,44,260)+t(160,24,'L, k')+sp(30,104,115)+sp(175,104,115)+t(88,132,'L/2, 2k')+t(232,132,'L/2, 2k');}
      case 'chainlift':return p('M30 50H195V134')+p('M70 46H198V118','accent')+c(198,84,3.5)+t(120,36,'table')+t(246,88,'CM rises L/2n');
      case 'constpow':return ax('t','v, x')+wave(z=>125-88*Math.sqrt(z),35,290)+wave(z=>125-95*Math.pow(z,1.5),35,290,'ink')+t(120,42,'v ∝ √t')+t(252,72,'x ∝ t^(3/2)');
      case 'wellread':return ax('x','U')+wave(z=>82+38*Math.cos(2.6*Math.PI*z),40,288)+dl('M35 64H295')+t(268,56,'Total E')+t(135,138,'stable')+t(214,34,'unstable');
      case 'ballistic':return p('M160 14L160 96M160 14L228 74')+fb(144,96,32,26)+fb(214,74,30,24)+a(48,108,138,108)+dl('M176 110H252M244 86V110')+t(82,96,'m, u')+t(262,102,'h');
      case 'maxcomp':{const sp=(x,y,w)=>p(Array.from({length:11},(_,i)=>(i?'L':'M')+(x+i*w/10)+' '+(y+(i===0||i===10?0:i%2?8:-8))).join(' '));return p('M24 114H296')+fb(52,76,46,38)+sp(98,95,88)+fb(186,76,46,38)+a(75,58,125,58)+a(209,58,259,58)+t(160,34,'Max compression: both at vCM');}
      case 'repbounce':return p('M24 128H296')+p('M40 26L88 128Q126 52 164 128Q192 84 220 128Q240 104 260 128','accent')+t(58,22,'h₀')+t(126,56,'e²h₀')+t(192,88,'e⁴h₀');
      case 'comframe':return c(85,48,15)+c(235,48,15)+a(102,48,148,48)+a(218,48,172,48)+c(85,106,15)+c(235,106,15)+a(68,106,32,106,'ink')+a(252,106,288,106,'ink')+t(160,22,'CM frame: p_total = 0')+t(160,84,'rebound × e');
      case 'rollslip':return p('M24 124H296')+c(95,78,42)+a(95,78,155,78,'ink')+a(95,124,52,124)+c(232,78,42)+a(232,78,278,78)+t(95,24,'v > ωR (slip)')+t(232,24,'v = ωR (pure)');
      case 'twodiscs':return '<ellipse cx="160" cy="44" rx="68" ry="16" class="fill-soft"/><ellipse cx="160" cy="102" rx="84" ry="18" class="fill-warn"/>'+dl('M160 14V138')+a(160,62,160,82)+t(248,48,'I₁, ω₁')+t(266,106,'I₂, ω₂');
      case 'tiltslip':return p('M24 124H296')+fb(122,40,68,84)+a(64,52,120,52)+a(190,124,190,82)+a(156,82,156,120,'ink')+t(82,42,'F at h')+t(230,96,'N at edge');
      case 'cutout':return '<circle cx="160" cy="75" r="52" class="fill-soft"/><circle cx="186" cy="75" r="24" fill="var(--study-bg)" stroke="currentColor"/>'+c(160,75,3)+t(130,79,'O')+t(186,79,'hole');
      case 'massivepul':return '<circle cx="160" cy="40" r="24" class="fill-soft"/>'+p('M136 40V96M184 40V110')+fb(122,96,28,24)+fb(170,110,28,24)+t(116,74,'T₁')+t(204,74,'T₂')+t(160,44,'I');
      case 'sweetspot':return p('M160 16V130')+c(160,16,5)+a(76,94,156,94)+t(112,84,'J at 2L/3')+t(218,22,'hinge F = 0');
      case 'tunnel':return c(160,75,54)+p('M114 48L206 102','accent')+c(142,64,4)+t(160,144,'T = 2π√(R/g) along any chord');
      case 'binary':return c(160,75,36)+c(160,75,62)+'<circle cx="160" cy="75" r="3.5" class="head"/>'+c(124,75,9)+c(222,75,6)+t(124,96,'M₁')+t(222,96,'M₂')+t(160,64,'CM');
      case 'kepler2':return '<ellipse cx="160" cy="75" rx="118" ry="52"/>'+'<path d="M80 75L44 58A118 52 0 0 0 44 92Z" class="warn-fill"/><path d="M80 75L276 62A118 52 0 0 1 276 88Z" class="warn-fill"/>'+c(80,75,5)+t(160,142,'Equal areas in equal times');
      case 'geostat':return '<circle cx="160" cy="75" r="24" class="fill-soft"/>'+dl('M160 75m-62 0a62 24 0 1 0 124 0a62 24 0 1 0 -124 0')+c(222,75,4.5)+t(160,79,'Earth')+t(252,60,'h ≈ 36,000 km');
      case 'efflux':return '<rect x="35" y="24" width="70" height="100" class="muted-fill"/>'+p('M35 20V124H105V20M35 124H295')+p('M105 74Q195 74 252 124','accent')+t(68,52,'h')+t(185,140,'x = 2√(h(H−h))');
      case 'accliquid':return '<path d="M55 68L225 40V116H55Z" class="muted-fill"/>'+p('M55 24V116H225V24M55 68L225 40')+a(240,76,292,76)+t(266,64,'a →')+t(140,136,'tan θ = a/g');
      case 'shearbulk':return '<path d="M38 112L58 46H126L106 112Z" class="fill-soft"/>'+a(58,36,118,36)+t(82,134,'Shear (G)')+fb(196,42,84,72)+a(174,78,194,78)+a(302,78,282,78)+a(238,20,238,40)+a(238,136,238,116)+t(238,82,'Bulk K');
      case 'stressland':return ax('strain','stress')+p('M35 125L115 44Q155 56 215 30Q255 28 282 54','accent')+c(115,44,3)+c(215,30,3)+c(282,54,3)+t(110,34,'Yield')+t(215,20,'UTS')+t(276,72,'Break');
      case 'wirewt':return p('M100 18H220')+fb(152,18,16,96)+a(184,36,184,114)+t(232,76,'ΔL = MgL/2AY');
      case 'metacentre':return '<path d="M90 66H230L208 118H112Z" class="fill-soft"/>'+dl('M160 22V128M160 118L192 38')+c(160,72,3.5)+c(160,96,3.5)+'<circle cx="160" cy="48" r="3.5" class="head"/>'+t(144,52,'M')+t(144,76,'G')+t(144,100,'B');
      case 'thermgap':return p('M24 44V106M296 44V106')+fb(24,62,118,26)+fb(178,62,118,26)+t(83,79,'L₁, α₁')+t(237,79,'L₂, α₂')+t(160,52,'gap g');
      case 'slabnet':return fb(40,48,110,54)+'<rect x="150" y="48" width="110" height="54" rx="2" class="fill-warn"/>'+t(95,79,'k₁, L₁')+t(205,79,'k₂, L₂')+t(150,126,'R_eq = R₁ + R₂');
      case 'heatedscale':return fb(30,44,260,22)+Array.from({length:9},(_,i)=>p('M'+(40+i*28)+' 44v12')).join('')+fb(30,86,260,22)+Array.from({length:8},(_,i)=>p('M'+(40+i*33)+' 86v12')).join('')+t(160,34,'Cold scale')+t(160,128,'Hot scale reads low');
      case 'bimetallic':return p('M40 105Q160 24 280 105','accent')+p('M48 116Q160 44 272 116','ink')+t(160,26,'larger α (outer)')+t(160,136,'smaller α (inner)');
      case 'straightpv':return ax('V','P')+p('M65 32L265 112','accent')+c(165,72,4)+t(196,62,'T max (midpoint)');
      case 'cascade':return fb(24,52,62,44)+fb(128,52,64,44)+fb(234,52,62,44)+a(86,74,126,74)+a(192,74,232,74)+t(55,78,'T₁')+t(160,78,'T_mid')+t(265,78,'T₂')+t(160,124,'Equal η → √(T₁T₂)');
      case 'polytropic':return ax('V','P')+p('M60 40H265','ink')+p('M60 40V118','ink')+wave(z=>40+78*z/(0.5+z),60,265,'ink')+wave(z=>40+78*Math.pow(z,0.6),60,265)+t(252,32,'n=0')+t(252,84,'n=1')+t(224,116,'n=γ');
      case 'carnot':return ax('V','P')+'<path d="M85 36Q135 52 215 62L265 106Q195 96 125 86Z" class="warn-fill"/>'+p('M85 36Q135 52 215 62L265 106Q195 96 125 86Z','accent')+t(175,78,'η = 1−TC/TH');
      case 'equipart':return [64,160,256].map((x,i)=>fb(x-36,42,72,56)+t(x,66,['Mono','Diatomic','Nonlin.'][i])+t(x,86,['f = 3','f = 5','f = 6'][i])).join('')+t(160,128,'E = (f/2) kBT');
      case 'gaswall':return p('M245 16V134')+c(110,56,10)+a(122,56,240,56)+c(110,98,10)+a(240,98,122,98,'ink')+t(175,44,'+mvx')+t(175,118,'−mvx (Δp = 2mvx)');
      case 'vcomp':return a(160,78,245,78,'ink')+a(160,78,160,22,'ink')+a(160,78,105,118,'ink')+t(256,82,'vx')+t(160,15,'vy')+t(92,126,'vz')+t(236,126,'⟨vx²⟩ = v²rms/3');
      case 'gasmix':return fb(32,36,92,74)+fb(196,36,92,74)+a(126,73,192,73)+t(78,70,'n₁, CV₁')+t(242,70,'n₂, CV₂')+t(160,132,'CV_mix = ΣniCVi / Σni');
      case 'coupledshm':{const sp=(x,y,w)=>p(Array.from({length:11},(_,i)=>(i?'L':'M')+(x+i*w/10)+' '+(y+(i===0||i===10?0:i%2?8:-8))).join(' '));return fb(48,54,48,42)+sp(96,75,128)+fb(224,54,48,42)+'<circle cx="160" cy="75" r="3.5" class="head"/>'+t(72,79,'m₁')+t(248,79,'m₂')+t(160,126,'μ = m₁m₂/(m₁+m₂)');}
      case 'floatshm':return '<rect x="24" y="72" width="272" height="58" class="muted-fill"/>'+p('M24 72H296')+fb(132,36,56,74)+a(160,112,160,52)+t(224,96,'h_sub')+t(224,52,'T=2π√(h/g)');
      case 'effgpend':return p('M100 14H220')+dl('M160 14V124')+p('M160 14L108 102')+c(108,102,9)+a(180,52,250,52)+t(218,42,'a₀ →')+t(160,136,'g_eff = g − a₀');
      case 'ketwice':return ax('t','K, U')+wave(z=>120-76*Math.sin(2*Math.PI*z)**2,35,290)+wave(z=>120-76*Math.cos(2*Math.PI*z)**2,35,290,'ink')+t(165,24,'Frequency = 2f');
      case 'phasorshm':return a(58,116,192,116,'ink')+a(192,116,252,44,'ink')+a(58,116,252,44)+t(125,134,'A₁')+t(236,88,'A₂')+t(145,66,'A_res');
      case 'wavejunc':return p('M24 75H160')+p('M160 75H296','accent')+p('M52 75Q78 130 104 75M200 75Q226 30 252 75','accent')+t(88,36,'light (inverted)')+t(232,118,'heavy (upright)');
      case 'doppecho':return c(58,75,8)+p('M250 26V124')+a(72,62,244,62)+a(244,88,72,88,'ink')+a(250,75,204,75)+t(58,102,'S/O')+t(272,78,'wall u');
      case 'partvel':return dl('M22 75H298')+wave(z=>75-42*Math.sin(2*Math.PI*z),22,298)+a(160,75,160,36)+a(230,22,284,22,'ink')+t(186,44,'vp ↑')+t(256,16,'v_w →');
      case 'endcorr':return p('M48 36H252M48 114H252')+dl('M252 36H278M252 114H278')+wave(z=>75-34*Math.cos(Math.PI*z),48,278)+t(266,134,'e ≈ 0.6r');
      case 'stringharm':return p('M35 30V120M295 30V120')+wave(z=>75-38*Math.sin(3*Math.PI*z),35,295)+wave(z=>75+38*Math.sin(3*Math.PI*z),35,295,'ink')+t(165,140,'n = 3: f₃ = 3v/2L');
      case 'discfield':return '<ellipse cx="82" cy="75" rx="22" ry="52" class="fill-soft"/>'+dl('M82 75H290M82 23L236 75M82 127L236 75')+a(236,75,292,75)+t(196,64,'θ')+t(266,64,'E');
      case 'arcfield':return p('M110 26A58 58 0 0 0 110 124','accent')+dl('M110 26L160 75L110 124')+a(160,75,248,75)+t(130,79,'α')+t(256,66,'E');
      case 'shielding':return '<circle cx="160" cy="75" r="54" class="fill-soft"/><circle cx="160" cy="75" r="28" fill="var(--study-bg)" stroke="currentColor"/>'+t(160,79,'E=0')+t(160,144,'Shielded interior');
      case 'fluxdisc':return c(64,75,5)+'<ellipse cx="220" cy="75" rx="18" ry="50" class="fill-soft"/>'+dl('M64 75L220 25M64 75L220 125M64 75H268')+t(52,79,'q')+t(134,66,'θ');
      case 'rodField':return p('M84 26V124','accent')+dl('M84 26L230 75L84 124M84 75H230')+a(230,75,286,75)+t(68,78,'λ')+t(260,64,'E⊥');
      case 'unifmotion':return p('M55 24H265M55 126H265')+a(95,30,95,120,'ink')+a(160,30,160,120,'ink')+a(225,30,225,120,'ink')+p('M20 44H55Q155 44 265 112','accent')+t(278,118,'qE');
      case 'coaxcap':return '<circle cx="160" cy="75" r="52" class="fill-soft"/><circle cx="160" cy="75" r="24" fill="var(--study-bg)" stroke="currentColor"/>'+a(160,75,184,75,'ink')+a(160,75,160,23)+t(174,90,'a')+t(172,48,'b');
      case 'mixedslab':return p('M36 22V128M146 22V128')+fb(36,24,55,102)+'<rect x="91" y="24" width="55" height="102" class="fill-warn"/>'+t(63,78,'κ₁')+t(118,78,'κ₂')+p('M186 22V128M292 22V128')+fb(186,24,106,50)+'<rect x="186" y="74" width="106" height="52" class="fill-warn"/>'+t(239,54,'κ₁')+t(239,104,'κ₂');
      case 'slidediel':return p('M65 36H255M65 114H255')+fb(155,40,125,70)+a(152,75,104,75)+t(126,64,'F in')+t(218,80,'κ');
      case 'multiplate':return [64,128,192,256].map((x,i)=>p('M'+x+' 24V126')+t(x,142,'P'+(i+1))).join('')+t(96,76,'C₁')+t(160,76,'C₂')+t(224,76,'C₃');
      case 'battwork':return fb(38,24,62,102)+'<rect x="132" y="75" width="62" height="51" class="fill-soft"/><rect x="226" y="75" width="62" height="51" class="fill-warn"/>'+t(69,142,'W=CV²')+t(163,142,'U=½CV²')+t(257,142,'Heat=½CV²');
      case 'potentiometer':return p('M35 88H285M35 88V34H125M175 34H285V88')+p('M35 88V124H130M170 124H195L195 88','accent')+c(150,124,12)+t(150,128,'G')+t(150,38,'Driver')+t(195,76,'null l');
      case 'ladder':return p('M24 38H290M24 112H290')+fb(52,28,36,20)+fb(132,28,36,20)+fb(212,28,36,20)+fb(98,54,20,42)+fb(178,54,20,42)+p('M108 38V54M108 96V112M188 38V54M188 96V112')+t(270,78,'…∞');
      case 'deltastar':return p('M80 28L34 114H126Z')+t(80,136,'Delta (Δ)')+a(142,75,180,75)+p('M242 75L242 26M242 75L198 114M242 75L286 114','accent')+c(242,75,3.5)+t(242,136,'Star (Y)');
      case 'loadline':return ax('V','I')+wave(z=>125-95*z*z,35,285,'ink')+p('M35 34L275 125','accent')+'<circle cx="195" cy="94" r="4" class="head"/>'+t(214,82,'Q-pt');
      case 'wirestretch':return fb(30,36,120,30)+t(90,55,'L, A')+a(162,51,196,51)+fb(30,96,240,15)+t(150,132,'2L, A/2 → 4R');
      case 'loopaxis':return '<ellipse cx="82" cy="75" rx="22" ry="50" class="fill-soft"/>'+dl('M82 75H295')+a(215,75,282,75)+t(252,64,'B(x)')+t(152,92,'x');
      case 'arcB':return p('M120 26A54 54 0 0 1 206 112','accent')+dl('M160 75L120 26M160 75L206 112')+c(160,75,5)+t(160,96,'B ∝ θ');
      case 'polyB':return p('M160 22L210 50V100L160 128L110 100V50Z','accent')+c(160,75,4)+dl('M160 75H210')+t(186,68,'d')+t(248,78,'n sides');
      case 'voltmeter':return p('M28 75H90M124 75H168M244 75H292')+c(107,75,17)+t(107,79,'G')+fb(168,63,76,24)+t(206,79,'High R');
      case 'ampere':return '<ellipse cx="160" cy="75" rx="95" ry="44" class="accent-dash"/>'+c(125,75,6)+c(188,75,6)+c(276,75,6)+t(125,96,'I₁')+t(188,96,'I₂')+t(276,96,'I_out');
      case 'shortmag':return fb(130,62,60,26)+t(144,79,'S')+t(176,79,'N')+a(214,75,282,75)+a(178,24,142,24,'ink')+t(248,64,'B_ax = 2B_eq')+t(160,16,'B_eq');
      case 'curie':return ax('T','χ')+wave(z=>125-96/(0.25+3.5*z),35,295)+t(185,54,'χ = C/T');
      case 'magangle':return a(90,110,136,110,'ink')+dl('M113 110L235 42')+a(235,42,284,48)+t(156,104,'θ')+t(258,34,'B')+t(224,64,'α');
      case 'gyromag':return '<ellipse cx="160" cy="84" rx="84" ry="26"/>'+a(160,84,160,24,'ink')+a(160,84,160,136)+t(176,30,'L')+t(184,132,'μ (e⁻)');
      case 'rotrod':return dl('M160 75m-52 0a52 52 0 1 0 104 0a52 52 0 1 0 -104 0')+p('M160 75L204 46','accent')+c(160,75,4)+t(226,42,'ω')+t(160,142,'ε = ½Bωl²');
      case 'indE':return '<circle cx="160" cy="75" r="36" class="fill-soft"/>'+c(160,75,54)+a(162,21,148,22)+t(160,79,'× dB/dt')+t(242,46,'E induced');
      case 'nestedsol':return fb(48,30,224,90)+'<rect x="78" y="48" width="164" height="54" rx="2" class="fill-warn"/>'+t(160,79,'Inner A₁')+t(160,136,'Outer A₂ (M uses A₁)');
      case 'magbrake':return p('M30 34H290M30 116H290M30 34V116')+p('M180 34V116','accent')+a(180,75,240,75,'ink')+a(180,75,126,75)+t(248,66,'v')+t(116,66,'F_brake');
      case 'acgen':return fb(24,38,34,74)+fb(262,38,34,74)+t(41,79,'N')+t(279,79,'S')+'<polygon points="108,44 212,56 212,106 108,94" class="fill-warn"/>'+t(160,136,'ε = NBAω sin ωt');
      case 'bandwidth':return ax('ω','I')+wave(z=>125-96/Math.sqrt(1+90*(z-.5)**2),35,295)+dl('M35 57H295M136 57V125M198 57V125')+t(167,48,'Δω = R/L')+t(74,52,'Imax/√2');
      case 'parallelac':return p('M28 75H64V28H116M64 75H116M64 75V122H116M204 28H256V122H204M204 75H256M256 75H292')+fb(116,18,88,20)+fb(116,65,88,20)+fb(116,112,88,20)+t(160,32,'R')+t(160,79,'L')+t(160,126,'C');
      case 'rectrms':return ax('t','V')+p('M35 40H100V125H165V40H230V125H290','accent')+dl('M35 65H290')+t(252,58,'Vrms=V₀/√2');
      case 'radpress':return p('M220 20V130')+[42,75,108].map(y=>a(42,y,214,y)).join('')+t(120,26,'Absorb: I/c')+t(120,136,'Reflect: 2I/c');
      case 'poynting':return a(76,105,76,26,'ink')+a(76,105,36,134,'ink')+a(76,105,274,105)+t(76,18,'E')+t(24,136,'B')+t(232,94,'S = E×B/μ₀');
      case 'embound':return '<rect x="160" y="16" width="140" height="118" class="muted-fill"/>'+p('M160 16V134')+wave(z=>75-32*Math.sin(4*Math.PI*z),24,160)+wave(z=>75-32*Math.sin(7*Math.PI*z),160,296)+t(92,28,'λ₀, c')+t(230,28,'λ₀/n, c/n');
      case 'appdepth':return '<rect x="20" y="54" width="280" height="82" class="muted-fill"/>'+p('M20 54H300')+c(160,122,4)+'<circle cx="160" cy="96" r="4" class="head"/>'+p('M160 122L192 54L214 18','accent')+dl('M160 96L192 54')+t(124,124,'real')+t(118,98,'apparent');
      case 'microscope':return dl('M18 75H302')+'<path d="M108 32Q98 75 108 118Q118 75 108 32Z" class="fill-soft"/><path d="M236 18Q224 75 236 132Q248 75 236 18Z" class="fill-soft"/>'+a(52,75,52,54,'ink')+a(192,75,192,108)+t(108,136,'Obj.')+t(236,144,'Eyepiece');
      case 'telescope':return dl('M18 75H302')+'<path d="M80 16Q68 75 80 134Q92 75 80 16Z" class="fill-soft"/><path d="M244 36Q234 75 244 114Q254 75 244 36Z" class="fill-soft"/>'+p('M20 44H80L202 75L244 86M20 106H80L202 75L244 64','accent')+t(202,94,'fo + fe');
      case 'lenscut':return '<path d="M84 20Q64 75 84 130Q104 75 84 20Z" class="fill-soft"/>'+dl('M84 14V136')+t(84,146,'Cut ∥: f → 2f')+'<path d="M236 20Q216 75 236 130Q256 75 236 20Z" class="fill-warn"/>'+dl('M196 75H276')+t(236,146,'Cut ⊥: f same');
      case 'dispMethod':return dl('M24 75H296')+p('M38 40V110M282 40V110')+p('M118 24V126M202 24V126','accent')+a(118,32,202,32)+t(160,24,'d')+t(160,138,'D > 4f');
      case 'prismnotx':return '<path d="M160 16L68 124H252Z" class="fill-soft"/>'+p('M38 66L114 70L206 70L178 124','accent')+t(160,142,'A > 2C → TIR');
      case 'brewster':return '<rect x="20" y="75" width="280" height="60" class="muted-fill"/>'+dl('M20 75H300M160 14V136')+a(76,20,160,75,'ink')+a(160,75,244,20)+a(160,75,204,132)+t(228,60,'90°')+t(248,20,'polarised');
      case 'huygens':return p('M84 18V132','ink')+[38,75,112].map(y=>p('M84 '+(y-20)+'A20 20 0 0 1 84 '+(y+20),'accent')).join('')+p('M104 18V132','accent')+a(112,75,176,75)+t(224,79,'new wavefront');
      case 'offaxis':return p('M104 12V46M104 54V96M104 104V138M274 12V138')+c(42,46,4)+p('M42 46L104 50L274 102M42 46L104 100L274 102','accent')+t(42,34,'S')+t(286,106,'O′');
      case 'missingord':return ax('y','I')+wave(z=>{let x=(z-.5)*4*Math.PI;return 125-96*(Math.abs(x)<.001?1:Math.sin(x)/x)**2;},35,295,'ink')+wave(z=>{let x=(z-.5)*4*Math.PI;let env=(Math.abs(x)<.001?1:Math.sin(x)/x)**2;return 125-96*env*Math.cos(3*x)**2;},35,295)+t(232,140,'missing m');
      case 'potstep':return p('M24 120H160V64H296')+wave(z=>42-16*Math.sin(8*Math.PI*z),24,160)+wave(z=>42-16*Math.sin(4*Math.PI*z),160,296)+t(92,138,'short λ')+t(228,138,'long λ');
      case 'ediff':return a(32,75,140,75)+fb(142,52,24,46)+a(166,75,244,34)+t(154,116,'Ni crystal')+t(252,32,'peak 50°');
      case 'photonmom':return wave(z=>75-18*Math.sin(8*Math.PI*z),32,208)+a(208,75,278,75)+t(160,36,'E = hc/λ · p = h/λ');
      case 'lenard':return dl('M22 118H298M140 16V138')+p('M52 118Q108 118 140 52H286','accent')+p('M86 118Q122 118 140 78H286','ink')+t(60,134,'−Vs₂')+t(96,134,'−Vs₁')+t(248,44,'f₂ > f₁');
      case 'series':return p('M42 128H278M42 74H278M42 46H278M42 28H278')+a(95,46,95,126)+a(160,28,160,72)+a(225,28,225,44)+t(95,142,'Lyman')+t(160,142,'Balmer')+t(225,142,'Paschen');
      case 'bohrorbit':return c(160,75,14)+c(160,75,32)+c(160,75,58)+c(160,75,3)+t(238,44,'r_n ∝ n²')+t(238,66,'v_n ∝ 1/n');
      case 'decaylaw':return ax('t','N')+wave(z=>125-96*Math.pow(0.5,z*3),35,295)+dl('M121 77V125H35M208 101V125')+t(121,141,'T½')+t(208,141,'2T½');
      case 'recoil':return c(160,75,14)+a(142,75,68,75,'ink')+wave(z=>75-14*Math.sin(6*Math.PI*z),178,290)+t(94,62,'p_atom')+t(236,52,'h/λ');
      case 'zener':return p('M24 44H286M24 114H286M156 44V114M256 44V114')+fb(66,34,54,20)+fb(242,60,28,38)+p('M144 86L156 64L168 86Z M142 64H170M142 64V70M170 64V58','accent')+t(93,48,'Rs')+t(186,79,'VZ')+t(278,82,'RL');
      case 'nandnor':return p('M24 54H64M24 96H64M64 38H100A37 37 0 0 1 100 112H64Z')+c(143,75,6)+p('M149 75H168')+t(92,134,'NAND')+p('M186 54H218M186 96H218M212 38Q230 75 212 112Q258 112 280 75Q258 38 212 38Z')+c(286,75,6)+t(244,134,'NOR');
      case 'solar':return dl('M24 38H296M80 14V138')+p('M80 122Q228 122 254 38','accent')+'<rect x="80" y="38" width="134" height="66" class="warn-fill"/>'+t(256,28,'Voc')+t(52,124,'Isc')+t(148,76,'Pmax');
      case 'bridgeRect':return p('M160 22L106 75L160 128L214 75Z')+p('M34 75H106M214 75H286','accent')+t(160,79,'4 diodes')+t(58,64,'AC')+t(262,64,'DC');
      case 'led':return p('M56 75H264')+p('M138 50L184 75L138 100ZM184 50V100','accent')+a(164,46,192,22)+a(184,54,212,30)+t(160,132,'hν ≈ Eg');
      case 'metrebridge':return p('M30 108H290M30 108V42H96M146 42H174M224 42H290V108M160 42V108')+fb(96,32,50,20)+fb(174,32,50,20)+c(160,76,12)+t(121,46,'R')+t(199,46,'S')+t(160,80,'G')+t(96,128,'l')+t(224,128,'100−l');
      case 'halfdefl':return p('M30 40H286V116H30Z M186 40V116')+fb(84,30,54,20)+c(236,78,15)+fb(172,62,28,32)+t(111,44,'R')+t(236,82,'G')+t(156,82,'S')+t(160,136,'G ≈ S (R ≫ S)');
      case 'prismplot':return ax('i','δ')+p('M52 28Q136 134 278 46','accent')+dl('M148 80V125H35')+c(148,80,3.5)+t(148,141,'i = e')+t(66,76,'δm');
      case 'negvernier':return p('M54 48H288M34 96H272')+Array.from({length:9},(_,i)=>p('M'+(54+i*28)+' 48v16M'+(34+i*25)+' 96v-16')).join('')+t(54,36,'0')+t(34,116,'0')+t(165,140,'Negative zero error');
      case 'parallax':return p('M24 114H296')+p('M160 28V114','accent')+a(160,114,160,54,'ink')+a(160,28,160,54)+t(160,18,'Image & pin coincide')+t(160,134,'No relative shift');

      case 'atlas25_6':return p('M25 125Q160 -75 295 125','accent')+dl('M30 75H290M160 25V125')+c(64.54,75,3)+c(255.46,75,3)+t(61,62,'t₁')+t(260,62,'t₂')+t(160,16,'apex');
      case 'atlas25_8':return p('M30 50H205V135')+p('M55 44H202Q211 44 211 53V125','accent')+t(130,33,'L − x')+t(228,90,'x')+a(115,44,65,44)+a(211,92,211,125);
      case 'atlas25_10':return p('M240 10V140')+fb(210,59,30,32)+a(225,75,225,18)+a(225,75,225,134)+a(225,75,132,75)+t(199,23,'f')+t(198,137,'mg')+t(117,79,'N')+dl('M62 16V132')+t(62,145,'axis');
      case 'atlas25_11':return p('M45 130A105 105 0 0 1 255 130')+dl('M150 130V25M150 130L228.26 60')+c(228.26,60,4)+a(228.26,60,228.26,117)+a(228.26,60,260,95.49)+t(210,123,'mg')+t(273,99,'v')+t(166,93,'θ');
      case 'atlas25_15':return fb(70,65,30,35)+fb(210,45,55,55)+p('M25 100H295M100 80H115L125 68L135 92L145 68L155 92L165 68L175 92L185 68L195 80H210')+a(83,52,23,52)+a(237,32,267,32)+t(85,122,'m')+t(237,122,'2m');
      case 'atlas25_18':return c(95,75,60)+p('M95 75L115 18.43L275 75L115 131.57Z')+dl('M95 75H275')+p('M112.17 26.43L120.17 29.26L123 21.26')+t(80,80,'O')+t(287,80,'S')+t(203,90,'R + h');
      case 'atlas25_21':return p('M20 30H90L145 55H205L270 30H300M20 120H90L145 95H205L270 120H300')+a(32,75,67,75)+a(133,75,211.75,75)+t(60,20,'A₁')+t(175,45,'A₂');
      case 'atlas25_22':return p('M30 14V130H100V14M100 130H302')+p('M30 30H100M100 55Q186.6 55 273.2 130M100 105Q186.6 105 273.2 130','accent')+t(65,56,'H/4')+t(65,107,'3H/4')+t(273,145,'X');
      case 'atlas25_27':return fb(40,30,120,90)+p('M40 30H280V120H40Z')+dl('M160 30V120')+t(95,79,'gas')+t(224,79,'vacuum')+t(160,140,'remove divider');
      case 'atlas25_28':return ax('V','P')+wave(z=>125-100/(1+3*z))+wave(z=>125-100/(1+3*z)**1.67,35,295,'ink')+t(210,74,'isothermal')+t(210,143,'adiabatic');
      case 'atlas25_31':return p('M80 20V128H240V20')+fb(80,58,160,14)+dl('M80 85H240')+a(160,57,160,13)+t(190,28,'F')+t(160,111,'gas');
      case 'atlas25_32':return dl('M35 75H295')+wave(z=>75-56*Math.exp(-2*z)*Math.cos(10*Math.PI*z))+wave(z=>75-56*Math.exp(-2*z),35,295,'ink')+wave(z=>75+56*Math.exp(-2*z),35,295,'ink')+t(260,54,'A(t)');
      case 'atlas25_33':return dl('M15 75H145M80 10V140M175 75H305M240 10V140')+p('M40 115L120 35','accent')+c(240,75,40)+t(80,140,'0°')+t(240,140,'90°');
      case 'atlas25_39':return wave(z=>75-53*Math.cos(2*Math.PI*z)*Math.cos(32*Math.PI*z))+wave(z=>75-53*Math.cos(2*Math.PI*z),35,295,'ink')+wave(z=>75+53*Math.cos(2*Math.PI*z),35,295,'ink')+t(100,107,'node')+t(230,107,'node');
      case 'atlas25_40':return c(107,75,64)+c(139,75,30)+a(107,75,139,75,'ink')+t(103,65,'d')+[58,75,92].map(y=>a(141,y,160,y)).join('')+t(230,79,'uniform E');
      case 'atlas25_44':return p('M160 10V124')+c(75,65,12)+dl('M75 88H245')+c(245,65,12)+t(75,69,'+')+t(245,69,'−')+t(117,105,'d')+t(203,105,'d')+t(245,38,'image')+t(160,140,'ground');
      case 'atlas25_46':return p('M35 110H285M35 80L285 25')+dl('M145 55.8V110M155 53.6V110')+t(55,100,'d₀')+t(259,75,'d(x)')+t(150,131,'dx');
      case 'atlas25_50':return p('M90 46H181V137H90ZM135 12H226V103H135ZM90 46L135 12M181 46L226 12M90 137L135 103M181 137L226 103')+c(90,137,4)+c(226,12,4)+t(73,140,'A')+t(245,17,'B');
      case 'atlas25_54':return ax('r','B')+p('M35 125L115 25','accent')+wave(z=>125-100*80/(80+180*z),115,295)+dl('M115 25V125')+t(115,141,'R')+t(245,67,'1/r');
      case 'atlas25_56':return p(Array.from({length:161},(_,i)=>{const u=i*Math.PI/40;return (i?'L':'M')+(35+20*(u-Math.sin(u)))+' '+(90-20*(1-Math.cos(u)))}).join(' '),'accent')+a(35,110,160.66,110)+t(98,130,'one period')+t(160,30,'drift →');
      case 'atlas25_61':return ax('t','v')+dl('M35 25H295')+wave(z=>25+100*Math.exp(-5*z))+t(83,18,'limit');
      case 'atlas25_66':return ax('f','A')+p('M85 125V85M165 125V25M245 125V85','accent')+t(85,141,'fc − fm')+t(165,141,'fc')+t(245,141,'fc + fm');
      case 'atlas25_77':return c(60,75,39)+c(160,75,39)+c(260,75,39)+p('M60 36V114M132.42 102.58L187.58 47.42M221 75H299','accent')+t(60,135,'0°')+t(160,135,'45°')+t(260,135,'90°');
      case 'atlas25_79':return ax('f','V')+p('M101 125L282 23','accent')+c(101,125,3)+t(101,141,'f₀')+t(155,68,'h/e');
      case 'atlas25_80':return c(67,75,27)+t(67,79,'P')+a(94,75,220,32)+a(94,75,220,118)+t(247,36,'D₁')+t(247,122,'D₂')+t(143,43,'λ₁')+t(143,118,'λ₂');
      case 'atlas25_86':return fb(33,10,254,23)+fb(33,117,254,23)+dl('M33 45H142M178 105H287')+t(160,26,'conduction')+t(160,133,'valence')+t(86,63,'donor')+t(232,96,'acceptor');
      case 'pdfDensity':return p('M30 105H290M30 105L290 25V105')+c(203.33,105,4)+t(30,125,'0')+t(290,125,'L')+t(203,140,'2L/3')+t(245,20,'λ ∝ x');
      case 'pdfTriangle':return p('M40 125H280L160 20Z')+dl('M160 20V125M40 125L220 72.5')+c(160,90,4)+t(182,90,'CM')+t(160,144,'base');
      case 'pdfCone':return p('M25 120L85 20L145 120ZM175 120L235 20L295 120Z')+'<ellipse cx="85" cy="120" rx="60" ry="12"/><ellipse cx="235" cy="120" rx="60" ry="12"/>'+c(85,95,4)+c(235,86.67,4)+t(85,144,'solid h/4')+t(235,144,'shell h/3');
      case 'pdfCut':return c(160,75,60)+c(190,75,30)+c(160,75,2)+c(150,75,4)+a(160,75,150,75)+t(190,38,'hole')+t(130,95,'CM');
      case 'pdfSquare':return p('M100 15H160V75H220V135H100Z')+dl('M160 15H220V75')+c(160,75,2)+c(150,85,4)+t(190,45,'hole')+t(135,100,'CM');
      case 'pdfL':return p('M70 20H130V80H190V140H70Z')+dl('M70 80H130V140')+c(120,90,4)+t(145,100,'CM')+t(65,145,'O');
      case 'pdfBoat':return p('M70 45H250L235 65H85ZM30 110H210L195 130H45Z')+c(80,32,8)+c(160,97,8)+a(90,30,170,30)+a(155,80,115,80)+dl('M133.33 10V140')+t(133,15,'fixed CM')+t(270,60,'before')+t(240,125,'after');
      case 'pdfExplosion':return dl('M20 125Q100 -65 180 125')+p('M100 30V125M100 30Q180 30 260 125','accent')+c(100,30,4)+t(100,143,'R/2')+t(180,143,'R')+t(260,143,'3R/2');
      case 'pdfBrake':return ax('t','v')+'<path d="M35 125L145 25L285 125Z" class="fill-soft"/>'+p('M35 125L145 25L285 125','accent')+t(90,65,'α')+t(215,65,'−β')+t(145,140,'t₁')+t(285,140,'T');
      case 'pdfRope':return p('M30 15H120M75 15V125')+a(75,40,75,18)+a(75,95,75,85)+t(95,45,'T')+p('M150 15V125H300','gridline')+p('M150 125L285 25','accent')+t(150,142,'0')+t(285,142,'L')+t(140,20,'T');
      case 'pdfRod':return dl('M45 15V125H290')+p('M45 35L240 125','accent')+a(45,35,45,75)+a(240,125,275,125)+t(60,85,'y')+t(150,140,'x')+t(150,65,'L');
      case 'pdfPend':return dl('M45 15H250M160 15V130')+p('M160 15L110 110')+c(110,110,8)+a(205,40,285,40)+a(110,110,60,110)+a(110,110,110,140)+a(110,110,135,62)+t(245,30,'a')+t(50,100,'ma')+t(130,140,'mg');
      case 'pdfAniso':return fb(65,40,170,75)+dl('M50 25H250V130H50Z')+a(235,80,250,80)+a(150,40,150,25)+t(265,80,'Δx')+t(170,20,'Δy');
      case 'pdfYDSE':return p('M50 15V50M50 60V90M50 100V140M285 15V140')+fb(58,38,15,33)+fb(58,82,25,33)+p('M50 55L285 70M50 95L285 70','accent')+t(100,32,'n₁t₁')+t(110,130,'n₂t₂')+t(300,70,'P');
      case 'pdfFilm':return p('M30 55H290M30 105H290')+p('M65 10L125 55L155 105L185 55L245 10M125 55L185 10','accent')+t(55,85,'n')+t(265,90,'t')+t(128,19,'π shift');
      case 'pdfMirror':return p('M60 15V135')+dl('M60 15L210 25L60 35M60 135L210 85L60 35')+p('M210 25V85','accent')+c(60,35,3)+t(50,12,'head')+t(45,145,'feet')+t(245,60,'H/2');
      case 'pdfCauchy':return ax('λ','n')+wave(z=>125-95/(1+3*z)**2)+t(55,15,'violet')+t(260,115,'red');

      case 'pdfLiquidSpin':return p('M55 20V130H265V20')+p('M55 40Q160 160 265 40','accent')+dl('M160 15V135')+a(160,80,245,80)+t(203,75,'r')+t(178,20,'ω')+t(95,110,'liquid');
      case 'pdfWall':return p('M90 20V130H200')+dl('M25 20H90')+p('M90 20L200 130H90Z','fill-soft')+a(90,57,127,57)+a(90,93.33,163.33,93.33)+a(90,125,195,125)+a(90,93.33,240,93.33)+t(255,93,'F')+t(55,75,'h')+t(225,111,'2h/3');
      case 'pdfJet':return p('M80 20H240V40H175M145 40H80Z')+p('M145 40Q145 90 152 135M175 40Q175 90 168 135','accent')+a(160,48,160,70)+a(160,85,160,125)+t(205,65,'A₀')+t(207,130,'smaller A');
      case 'pdfRadial':return c(160,75,55)+c(160,75,27)+a(160,75,187,75)+a(187,75,215,75)+t(176,68,'r₁')+t(220,66,'r₂')+t(160,142,'radial heat flow');
      case 'pdfFreeze':return p('M40 25H280V110H40Z')+fb(40,25,240,35)+dl('M40 60H280')+a(290,25,290,60)+t(305,46,'x')+t(160,44,'ice')+t(160,90,'water')+a(160,23,160,5)+t(200,12,'heat out');
      case 'pdfJunction':return p('M40 30L160 75L280 30M160 75V130')+c(160,75,5)+a(70,41,140,67)+a(250,41,180,67)+a(160,85,160,120)+t(40,22,'T₁')+t(280,22,'T₂')+t(180,80,'Tⱼ')+t(160,145,'T₃');
      default:return '';
      }
    }

    const card=([_,title,k,cue])=>{
      const id=name+'/'+k, q=questions[k]||'What physical relationship does this diagram represent?';
      const svg='<svg viewBox="0 0 320 150" width="320" height="150" role="img" aria-label="'+esc(title)+'" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round" style="display:block;width:100%;max-width:495px;height:auto;margin:6px auto 2px">'+draw(k)+'</svg>';
      const rating='<div class="rv-visual-rating" data-visual="'+esc(id)+'">'+['Forgot','Partial','Remembered'].map(v=>'<button type="button" class="rv-button" data-rating="'+v+'">'+v+'</button>').join('')+'</div>';
      const prompt='<p><strong>'+esc(q)+'</strong></p>';
      const body=k.startsWith('solve') ? prompt+(visualMode==='Reverse Recall'?'<details><summary>Show construction</summary>'+svg+'</details>':svg)+'<details><summary>Show solving step</summary><figcaption>'+esc(cue)+'</figcaption></details>' : visualMode==='Reverse Recall'?'<details><summary>Reveal diagram</summary>'+svg+'<figcaption>'+esc(cue)+'</figcaption></details>':visualMode==='Recall'?svg.replace(/<text\b[^>]*>.*?<\/text>/g,'').replace(/aria-label="[^"]*"/,'aria-label="Unlabelled recall diagram"')+prompt+'<details><summary>Reveal labels and cue</summary>'+svg+'<figcaption>'+esc(cue)+'</figcaption></details>':svg+'<figcaption>'+esc(cue)+'</figcaption>'+(visualMode==='Learn'?'<details><summary>Test yourself</summary>'+prompt+'<details><summary>Answer</summary>'+esc(cue)+'</details></details>':'');
      return '<figure class="rv-diagram" style="margin:8px 0;min-width:0"><strong>'+esc(title)+'</strong>'+body+rating+'</figure>';
    };
    const grid='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:10px">'+list.map(card).join('')+'</div>';
    return target||visualMode==='Rapid Revision'||visualMode==='Solve by diagram'?grid:'<details class="rv-atlas"><summary style="font-weight:700;padding:12px">Visual Physics Atlas · '+list.length+' diagrams</summary>'+grid+'</details>';
  }

  function organicAtlas(name, target=null, visualMode='Learn') {
    if(typeof organicDiagrams==='undefined') return '';
    return chemistryAtlas(name,target,visualMode,organicDiagrams,'Organic');
  }
  function chemistryAtlas(name,target,visualMode,bank,category,allowed=null,standalone=false) {
    let list=bank[name]||[];
    if(allowed) list=list.filter(([entry])=>allowed.has(entry));
    if(!list.length) return '';
    if(target) list=list.filter(([entry])=>entry===target);
    if(weakVisuals && !target) list=list.filter(([,,k])=>['Forgot','Partial'].includes(visualRatings[name+'/'+k]));
    if(!list.length) return weakVisuals && !target?'<p class="rv-meta">No weak diagrams marked in this chapter yet.</p>':'';
    const card=([_,title,k,cue,q,inner])=>{
      const id=name+'/'+k;
      const reaction=category==='Reaction';
      const graphic=mode=>reaction?reactionGraphic(inner,mode,esc):inner;
      const renderGraphic=mode=>'<svg viewBox="0 0 340 165" width="340" height="165" role="img" aria-label="'+esc(title)+'" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round" style="display:block;width:100%;max-width:495px;height:auto;margin:6px auto 2px">'+graphic(mode)+'</svg>';
      const svg=renderGraphic('Learn');
      const rating='<div class="rv-visual-rating" data-visual="'+esc(id)+'">'+['Forgot','Partial','Remembered'].map(v=>'<button type="button" class="rv-button" data-rating="'+v+'">'+v+'</button>').join('')+'</div>';
      const prompt='<p><strong>'+esc(q)+'</strong></p>';
      const body=reaction && (visualMode==='Recall'||visualMode==='Reverse Recall')?
        renderGraphic(visualMode)+'<p><strong>'+(visualMode==='Recall'?esc(q):'Which reagents give these outcomes?')+'</strong></p><details><summary>Reveal both routes</summary>'+svg+'<figcaption>'+esc(cue)+'</figcaption></details>':
        visualMode==='Reverse Recall'?(standalone||category==='Mathematics'?prompt:'')+'<details><summary>Reveal diagram</summary>'+svg+'<figcaption>'+esc(cue)+'</figcaption></details>':visualMode==='Recall'?svg.replace(/<text\b[^>]*>.*?<\/text>/g,'').replace(/aria-label="[^"]*"/,'aria-label="Unlabelled recall diagram"')+prompt+'<details><summary>Reveal labels and cue</summary>'+svg+'<figcaption>'+esc(cue)+'</figcaption></details>':svg+'<figcaption>'+esc(cue)+'</figcaption>'+(visualMode==='Learn'?'<details><summary>Test yourself</summary>'+prompt+'<details><summary>Answer</summary>'+esc(cue)+'</details></details>':'');
      return '<figure class="rv-diagram" style="margin:8px 0;min-width:0"><strong>'+esc(title)+'</strong>'+body+rating+'</figure>';
    };
    const grid='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:10px">'+list.map(card).join('')+'</div>';
    return target||visualMode==='Rapid Revision'?grid:'<details class="rv-atlas"><summary style="font-weight:700;padding:12px">'+(category==='Reaction'?'Reaction diagrams · ':'Visual '+category+(category==='Mathematics'?' Atlas · ':' Chemistry Atlas · '))+list.length+' diagrams</summary>'+grid+'</details>';
  }

  function diagram(name) {
    const atlas=physicsAtlas(name)||organicAtlas(name); if(atlas)return atlas;
    const path=(d,c='')=>`<path d="${d}"${c?` class="${c}"`:''}/>`;
    const grid=d=>path(d,'gridline'), warm=d=>path(d,'accent');
    const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
    const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.2" fill="currentColor"/>`;
    const circle=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
    const axes=grid('M42 12V125H393');
    let shape='', caption='';
    switch(name) {
      case 'Chemical kinetics':
        for(const [x,title] of [[37,'Zero order'],[242,'First order']]) {
          shape+=grid(`M${x} 16V118h141`)+warm(`M${x} 28l120 74`)+label(x+65,141,title)+label(x+142,133,'t')+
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
        shape=grid('M87 75H332M191 8V142M239 39V75')+circle(191,75,60)+warm('M191 75L239 39')+path('M211 75A20 20 0 0 0 207 63')+
          dot(239,39)+label(311,32,name==='Complex numbers'?'z = x + iy':'(cos θ, sin θ)')+label(225,67,'θ')+label(180,93,'O')+label(325,95,'x')+label(174,18,'y');
        caption=name==='Complex numbers'?'Origin se length modulus hai. Positive real axis se angle argument hai.':'Unit circle mein horizontal projection cosine, vertical projection sine hai.';
        break;
      case 'Parabola':
        shape=grid('M47 78H378M144 10V144')+path('M212 10Q144 78 212 146')+warm('M144 44H186.5L212 78')+dot(212,78)+dot(186.5,44)+label(102,29,'Directrix')+label(212,47,'P')+label(242,97,'Focus')+label(178,102,'V');
        caption='Point P se focus ki distance aur directrix par perpendicular distance equal hain.';
        break;
      case 'Ellipse':
        shape=`<ellipse cx="210" cy="75" rx="100" ry="60" class="fill-soft"/>`+grid('M73 75H347M210 10V140')+warm('M130 75L270 27L290 75')+
          dot(130,75)+dot(290,75)+dot(270,27)+label(130,98,'F₁')+label(290,98,'F₂')+label(287,21,'P')+label(196,57,'PF₁')+label(302,47,'PF₂');
        caption='Dono focal distances ka sum major axis ki length ke barabar hai.';
        break;
      case 'Definite integrals and area':
        shape=grid('M32 73H394M52 10V140')+`<path d="M52 73Q127 -30 202 73Z" class="muted-fill"/><path d="M202 73Q277 176 352 73Z" class="warn-fill"/>`+
          path('M52 73Q127 -30 202 73')+warm('M202 73Q277 176 352 73')+label(127,57,'+A')+label(277,101,'−A')+label(371,65,'x');
        caption='Equal lobes ka signed integral zero hai. Geometric area 2A hai.';
        break;
      default:return '';
    }
    return `<figure class="rv-diagram"><svg viewBox="0 0 420 155" width="420" height="155" role="img" aria-label="${esc(name)}" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none" style="display:block;width:100%;max-width:495px;height:auto;margin:6px auto 2px">${shape}</svg><figcaption>${caption}</figcaption></figure>`;
  }
})();
