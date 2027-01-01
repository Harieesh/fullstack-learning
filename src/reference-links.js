// Topic-specific official reading for the focused lessons imported from the course archive.
const mdn = 'https://developer.mozilla.org/en-US/docs/';
const react = 'https://react.dev/';
const next = 'https://nextjs.org/docs/';
const microsoft = 'https://learn.microsoft.com/en-us/';
const postgres = 'https://www.postgresql.org/docs/current/';

const references = {
  html: [
    ['MDN: web page metadata', mdn + 'Learn_web_development/Core/Structuring_content/Webpage_metadata'],
    ['MDN: structuring documents', mdn + 'Learn_web_development/Core/Structuring_content/Structuring_documents'],
    ['MDN: lists', mdn + 'Learn_web_development/Core/Structuring_content/Lists'],
    ['MDN: creating links', mdn + 'Learn_web_development/Core/Structuring_content/Creating_links'],
    ['MDN: HTML images', mdn + 'Learn_web_development/Core/Structuring_content/HTML_images'],
    ['MDN: your first form', mdn + 'Learn_web_development/Extensions/Forms/Your_first_form'],
    ['MDN: form validation', mdn + 'Learn_web_development/Extensions/Forms/Form_validation'],
    ['MDN: HTML table basics', mdn + 'Learn_web_development/Core/Structuring_content/HTML_table_basics'],
    ['MDN: dialog element', mdn + 'Web/HTML/Reference/Elements/dialog'],
    ['MDN: browser developer tools', mdn + 'Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools']
  ],
  css: [
    ['MDN: CSS selectors', mdn + 'Web/CSS/CSS_selectors'],
    ['MDN: the cascade', mdn + 'Web/CSS/CSS_cascade/Cascade'],
    ['MDN: values and units', mdn + 'Web/CSS/CSS_values_and_units'],
    ['MDN: box model', mdn + 'Learn_web_development/Core/Styling_basics/Box_model'],
    ['MDN: backgrounds and borders', mdn + 'Web/CSS/CSS_backgrounds_and_borders'],
    ['MDN: text and font styling', mdn + 'Learn_web_development/Core/Text_styling/Fundamentals'],
    ['MDN: CSS layout', mdn + 'Learn_web_development/Core/CSS_layout/Introduction'],
    ['MDN: Flexbox', mdn + 'Learn_web_development/Core/CSS_layout/Flexbox'],
    ['MDN: Grid', mdn + 'Learn_web_development/Core/CSS_layout/Grids'],
    ['MDN: container queries', mdn + 'Web/CSS/CSS_containment/Container_size_and_style_queries'],
    ['MDN: pseudo-classes', mdn + 'Web/CSS/Pseudo-classes'],
    ['MDN: CSS transitions', mdn + 'Web/CSS/CSS_transitions/Using_CSS_transitions'],
    ['MDN: debugging CSS', mdn + 'Learn_web_development/Core/Styling_basics/Debugging_CSS']
  ],
  javascript: [
    ['MDN: control flow', mdn + 'Web/JavaScript/Guide/Control_flow_and_error_handling'],
    ['MDN: functions', mdn + 'Web/JavaScript/Guide/Functions'],
    ['MDN: working with objects', mdn + 'Web/JavaScript/Guide/Working_with_objects'],
    ['MDN: the DOM', mdn + 'Web/API/Document_Object_Model'],
    ['MDN: using promises', mdn + 'Web/JavaScript/Guide/Using_promises']
  ],
  typescript: [
    ['TypeScript: everyday types', 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html'],
    ['TypeScript: generics', 'https://www.typescriptlang.org/docs/handbook/2/generics.html'],
    ['TypeScript: narrowing', 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html']
  ],
  react: [
    ['React: your first component', react + 'learn/your-first-component'],
    ['React: passing props', react + 'learn/passing-props-to-a-component'],
    ['React: rendering lists', react + 'learn/rendering-lists'],
    ['React: keeping components pure', react + 'learn/keeping-components-pure'],
    ['React: adding styles', react + 'learn#adding-styles'],
    ['React: state as a snapshot', react + 'learn/state-as-a-snapshot'],
    ['React: updating arrays in state', react + 'learn/updating-arrays-in-state'],
    ['React: sharing state', react + 'learn/sharing-state-between-components'],
    ['React: reducer state', react + 'learn/extracting-state-logic-into-a-reducer'],
    ['React: effects', react + 'learn/synchronizing-with-effects'],
    ['React: custom hooks', react + 'learn/reusing-logic-with-custom-hooks'],
    ['React: error boundaries', react + 'reference/react/Component#catching-rendering-errors-with-an-error-boundary']
  ],
  nextjs: [
    ['Next.js: layouts and pages', next + 'app/getting-started/layouts-and-pages'],
    ['Next.js: server and client components', next + 'app/getting-started/server-and-client-components'],
    ['Next.js: fetching data', next + 'app/getting-started/fetching-data'],
    ['Next.js: route handlers', next + 'app/getting-started/route-handlers'],
    ['Next.js: getStaticProps', next + 'pages/building-your-application/data-fetching/get-static-props'],
    ['Next.js: metadata', next + 'app/getting-started/metadata-and-og-images']
  ],
  dotnet: [
    ['Microsoft Learn: C# language reference', microsoft + 'dotnet/csharp/language-reference/'],
    ['Microsoft Learn: ASP.NET Core middleware', microsoft + 'aspnet/core/fundamentals/middleware/'],
    ['Microsoft Learn: Minimal API tutorial', microsoft + 'aspnet/core/tutorials/min-web-api'],
    ['Microsoft Learn: EF Core migrations', microsoft + 'ef/core/managing-schemas/migrations/'],
    ['Microsoft Learn: ASP.NET Core authentication', microsoft + 'aspnet/core/security/authentication/']
  ],
  node: [
    ['Node.js: CommonJS modules', 'https://nodejs.org/api/modules.html']
  ],
  express: [
    null,
    ['Express: routing', 'https://expressjs.com/en/guide/routing.html'],
    ['Express: error handling', 'https://expressjs.com/en/guide/error-handling/'],
    ['Express: database integration', 'https://expressjs.com/en/guide/database-integration/'],
    ['Express: security', 'https://expressjs.com/en/security/']
  ],
  sql: [
    ['PostgreSQL: constraints', postgres + 'ddl-constraints.html'],
    ['PostgreSQL: joins', postgres + 'tutorial-join.html'],
    ['PostgreSQL: transactions', postgres + 'tutorial-transactions.html'],
    ['PostgreSQL: indexes', postgres + 'indexes.html'],
    ['PostgreSQL: backup and restore', postgres + 'backup.html']
  ]
};

const additional = {
  'React components and props': ['React: passing props', react + 'learn/passing-props-to-a-component'],
  'React state and effects': ['React: effects', react + 'learn/synchronizing-with-effects'],
  'Web architecture 02 — testing and observability': ['OpenTelemetry: observability primer', 'https://opentelemetry.io/docs/concepts/observability-primer/'],
  'Web architecture 01 — HTTP, DNS and browser flow': ['MDN: HTTP overview', mdn + 'Web/HTTP/Overview']
};

const broadReference = /\[(?:MDN semantic HTML curriculum|MDN CSS guide|Official JavaScript documentation|Official TypeScript documentation|Official React UI documentation|Official React state documentation|Official Next documentation|Official \.NET documentation|Official Node documentation|Official SQL documentation|Official Architecture documentation|React Learn)\]\(https?:\/\/[^)]+\)/g;

export function updateLessonReferences(section, title, content) {
  const number = Number(title.match(/\b(\d{2})\s+—/)?.[1]);
  const reference = additional[title] || (number ? references[section]?.[number - 1] : null);
  if (!reference) return content;
  const link = `[${reference[0]}](${reference[1]})`;
  return content.replace(broadReference, link);
}

export function referenceForLesson(section, title) {
  const number = Number(title.match(/\b(\d{2})\s+—/)?.[1]);
  return additional[title] || (number ? references[section]?.[number - 1] : null);
}
