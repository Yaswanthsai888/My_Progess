/* No backend or account: lessons live in Git; personal drafts live in this browser. */
(() => {
  'use strict';
  const { modules, lessons, resources } = window.COURSE;
  const KEY = 'fieldnotes-progress-v1';
  const blank = () => ({ version: 1, updatedAt: null, completed: [], notes: {}, journal: '' });
  let state = blank();
  let storageAvailable = true;
  let toastTimer;
  const $ = (selector) => document.querySelector(selector);
  const esc = (value) => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const moduleFor = (id) => modules.find(m => m.id === id);
  const done = (id) => state.completed.includes(id);
  const count = () => lessons.filter(l => done(l.id)).length;
  const percentage = () => Math.round(count() / lessons.length * 100);

  function validate(value) {
    if (!value || value.version !== 1 || !Array.isArray(value.completed) || value.completed.some(id => typeof id !== 'string' || !lessons.some(l => l.id === id)) || !value.notes || Array.isArray(value.notes) || typeof value.notes !== 'object' || Object.entries(value.notes).some(([id, note]) => !lessons.some(l => l.id === id) || typeof note !== 'string') || typeof value.journal !== 'string' || !(value.updatedAt === null || (typeof value.updatedAt === 'string' && Number.isFinite(Date.parse(value.updatedAt))))) {
      throw new Error('This is not a valid Fieldnotes progress file for the current lessons.');
    }
    return { version: 1, updatedAt: value.updatedAt, completed: [...new Set(value.completed)], notes: { ...value.notes }, journal: value.journal };
  }

  function toast(message) {
    $('#toast').textContent = message;
    $('#toast').classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 4500);
  }

  function persist() {
    state.updatedAt = new Date().toISOString();
    try { localStorage.setItem(KEY, JSON.stringify(state)); storageAvailable = true; }
    catch { storageAvailable = false; toast('Browser storage is unavailable. Export your progress before closing this page.'); }
  }

  const heading = (eyebrow, title, description, badge = '') => `<div class="page-heading"><div><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1><p>${esc(description)}</p></div>${badge ? `<span class="pill">${esc(badge)}</span>` : ''}</div>`;
  const progressBar = () => `<div class="progress-track" role="progressbar" aria-label="Published lessons completed" aria-valuenow="${percentage()}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="width:${percentage()}%"></div></div>`;
  const lessonLink = (l) => `<a class="lesson-link" href="#lesson/${l.id}"><span class="icon" aria-hidden="true">${done(l.id) ? '✓' : moduleFor(l.module).icon}</span><div><h3>${esc(l.title)}</h3><p>${esc(moduleFor(l.module).title)} · ${l.duration} · ${done(l.id) ? 'Completed' : 'Ready to study'}</p></div><span class="arrow" aria-hidden="true">↗</span></a>`;

  function moduleCard(m, detailed = false) {
    const ready = lessons.filter(l => l.module === m.id);
    return `<article class="card"><div class="card-top"><span class="icon" aria-hidden="true">${esc(m.icon)}</span><span class="area">${esc(m.area)}</span><span class="module-number">${m.n}</span></div><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p>${detailed ? `<ul class="topics">${m.topics.map(t => `<li>${esc(t)}</li>`).join('')}</ul><div class="prerequisite"><strong>Before this:</strong> ${esc(m.prerequisite)}</div>` : ''}<div class="card-bottom"><span>${detailed ? m.hours + ' practice hours*' : ready.length ? ready.length + ' published lesson' : 'Lessons to come'}</span>${ready.length ? `<a href="#lesson/${ready[0].id}" class="text-link available">${ready.every(l => done(l.id)) ? 'Revisit' : 'Open lesson'} ↗</a>` : '<span class="planned">Planned</span>'}</div></article>`;
  }

  function overview() {
    const next = lessons.find(l => !done(l.id)) || lessons[0];
    return heading('Your long-term learning workspace', 'Build understanding. Own the outcome.', 'A living record of your path through DSA, system design, and AI engineering. No deadline. A clear next step.', 'FOUNDATIONS FIRST') +
      `<section class="hero"><div><div class="eyebrow">${count() === lessons.length ? 'REVISIT YOUR FOUNDATIONS' : 'YOUR NEXT STEP'}</div><h2>${esc(next.title)}</h2><p>${esc(next.objective)}</p><a class="btn primary" href="#lesson/${next.id}">${done(next.id) ? 'Revisit lesson' : 'Start learning'} <span aria-hidden="true">→</span></a></div><div class="hero-art" aria-hidden="true"><div class="orbit"><span>{ learn }</span></div></div></section>
      <div class="stats"><div class="stat"><div class="stat-label">THE BIG PICTURE</div><div class="stat-value">${modules.length}<span>learning areas</span></div></div><div class="stat"><div class="stat-label">READY TO EXPLORE</div><div class="stat-value">${lessons.length}<span>published lessons</span></div></div><div class="stat"><div class="stat-label">YOUR PRACTICE</div><div class="stat-value">${count()}<span>lessons completed</span></div></div></div>
      <div class="section-heading"><div><h2>Your starting points</h2><p>Two connected threads. One stronger foundation.</p></div><a class="text-link" href="#roadmap">Full roadmap ↗</a></div><div class="grid">${['dsa', 'design', 'ai'].map(id => moduleCard(moduleFor(id))).join('')}</div>
      <div class="two-col"><section class="panel"><div class="eyebrow">HOW WE LEARN</div><h2>Go beyond a working answer.</h2><p>For each concept, work through the mechanism, a small implementation, the trade-offs, and the failure cases.</p><div class="steps"><span>Understand</span> → <span>Attempt</span> → <span>Explain</span> → <span>Review</span></div></section><section class="panel"><div class="eyebrow">PUBLISHED LESSON PROGRESS</div><h2>${count()} of ${lessons.length} complete</h2>${progressBar()}<p>This measures published lessons, not mastery of the full roadmap. The curriculum grows with our sessions.</p><a class="text-link" href="#journal">Save your learning record ↗</a></section></div>`;
  }

  function roadmap() {
    return heading('See the whole field', 'Your learning roadmap', 'Start with DSA and system design. Bring in supporting foundations when they explain how the system actually works.', '12 CONNECTED AREAS') +
      `<div class="panel"><div class="eyebrow">SEQUENCE OF EMPHASIS</div><div class="steps"><span>Python + DSA</span> → <span>System design + web + data</span> → <span>Linux + networking</span> → <span>DevOps + reliability</span> → <span>Math + ML + AI</span> → <span>Integrated product</span></div><p style="margin:15px 0 0">DSA and product thinking continue throughout. This is a route through the map, not a requirement to finish one area before touching another.</p></div><div class="toolbar"><input class="search" id="roadmap-search" aria-label="Search topics" placeholder="Search topics: vectors, queues, Docker…"><select id="area-filter" aria-label="Filter learning area"><option value="all">All areas</option>${['Foundations', 'Engineering', 'Operations', 'AI'].map(a => `<option>${a}</option>`).join('')}</select></div><div class="grid" id="module-grid">${modules.map(m => moduleCard(m, true)).join('')}</div><div class="notice">* Rough practice budgets, not deadlines. They overlap and will change after exercises and review. Only lessons explicitly marked as published are currently written.</div>`;
  }

  function lessonIndex() {
    return heading('Understand · attempt · explain', 'Lessons & practice', 'Read the explanation, try the exercises, then explain your decisions in your own words.', '2 FOUNDATION LESSONS') + `<div class="lesson-list">${lessons.map(lessonLink).join('')}</div><div class="notice">New lessons will be authored and committed as we learn. Completing a lesson means you worked through it; deeper understanding is assessed through exercises and mentor review.</div>`;
  }

  function lessonPage(l) {
    return `<a href="#lessons" class="text-link">← All lessons</a><div style="margin-top:22px">${heading(moduleFor(l.module).title, l.title, l.subtitle, l.duration)}</div><div class="lesson-layout"><article class="article"><div class="notice"><strong>By the end:</strong> ${esc(l.objective)}</div>${l.sections.map(s => `<section><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p>${s.code ? `<pre><code>${esc(s.code)}</code></pre>` : ''}</section>`).join('')}<h2>Try it yourself</h2><p>Make a first attempt before asking AI for a solution. Record your reasoning, not just the final code.</p><ol>${l.exercises.map(e => `<li>${esc(e)}</li>`).join('')}</ol><h2>Check your understanding</h2>${l.checks.map((q, i) => `<fieldset class="quiz"><legend>${esc(q.question)}</legend>${q.options.map((o, j) => `<label><input type="radio" name="quiz-${i}" value="${j}"> ${esc(o)}</label>`).join('')}<button class="btn small" data-check="${i}">Check answer</button><div id="feedback-${i}" class="feedback" role="status"></div></fieldset>`).join('')}<h2>Explain it back</h2><p>${esc(l.explain)}</p><label class="note-label" for="lesson-notes">Your explanation, attempts, and open questions</label><textarea id="lesson-notes" placeholder="My understanding…&#10;&#10;My attempt…&#10;&#10;What I still need to clarify…">${esc(state.notes[l.id] || '')}</textarea><div id="note-status" class="save-status">${storageAvailable ? 'Notes save automatically in this browser. Export to keep a Git snapshot.' : 'Storage unavailable. Export before closing.'}</div></article><aside class="lesson-aside"><section class="panel"><div class="eyebrow">YOUR CHECKPOINT</div><h3>Can you explain it?</h3><p>Attempt the exercises and explain the mechanism, costs, and limitations.</p><label class="check-label"><input type="checkbox" id="lesson-complete" ${done(l.id) ? 'checked' : ''}><span>I worked through this lesson and recorded my understanding.</span></label><p>Self-reported progress. Bring your explanation to our next mentoring session for review.</p></section><section class="panel"><div class="eyebrow">BUILD THE RECORD</div><h3>Keep your reasoning.</h3><p>Notes stay on this device until you export them. A Git commit makes a durable, reviewable snapshot.</p><button class="btn small" data-export>Export progress ↓</button></section></aside></div>`;
  }

  function journal() {
    return heading('A record of how you think', 'Your study journal', 'Capture the concepts you can explain, the mistakes you made, and the questions we should revisit.') +
      `<div class="two-col" style="margin-top:0"><section class="panel"><label class="note-label" for="journal-notes">Session notes & reflections</label><textarea id="journal-notes" style="min-height:280px" placeholder="Date / topic&#10;What I understood&#10;What I built or attempted&#10;Mistakes and corrections&#10;Questions for the next session">${esc(state.journal)}</textarea><div id="note-status" class="save-status">Saved automatically in this browser.</div></section><section class="panel"><div class="eyebrow">MAKE IT DURABLE</div><h2>Browser → Git → published site</h2><p>1. Export your progress as <code>progress.json</code>.</p><p>2. Replace the repository’s <code>progress.json</code> with the downloaded file.</p><p>3. Commit and push. GitHub Pages publishes the snapshot.</p><div class="actions"><button class="btn primary" data-export>Export progress ↓</button><label class="btn file-label">Import snapshot ↑<input id="import-progress" type="file" accept="application/json,.json"></label></div><div class="notice">Exported notes become public if committed to a public repository. Use sanitized examples from work. Local changes do not sync automatically between devices.</div><p>Existing browser progress takes priority over the published snapshot. Import a snapshot to replace this browser’s record.</p><div class="snapshot-date">Last edited: ${state.updatedAt ? esc(new Date(state.updatedAt).toLocaleString()) : 'No edits yet'}</div></section></div><div class="section-heading"><h2>Notes by lesson</h2></div>${lessons.filter(l => state.notes[l.id]).map(l => `<section class="panel journal-entry"><h3><a href="#lesson/${l.id}">${esc(l.title)}</a></h3><pre>${esc(state.notes[l.id])}</pre></section>`).join('') || '<div class="panel muted">Your lesson notes will appear here once you start writing.</div>'}`;
  }

  function resourcePage() {
    return heading('Read with a question in mind', 'Your resource shelf', 'A small collection of primary documentation and free texts. Use these alongside lessons rather than trying to finish everything.') + `<div class="grid">${resources.map(r => `<a class="card resource" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer"><span class="area">${esc(r.area)} ↗</span><h3>${esc(r.title)}</h3><p>${esc(r.description)}</p></a>`).join('')}</div>`;
  }

  function exportProgress() {
    const blob = new Blob([JSON.stringify(state, null, 2) + '\n'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'progress.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Snapshot exported. Replace progress.json in your repository, then commit and push.');
  }

  function bind(route, lesson) {
    document.querySelectorAll('[data-export]').forEach(b => b.addEventListener('click', exportProgress));
    if (route === 'roadmap') {
      const filter = () => {
        const query = $('#roadmap-search').value.toLowerCase().trim();
        const area = $('#area-filter').value;
        const matching = modules.filter(m => (area === 'all' || m.area === area) && `${m.title} ${m.description} ${m.topics.join(' ')}`.toLowerCase().includes(query));
        $('#module-grid').innerHTML = matching.map(m => moduleCard(m, true)).join('') || '<div class="empty">No matching topics. Try another search or area.</div>';
      };
      $('#roadmap-search').addEventListener('input', filter);
      $('#area-filter').addEventListener('change', filter);
    }
    if (lesson) {
      $('#lesson-complete').addEventListener('change', e => {
        state.completed = state.completed.filter(id => id !== lesson.id);
        if (e.target.checked) state.completed.push(lesson.id);
        persist(); toast(e.target.checked ? 'Checkpoint recorded. Bring your explanation for review.' : 'Lesson marked as in progress.');
      });
      $('#lesson-notes').addEventListener('input', e => { state.notes[lesson.id] = e.target.value; persist(); $('#note-status').textContent = storageAvailable ? 'Saved in this browser. Export to commit your notes.' : 'Not saved to storage. Export before closing.'; });
      document.querySelectorAll('[data-check]').forEach(button => button.addEventListener('click', () => {
        const i = Number(button.dataset.check);
        const answer = document.querySelector(`input[name="quiz-${i}"]:checked`);
        const feedback = $(`#feedback-${i}`);
        if (!answer) { feedback.textContent = 'Choose an answer first.'; return; }
        const correct = Number(answer.value) === lesson.checks[i].answer;
        feedback.className = `feedback ${correct ? 'correct' : 'incorrect'}`;
        feedback.textContent = `${correct ? 'Correct. ' : 'Revisit this. '}${lesson.checks[i].explanation}`;
      }));
    }
    if (route === 'journal') {
      $('#journal-notes').addEventListener('input', e => { state.journal = e.target.value; persist(); $('#note-status').textContent = storageAvailable ? 'Saved in this browser. Export to commit your journal.' : 'Not saved to storage. Export before closing.'; });
      $('#import-progress').addEventListener('change', async e => {
        const file = e.target.files[0];
        if (!file) return;
        try {
          if (file.size > 2_000_000) throw new Error('Choose a progress file smaller than 2 MB.');
          const imported = validate(JSON.parse(await file.text()));
          if (!window.confirm('Replace the notes and progress in this browser with this snapshot? Export first if you need a backup.')) { e.target.value = ''; return; }
          state = imported; persist(); render(); toast('Snapshot imported into this browser.');
        } catch (err) { toast(err.message); e.target.value = ''; }
      });
    }
  }

  function render() {
    const hash = location.hash.slice(1) || 'overview';
    const [route, id] = hash.split('/');
    const lesson = route === 'lesson' && lessons.find(l => l.id === id);
    const pages = { overview, roadmap, lessons: lessonIndex, journal, resources: resourcePage };
    const labels = { overview: 'Overview', roadmap: 'Learning roadmap', lessons: 'Lessons & practice', journal: 'Study journal', resources: 'Resource shelf' };
    $('#content').innerHTML = lesson ? lessonPage(lesson) : pages[route] ? pages[route]() : heading('Page not found', 'Let’s get back to the map.', 'This lesson or page is not published yet.') + '<a class="btn primary" href="#overview">Back to overview</a>';
    const active = lesson ? 'lessons' : route;
    $('#breadcrumb').textContent = (labels[active] || 'Page not found').toUpperCase();
    document.title = `${lesson ? lesson.title : labels[route] || 'Page not found'} — Fieldnotes`;
    document.querySelectorAll('[data-nav]').forEach(a => {
      a.classList.toggle('active', a.dataset.nav === active);
      if (a.dataset.nav === active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    bind(route, lesson);
  }

  async function start() {
    let local = null;
    try { const stored = localStorage.getItem(KEY); if (stored) local = validate(JSON.parse(stored)); }
    catch { toast('Saved browser data could not be read. Export any new notes to keep a backup.'); }
    if (local) state = local;
    else {
      try {
        const response = await fetch('progress.json', { cache: 'no-cache' });
        if (!response.ok) throw new Error('Snapshot unavailable');
        state = validate(await response.json());
      } catch { toast('Published snapshot unavailable. Starting with a blank record; use a local web server for preview.'); }
    }
    render();
    window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); $('#content').focus({ preventScroll: true }); });
  }
  start();
})();
