const stopWords = new Set([
  'a', 'an', 'and', 'are', 'can', 'do', 'does', 'for', 'from', 'how', 'i', 'in',
  'is', 'it', 'me', 'my', 'of', 'on', 'or', 'should', 'the', 'this', 'to', 'what',
  'when', 'where', 'which', 'why', 'who', 'won', 'will', 'with', 'work', 'works',
  'about', 'between', 'difference', 'tell', 'could', 'would', 'explain', 'please'
]);

export const chatSuggestions = [
  'How do CSS container queries work?',
  'What is the difference between React state and props?',
  'How do SQL joins work?',
  'When should I use a Next.js Server Component?'
];

const normalize = value => String(value || '').toLowerCase()
  .replace(/react\.js/g, 'react').replace(/next\.js/g, 'nextjs')
  .replace(/node\.js/g, 'node').replace(/\.net/g, 'dotnet')
  .replace(/[^a-z0-9]+/g, ' ');

const termsFor = question => [...new Set(normalize(question).split(/\s+/)
  .filter(term => term.length > 2 && !stopWords.has(term)))];
const words = value => new Set(normalize(value).split(/\s+/).filter(Boolean));
const hitsIn = (terms, text) => terms.filter(term => words(text).has(term)).length;

function plainText(content) {
  return content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\`/g, '')
    .replace(/^#{1,6} .*$/gm, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function excerptFor(content, terms) {
  const explanation = content.split(/^## /m).filter(part => !/^(?:Try|Check|Practice|Exercise|Questions|Your task|Build|Done when|Further reference|Reference)\b/i.test(part)).join('\n\n');
  const paragraphs = explanation
    .replace(/```[\s\S]*?```/g, '\n\n')
    .replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .split(/\n\s*\n/)
    .map(block => block.replace(/^#{1,6}\s+/gm, '').replace(/^[-*]\s+/gm, '').trim())
    .filter(block => block.length >= 45 && !/^(?:Try it|Check your work|Reference|Practice|Which|Write|Build)/i.test(block));
  const ranked = paragraphs.map(block => ({
    block,
    score: hitsIn(terms, block)
  })).sort((a, b) => b.score - a.score);
  const chosen = ranked[0]?.block || plainText(content);
  const sentences = chosen.match(/[^.!?]+[.!?]?/g)?.map(sentence => sentence.trim()).filter(Boolean) || [chosen];
  const matching = sentences.filter(sentence => hitsIn(terms, sentence));
  const answer = (matching.length ? matching : sentences).slice(0, 3).join(' ');
  return answer.length > 360 ? answer.slice(0, 357).trimEnd() + '…' : answer;
}

function officialLink(content) {
  const links = [...content.matchAll(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g)];
  const match = links.at(-1);
  return match ? { label: match[1], href: match[2] } : null;
}

export function answerQuestion(question, sections, contextId = null) {
  const terms = termsFor(question);
  const googleHref = `https://www.google.com/search?q=${encodeURIComponent(question.trim())}`;
  const lessons = sections.flatMap(section => section.lessons.map(page => ({ section, page })));
  const ranked = lessons.map(({ section, page }) => {
    const title = page.title;
    const topic = section.name + ' ' + section.slug;
    const headings = (page.content.match(/^#{1,6}\s+.+$/gm) || []).join(' ');
    const body = page.content;
    const titleHits = hitsIn(terms, title);
    const topicHits = hitsIn(terms, topic);
    const headingHits = hitsIn(terms, headings);
    const bodyHits = hitsIn(terms, body);
    const score = titleHits * 9 + topicHits * 5 + headingHits * 3 + bodyHits
      + (bodyHits >= 2 ? 3 : 0)
      + (page.id === contextId ? 14 : 0);
    return { section, page, score, hits: Math.max(titleHits, topicHits, headingHits, bodyHits) };
  }).filter(item => item.score > 0 && (terms.length ? item.hits > 0 : item.page.id === contextId))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  const sources = ranked.map(({ section, page }) => ({
    id: page.id,
    title: page.title,
    section: section.name,
    href: `#page/${page.id.replaceAll('-', '')}`,
    excerpt: excerptFor(page.content, terms),
    official: officialLink(page.content)
  }));
  return {
    text: sources.length
      ? sources[0].excerpt
      : 'I could not find a close match in these lessons. Try adding a topic name, or search the web for this question.',
    sources,
    googleHref
  };
}
