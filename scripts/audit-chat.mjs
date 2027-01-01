import { sourceCourse } from '../src/source-content.js';
import { answerQuestion } from '../src/chat.js';

const cases = [
  ['How do CSS container queries work?', 'CSS 10'],
  ['What is the difference between React state and props?', 'React components and props'],
  ['How do SQL joins work?', 'SQL 02'],
  ['When should I use a Next.js Server Component?', 'Next.js']
];
const problems = [];
for (const [question, expectedTitle] of cases) {
  const result = answerQuestion(question, sourceCourse);
  if (!result.sources[0]?.title.startsWith(expectedTitle) || result.text.length < 35) {
    problems.push(`Weak or incorrect answer for: ${question}`);
  }
  if (!result.googleHref.startsWith('https://www.google.com/search?q=')) problems.push(`Missing web search for: ${question}`);
  if (result.sources.some(source => /notion\.(?:com|so)/i.test(source.href + (source.official?.href || '')))) {
    problems.push(`Notion link in answer for: ${question}`);
  }
}
const unrelated = answerQuestion('Who won the 2030 cup?', sourceCourse);
if (unrelated.sources.length) problems.push('Unrelated question received a course answer.');
for (const problem of problems) console.error(problem);
console.log(`Checked ${cases.length} course questions and one unrelated question; ${problems.length} problems.`);
if (problems.length) process.exitCode = 1;
