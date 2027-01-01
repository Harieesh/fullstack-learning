import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { sourceCourse, sourcePages, sourceLessonCount } from '../src/source-content.js';
import { sectionGuides } from '../src/section-guides.js';
import * as practice from '../src/practice.js';

const root = { innerHTML: '' };
const nav = { classList: { remove() {} }, addEventListener() {} };
const header = { querySelector: () => nav, append() {} };
const document = {
  getElementById: () => root,
  querySelectorAll: () => [],
  querySelector: selector => selector === '.site-header' ? header
    : selector === '.section-hero' ? { insertAdjacentHTML() {} } : null,
  createElement: () => ({ setAttribute() {}, addEventListener() {} })
};
const location = { hash: '#home' };
const context = {
  window: {
    FullstackData: { sections: sourceCourse, lessonCount: sourceLessonCount, notionPages: sourcePages, otherPages: [], sectionGuides },
    FullstackPractice: practice,
    addEventListener() {}
  },
  document, location,
  localStorage: { getItem: () => null, setItem() {} },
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
if (!render('#practice').includes('data-practice-language')) problems.push('Practice page has no language selector.');
if (!render('#lessons').includes('data-topic-filter')) problems.push('Lesson library has no topic filter.');

let checked = 0;
for (const section of sourceCourse) {
  if (!section.lessons.length) problems.push(`${section.slug}: no lessons`);
  if (!sectionGuides[section.slug]) problems.push(`${section.slug}: no concept guide`);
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
    const direct = render(`#page/${page.id.replaceAll('-', '')}`, page.id);
    if (!direct.includes(`<h2>${page.title}</h2>`)) problems.push(`${section.slug} / ${page.title}: direct lesson route did not render`);
    checked++;
  }
}
for (const problem of problems) console.error(problem);
console.log(`Rendered ${checked} section and direct lesson views and checked overview, library, and Practice Studio; ${problems.length} problems.`);
if (problems.length) process.exitCode = 1;
