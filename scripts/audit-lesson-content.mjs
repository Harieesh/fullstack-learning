import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { sourceCourse, sourcePages } from '../src/source-content.js';

const lessons = [...new Map(sourceCourse.flatMap(section => section.lessons.map(page => [page.id, page]))).values()];
const rawMarkup = /Here is the result of "fetch"|<ancestor-path>|<properties>|<blank-page>|<parent-data-source-schema>|<sqlite-table>/i;
const dummyText = /Notion|progress row|Learning progress database|New focused subtopics|## Mark complete|## Completion|## Detailed study path|check Completed|This page is blank/i;
const renderedRawMarkup = /Here is the result of "fetch"|&lt;\/?(?:page|mention|database|ancestor-path|properties|blank-page|parent-data-source-schema|sqlite-table)\b/i;
const rendererSource = readFileSync(new URL('../src/fallback.js', import.meta.url), 'utf8').split('function editor(')[0];
const context = {
  window: { FullstackData: { sections: sourceCourse, lessonCount: lessons.length, notionPages: sourcePages, otherPages: [], sectionGuides: {} } },
  document: { getElementById: () => ({}) },
  localStorage: { getItem: () => null },
  location: { hash: '#home' },
};
runInNewContext(`${rendererSource}\nglobalThis.renderContent = renderContent;`, context);
const problems = lessons.filter(page => {
  if (!page.content?.trim() || rawMarkup.test(page.content) || dummyText.test(page.content)) return true;
  const html = context.renderContent(page.content);
  return !html.trim() || rawMarkup.test(html) || renderedRawMarkup.test(html) || html.includes('```');
});

const css10 = lessons.find(page => page.title.startsWith('CSS 10'));
if (!css10 || css10.id !== '448c60f0-5c4d-81c7-995b-e40920a5f5f1' || !context.renderContent(css10.content).includes('Start with flexible widths')) {
  problems.push({ title: 'CSS 10 — responsive media and container queries', id: css10?.id || 'missing' });
}

for (const page of problems) {
  console.log(JSON.stringify({ title: page.title, id: page.id }));
}
console.log(`Audited source and rendered HTML for ${lessons.length} lessons across ${sourceCourse.length} sections; ${problems.length} contain empty or raw Notion content.`);
if (problems.length) process.exitCode = 1;
