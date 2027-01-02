import { sections } from './data.js';
import { notionPages } from './notion-pages.js';
import { recoveredPages } from './recovered-pages.js';
import { addedLessons } from './added-lessons.js';
import { systemDesignLessons } from './system-design-lessons.js';
import { dsaLessons } from './dsa-lessons.js';
import { aiLessons } from './ai-lessons.js';
import { updateLessonReferences } from './reference-links.js';

const recovered = new Map(recoveredPages.map(page => [page.id, page]));
for (let index = 0; index < notionPages.length; index++) {
  const page = notionPages[index];
  if (!page.content && recovered.has(page.id)) notionPages[index] = recovered.get(page.id);
}

// Progress database rows contain a fetch transcript, not the lesson body.
// Keep their IDs for saved progress, but display the linked lesson page.
const pagesById = new Map(notionPages.map(page => [page.id.replaceAll('-', ''), page]));
const progressPageIds = new Set();
for (const page of notionPages) {
  if (!page.content?.startsWith('Here is the result of "fetch"')) continue;
  const lessonId = page.content.match(/"Lesson page":"https:\/\/app\.notion\.com\/p\/([a-f0-9]{32})"/i)?.[1];
  const lessonPage = lessonId && pagesById.get(lessonId);
  if (!lessonPage?.content || lessonPage.content.startsWith('Here is the result of "fetch"')) continue;
  page.content = lessonPage.content;
  page.url = lessonPage.url;
  progressPageIds.add(page.id);
}

// The site tracks completion itself, so remove directions for updating
// Notion progress rows while keeping any worked solution that follows.
for (const page of notionPages) {
  if (!page.content) continue;
  page.content = page.content
    .replace(/^## (?:Mark complete|Detailed study path|Completion)[^\n]*\n[\s\S]*?(?=^## |(?![\s\S]))/gm, '')
    .replace(/ Then \[check Completed\]\(https:\/\/app\.notion\.com\/p\/[a-f0-9]{32}\)\./g, '')
    .replace(/Save your code locally, then mark this lab complete from its progress row\./g, 'Save your code locally.')
    .replace(/ Then mark the lab Completed\./g, '')
    .replace(/Mark progress only in the Learning progress database\./g, 'Mark lessons done after their checks pass.')
    .replace(/\[ASP\.NET\]\(http:\/\/ASP\.NET\)/g, 'ASP.NET')
    .replace(/\[localhost\]\(http:\/\/localhost\)/g, '`localhost`')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const rules = [
  ['web-introduction', /^(Intro \d|01 — How the web|Setup — VS Code|Fullstack Development$|Curriculum coverage)/i],
  ['html', /^(HTML(?: \d| —| practice| and CSS)|04 — HTML and CSS)/i],
  ['css', /^CSS(?: \d| —| practice)/i],
  ['javascript', /^(JavaScript|05 — JavaScript|06 — JavaScript|Practice lab — (JavaScript|async requests))/i],
  ['typescript', /^(TypeScript|07 — TypeScript|Practice lab — TypeScript)/i],
  ['git', /^Git/i],
  ['react', /^(React|0[89] — React|Practice lab — React)/i],
  ['nextjs', /^(Next\.js|Practice lab — Next\.js)/i],
  ['dotnet', /^(\.NET|10 — \.NET|Setup — \.NET|Practice lab — \.NET)/i],
  ['node', /^(Node(?: \d| —|\.js)|Setup — Node)/i],
  ['express', /^(Express|Node and Express|Practice lab — Express|11 — Node)/i],
  ['sql', /^(SQL|12 — SQL|Setup — PostgreSQL|Practice lab — PostgreSQL)/i],
  ['testing', /^(Hands-on practice|Web architecture 02)/i],
  ['architecture', /^(Architecture|13 — Architecture|Web architecture 01)/i],
  ['debugging', /^Practice lab — trace and test/i],
  ['accessibility', /^(Web standards|Web architecture 03)/i],
  ['interviews', /^(Interview|14 — Interview|Practice lab — timed|Career switch)/i]
];

for (const section of sections) section.lessons = [];
const uncategorized = [];
for (const page of notionPages) {
  if (/Azure|AZ-900/i.test(page.title)) continue;
  const match = rules.find(([, regex]) => regex.test(page.title));
  const section = match && sections.find(item => item.slug === match[0]);
  if (!section) { uncategorized.push(page); continue; }
  section.lessons.push({
    id: page.id,
    title: page.title,
    content: page.content,
    reference: page.url,
    learn: page.content.replace(/<[^>]+>|[#*`]/g, ' ').replace(/\s+/g, ' ').slice(0, 220),
    example: '', practice: ''
  });
}
for (const section of sections) section.lessons.sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true }));
for (const [slug, pattern] of [
  ['deployment', /^(Architecture — testing, deployment|Web architecture 02|Next\.js 06|\.NET 05)/i],
  ['security', /^(Web architecture 03|Architecture — authentication|Express 05|Next\.js — data ownership)/i]
]) {
  const section = sections.find(item => item.slug === slug);
  if (!section) continue;
  section.lessons = notionPages.filter(page => pattern.test(page.title)).map(page => ({
    id: page.id, title: page.title, content: page.content, reference: page.url, url: page.url
  }));
}
const overview = /^(?:\d{2} — |Fullstack Development$|Curriculum coverage|Hands-on practice|(?:HTML|TypeScript|Node\.js|SQL|Interview|Architecture) (?:and|fundamentals$|preparation$|web APIs$))/i;
for (const section of sections) {
  const unique = new Map();
  for (const lesson of section.lessons) {
    if (!lesson.content || lesson.content.length < 250 || overview.test(lesson.title) || lesson.content.includes('## New focused subtopics')) continue;
    const key = lesson.title.toLowerCase().replace(/\s+/g, ' ').trim();
    const prior = unique.get(key);
    if (!prior || (progressPageIds.has(lesson.id) && !progressPageIds.has(prior.id)) || (progressPageIds.has(lesson.id) === progressPageIds.has(prior.id) && lesson.content.length > prior.content.length)) unique.set(key, lesson);
  }
  section.lessons = [...unique.values()].sort((a, b) => {
    const rank = title => /^(?:Intro|HTML|CSS|JavaScript|TypeScript|Git|React|Next\.js|\.NET|Node|Express|SQL|Web architecture) \d{2} —/.test(title) ? 0 : /^Practice lab| practice —/i.test(title) ? 2 : 1;
    return rank(a.title) - rank(b.title) || a.title.localeCompare(b.title, undefined, { numeric: true });
  });
}
for (const item of [...addedLessons, ...systemDesignLessons, ...dsaLessons, ...aiLessons]) {
  const section = sections.find(candidate => candidate.slug === item.section);
  if (!section) continue;
  section.lessons.push({ id: item.id, title: item.title, content: item.content, url: '', reference: '' });
  if (item.id.startsWith('448c') && !notionPages.some(page => page.id === item.id)) notionPages.push(item);
}
for (const section of sections) section.lessons.sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true }));
for (const section of sections) {
  for (const lesson of section.lessons) {
    lesson.content = updateLessonReferences(section.slug, lesson.title, lesson.content);
  }
}

export const sourceCourse = sections;
export const sourcePages = notionPages;
export const otherPages = uncategorized;
export const sourceLessonCount = new Set(sections.flatMap(section => section.lessons.map(lesson => lesson.id))).size;
