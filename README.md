# Fullstack Studio

Fullstack Studio presents 140 local lessons across 16 sections: HTML, CSS, JavaScript, TypeScript, React, Next.js, .NET, Node.js, Express, SQL, Testing, Architecture, Data Structures & Algorithms, System Design, AI & Claude, and Interview Preparation. It resolves imported Notion progress records to their teaching pages, and adds original System Design lessons, seventeen Data Structures & Algorithms lessons (`src/dsa-lessons.js`), and twelve AI & Claude lessons (`src/ai-lessons.js`).

## Run locally

```powershell
npm install
npm run check:content
npm run check:pages
npm run check:links
npm run check:chat
npm run build
npm run dev
```

The static production site is written to `dist`.

## Practice Studio

Open `#practice` to choose HTML, CSS, JavaScript, TypeScript, React, Next.js, PostgreSQL, .NET/C#, or JSON. Lessons with fenced code blocks show their matching example in a Practice Studio below the lesson. JavaScript runs in the browser and JSON validates locally. HTML, CSS, TypeScript, SQL, and .NET use an embedded OneCompiler workspace. React and Next.js open embedded StackBlitz starter projects with the lesson snippet in its own editable file. Online workspaces require an internet connection. Some lesson snippets are fragments and need surrounding project setup before they can run.

Completion progress stays in browser local storage. Course lesson content is in `src/notion-pages.js`; section and lesson selection is assembled in `src/source-content.js`.

The interface uses a light, responsive layout. `check:pages` renders every lesson through both its section route and direct link in code, and checks the home, library, and Practice Studio routes.

Focused lessons use topic-specific official reading links. `check:links` audits the included lessons for their expected references and rejects Notion URLs in lesson content. The page audit also rejects any Notion URL in rendered lesson pages.

## Chatbot

Use the floating chat bubble at the bottom right of any page, or “Ask the chatbot” from a lesson. The chat answers from the local course, shows related lessons and official reading, and offers a Google search link for each question. Questions and answers remain available for the current browser tab session, including after a reload. It runs in the static site without an AI key. Google opens in a new tab when selected; the chat does not fetch live search results or send questions to an AI service.

Each course section also embeds one curated YouTube explanation below its concept map. Videos use a responsive player with lazy loading and a direct YouTube link as a fallback.
