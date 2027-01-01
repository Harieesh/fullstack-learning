export const practiceLanguages = [
  { id: 'html', label: 'HTML', file: 'index.html', action: 'Preview HTML' },
  { id: 'css', label: 'CSS', file: 'styles.css', action: 'Preview CSS' },
  { id: 'javascript', label: 'JavaScript', file: 'index.js', action: 'Run JavaScript' },
  { id: 'typescript', label: 'TypeScript', file: 'index.ts', action: 'Open TypeScript compiler' },
  { id: 'react', label: 'React', file: 'src/LessonExample.tsx', action: 'Open React project' },
  { id: 'nextjs', label: 'Next.js', file: 'app/lesson-example.tsx', action: 'Open Next.js project' },
  { id: 'sql', label: 'PostgreSQL', file: 'main.sql', action: 'Open SQL compiler' },
  { id: 'dotnet', label: '.NET / C#', file: 'Program.cs', action: 'Open .NET compiler' },
  { id: 'json', label: 'JSON', file: 'data.json', action: 'Validate JSON' },
];

const languageById = new Map(practiceLanguages.map(language => [language.id, language]));
const aliases = { js: 'javascript', javascript: 'javascript', ts: 'typescript', typescript: 'typescript', cs: 'dotnet', csharp: 'dotnet', html: 'html', css: 'css', sql: 'sql', json: 'json' };

export function languageInfo(id) {
  return languageById.get(id) || languageById.get('javascript');
}

export function extractExamples(content, sectionSlug = '') {
  const examples = [];
  for (const match of content.matchAll(/^```([^\n`]*)\n([\s\S]*?)^```/gm)) {
    let language = aliases[match[1].trim().toLowerCase()];
    if (!language) continue; // Diagrams and shell setup commands are reading material.
    if ((language === 'javascript' || language === 'typescript') && sectionSlug === 'react') language = 'react';
    if ((language === 'javascript' || language === 'typescript') && sectionSlug === 'nextjs') language = 'nextjs';
    examples.push({ language, code: match[2].trim(), label: `Example ${examples.length + 1} · ${languageInfo(language).label}` });
  }
  return examples;
}

export const starterCode = {
  html: '<!doctype html>\n<html lang="en">\n  <body>\n    <h1>Hello, fullstack!</h1>\n  </body>\n</html>',
  css: '.card { padding: 1rem; border: 2px solid #19232c; border-radius: 12px; }\n.primary { background: #d9f84b; }',
  javascript: 'console.log("Hello, fullstack!");',
  typescript: 'const message: string = "Hello, fullstack!";\nconsole.log(message);',
  react: 'export default function App() {\n  return <h1>Hello, React!</h1>;\n}',
  nextjs: 'export default function Page() {\n  return <h1>Hello, Next.js!</h1>;\n}',
  sql: "CREATE TABLE tickets (id integer, title text);\nINSERT INTO tickets VALUES (1, 'Hello');\nSELECT * FROM tickets;",
  dotnet: 'Console.WriteLine("Hello, .NET!");',
  json: '{\n  "message": "Hello, fullstack!"\n}',
};

export function oneCompilerFiles(language, code) {
  if (language === 'css') return [
    { name: 'index.html', content: '<link rel="stylesheet" href="styles.css"><div class="card"><h1>Preview card</h1><button class="primary">Button</button></div>' },
    { name: 'styles.css', content: code },
  ];
  return [{ name: languageInfo(language).file, content: code }];
}

export function stackBlitzProject(language, code, title = 'Lesson') {
  const hasDefaultComponent = /export\s+default\s+(?:function|class|[A-Z][\w]*\s*;?)/.test(code);
  if (language === 'react') return {
    title: `${title} · React practice`,
    description: 'Edit LessonExample.tsx, then connect the example to App.tsx.',
    template: 'node',
    files: {
      'package.json': JSON.stringify({ name: 'react-lesson-practice', version: '1.0.0', type: 'module', scripts: { dev: 'vite --host 0.0.0.0' }, dependencies: { react: '^18.3.1', 'react-dom': '^18.3.1' }, devDependencies: { vite: '^5.4.0', typescript: '^5.5.0' } }, null, 2),
      'index.html': '<div id="root"></div><script type="module" src="/src/main.tsx"></script>',
      'src/main.tsx': "import React from 'react';\nimport { createRoot } from 'react-dom/client';\nimport App from './App';\ncreateRoot(document.getElementById('root')!).render(<App />);",
      'src/App.tsx': hasDefaultComponent
        ? "import LessonExample from './LessonExample';\nexport default function App() { return <LessonExample />; }"
        : "export default function App() { return <main><h1>React practice</h1><p>Open LessonExample.tsx and connect the example here.</p></main>; }",
      'src/LessonExample.tsx': code,
    },
  };
  return {
    title: `${title} · Next.js practice`,
    description: 'Edit lesson-example.tsx, then use it in app/page.tsx.',
    template: 'node',
    files: {
      'package.json': JSON.stringify({ name: 'nextjs-lesson-practice', version: '1.0.0', scripts: { dev: 'next dev --hostname 0.0.0.0' }, dependencies: { next: 'latest', react: 'latest', 'react-dom': 'latest' }, devDependencies: { typescript: 'latest', '@types/node': 'latest', '@types/react': 'latest' } }, null, 2),
      'app/layout.tsx': 'export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }',
      'app/page.tsx': hasDefaultComponent
        ? "import LessonExample from './lesson-example';\nexport default function Page() { return <LessonExample />; }"
        : 'export default function Page() { return <main><h1>Next.js practice</h1><p>Open lesson-example.tsx and connect the example here.</p></main>; }',
      'app/lesson-example.tsx': code,
    },
  };
}
