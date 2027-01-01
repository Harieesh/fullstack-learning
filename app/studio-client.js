'use client';

import { useState } from 'react';
import { sourceCourse as sections, sourceLessonCount as lessonCount } from '../src/source-content';

const progressKey = 'fullstack-next-progress-v1';
const load = () => { try { return new Set(JSON.parse(localStorage.getItem(progressKey) || '[]')); } catch { return new Set(); } };

export default function StudioClient({ initialSection = null }) {
  const [completed, setCompleted] = useState(load);
  const [sectionSlug, setSectionSlug] = useState(initialSection);
  const section = sections.find(item => item.slug === sectionSlug);
  const toggle = id => setCompleted(previous => { const next = new Set(previous); next.has(id) ? next.delete(id) : next.add(id); localStorage.setItem(progressKey, JSON.stringify([...next])); return next; });
  return <><header className="site-header"><a className="brand" href="/">Fullstack <em>Studio</em></a><nav className="main-nav"><a href="/">Overview</a>{sections.map(item => <a key={item.slug} href={`/section/${item.slug}`} onClick={() => setSectionSlug(item.slug)}>{item.name}</a>)}</nav><strong>{completed.size}/{lessonCount}</strong></header><main className="home-page">{section ? <><a className="back-link" href="/" onClick={() => setSectionSlug(null)}>← All sections</a><span className={`section-pill ${section.color}`}>{section.number} / {section.name}</span><h1>{section.name}<em> in practice.</em></h1><div className="lesson-layout"><aside className="lesson-sidebar">{section.lessons.map(lesson => <button className="lesson-item" key={lesson.id} onClick={() => toggle(lesson.id)}><strong>{lesson.title}</strong><b>{completed.has(lesson.id) ? '✓' : '○'}</b></button>)}</aside><article className="lesson-content"><h2>{section.lessons[0].title}</h2><p className="lesson-lead">{section.lessons[0].learn}</p><div className="example-card"><code>{section.lessons[0].example}</code></div><div className="practice-card"><p>{section.lessons[0].practice}</p></div></article></div></> : <><h1>Make the web<br /><em>make sense.</em></h1><p className="hero-copy">Read the idea, run the code, pass the check, keep moving.</p><div className="section-grid">{sections.map(item => <a className={`section-tile ${item.color}`} href={`/section/${item.slug}`} onClick={() => setSectionSlug(item.slug)} key={item.slug}><span>{item.number}</span><h3>{item.name}</h3><p>{item.lessons.length} practice lessons</p></a>)}</div></>}</main><footer className="site-footer"><strong>Fullstack Studio</strong><span>Progress stays in this browser</span></footer></>;
}
