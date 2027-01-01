import { sourceCourse, sourcePages, sourceLessonCount, otherPages } from './source-content.js';
import { sectionGuides } from './section-guides.js';
window.FullstackData = { sections: sourceCourse, lessonCount: sourceLessonCount, notionPages: sourcePages, otherPages, sectionGuides };
import('./fallback.js');
