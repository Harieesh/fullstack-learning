import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { sourceCourse, sourcePages, sourceLessonCount } from '../src/source-content.js';
import { sectionGuides } from '../src/section-guides.js';
import * as practice from '../src/practice.js';
import * as chat from '../src/chat.js';
import { sectionVideos } from '../src/section-videos.js';

const root = { innerHTML: '' };
const session = new Map();
const nav = { classList: { remove() {} }, addEventListener() {} };
const header = { querySelector: () => nav, append() {} };
const document = {
  getElementById: () => root,
  querySelectorAll: () => [],
  querySelector: selector => selector === '.site-header' ? header
    : selector === '.section-hero' || selector === '.theory-guide'
      ? { insertAdjacentHTML: (_position, markup) => { root.innerHTML += markup; } } : null,
  createElement: () => ({ setAttribute() {}, addEventListener() {} })
};
const location = { hash: '#home' };
const context = {
  window: {
    FullstackPractice: practice,
    FullstackChat: chat,
    FullstackData: { sections: sourceCourse, lessonCount: sourceLessonCount, notionPages: sourcePages, otherPages: [], sectionGuides, sectionVideos },
    addEventListener() {}
  },
  document, location,
  localStorage: { getItem: () => null, setItem() {} },
  sessionStorage: {
    getItem: key => session.get(key) || null,
    setItem: (key, value) => session.set(key, value),
    removeItem: key => session.delete(key)
  },
  console
};
createContext(context);
runInContext(readFileSync(new URL('../src/fallback.js', import.meta.url), 'utf8'), context);

const problems = [];
const render = (hash, id) => {
  location.hash = hash;
  context.__pageId = id;
  runInContext('activeId = __pageId; render();', context);
  return root.innerHTML;
};
if (!render('#home').includes('#section/html')) problems.push('Overview does not link to the first section.');
if (!root.innerHTML.includes('data-chat-toggle')) problems.push('Floating chatbot launcher is missing.');
if (!render('#practice').includes('data-practice-language')) problems.push('Practice page has no language selector.');
runInContext('chatOpen = true; render();', context);
if (!root.innerHTML.includes('data-chat-form')) problems.push('Floating chatbot has no message composer.');
runInContext("sendChat('How do CSS container queries work?')", context);
if (!root.innerHTML.includes('CSS 10') || !root.innerHTML.includes('Search Google')) problems.push('Chatbot did not answer with a lesson and web search.');
if (!session.get('fullstack-chat-session-v1')?.includes('How do CSS container queries work?')) problems.push('Chat question was not saved for the session.');
runInContext('chatOpen = false; render();', context);
if (!render('#lessons').includes('data-topic-filter')) problems.push('Lesson library has no topic filter.');

let checked = 0;
for (const section of sourceCourse) {
  if (!section.lessons.length) problems.push(`${section.slug}: no lessons`);
  if (!sectionGuides[section.slug]) problems.push(`${section.slug}: no concept guide`);
  if (!sectionVideos[section.slug]) problems.push(`${section.slug}: no section video`);
  for (const page of section.lessons) {
    const html = render(`#section/${section.slug}`, page.id);
    if (!html.includes(`<h2>${page.title}</h2>`) || !html.includes('class="notion-body"')) {
      problems.push(`${section.slug} / ${page.title}: lesson did not render`);
    }
    if (/Here is the result of "fetch"|<blank-page>|&lt;blank-page&gt;|New focused subtopics|This page is blank/i.test(html)) {
      problems.push(`${section.slug} / ${page.title}: imported placeholder appeared`);
    }
    if (/notion\.(?:com|so)/i.test(html)) problems.push(`${section.slug} / ${page.title}: Notion URL appeared in rendered page`);
    const examples = practice.extractExamples(page.content, section.slug);
    if (examples.some(example => !practice.practiceLanguages.some(language => language.id === example.language))) {
      problems.push(`${section.slug} / ${page.title}: unknown code language`);
    }
    if (examples.length && !html.includes('data-code')) problems.push(`${section.slug} / ${page.title}: missing practice editor`);
    if (!html.includes(`youtube-nocookie.com/embed/${sectionVideos[section.slug]?.id}`)) problems.push(`${section.slug}: video did not render`);
    const direct = render(`#page/${page.id.replaceAll('-', '')}`, page.id);
    if (!direct.includes(`<h2>${page.title}</h2>`)) problems.push(`${section.slug} / ${page.title}: direct lesson route did not render`);
    checked++;
  }
}
if (Object.keys(sectionVideos).length !== sourceCourse.length) problems.push('Section video count does not match active sections.');
const videoIds = Object.values(sectionVideos).map(video => video.id);
if (new Set(videoIds).size !== videoIds.length || videoIds.some(id => !/^[\w-]{11}$/.test(id))) {
  problems.push('Section videos have duplicate or invalid YouTube IDs.');
}
const restoredRoot = { innerHTML: '' };
const restoredContext = {
  window: { ...context.window },
  document: { ...document, getElementById: () => restoredRoot },
  location: { hash: '#home' },
  localStorage: context.localStorage,
  sessionStorage: context.sessionStorage,
  console
};
createContext(restoredContext);
runInContext(readFileSync(new URL('../src/fallback.js', import.meta.url), 'utf8'), restoredContext);
runInContext('chatOpen = true; render();', restoredContext);
if (!restoredRoot.innerHTML.includes('How do CSS container queries work?')) problems.push('Chat history did not return after a same-session reload.');
for (const problem of problems) console.error(problem);
console.log(`Rendered ${checked} section and direct lesson views and checked overview, library, Practice Studio, and floating chatbot; ${problems.length} problems.`);
if (problems.length) process.exitCode = 1;
