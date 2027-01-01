const { sections, lessonCount, notionPages, otherPages, sectionGuides } = window.FullstackData;
const root = document.getElementById('root');
const progressKey = 'fullstack-course-progress-v1';
let completed;
try { completed = new Set(JSON.parse(localStorage.getItem(progressKey) || '[]')); } catch { completed = new Set(); }
let activeId = null;
let lessonSearch = '';
let topicFilter = 'all';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const coursePages = [...new Map(sections.flatMap(section => section.lessons).map(page => [page.id, page])).values()];
const knownPages = new Map(notionPages.map(page => [page.id.replace(/-/g, '').toLowerCase(), page]));
const localHref = url => { const match = url.match(/(?:app\.notion\.com\/p\/|notion\.so\/)[^\s)]*?([a-f0-9]{32})(?:\b|\?)/i); if (!match) return url; const id = match[1].toLowerCase(); const page = knownPages.get(id); if (!page) return '#lessons'; const included = coursePages.find(candidate => candidate.id.replace(/-/g, '') === id); if (included) return `#page/${id}`; const equivalent = coursePages.find(candidate => candidate.title === page.title); if (equivalent) return `#page/${equivalent.id.replace(/-/g, '')}`; const section = sections.find(candidate => candidate.lessons.some(lesson => lesson.reference === page.url)); return section ? `#section/${section.slug}` : '#lessons'; };
const inline = text => esc(text).replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g, (_, label, url) => { const href = localHref(url); return `<a href="${esc(href)}" ${href.startsWith('#') ? '' : 'target="_blank" rel="noopener noreferrer"'}>${label}</a>`; }).replace(/&lt;mention url=&quot;(https:\/\/[^&]+)&quot;&gt;([^&]*)&lt;\/mention&gt;/g, (_, url, label) => `<a href="${esc(localHref(url))}">${label}</a>`).replace(/`([^`]+)`/g, '<code>$1</code>');
const inlineFormatted = text => inline(text).replace(/&lt;(\/?)(b|strong|i|em|code)&gt;/gi, (_, closing, tag) => `<${closing ? '/' : ''}${({ b: 'strong', i: 'em' })[tag.toLowerCase()] || tag.toLowerCase()}>`);

function contentBlocks(text) {
  const blocks = [];
  let lines = [];
  let inFence = false;
  for (const line of text.split(/\r?\n/)) {
    if (!inFence && !line.trim()) {
      if (lines.length) blocks.push(lines.join('\n').trim());
      lines = [];
      continue;
    }
    lines.push(line);
    if (/^\s*```/.test(line)) inFence = !inFence;
  }
  if (lines.length) blocks.push(lines.join('\n').trim());
  return blocks.filter(Boolean);
}

function renderContent(source) {
  const text = source.replace(/<page url="([^"]+)"[^>]*>\s*([^<]+)\s*<\/page>/g, (_, url, title) => `\n[${title.trim()}](${url})\n`).replace(/<database[^>]*>[\s\S]*?<\/database>/g, '');
  const blocks = contentBlocks(text);
  return blocks.map(block => {
    if (/^```/.test(block)) { const code = block.replace(/^```[^\n]*\n?/, '').replace(/\n?```$/, ''); return `<pre class="source-code"><code>${esc(code)}</code></pre>`; }
    if (/^#{1,6} /.test(block)) { const [, hashes, title] = block.match(/^(#{1,6}) (.*)/); const level = Math.min(hashes.length + 1, 6); return `<h${level}>${inlineFormatted(title)}</h${level}>`; }
    if (/^\|/.test(block)) return `<pre class="source-table">${esc(block)}</pre>`;
    if (/^(?:\d+\. |- )/.test(block)) return `<div class="source-list">${block.split('\n').map(line => `<p>${inlineFormatted(line)}</p>`).join('')}</div>`;
    return `<p>${inlineFormatted(block).replace(/\n/g, '<br>')}</p>`;
  }).join('');
}

function editor(title) { return `<section id="editor" class="editor-shell"><div class="editor-heading"><div><span class="kicker">PRACTICE STUDIO</span><h2>${esc(title)}</h2></div><button class="run-button" data-run>Run JavaScript</button></div><div class="editor-grid"><div class="code-pane"><div class="window-bar"><i></i><i></i><i></i><span>practice.js</span></div><textarea data-code spellcheck="false" aria-label="JavaScript editor">console.log("Hello, fullstack!");</textarea></div><div class="output-pane"><div class="output-label">OUTPUT</div><pre data-output>Run code to see output.</pre></div></div><p class="editor-note">Run JavaScript experiments locally in this browser.</p></section>`; }
function shell(content) { root.innerHTML = `<header class="site-header"><a class="brand" href="#home"><span class="brand-mark">FS</span><span>Fullstack<br><em>Studio</em></span></a><nav class="main-nav open"><a href="#home">Overview</a><a href="#lessons">All lessons</a><details><summary>Sections</summary><div class="section-menu">${sections.map(s => `<a href="#section/${s.slug}">${esc(s.name)}</a>`).join('')}</div></details></nav><div class="header-progress"><span>Progress</span><strong>${completed.size}/${lessonCount}</strong></div></header>${content}<footer class="site-footer"><strong>Fullstack Studio</strong><span>Learn, practice, and track your progress</span></footer>`; bind(); }
function home() { return `<main class="home-page"><section class="hero-grid"><div><span class="kicker">FULLSTACK DEVELOPMENT COURSE</span><h1>Learn the web.<br><em>Build the skills.</em></h1><p class="hero-copy">${lessonCount} focused lessons and labs are built into this site. Read the explanation, try the example, complete the exercise, and check your work.</p><div class="hero-actions"><a class="primary-button" href="#section/web-introduction">Start learning →</a><a class="text-link" href="#lessons">Browse all lessons</a><button type="button" class="text-link practice-link" data-scroll-editor>Open practice studio</button></div></div><div class="hero-card"><span class="card-label">YOUR PROGRESS</span><strong>${Math.round(completed.size / lessonCount * 100)}%</strong><span>course complete</span><div class="progress-track"><i style="width:${Math.round(completed.size / lessonCount * 100)}%"></i></div><small>${completed.size} lessons done</small></div></section><section class="section-home"><div class="section-title"><div><span class="kicker">THE CURRICULUM</span><h2>Explore a section.</h2></div><p>Every section contains complete lessons and practice.</p></div><div class="section-grid">${sections.map(s => `<a class="section-tile ${s.color}" href="#section/${s.slug}"><span class="tile-number">${s.number}</span><h3>${esc(s.name)}</h3><p>${s.lessons.length} lessons</p><span class="tile-arrow">↗</span></a>`).join('')}</div></section>${editor('JavaScript playground')}</main>`; }
function readingPage(page) { return `<article class="lesson-content full-lesson"><span class="kicker">COURSE LESSON</span><h2>${esc(page.title)}</h2><button type="button" class="practice-link lesson-practice-jump" data-scroll-editor>Open practice studio ↓</button><div class="notion-body">${renderContent(page.content)}</div><div class="lesson-actions"><button class="${completed.has(page.id) ? 'done-button' : 'primary-button'}" data-complete="${page.id}">${completed.has(page.id) ? '✓ Done — undo' : 'Mark lesson done'}</button></div>${editor('JavaScript practice studio')}</article>`; }
function sectionPage(section) { const page = section.lessons.find(p => p.id === activeId) || section.lessons[0]; const count = section.lessons.filter(p => completed.has(p.id)).length; return `<main class="section-page"><div class="section-hero"><div><a class="back-link" href="#home">← All sections</a><span class="section-pill ${section.color}">${section.number} / ${esc(section.name)}</span><h1>${esc(section.name)}</h1><p>Read each lesson, work through its examples, and complete the practice checks.</p></div><div class="section-score"><strong>${count}/${section.lessons.length}</strong><span>lessons done</span><div class="progress-track"><i style="width:${section.lessons.length ? count / section.lessons.length * 100 : 0}%"></i></div></div></div><div class="lesson-layout"><aside class="lesson-sidebar"><span class="kicker">LESSONS</span>${section.lessons.map((p, i) => `<button class="lesson-item ${p.id === page?.id ? 'active' : ''}" data-page="${p.id}"><span>${String(i + 1).padStart(2, '0')}</span><strong>${esc(p.title)}</strong><b>${completed.has(p.id) ? '✓' : ''}</b></button>`).join('')}</aside>${page ? readingPage(page) : '<p>No lessons in this section yet.</p>'}</div></main>`; }
function libraryPage() { const page = coursePages.find(p => p.id === activeId) || coursePages[0]; const visible = coursePages.filter(p => (topicFilter === 'all' || sections.find(s => s.slug === topicFilter)?.lessons.some(l => l.id === p.id)) && (p.title + ' ' + p.content).toLowerCase().includes(lessonSearch)); return `<main class="home-page notion-library"><div class="section-title"><div><span class="kicker">FULL COURSE</span><h2>All lessons</h2></div><p>${coursePages.length} complete lessons and labs. Pick a topic or search the course.</p></div><div class="course-filters"><label>Search lessons<input class="library-search" type="search" placeholder="Try forms, SQL or React" data-search value="${esc(lessonSearch)}"></label><label>Topic<select data-topic-filter><option value="all">All topics</option>${sections.map(s => `<option value="${s.slug}" ${topicFilter === s.slug ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label><span class="result-count">${visible.length} results</span></div><div class="lesson-layout"><aside class="lesson-sidebar library-sidebar"><span class="kicker">LESSONS</span>${visible.length ? visible.map(p => { const topic = sections.find(s => s.lessons.some(l => l.id === p.id)); return `<button class="lesson-item ${p.id === page?.id ? 'active' : ''}" data-page="${p.id}"><strong>${esc(p.title)}</strong><small>${esc(topic?.name || '')}${completed.has(p.id) ? ' · Done' : ''}</small></button>`; }).join('') : '<p>No matching lessons.</p>'}</aside>${page ? readingPage(page) : '<article class="lesson-content"><h2>Select a lesson</h2></article>'}</div></main>`; }
function bind() { document.querySelectorAll('[data-page]').forEach(button => button.addEventListener('click', () => { activeId = button.dataset.page; render(); })); document.querySelectorAll('[data-complete]').forEach(button => button.addEventListener('click', () => { const id = button.dataset.complete; completed.has(id) ? completed.delete(id) : completed.add(id); localStorage.setItem(progressKey, JSON.stringify([...completed])); render(); })); document.querySelectorAll('[data-run]').forEach(button => button.addEventListener('click', () => { const pane = button.closest('.editor-shell'); const logs = []; try { new Function('console', pane.querySelector('[data-code]').value)({ log: (...args) => logs.push(args.map(String).join(' ')) }); pane.querySelector('[data-output]').textContent = logs.join('\n') || 'Code ran successfully.'; } catch (error) { pane.querySelector('[data-output]').textContent = `Error: ${error.message}`; } })); const search = document.querySelector('[data-search]'); if (search) search.addEventListener('input', () => { lessonSearch = search.value.toLowerCase(); const start = search.selectionStart; render(); const replacement = document.querySelector('[data-search]'); replacement.focus(); replacement.setSelectionRange(start, start); }); const filter = document.querySelector('[data-topic-filter]'); if (filter) filter.addEventListener('change', () => { topicFilter = filter.value; render(); }); }
function setupMobileNav() {
  const header = document.querySelector('.site-header');
  const nav = header.querySelector('.main-nav');
  nav.classList.remove('open');
  nav.id = 'primary-navigation';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'menu-button';
  button.textContent = 'Menu';
  button.setAttribute('aria-controls', nav.id);
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-label', 'Open navigation');
  button.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    button.textContent = open ? 'Close' : 'Menu';
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) {
      nav.classList.remove('open');
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', 'Open navigation');
      button.textContent = 'Menu';
    }
  });
  header.append(button);
}
function renderSectionGuide(section) {
  const guide = sectionGuides[section.slug];
  if (!guide) return;
  const markup = `<section class="theory-guide" aria-labelledby="theory-title">
    <div class="guide-copy"><span class="kicker">START HERE</span><h2 id="theory-title">How ${esc(section.name)} works</h2><p>${esc(guide.theory)}</p>
      <h3>Key ideas</h3><ul>${guide.ideas.map(idea => `<li>${esc(idea)}</li>`).join('')}</ul></div>
    <figure class="guide-figure"><figcaption><strong>Concept map</strong><span>${esc(guide.caption)}</span></figcaption>
      <ol class="concept-flow">${guide.flow.map(([label, detail]) => `<li><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`).join('')}</ol></figure>
  </section>`;
  document.querySelector('.section-hero').insertAdjacentHTML('afterend', markup);
}
function setupMobileLessonPicker(section) {
  const layout = document.querySelector('.section-page .lesson-layout');
  if (!layout || !section.lessons.length) return;
  const picker = document.createElement('div');
  picker.className = 'mobile-lesson-picker';
  const label = document.createElement('label');
  label.htmlFor = 'section-lesson-select';
  label.textContent = 'Choose a lesson';
  const select = document.createElement('select');
  select.id = 'section-lesson-select';
  section.lessons.forEach((lesson, index) => {
    const option = document.createElement('option');
    option.value = lesson.id;
    option.textContent = `${String(index + 1).padStart(2, '0')} · ${lesson.title}${completed.has(lesson.id) ? ' ✓' : ''}`;
    option.selected = lesson.id === (activeId || section.lessons[0].id);
    select.append(option);
  });
  select.addEventListener('change', () => {
    activeId = select.value;
    render();
    document.querySelector('.section-page .lesson-content')?.scrollIntoView({ block: 'start' });
  });
  picker.append(label, select);
  layout.prepend(picker);
}
function setupPracticeJump() {
  document.querySelectorAll('[data-scroll-editor]').forEach(button => button.addEventListener('click', () => {
    document.querySelector('.editor-shell')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}
function render() { const path = location.hash.replace(/^#\/?/, '') || 'home'; const section = path.startsWith('section/') ? sections.find(s => s.slug === path.split('/')[1]) : null; if (path.startsWith('page/')) activeId = coursePages.find(p => p.id.replace(/-/g, '') === path.split('/')[1])?.id || null; shell(path === 'lessons' || path.startsWith('page/') ? libraryPage() : section ? sectionPage(section) : home()); if (section) { renderSectionGuide(section); setupMobileLessonPicker(section); } setupMobileNav(); setupPracticeJump(); }
window.addEventListener('hashchange', () => { activeId = null; render(); }); render();
