// Study tools share the hub's question IDs. Image data stays in a separate local database.
const studyTools = (() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const tools = byId('study-tools');
  const body = tools.querySelector('.st-body');
  const photos = byId('study-photos');
  const gallery = photos.querySelector('.st-body');
  const esc = escapeHtml;
  const btn = (text, action, cls = '') =>
    `<button type="button" class="st-btn ${cls}" data-act="${action}">${esc(text)}</button>`;
  const pick = (root, action, fn) => root.querySelector(`[data-act="${action}"]`).onclick = fn;
  const opt = (val, label, selected) => `<option value="${esc(val)}" ${selected === val ? 'selected' : ''}>${esc(label)}</option>`;
  const stamp = () => crypto.randomUUID();
  const subjects = ['Physics', 'Chemistry', 'Mathematics', 'Other'];
  function status(dialog, message = '', error = false) {
    const node = dialog.querySelector('.st-status');
    node.classList.toggle('error', error);
    node.textContent = message;
  }
  for (const d of [tools, photos]) d.querySelector('[data-close]').onclick = () => d.close();
  function openTool(title) {
    status(tools);
    byId('st-title').textContent = title;
    if (!tools.open) tools.showModal();
    body.scrollTop = 0;
  }
  function persist(meta, dialog) {
    if (!writeStudyMeta(meta)) {
      if (dialog) status(dialog, 'Storage is full. Changes were not saved.', true);
      return false;
    }
    scheduleAutoCloudSync();
    return true;
  }

  // Tags from completed mock reviews serve as defaults until a Study classification is saved.
  const legacy = 'Silly / Calc Error';
  const categories = MISTAKE_TAGS.filter(t => t !== legacy);
  function classify(root, item, onChange) {
    const tags = new Set(item.causes);
    root.innerHTML = '<div class="st-why">What went wrong?</div><div class="st-row"></div>';
    const row = root.lastElementChild;
    for (const tag of new Set([...categories, ...tags])) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'st-chip';
      button.textContent = tag;
      button.setAttribute('aria-pressed', tags.has(tag));
      button.onclick = () => {
        const next = new Set(tags);
        if (next.has(tag)) next.delete(tag);
        else next.add(tag);
        const meta = getStudyMeta();
        meta.causes[item.hash] = { tags: [...next], updatedAt: Date.now() };
        if (!persist(meta, tools.open ? tools : null)) return;
        item.causes = [...next];
        tags.clear();
        next.forEach(t => tags.add(t));
        button.setAttribute('aria-pressed', tags.has(tag));
        if (onChange) onChange();
      };
      row.append(button);
    }
  }
  function showQuestion(q, checked) {
    const root = byId('sr-classifier');
    const hash = hashStudyQuestion(q);
    root.hidden = checked !== 'INCORRECT';
    root.replaceChildren();
    if (!root.hidden) {
      const tags = getStudyMeta().causes[hash]?.tags ?? collectAllStudyAndMockQuestions().mistakes.find(m => m.hash === hash)?.causes ?? [];
      classify(root, { hash, causes: tags });
    }
    byId('sr-photos').textContent = '+ Photo';
    photoCount(hash);
  }

  byId('btn-daily-goal-edit').onclick = () => {
    openTool('Edit daily goal');
    const state = getDailyGoalState();
    body.innerHTML = `<form class="st-grid" id="daily-target-form">
      <label>Questions per day<input type="number" id="daily-target" inputmode="numeric" min="1" step="1" required value="${Number(state.goal)}"></label>
      <div class="st-row">${[10,20,30,50,75,100].map(n=>btn(n,String(n),'st-chip')).join('')}</div>
      <div class="st-mini">${state.solved} unique questions practised today</div>
      <div class="st-row spread">${btn('Cancel','cancel')}<button type="submit" class="st-btn primary">Save goal</button></div>
      </form>`;
    const input = byId('daily-target');
    pick(body,'cancel',()=>tools.close());
    for (const n of [10,20,30,50,75,100]) pick(body,String(n),()=>{input.value=n;});
    byId('daily-target-form').onsubmit = e => {
      e.preventDefault();
      const goal = input.valueAsNumber;
      if (!Number.isSafeInteger(goal) || goal<1) return status(tools,'Enter a positive whole number.',true);
      const s = getDailyGoalState();
      s.goal = goal;
      updateGoalStreak(s);
      try { localStorage.setItem(DAILY_GOAL_KEY, JSON.stringify(s)); }
      catch { return status(tools,'Could not save the goal. Check browser storage.',true); }
      renderDailyGoalStrip();
      tools.close();
      showToast('Daily goal saved','success');
    };
    input.focus();
    input.select();
  };

  byId('btn-due-list').onclick = () => {
    const {allCombined} = collectAllStudyAndMockQuestions();
    const meta = getStudyMeta(), now = Date.now();
    const date = new Intl.DateTimeFormat(undefined,{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
    const rows = allCombined.map(item=>{
      const review = meta.leitner[item.hash], answer = meta.practiced[item.hash];
      const due = isActiveStudyLeitner(review) ? Number(review.nextDue) : 0;
      const last = Number(answer?.updatedAt || review?.updatedAt || 0);
      return {...item, due, last, answer, box:Number(review?.box)};
    });
    const scheduled = rows.filter(r=>r.due>0).sort((a,b)=>a.due-b.due);
    const groups = [
      ['today','Due today',scheduled.filter(r=>r.due<=now)],
      ['three','3-day',scheduled.filter(r=>r.box===2)],
      ['seven','7-day',scheduled.filter(r=>r.box===3)],
      ['scheduled','All scheduled',scheduled],
      ['past','History',rows.filter(r=>r.answer || r.last).sort((a,b)=>b.last-a.last)]
    ];
    openTool('Reviews & history');
    body.innerHTML = `<div class="st-row" id="review-filters"></div>
      <input type="search" id="review-search" placeholder="Search questions, subjects or packs" aria-label="Search reviews">
      <div class="st-row spread"><span class="st-mini" id="due-total" aria-live="polite"></span>
      ${btn('Practice all','all','primary')}</div><div class="st-grid" id="due-items"></div>`;
    const host = byId('due-items'), search = byId('review-search');
    let active = groups[0], list = [], limit = 30;
    function practice(items) {
      tools.close();
      startStudyRunnerDeck({title:active[1], subtitle:items.length+' questions', questions:items.map(x=>x.q)});
    }
    pick(body,'all',()=>practice(list));
    for (const group of groups) {
      const chip = document.createElement('button');
      chip.type='button';
      chip.className='st-chip';
      chip.dataset.review=group[0];
      chip.textContent=group[1]+' · '+group[2].length;
      chip.onclick=()=>{active=group;search.value='';render();};
      byId('review-filters').append(chip);
    }
    function appendPage() {
      host.querySelector('[data-act="more"]')?.remove();
      for (const item of list.slice(host.children.length,limit)) {
        const node = document.createElement('article');
        node.className = 'st-panel st-grid';
        const labels=[];
        if (item.answer) labels.push(item.answer.correct?'Correct':'Incorrect');
        if (item.last) labels.push((item.answer?'Last answer ':'Reviewed ')+date.format(item.last));
        if (item.due) labels.push((item.due<=now?'Due now · ':'Due ')+date.format(item.due));
        node.innerHTML = `<div class="st-mini">${esc(item.q.subject)} · ${esc(item.sourceTitle)} · Q${esc(item.q.id)}</div>
          <div class="st-cue">${esc(item.q.question)}</div>
          <div class="st-row spread"><div class="st-mini" style="flex:1;min-width:130px">${labels.map(esc).join('<br>')}</div>${btn('Practice','one')}</div>`;
        host.append(node);
        renderMath(node.querySelector('.st-cue'));
        pick(node,'one',()=>practice([item]));
      }
      if (limit<list.length) {
        host.insertAdjacentHTML('beforeend',btn('Show more','more'));
        pick(host,'more',()=>{limit+=30;appendPage();});
      }
    }
    function render() {
      for (const chip of byId('review-filters').children) chip.setAttribute('aria-pressed',String(chip.dataset.review===active[0]));
      const term = search.value.trim().toLowerCase();
      list = active[2].filter(x=>!term || [x.q.question,x.sourceTitle,x.q.subject,x.q.topic,'Q'+x.q.id].join(' ').toLowerCase().includes(term));
      byId('due-total').textContent = list.length + (list.length===1?' question':' questions');
      body.querySelector('[data-act="all"]').disabled = !list.length;
      host.replaceChildren();
      limit=30;
      if (!list.length) host.textContent = term?'No matching questions.':active[0]==='today'?'No questions due right now.':active[0]==='past'?'No practice history yet.':'No reviews scheduled here.';
      else appendPage();
    }
    search.oninput=render;
    render();
  };

  function openMistakes() {
    openTool('Mistake Log');
    const {mistakes} = collectAllStudyAndMockQuestions();
    let scope = 'open';
    let filter = '', subject = '', limit = 20;
    const subjectList = [...new Set(mistakes.map(m => m.q.subject))];
    body.innerHTML = `<div class="st-row spread">
      <select id="st-scope" aria-label="Mistake status">${opt('open','Needs practice',scope)}${opt('resolved','Corrected',scope)}${opt('all','All mistakes',scope)}</select>
      <select id="st-sub" aria-label="Mistake subject">${opt('','All subjects')}${subjectList.map(s => opt(s,s)).join('')}</select>
      </div><div id="st-filters" class="st-row"></div>
      <div class="st-row spread"><span class="st-mini" id="st-summary"></span>${btn('Practice set','retry','primary')}</div>
      <div id="st-list" class="st-grid"></div>`;
    byId('st-scope').onchange = e => { scope = e.target.value; reset(); };
    byId('st-sub').onchange = e => { subject = e.target.value; reset(); };
    function reset() { filter = ''; limit = 20; render(); }
    function practice(items) {
      tools.close();
      // A filtered deck's order changes as questions are corrected. Never reuse indexed responses.
      startStudyRunnerDeck({title:'Mistake Log', subtitle:filter || 'Practice set', questions:items.map(m => m.q)});
    }
    function render() {
      const group = mistakes.filter(m => (!subject || m.q.subject === subject) && (scope === 'all' || m.resolved === (scope === 'resolved')));
      const matches = (m, f) => !f || (f === 'Unclassified' ? !m.causes.length : m.causes.includes(f));
      const list = group.filter(m => matches(m,filter));
      const filters = byId('st-filters');
      filters.replaceChildren();
      for (const key of ['', 'Unclassified', ...categories, legacy]) {
        const count = group.filter(m => matches(m,key)).length;
        if (key === legacy && !count && key !== filter) continue;
        const chip = document.createElement('button');
        chip.className = 'st-chip';
        chip.setAttribute('aria-pressed', filter === key);
        chip.innerHTML = `${esc(key || 'All')} <b>${count}</b>`;
        chip.onclick = () => { filter = key; limit = 20; render(); };
        filters.append(chip);
      }
      byId('st-summary').textContent = `${list.length} question${list.length === 1 ? '' : 's'} · Filter by cause`;
      const retry = body.querySelector('[data-act="retry"]');
      retry.disabled = !list.length;
      retry.onclick = () => practice(list);
      const host = byId('st-list');
      host.replaceChildren();
      if (!list.length) {
        host.innerHTML = `<p class="st-panel">${mistakes.length ? 'No questions match these filters.' : 'Wrong Study answers and missed questions from completed mocks will appear here.'}</p>`;
      }
      const notes = getStudyMeta().notes;
      list.slice(0,limit).forEach(item => {
        const node = document.createElement('article');
        node.className = 'st-panel st-grid';
        const note = notes[item.hash]?.text || item.mockNote;
        const state = item.resolved ? 'Corrected' : item.result === 'UNATTEMPTED' ? 'Skipped' : 'Incorrect';
        node.innerHTML = `<div class="st-mini">${state} · ${esc(item.q.subject)} · ${esc(item.sourceTitle)} · Q${esc(item.q.id)}</div>
          <div class="st-stem">${esc(item.q.question)}</div>
          ${note ? `<p class="st-mini">${esc(note)}</p>` : ''}
          <div class="st-tags"></div>
          <div class="st-row spread">${btn('+ Photo','photo')}${btn('Retry','one')}</div>`;
        host.append(node);
        renderMath(node.querySelector('.st-stem'));
        classify(node.querySelector('.st-tags'), item, () => {
          const y = body.scrollTop;
          render();
          body.scrollTop = y;
        });
        pick(node,'one',() => practice([item]));
        pick(node,'photo',() => openPhotos(item.q, 'Mistake'));
      });
      if (list.length > limit) {
        host.insertAdjacentHTML('beforeend', btn('Show more','more'));
        pick(host,'more',() => { limit += 20; render(); });
      }
    }
    render();
  }
  byId('btn-smart-mistakes').onclick = openMistakes;

  // Hide the right side of simple equations. For prose or complex expressions use the question as the cue.
  const starters = [
    ['Physics','Energy of a spring in SHM at displacement x', '$U=\\tfrac12 kx^2$'],
    ['Physics','Motional emf for a rod, velocity and field all mutually perpendicular', '$\\mathcal E=B\\ell v$'],
    ['Physics','Capacitor energy at potential difference V', '$U=\\tfrac12 CV^2$'],
    ['Chemistry','Elevation in boiling point for a dilute solution', '$\\Delta T_b=iK_b m$'],
    ['Chemistry','Half-life of a first-order reaction', '$t_{1/2}=\\frac{\\ln 2}{k}$'],
    ['Chemistry','Nernst equation at 298 K, with reaction quotient Q', '$E=E^\\circ-\\frac{0.05916\\,\\text{V}}{n}\\log_{10}Q$'],
    ['Mathematics','Derivative of a definite integral with two variable limits', '$\\frac{d}{dx}\\int_{u(x)}^{v(x)}f(t)\\,dt=f(v(x))v^{\\prime}(x)-f(u(x))u^{\\prime}(x)$'],
    ['Mathematics','Distance of a point from a straight line', '$d=\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$'],
    ['Mathematics','General term of the expansion of $(a+b)^n$', '$T_{r+1}=\\binom nr a^{n-r}b^r$']
  ];
  function recallDeck() {
    const {recallSources} = collectAllStudyAndMockQuestions();
    const seen = new Set();
    const cards = [];
    for (const {q,source,packId} of recallSources) {
      const answer = q.keyFormula.trim();
      const key = JSON.stringify([packId || '',q.subject,answer]);
      if (!answer || seen.has(key)) continue;
      seen.add(key);
      const id = 'pack_' + hashStudyQuestion({subject:q.subject,answer});
      cards.push({id, subject:q.subject, cue:q.question, answer, source, packId, topic:q.topic, kind:'library'});
    }
    for (const [id,c] of Object.entries(getStudyMeta().recallCards)) {
      if (!c.deleted && c.cue && c.answer) cards.unshift({...c, id, source:'My cards', kind:'mine'});
    }
    starters.forEach(([subject,cue,answer],i) => cards.push({id:'starter_'+i,subject,cue,answer,source:'JEE starters',kind:'starter'}));
    return cards;
  }
  function maskedLeft(answer) {
    const expr = answer.trim().replace(/^\${1,2}|\${1,2}$/g,'');
    const left = expr.split('=')[0].trim();
    if (!expr.includes('=') || !left || left.length > 48 || /[$<>]|\\(begin|left|ce)\b/.test(left)) return '';
    if ((left.match(/{/g)||[]).length !== (left.match(/}/g)||[]).length) return '';
    return answer.startsWith('$') ? '$'+left+' =$  ?' : left+' = ?';
  }
  function startRecall(prefer) {
    openTool('Formula Recall');
    const deck = recallDeck();
    const packs = new Map(deck.filter(c=>c.packId).map(c=>['pack:'+c.packId,c.source]));
    const packOptions = () => packs.size ? '<optgroup label="Study packs">' +
      [...packs].map(([key,name])=>opt(key,name,mode)).join('') + '</optgroup>' : '';
    let mode = prefer || (deck.some(c => c.kind !== 'starter') ? 'own' : 'starter');
    let subject = '', queue, misses, total, round;
    const subjectList = [...new Set(deck.map(c => c.subject))];
    function configure() {
      body.innerHTML = `<div class="st-row spread">
        <select id="rec-source" aria-label="Card source">${[['own','My library'],['mine','My cards'],['library','Packs & mocks'],['again','Needs practice'],['starter','JEE starters']].map(([k,v])=>opt(k,v,mode)).join('')}${packOptions()}</select>
        <select id="rec-sub" aria-label="Card subject">${opt('','All subjects',subject)}${subjectList.map(s=>opt(s,s,subject)).join('')}</select>
        ${btn('+ Add card','add')}
        </div><div id="rec-session" class="st-grid"></div>`;
      byId('rec-source').onchange = e => { mode=e.target.value; subject=''; configure(); };
      byId('rec-sub').onchange = e => { subject=e.target.value; reset(); };
      pick(body,'add',() => editCard());
      reset();
    }
    function editCard(card) {
      const list = [...new Set([...subjects,card?.subject || subject || 'Physics'])];
      body.innerHTML = `<form class="st-panel st-grid">
        <label>Subject<select id="rec-category">${list.map(s=>opt(s,s,card?.subject || subject)).join('')}</select></label>
        <label>Prompt<input type="text" required maxlength="500" id="rec-cue" placeholder="e.g. Time period of a simple pendulum"></label>
        <label>Formula or rule<textarea required rows="3" maxlength="2000" id="rec-formula" placeholder="e.g. T = 2π√(L/g)"></textarea></label>
        <p class="st-mini">Plain text or LaTeX inside $...$</p>
        <div class="st-row">${btn('Cancel','cancel')}<button class="st-btn primary" type="submit">Save card</button>
          ${card ? btn('Delete','delete','danger') : ''}</div></form>`;
      const prompt = byId('rec-cue'), formula = byId('rec-formula');
      prompt.value = card?.cue || '';
      formula.value = card?.answer || '';
      prompt.focus();
      pick(body,'cancel',configure);
      function save(remove) {
        const meta = getStudyMeta();
        const id = card?.id || 'card_' + stamp();
        const updatedAt = Date.now();
        meta.recallCards[id] = remove ? {deleted:true,updatedAt} :
          {subject:byId('rec-category').value, cue:prompt.value.trim(), answer:formula.value.trim(),updatedAt};
        if (card) meta.recallRatings[id] = {grade:'new',updatedAt};
        if (persist(meta,tools)) startRecall('mine');
      }
      if (card) pick(body,'delete',() => { if (confirm('Delete this formula card?')) save(true); });
      body.querySelector('form').onsubmit = e => {
        e.preventDefault();
        if (!prompt.value.trim() || !formula.value.trim()) return status(tools,'Enter a prompt and a formula.',true);
        save(false);
      };
    }
    function reset() {
      const ratings = getStudyMeta().recallRatings;
      const seen = new Set();
      const items = deck.filter(c => {
        if ((subject && c.subject !== subject) || seen.has(c.id)) return false;
        const include = mode === 'again' ? ratings[c.id]?.grade === 'again'
          : mode === 'own' ? c.kind !== 'starter'
          : packs.has(mode) ? 'pack:'+c.packId === mode : c.kind === mode;
        if (include) seen.add(c.id);
        return include;
      });
      items.sort((a,b) => Number(ratings[b.id]?.grade==='again') - Number(ratings[a.id]?.grade==='again') ||
        (ratings[a.id]?.updatedAt || 0)-(ratings[b.id]?.updatedAt || 0));
      round = 0;
      begin(items);
    }
    function begin(items) {
      queue = items;
      total = queue.length;
      misses = [];
      round++;
      render();
    }
    function render() {
      const host = byId('rec-session');
      status(tools);
      body.scrollTop = 0;
      if (!total) {
        const msg = mode==='again' ? 'No cards are marked Again for this selection.' : 'No matching cards. Add your own or import a study pack with keyFormula entries.';
        host.innerHTML = `<p class="st-panel">${msg}</p>`;
        return;
      }
      if (!queue.length) {
        host.innerHTML = `<div class="st-panel st-grid"><b>Round ${round} complete</b>
          <div class="st-formula">${total-misses.length} / ${total} recalled</div>
          <div class="st-row">${misses.length ? btn('Retry '+misses.length+' missed','retry','primary') : ''}${btn('Start over','restart')}</div></div>`;
        if (misses.length) pick(host,'retry',()=>begin(misses));
        pick(host,'restart',reset);
        return;
      }
      const card = queue[0];
      const mask = card.kind === 'mine' ? '' : maskedLeft(card.answer);
      host.innerHTML = `<div class="st-row spread st-mini"><span>Round ${round} · ${total-queue.length+1} of ${total}</span><span>${misses.length} to retry</span></div>
        <div class="st-meter"><span style="width:${100*(total-queue.length)/total}%"></span></div>
        <div class="st-panel st-grid">
          <div class="st-row spread"><div class="st-mini">${esc(card.subject)} · ${esc(card.topic || card.source)}</div>
          ${card.kind==='mine' ? btn('Edit','edit') : ''}</div>
          <div class="st-cue">${esc(card.cue)}</div>
          <div class="st-formula" id="rec-answer">${esc(mask || 'Recall the formula')}</div>
          <input id="rec-guess" type="text" placeholder="Type from memory (optional)" aria-label="Your answer" autocomplete="off">
          <div class="st-answer">${btn('Reveal formula','reveal','primary')}</div>
          <p class="st-mini">Compare your answer and grade yourself. Again saves the card for review.</p>
        </div>`;
      renderMath(host);
      if (card.kind==='mine') pick(host,'edit',()=>editCard(card));
      const guess = byId('rec-guess');
      guess.onkeydown = e => { if(e.key==='Enter' && !e.isComposing) host.querySelector('[data-act="reveal"]')?.click(); };
      pick(host,'reveal',() => {
        const answer = byId('rec-answer');
        answer.textContent = card.answer;
        renderMath(answer);
        guess.readOnly = true;
        if (!guess.value) guess.hidden = true;
        host.querySelector('.st-answer').innerHTML = btn('Again','again') + btn('Got it','got','primary');
        for (const grade of ['again','got']) pick(host,grade,() => {
          const meta = getStudyMeta();
          meta.recallRatings[card.id] = {grade,updatedAt:Date.now()};
          if (!persist(meta,tools)) return;
          if (grade==='again') misses.push(card);
          queue.shift();
          render();
        });
        answer.scrollIntoView({block:'nearest'});
      });
    }
    configure();
  }
  byId('open-recall').onclick = () => startRecall();

  // Keep photos off localStorage and out of Gist uploads. Only read blobs for the selected view.
  let dbPromise;
  function photoDB() {
    if (!dbPromise) dbPromise = new Promise((resolve,reject) => {
      const request = indexedDB.open('nta_cbt_study_photos',1);
      request.onupgradeneeded = () => {
        const store = request.result.createObjectStore('photos',{keyPath:'id'});
        store.createIndex('question','hash');
      };
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => { db.close(); dbPromise = null; };
        resolve(db);
      };
    }).catch(e => { dbPromise=null; throw e; });
    return dbPromise;
  }
  async function photoTx(action, write=false) {
    const db = await photoDB();
    return new Promise((resolve,reject) => {
      const tx = db.transaction('photos', write ? 'readwrite' : 'readonly');
      tx.onabort = () => reject(tx.error);
      const request = action(tx.objectStore('photos'));
      tx.oncomplete = () => resolve(request?.result);
    });
  }
  async function photoCount(hash) {
    try {
      const n = await photoTx(s=>s.index('question').count(hash));
      if (srDeck.questions[srIndex] && hashStudyQuestion(srDeck.questions[srIndex])===hash)
        byId('sr-photos').textContent = n ? `Photos (${n})` : '+ Photo';
    } catch { /* Opening the log shows any database error. */ }
  }
  // Re-encode camera shots to respect orientation, remove metadata and keep handwriting readable.
  async function toPhoto(file) {
    if (!/^image\/(jpeg|png|webp|avif|gif|bmp)$/i.test(file.type)) throw Error('Use a JPG, PNG or WebP photo.');
    const bitmap = await createImageBitmap(file).catch(()=>{throw Error('This image could not be opened. Try a JPG or PNG.');});
    const scale = Math.min(1,2560/Math.max(bitmap.width,bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1,Math.round(bitmap.width*scale));
    canvas.height = Math.max(1,Math.round(bitmap.height*scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
    bitmap.close();
    const blob = await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.92));
    if (!blob) throw Error('Could not process this image.');
    return blob;
  }
  const dataUrl = blob => new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
  async function exportPhotos() {
    const rows = await photoTx(s=>s.getAll());
    if (!rows.length) return status(photos,'There are no photos to export.');
    const items = [];
    for (const {blob,...fields} of rows) items.push({...fields,image:await dataUrl(blob)});
    downloadFile(JSON.stringify({format:'cbt-study-photos-v1',items}), 'study_photos_'+localDay()+'.json');
    status(photos,'Photo backup prepared. Check your downloads.');
  }
  async function restorePhotos(file) {
    const backup = JSON.parse(await file.text());
    if (backup?.format!=='cbt-study-photos-v1' || !Array.isArray(backup.items)) throw Error('Select a Photo Log backup.');
    const ids = new Set(await photoTx(s=>s.getAllKeys()));
    const add = [];
    for (const item of backup.items) {
      if (!item || typeof item.id!=='string' || !/^[a-z0-9-]{1,80}$/i.test(item.id) ||
        !['Question','Mistake'].includes(item.kind) || typeof item.image!=='string' ||
        !item.image.startsWith('data:image/jpeg;base64,')) throw Error('Invalid photo backup.');
      if (ids.has(item.id)) continue;
      const bytes = Uint8Array.from(atob(item.image.split(',')[1]), c=>c.charCodeAt(0));
      const blob = new Blob([bytes],{type:'image/jpeg'});
      const bitmap = await createImageBitmap(blob);
      bitmap.close();
      add.push({id:item.id,kind:item.kind,caption:String(item.caption||''),hash:String(item.hash||''),
        prompt:String(item.prompt||''),createdAt:Number(item.createdAt)||Date.now(),blob});
      ids.add(item.id);
    }
    if (add.length) await photoTx(s=>{ for(const row of add) s.add(row); },true);
    return add.length;
  }

  const urls = [];
  function photoUrl(blob) {
    const url = URL.createObjectURL(blob);
    urls.push(url);
    return url;
  }
  function releaseUrls() {
    for (const url of urls.splice(0)) URL.revokeObjectURL(url);
  }
  let photoSession = 0;
  photos.addEventListener('close', () => {
    photoSession++;
    releaseUrls();
    gallery.replaceChildren();
    photos.onpaste = null;
    if (!byId('view-study-runner').classList.contains('hidden') && srDeck.questions[srIndex]) {
      photoCount(hashStudyQuestion(srDeck.questions[srIndex]));
      startStudyQuestionTimer();
    }
  });
  function openPhotos(q=null, initial='Question') {
    const sessionId = ++photoSession;
    const hash = q ? hashStudyQuestion(q) : '';
    const prompt = q ? `${q.subject} · ${q.question}` : '';
    let kind = initial, filter = '', query = '', busy = false, viewId = 0;
    const active = () => photos.open && sessionId===photoSession;
    byId('photo-title').textContent = q ? 'Question photos' : 'Photo Log';
    photos.showModal();
    function screen(html) {
      viewId++;
      releaseUrls();
      status(photos);
      gallery.innerHTML = html;
      gallery.scrollTop = 0;
    }
    async function task(action) {
      if (busy || !active()) return;
      busy = true;
      gallery.inert = true;
      status(photos,'Working…');
      try { await action(); }
      catch (e) {
        if (active()) status(photos, e.name==='QuotaExceededError' ? 'Storage full. Export photos before freeing space.' :
          e.name==='Error' ? e.message : 'Could not finish. Check the file and browser storage.', true);
      } finally {
        busy = false;
        if (active()) gallery.inert = false;
      }
    }
    function preview(file) {
      if (!file) return;
      task(async () => {
        const blob = await toPhoto(file);
        if (!active()) return;
        screen(`<img class="st-preview" src="${photoUrl(blob)}" alt="Photo preview">
          <div class="st-row">${['Question','Mistake'].map(k=>`<button class="st-chip" aria-pressed="${kind===k}" data-kind="${k}">${k}</button>`).join('')}</div>
          <label>Caption (optional)<input id="photo-caption" maxlength="250" placeholder="e.g. Sign error in lens formula"></label>
          ${q ? `<p class="st-mini">Linked to ${esc(prompt.slice(0,150))}</p>` : ''}
          <div class="st-row spread">${btn('Cancel','cancel')}${btn('Save photo','save','primary')}</div>`);
        const choices = gallery.querySelectorAll('[data-kind]');
        choices.forEach(b => b.onclick = () => {
          kind = b.dataset.kind;
          choices.forEach(c=>c.setAttribute('aria-pressed',c===b));
        });
        pick(gallery,'cancel',()=>list());
        pick(gallery,'save',()=>task(async () => {
          const entry = {id:stamp(),kind,hash,prompt,blob,createdAt:Date.now(),caption:byId('photo-caption').value.trim()};
          await photoTx(s=>s.add(entry),true);
          filter = query = '';
          if (active()) list('Photo saved on this device.');
        }));
      });
    }
    function detail(row) {
      // Create the viewer after clearing gallery URLs.
      screen(`<div class="st-row spread">${btn('← Back','back')}${btn('Zoom','zoom')}</div>
        <div class="st-viewer"><img alt="Saved study photo"></div>
        <div class="st-grid st-panel"><div class="st-mini">${row.kind} · ${new Date(row.createdAt).toLocaleDateString()}</div>
        <strong>${esc(row.caption || row.kind)}</strong>
        ${row.prompt ? `<p class="st-cue">${esc(row.prompt)}</p>` : ''}</div>
        <div class="st-row spread"><a class="st-btn" download="study-${row.createdAt}.jpg">Download</a>${btn('Delete','remove','danger')}</div>`);
      const image = gallery.querySelector('img');
      image.src = gallery.querySelector('a').href = photoUrl(row.blob);
      renderMath(gallery.querySelector('.st-cue'));
      const zoom = () => {
        const zoomed = image.parentElement.classList.toggle('zoom');
        gallery.querySelector('[data-act="zoom"]').textContent = zoomed ? 'Fit' : 'Zoom';
      };
      image.onclick = zoom;
      pick(gallery,'zoom',zoom);
      pick(gallery,'back',()=>list());
      pick(gallery,'remove',() => {
        if (!confirm('Delete this saved photo from this device?')) return;
        task(async () => {
          await photoTx(s=>s.delete(row.id),true);
          if (active()) list('Photo deleted.');
        });
      });
    }
    function list(message='') {
      screen(`<button type="button" class="st-drop" id="photo-add">
        <strong>+ Add photo</strong><span class="st-mini">Choose an image, drop it here or paste a screenshot</span>
        </button><input type="file" accept="image/*" id="photo-file" hidden>
        ${q ? `<p class="st-mini">Showing photos for this question · ${esc(prompt.slice(0,110))}</p>` : ''}
        <div class="st-row"><input id="photo-search" type="search" class="flex-1" placeholder="Search photos" aria-label="Search photos">
        <select id="photo-kind" aria-label="Photo type">${opt('','All photos',filter)}${opt('Question','Questions',filter)}${opt('Mistake','Mistakes',filter)}</select></div>
        <div class="st-gallery"></div><p id="photo-empty" class="st-mini"></p>
        <p class="st-mini">Only on this browser. Photos are separate from Cloud Sync and library backups.</p>
        ${q ? '' : `<div class="st-row">${btn('Export photos','export')}${btn('Restore photos','restore')}</div>
          <input type="file" id="photo-restore" accept=".json,application/json" hidden>`}`);
      status(photos,message);
      const currentView = viewId;
      const drop = byId('photo-add');
      drop.onclick = ()=>byId('photo-file').click();
      byId('photo-file').onchange = e => { preview(e.target.files[0]); e.target.value=''; };
      drop.ondragover = e=>e.preventDefault();
      drop.ondrop = e=>{ e.preventDefault(); preview(e.dataTransfer.files[0]); };
      if (!q) {
        pick(gallery,'export',()=>task(exportPhotos));
        pick(gallery,'restore',()=>byId('photo-restore').click());
        byId('photo-restore').onchange = e => {
          const file = e.target.files[0];
          e.target.value = '';
          if (file) task(async()=>{
            const n = await restorePhotos(file);
            if (active()) list(`Restored ${n} new photo${n===1?'':'s'}. Existing photos kept.`);
          });
        };
      }
      const search = byId('photo-search');
      search.value = query;
      let rows = [];
      function draw() {
        releaseUrls();
        const results = rows.filter(row => (!filter || row.kind===filter) &&
          (row.caption+' '+row.prompt).toLowerCase().includes(query.trim().toLowerCase()));
        const grid = gallery.querySelector('.st-gallery');
        grid.replaceChildren();
        byId('photo-empty').textContent = results.length ? '' : rows.length ? 'No matching photos.' : 'No photos saved here yet.';
        for (const row of results) {
          const tile = document.createElement('button');
          tile.className = 'st-thumb';
          tile.innerHTML = `<img loading="lazy" alt="" src="${photoUrl(row.blob)}">
            <span class="st-mini">${row.kind} · ${new Date(row.createdAt).toLocaleDateString()}</span>
            <span>${esc(row.caption || row.prompt || row.kind)}</span>`;
          tile.onclick = ()=>detail(row);
          grid.append(tile);
        }
      }
      search.oninput = e=>{query=e.target.value;draw();};
      byId('photo-kind').onchange = e=>{filter=e.target.value;draw();};
      photoTx(s=>hash ? s.index('question').getAll(hash) : s.getAll()).then(items=>{
        if (!active() || viewId!==currentView) return;
        rows = items.sort((a,b)=>b.createdAt-a.createdAt);
        draw();
      }).catch(()=>{ if (active()) status(photos,'Photo storage unavailable. Check browser permissions.',true); });
    }
    photos.onpaste = e => {
      const file = [...e.clipboardData.files].find(f=>f.type.startsWith('image/'));
      if (file && byId('photo-add')) { e.preventDefault(); preview(file); }
    };
    gallery.inert = false;
    list();
  }
  byId('open-photos').onclick = ()=>openPhotos();
  byId('sr-photos').onclick = ()=>{
    stopStudyQuestionTimer();
    openPhotos(srDeck.questions[srIndex], srChecked[srIndex]==='INCORRECT' ? 'Mistake' : 'Question');
  };
  return {showQuestion};
})();
