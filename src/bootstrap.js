import { sourceCourse, sourcePages, sourceLessonCount, otherPages } from './source-content.js';
import { sectionGuides } from './section-guides.js';
import * as practice from './practice.js';
import * as chat from './chat.js';
import { sectionVideos } from './section-videos.js';
window.FullstackData = { sections: sourceCourse, lessonCount: sourceLessonCount, notionPages: sourcePages, otherPages, sectionGuides, sectionVideos };
window.FullstackPractice = practice;
window.FullstackChat = chat;
import('./fallback.js');
// Sign-in is optional: if Supabase cannot load, the site keeps working with local progress.
import('./auth.js').catch(error => console.warn('Sign-in unavailable:', error));
