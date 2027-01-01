import { sourceCourse, sourcePages, sourceLessonCount, otherPages } from './source-content.js';
import { sectionGuides } from './section-guides.js';
import * as practice from './practice.js';
window.FullstackData = { sections: sourceCourse, lessonCount: sourceLessonCount, notionPages: sourcePages, otherPages, sectionGuides };
window.FullstackPractice = practice;
import('./fallback.js');
