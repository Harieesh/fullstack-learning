import { sourceCourse } from '../src/source-content.js';
import { referenceForLesson } from '../src/reference-links.js';

const links = [];
const problems = [];
for (const section of sourceCourse) {
  for (const page of section.lessons) {
    const expected = referenceForLesson(section.slug, page.title);
    if (expected && !page.content.includes(`[${expected[0]}](${expected[1]})`)) {
      problems.push(`${page.title}: missing topic-specific reference`);
    }
    if (/https?:\/\/(?:app\.)?notion\.(?:com|so)/i.test(page.content)) {
      problems.push(`${page.title}: Notion URL in lesson content`);
    }
    for (const match of page.content.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g)) {
      const link = { section: section.slug, lesson: page.title, label: match[1], url: match[2] };
      links.push(link);
      if (!link.url.startsWith('https://')) problems.push(`${page.title}: non-HTTPS reference ${link.url}`);
      if (/notion\.(?:com|so)/i.test(link.url)) problems.push(`${page.title}: Notion reference`);
    }
  }
}
const hosts = {};
for (const link of links) {
  const host = new URL(link.url).hostname;
  hosts[host] = (hosts[host] || 0) + 1;
}
console.log('Total links:', links.length);
console.log('Hosts:', hosts);
for (const problem of problems) console.error(problem);
console.log(`Audited links across ${sourceCourse.flatMap(section => section.lessons).length} lessons; ${problems.length} problems.`);
if (problems.length) process.exitCode = 1;
