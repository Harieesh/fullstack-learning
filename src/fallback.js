const { sections, lessonCount, notionPages, otherPages, sectionGuides, sectionVideos } = window.FullstackData;
const root = document.getElementById('root');
const progressKey = 'fullstack-course-progress-v1';
let completed;
try { completed = new Set(JSON.parse(localStorage.getItem(progressKey) || '[]')); } catch { completed = new Set(); }
// Account state. Guests keep progress in this browser; signed-in users sync to Supabase.
let authUser = null;
let authOpen = false;
let authMode = 'signin';
let authMessage = null;
let authBusy = false;
let syncStatus = '';
let authEmail = '';
const storageKey = () => authUser ? `${progressKey}:${authUser.id}` : progressKey;
const readStored = key => { try { return new Set(JSON.parse(localStorage.getItem(key) || '[]')); } catch { return new Set(); } };
function saveProgress() { localStorage.setItem(storageKey(), JSON.stringify([...completed])); }
function toggleLesson(id) {
  const done = !completed.has(id);
  done ? completed.add(id) : completed.delete(id);
  saveProgress();
  if (authUser && window.FullstackAuth) {
    syncStatus = 'Saving…';
    window.FullstackAuth.setLesson(id, done)
      .then(() => { syncStatus = 'Saved'; })
      .catch(() => { syncStatus = 'Not saved — check connection'; })
      .finally(() => render());
  }
  render();
}
async function handleAuthChange(user) {
  authUser = user;
  if (!user) { completed = readStored(progressKey); syncStatus = ''; render(); return; }
  authOpen = false;
  completed = readStored(storageKey());
  syncStatus = 'Syncing…';
  render();
  try {
    const guest = readStored(progressKey);
    const remote = new Set(await window.FullstackAuth.loadProgress());
    const missing = [...new Set([...guest, ...completed])].filter(id => !remote.has(id));
    await window.FullstackAuth.addLessons(missing);
    completed = new Set([...remote, ...missing]);
    saveProgress();
    localStorage.removeItem(progressKey);
    syncStatus = 'Synced';
  } catch {
    syncStatus = 'Could not reach the server — showing progress saved on this device';
  }
  render();
}
function connectAuth() {
  if (!window.FullstackAuth || connectAuth.done) return;
  connectAuth.done = true;
  window.FullstackAuth.onChange(handleAuthChange);
  if (window.FullstackAuth.user) handleAuthChange(window.FullstackAuth.user);
  else render();
}
window.addEventListener?.('fullstack-auth-ready', connectAuth);
function authDialog() {
  if (!authOpen) return '';
  const titles = { signin: 'Sign in', signup: 'Create an account', reset: 'Reset your password' };
  const submit = { signin: 'Sign in', signup: 'Create account', reset: 'Send reset link' };
  const password = authMode === 'reset' ? '' : `<label>Password<input data-auth-password type="password" name="password" minlength="6" autocomplete="${authMode === 'signup' ? 'new-password' : 'current-password'}" required></label>`;
  const links = authMode === 'signin'
    ? '<button type="button" class="auth-link" data-auth-mode="signup">Create an account</button><button type="button" class="auth-link auth-link-muted" data-auth-mode="reset">Forgot password?</button>'
    : '<button type="button" class="auth-link" data-auth-mode="signin">← Back to sign in</button>';
  const message = authMessage ? `<p class="auth-message ${authMessage.error ? 'error' : ''}" role="status">${esc(authMessage.text)}</p>` : '';
  return `<div class="auth-backdrop" data-auth-close></div><section class="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-title"><button type="button" class="auth-close" data-auth-close aria-label="Close">×</button><span class="kicker">YOUR ACCOUNT</span><h2 id="auth-title">${titles[authMode]}</h2><p>Sign in to save your progress and continue on any device.</p><form data-auth-form><label>Email<input data-auth-email type="email" name="email" autocomplete="email" placeholder="you@example.com" value="${esc(authEmail)}" required></label>${password}${message}<button type="submit" class="primary-button auth-submit" ${authBusy ? 'disabled' : ''}>${authBusy ? 'Please wait…' : submit[authMode]}</button></form><div class="auth-links">${links}</div></section>`;
}
function accountControl() {
  if (!window.FullstackAuth) return '';
  if (!authUser) return '<button type="button" class="account-button" data-auth-open>Sign in</button>';
  const email = authUser.email || '';
  const initial = (email.trim()[0] || 'A').toUpperCase();
  const handle = email.split('@')[0] || 'Account';
  return `<details class="account-menu"><summary class="account-button account-avatar" aria-label="${esc(email || 'Account')}" title="${esc(email || 'Account')}">${esc(initial)}</summary><div class="account-panel"><div class="account-card-head"><span class="account-avatar account-avatar-lg" aria-hidden="true">${esc(initial)}</span><div class="account-meta"><strong class="account-name">${esc(handle)}</strong><small class="account-email">${esc(email)}</small></div></div>${syncStatus ? `<div class="sync-badge"><span class="sync-dot" aria-hidden="true"></span>${esc(syncStatus)}</div>` : ''}<div class="account-divider"></div><button type="button" class="account-signout" data-auth-signout>Sign out</button></div></details>`;
}
function bindAuth() {
  document.querySelectorAll('[data-auth-open]').forEach(button => button.addEventListener('click', () => { authOpen = true; authMode = 'signin'; authMessage = null; render(); document.querySelector('[data-auth-email]')?.focus(); }));
  document.querySelectorAll('[data-auth-close]').forEach(button => button.addEventListener('click', () => { authOpen = false; render(); }));
  document.querySelectorAll('[data-auth-mode]').forEach(button => button.addEventListener('click', () => { authMode = button.dataset.authMode; authMessage = null; render(); document.querySelector('[data-auth-email]')?.focus(); }));
  document.querySelector('[data-auth-signout]')?.addEventListener('click', () => window.FullstackAuth.signOut());
  document.querySelector('[data-auth-form]')?.addEventListener('submit', async event => {
    event.preventDefault();
    const email = document.querySelector('[data-auth-email]').value.trim();
    const password = document.querySelector('[data-auth-password]')?.value || '';
    authBusy = true; authMessage = null; authEmail = email; render();
    const auth = window.FullstackAuth;
    const result = authMode === 'signup' ? await auth.signUp(email, password) : authMode === 'reset' ? await auth.resetPassword(email) : await auth.signIn(email, password);
    authBusy = false;
    if (result.error) authMessage = { error: true, text: result.error };
    else if (result.message) { authMessage = { text: result.message }; if (authMode === 'signup') authMode = 'signin'; }
    render();
  });
}

let activeId = null;
let lessonSearch = '';
let topicFilter = 'all';
let selectedPracticeLanguage = 'javascript';
const chatHistoryKey = 'fullstack-chat-session-v1';
let chatHistory = [];
try {
  const saved = JSON.parse(sessionStorage.getItem(chatHistoryKey) || '[]');
  if (Array.isArray(saved)) chatHistory = saved.filter(item => typeof item?.question === 'string' && item.question.length <= 500).slice(-40);
} catch { chatHistory = []; }
let chatContextId = chatHistory.at(-1)?.contextId || null;
let chatOpen = location.hash.replace(/^#\/?/, '') === 'chat';
const chatMessages = chatHistory.flatMap(item => [
  { role: 'user', text: item.question },
  { role: 'assistant', ...window.FullstackChat.answerQuestion(item.question, sections, item.contextId) }
]);
let activePracticeExamples = [];
const practiceDrafts = new Map();
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const coursePages = [...new Map(sections.flatMap(section => section.lessons).map(page => [page.id, page])).values()];
const coursePageIds = new Set(coursePages.map(page => page.id));
for (const id of completed) if (!coursePageIds.has(id)) completed.delete(id);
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

function editor(title, examples, sourceId = 'practice') {
  if (!examples.length) return '';
  activePracticeExamples = examples;
  const first = examples[0];
  const info = window.FullstackPractice.languageInfo(first.language);
  const chooser = examples.length > 1
    ? `<label class="example-picker">Lesson example<select data-example-select aria-label="Choose code example">${examples.map((example, index) => `<option value="${index}">${esc(example.label)}</option>`).join('')}</select></label>`
    : `<span class="example-language">${esc(info.label)}</span>`;
  const code = practiceDrafts.get(`${sourceId}:0`) ?? first.code;
  return `<section id="editor" class="editor-shell" data-practice-source="${esc(sourceId)}" data-example-index="0"><div class="editor-heading"><div><span class="kicker">PRACTICE STUDIO</span><h2>${esc(title)}</h2></div><button class="run-button" data-run>${esc(info.action)}</button></div>${chooser}<div class="editor-grid"><div class="code-pane"><div class="window-bar"><i></i><i></i><i></i><span data-file-name>${esc(info.file)}</span></div><textarea data-code spellcheck="false" aria-label="${esc(info.label)} code editor">${esc(code)}</textarea></div><div class="output-pane"><div class="output-label">OUTPUT / PREVIEW</div><div data-output class="practice-output">Choose an example, edit it, then run or preview it.</div></div></div><div class="online-runner" data-online-runner hidden></div><p class="editor-note">Lesson examples may be fragments. Complete missing setup in the editor when needed.</p></section>`;
}
function shell(content) { root.innerHTML = `<header class="site-header"><a class="brand" href="#home"><span class="brand-mark">FS</span><span>Fullstack<br><em>Studio</em></span></a><nav class="main-nav open"><a href="#home">Overview</a><a href="#practice">Practice studio</a><a href="#lessons">All lessons</a><details><summary>Sections</summary><div class="section-menu">${sections.map(s => `<a href="#section/${s.slug}">${esc(s.name)}</a>`).join('')}</div></details></nav><div class="header-progress"><span>Progress</span><strong>${completed.size}/${lessonCount}</strong></div>${accountControl()}</header>${content}${chatWidget()}${authDialog()}<footer class="site-footer"><strong>Fullstack Studio</strong><span>Learn, practice, and track your progress</span></footer>`; bind(); bindPractice(); bindChat(); bindAuth(); }
function home() { return `<main class="home-page"><section class="hero-grid"><div><span class="kicker">FULLSTACK DEVELOPMENT COURSE</span><h1>Learn the web.<br><em>Build the skills.</em></h1><p class="hero-copy">${lessonCount} focused lessons and labs are built into this site. Read the explanation, try the example, complete the exercise, and check your work.</p><div class="hero-actions"><a class="primary-button" href="#section/html">Start learning →</a><a class="text-link" href="#lessons">Browse all lessons</a><a class="text-link" href="#practice">Open practice studio</a><button type="button" class="text-link" data-chat-open>Ask the chatbot</button></div></div><div class="hero-card"><span class="card-label">YOUR PROGRESS</span><strong>${Math.round(completed.size / lessonCount * 100)}%</strong><span>course complete</span><div class="progress-track"><i style="width:${Math.round(completed.size / lessonCount * 100)}%"></i></div><small>${completed.size} lessons done</small></div></section><section class="section-home"><div class="section-title"><div><span class="kicker">THE CURRICULUM</span><h2>Explore a section.</h2></div><p>Every section contains complete lessons and practice.</p></div><div class="section-grid">${sections.map(s => `<a class="section-tile ${s.color}" href="#section/${s.slug}"><span class="tile-number">${s.number}</span><h3>${esc(s.name)}</h3><p>${s.lessons.length} lessons</p><span class="tile-arrow">↗</span></a>`).join('')}</div></section>${editor('JavaScript playground', [{ language: 'javascript', code: window.FullstackPractice.starterCode.javascript }], 'home')}</main>`; }
function practicePage() {
  const practice = window.FullstackPractice;
  const options = practice.practiceLanguages.map(language => `<option value="${language.id}" ${selectedPracticeLanguage === language.id ? 'selected' : ''}>${esc(language.label)}</option>`).join('');
  const example = { language: selectedPracticeLanguage, code: practice.starterCode[selectedPracticeLanguage] };
  return `<main class="home-page practice-page"><a class="back-link" href="#home">← Overview</a><span class="kicker">FULLSTACK PRACTICE</span><h1>Practice studio.</h1><p>Choose a language or framework, edit the starter code, and run or preview it here.</p><label class="practice-language-picker">Choose a studio<select data-practice-language>${options}</select></label>${editor(practice.languageInfo(selectedPracticeLanguage).label, [example], `studio:${selectedPracticeLanguage}`)}</main>`;
}
function chatMessageMarkup(message) {
  if (message.role === 'user') return `<div class="chat-row user"><div class="chat-bubble">${esc(message.text)}</div></div>`;
  const sources = message.sources?.length
    ? `<div class="chat-sources"><span>Related lessons</span>${message.sources.map(source => `<div class="chat-source"><a href="${esc(source.href)}">${esc(source.title)}</a><small>${esc(source.section)}</small>${source.official ? `<a class="chat-doc-link" href="${esc(source.official.href)}" target="_blank" rel="noopener noreferrer">${esc(source.official.label)} ↗</a>` : ''}</div>`).join('')}</div>`
    : '';
  return `<div class="chat-row assistant"><span class="chat-avatar" aria-hidden="true">FS</span><div class="chat-bubble"><p>${esc(message.text)}</p>${sources}${message.googleHref ? `<a class="chat-google-link" href="${esc(message.googleHref)}" target="_blank" rel="noopener noreferrer">Search Google for this question ↗</a>` : ''}</div></div>`;
}
function chatWidget() {
  const context = coursePages.find(page => page.id === chatContextId);
  const welcome = chatMessages.length ? '' : `<div class="chat-row assistant"><span class="chat-avatar" aria-hidden="true">FS</span><div class="chat-bubble"><p>Hi! Ask me about a lesson or a fullstack concept. I’ll find the closest explanation in this course and link you to the lesson and official docs. You can also open a Google search for your question.</p></div></div>`;
  const panel = !chatOpen ? '' : `<section id="chat-panel" class="chat-panel" role="dialog" aria-label="Fullstack Studio chatbot"><div class="chat-panel-header"><div><span class="kicker">FULLSTACK STUDIO</span><h2>Course chatbot</h2></div><div>${chatMessages.length ? '<button type="button" class="chat-clear" data-chat-clear>Clear</button>' : ''}<button type="button" class="chat-close" data-chat-close aria-label="Close chatbot">×</button></div></div>${context ? `<div class="chat-context">Using lesson: <strong>${esc(context.title)}</strong><button type="button" data-chat-clear-context aria-label="Clear lesson context">×</button></div>` : ''}<div class="chat-thread" role="log" aria-live="polite">${welcome}${chatMessages.map(chatMessageMarkup).join('')}</div>${chatMessages.length ? '' : `<div class="chat-suggestions">${window.FullstackChat.chatSuggestions.map(question => `<button type="button" data-chat-suggestion="${esc(question)}">${esc(question)}</button>`).join('')}</div>`}<form class="chat-composer" data-chat-form><label for="chat-question">Your question</label><div><input id="chat-question" data-chat-input name="question" type="text" maxlength="500" autocomplete="off" placeholder="Ask about CSS, React, APIs, SQL…" required><button type="submit" class="primary-button">Send</button></div></form></section>`;
  return `<div class="chat-widget">${panel}<button type="button" class="chat-launcher" data-chat-toggle aria-expanded="${chatOpen}" aria-label="${chatOpen ? 'Close' : 'Open'} chatbot"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9a2.5 2.5 0 0 1-2.5 2.5H9l-5 4v-4.5A2.5 2.5 0 0 1 4 14.5v-9Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 9h8M8 12.5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>`;
}
function readingPage(page) {
  const section = sections.find(item => item.lessons.some(lesson => lesson.id === page.id));
  const examples = window.FullstackPractice.extractExamples(page.content, section?.slug);
  const jump = examples.length ? '<button type="button" class="practice-link lesson-practice-jump" data-scroll-editor>Try this lesson’s code ↓</button>' : '';
  return `<article class="lesson-content full-lesson"><span class="kicker">COURSE LESSON</span><h2>${esc(page.title)}</h2>${jump}<button type="button" class="chat-inline-link" data-chat-context="${page.id}">Ask the chatbot about this lesson ↗</button><div class="notion-body">${renderContent(page.content)}</div><div class="lesson-actions"><button class="${completed.has(page.id) ? 'done-button' : 'primary-button'}" data-complete="${page.id}">${completed.has(page.id) ? '✓ Done — undo' : 'Mark lesson done'}</button></div>${editor('Try this lesson’s code', examples, page.id)}</article>`;
}
function sectionPage(section) { const page = section.lessons.find(p => p.id === activeId) || section.lessons[0]; const count = section.lessons.filter(p => completed.has(p.id)).length; return `<main class="section-page"><div class="section-hero"><div><a class="back-link" href="#home">← All sections</a><span class="section-pill ${section.color}">${section.number} / ${esc(section.name)}</span><h1>${esc(section.name)}</h1><p>Read each lesson, work through its examples, and complete the practice checks.</p></div><div class="section-score"><strong>${count}/${section.lessons.length}</strong><span>lessons done</span><div class="progress-track"><i style="width:${section.lessons.length ? count / section.lessons.length * 100 : 0}%"></i></div></div></div><div class="lesson-layout"><aside class="lesson-sidebar"><span class="kicker">LESSONS</span>${section.lessons.map((p, i) => `<button class="lesson-item ${p.id === page?.id ? 'active' : ''}" data-page="${p.id}"><span>${String(i + 1).padStart(2, '0')}</span><strong>${esc(p.title)}</strong><b>${completed.has(p.id) ? '✓' : ''}</b></button>`).join('')}</aside>${page ? readingPage(page) : '<p>No lessons in this section yet.</p>'}</div></main>`; }
function libraryPage() {
  const visible = coursePages.filter(p => (topicFilter === 'all' || sections.find(s => s.slug === topicFilter)?.lessons.some(l => l.id === p.id)) && (p.title + ' ' + p.content).toLowerCase().includes(lessonSearch));
  const page = visible.find(p => p.id === activeId) || visible[0];
  return `<main class="home-page notion-library"><div class="section-title"><div><span class="kicker">FULL COURSE</span><h2>All lessons</h2></div><p>${coursePages.length} complete lessons and labs. Pick a topic or search the course.</p></div><div class="course-filters"><label>Search lessons<input class="library-search" type="search" placeholder="Try forms, SQL or React" data-search value="${esc(lessonSearch)}"></label><label>Topic<select data-topic-filter><option value="all">All topics</option>${sections.map(s => `<option value="${s.slug}" ${topicFilter === s.slug ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label><span class="result-count">${visible.length} results</span></div><div class="lesson-layout"><aside class="lesson-sidebar library-sidebar"><span class="kicker">LESSONS</span>${visible.length ? visible.map(p => { const topic = sections.find(s => s.lessons.some(l => l.id === p.id)); return `<button class="lesson-item ${p.id === page?.id ? 'active' : ''}" data-page="${p.id}"><strong>${esc(p.title)}</strong><small>${esc(topic?.name || '')}${completed.has(p.id) ? ' · Done' : ''}</small></button>`; }).join('') : '<p>No matching lessons.</p>'}</aside>${page ? readingPage(page) : '<article class="lesson-content"><h2>No matching lessons</h2><p>Try another search or topic.</p></article>'}</div></main>`;
}
function bind() { document.querySelectorAll('[data-page]').forEach(button => button.addEventListener('click', () => { activeId = button.dataset.page; render(); })); document.querySelectorAll('[data-complete]').forEach(button => button.addEventListener('click', () => toggleLesson(button.dataset.complete))); const search = document.querySelector('[data-search]'); if (search) search.addEventListener('input', () => { lessonSearch = search.value.toLowerCase(); const start = search.selectionStart; render(); const replacement = document.querySelector('[data-search]'); replacement.focus(); replacement.setSelectionRange(start, start); }); const filter = document.querySelector('[data-topic-filter]'); if (filter) filter.addEventListener('change', () => { topicFilter = filter.value; render(); }); }
function bindPractice() {
  document.querySelector('[data-practice-language]')?.addEventListener('change', event => {
    selectedPracticeLanguage = event.target.value;
    render();
  });
  document.querySelectorAll('.editor-shell').forEach(pane => {
    const input = pane.querySelector('[data-code]');
    const draftKey = () => `${pane.dataset.practiceSource}:${pane.dataset.exampleIndex}`;
    input.addEventListener('input', () => practiceDrafts.set(draftKey(), input.value));
    pane.querySelector('[data-example-select]')?.addEventListener('change', event => {
      const index = Number(event.target.value);
      pane.dataset.exampleIndex = String(index);
      const example = activePracticeExamples[index];
      const info = window.FullstackPractice.languageInfo(example.language);
      input.value = practiceDrafts.get(draftKey()) ?? example.code;
      input.setAttribute('aria-label', `${info.label} code editor`);
      pane.querySelector('[data-file-name]').textContent = info.file;
      pane.querySelector('[data-run]').textContent = info.action;
      pane.querySelector('[data-output]').textContent = 'Edit this example, then run or preview it.';
      pane.querySelector('[data-online-runner]').replaceChildren();
      pane.querySelector('[data-online-runner]').hidden = true;
    });
    pane.querySelector('[data-run]').addEventListener('click', () => runPractice(pane));
  });
}
async function runPractice(pane) {
  const source = pane.dataset.practiceSource;
  const index = Number(pane.dataset.exampleIndex);
  const example = source.startsWith('studio:')
    ? { language: selectedPracticeLanguage }
    : source === 'home' ? { language: 'javascript' } : activePracticeExamples[index];
  const language = example.language;
  const code = pane.querySelector('[data-code]').value;
  const output = pane.querySelector('[data-output]');
  const runner = pane.querySelector('[data-online-runner]');
  runner.replaceChildren();
  runner.hidden = true;
  if (language === 'json') {
    try { output.textContent = JSON.stringify(JSON.parse(code), null, 2); }
    catch (error) { output.textContent = `Invalid JSON: ${error.message}`; }
    return;
  }
  if (language === 'javascript') {
    const logs = [];
    try {
      new Function('console', code)({ log: (...args) => logs.push(args.map(String).join(' ')) });
      output.textContent = logs.join('\n') || 'Code ran successfully.';
    } catch (error) { output.textContent = `Error: ${error.message}`; }
    return;
  }
  runner.hidden = false;
  output.textContent = 'The online workspace is loading below.';
  if (language === 'react' || language === 'nextjs') {
    try {
      const sdk = await import('https://unpkg.com/@stackblitz/sdk@1/bundles/sdk.m.js');
      const project = window.FullstackPractice.stackBlitzProject(language, code, document.querySelector('.lesson-content h2')?.textContent || 'Practice');
      await sdk.default.embedProject(runner, project, { openFile: window.FullstackPractice.languageInfo(language).file, view: 'editor', height: 600 });
      output.textContent = 'The lesson code is open below. Complete components appear in the preview; fragments may need setup.';
    } catch (error) { output.textContent = `Could not open the online project: ${error.message}`; runner.hidden = true; }
    return;
  }
  const compilerLanguage = { dotnet: 'csharp', sql: 'postgresql', css: 'html' }[language] || language;
  const iframe = document.createElement('iframe');
  iframe.title = `${window.FullstackPractice.languageInfo(language).label} online compiler`;
  iframe.loading = 'lazy';
  iframe.src = `https://onecompiler.com/embed/${compilerLanguage}?listenToEvents=true&hideTitle=true`;
  iframe.addEventListener('load', () => {
    iframe.contentWindow?.postMessage({
      eventType: 'populateCode',
      language: compilerLanguage,
      files: window.FullstackPractice.oneCompilerFiles(language, code)
    }, 'https://onecompiler.com');
  });
  runner.append(iframe);
  output.textContent = 'Use Run in the online compiler below to see the result.';
}
function sendChat(question) {
  const text = question.trim().slice(0, 500);
  if (!text) return;
  const reply = window.FullstackChat.answerQuestion(text, sections, chatContextId);
  chatHistory.push({ question: text, contextId: chatContextId });
  chatHistory = chatHistory.slice(-40);
  try { sessionStorage.setItem(chatHistoryKey, JSON.stringify(chatHistory)); } catch {}
  chatMessages.push({ role: 'user', text }, { role: 'assistant', ...reply });
  chatContextId = reply.sources[0]?.id || chatContextId;
  chatOpen = true;
  render();
  const thread = document.querySelector('.chat-thread');
  if (thread) thread.scrollTop = thread.scrollHeight;
  document.querySelector('[data-chat-input]')?.focus();
}
function bindChat() {
  document.querySelector('[data-chat-toggle]')?.addEventListener('click', () => {
    chatOpen = !chatOpen;
    render();
    if (chatOpen) document.querySelector('[data-chat-input]')?.focus();
  });
  document.querySelector('[data-chat-close]')?.addEventListener('click', () => {
    chatOpen = false;
    render();
    document.querySelector('[data-chat-toggle]')?.focus();
  });
  document.querySelectorAll('[data-chat-open]').forEach(button => button.addEventListener('click', () => {
    chatOpen = true;
    render();
    document.querySelector('[data-chat-input]')?.focus();
  }));
  document.querySelectorAll('[data-chat-context]').forEach(button => button.addEventListener('click', () => {
    chatContextId = button.dataset.chatContext;
    chatOpen = true;
    render();
    document.querySelector('[data-chat-input]')?.focus();
  }));
  document.querySelector('[data-chat-form]')?.addEventListener('submit', event => {
    event.preventDefault();
    sendChat(event.currentTarget.elements.question.value);
  });
  document.querySelectorAll('[data-chat-suggestion]').forEach(button => button.addEventListener('click', () => sendChat(button.dataset.chatSuggestion)));
  document.querySelector('[data-chat-clear]')?.addEventListener('click', () => {
    chatMessages.length = 0;
    chatHistory = [];
    try { sessionStorage.removeItem(chatHistoryKey); } catch {}
    chatContextId = null;
    render();
  });
  document.querySelector('[data-chat-clear-context]')?.addEventListener('click', () => {
    chatContextId = null;
    render();
  });
}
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
function renderSectionVideo(section) {
  const video = sectionVideos[section.slug];
  if (!video) return;
  const watchUrl = `https://www.youtube.com/watch?v=${video.id}`;
  const markup = `<section class="section-video" aria-label="${esc(section.name)} video explanation"><div class="section-video-heading"><div><span class="kicker">WATCH AND LEARN</span><h2>${esc(video.title)}</h2></div><a href="${watchUrl}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${video.id}" title="${esc(video.title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div></section>`;
  const anchor = document.querySelector('.theory-guide') || document.querySelector('.section-hero');
  anchor?.insertAdjacentHTML('afterend', markup);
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
function render() {
  const path = location.hash.replace(/^#\/?/, '') || 'home';
  const section = path.startsWith('section/') ? sections.find(s => s.slug === path.split('/')[1]) : null;
  if (path.startsWith('page/')) {
    activeId = coursePages.find(p => p.id.replace(/-/g, '') === path.split('/')[1])?.id || null;
    lessonSearch = '';
    topicFilter = 'all';
  }
  shell(path === 'practice' ? practicePage() : path === 'lessons' || path.startsWith('page/') ? libraryPage() : section ? sectionPage(section) : home());
  if (section) { renderSectionGuide(section); renderSectionVideo(section); setupMobileLessonPicker(section); }
  setupMobileNav();
  setupPracticeJump();
}
window.addEventListener('hashchange', () => { activeId = null; if (location.hash.replace(/^#\/?/, '') === 'chat') chatOpen = true; render(); }); render();
connectAuth();
