# Fullstack Studio

Fullstack Studio contains the learning material locally. The course presents focused lessons and labs across 19 sections. Chapter outlines, duplicate copies, and unavailable empty entries are excluded from lesson menus. The imported source archive contains 231 records; complete teaching pages display their explanations, code examples, exercises, checks, and references directly in the website. Additional local lessons cover gaps in testing, debugging, deployment, accessibility and security.

## Run locally

```powershell
npm install
npm run build
npm run dev
```

The production files are written to `dist`. The project uses a small Node build/dev script and Reactâ€™s browser UMD build, so it does not depend on registry access to run.

## Included

- Header, footer and 19 section pages: web introduction, HTML, CSS, JavaScript, TypeScript, Git, React, Next.js, .NET, Node.js, Express, SQL, testing, architecture, debugging, deployment, accessibility, security and interviews.
- Complete local lesson contents in `src/notion-pages.js`. Course links between lessons open local site pages. Some lessons appear in more than one relevant section.
- Built-in JavaScript editor with local execution, output panel and starter code for the home page and every lesson.
- Full lesson explanations, examples, practice tasks, success checks and external reading references.
- Automatic browser-local completion progress with a visual course overview.
- No Azure or AZ-900 content.

