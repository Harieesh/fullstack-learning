const notion = id => `https://app.notion.com/p/${id}`;

export const sections = [
  { slug: 'web-introduction', name: 'Web introduction', number: '01', color: 'mint', notion: notion('448c60f05c4d81178d8ae1629589ebeb'), lessons: [
    ['Browser, server and database', 'A browser renders HTML and CSS, runs JavaScript and sends HTTP requests. The server owns business rules and the database persists records.', 'Form → POST /tickets → validation → INSERT → JSON → updated UI.', 'Draw the valid and rejected ticket paths and label every boundary.'],
    ['URLs, HTTP and JSON', 'GET reads, POST creates, PATCH changes and DELETE removes. Status, headers and body travel together; JSON is a transfer format, not validation.', '201 means created; 400 invalid input; 401 unauthenticated; 403 forbidden; 404 missing.', 'Inspect a request in DevTools and write the expected success and failure responses.']
  ] },
  { slug: 'html', name: 'HTML', number: '02', color: 'peach', notion: notion('446c60f05c4d8151a06dfc807d9cb946'), lessons: [
    ['Semantics and document structure', 'Use the correct element for meaning: landmarks, headings, links, buttons, lists and articles. Native HTML is the first accessibility layer.', '<button type="submit">Save</button> is an action; <a href="/tickets">Tickets</a> is navigation.', 'Build a support page with a coherent heading outline and keyboard navigation.'],
    ['Forms and validation', 'Every control needs a persistent accessible name. Choose correct input types, autocomplete and required constraints, then validate again on the server.', '<label for="email">Email</label><input id="email" type="email" required>', 'Build a ticket form with clear inline errors and keyboard submission.']
  ] },
  { slug: 'css', name: 'CSS', number: '03', color: 'lavender', notion: notion('446c60f05c4d81bf8265c2e32cec09c5'), lessons: [
    ['Cascade and box model', 'Selectors, specificity and source order determine the winning declaration. Content, padding, border and margin make up the box model.', '*, *::before, *::after { box-sizing: border-box; }', 'Style a card, create two competing rules and explain the winning declaration.'],
    ['Flexbox, Grid and responsive layout', 'Use flow first. Flexbox handles one-dimensional groups; Grid handles rows and columns. Flexible sizing beats fixed widths.', 'grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));', 'Build a dashboard that survives 320px width, zoom and reduced motion.']
  ] },
  { slug: 'javascript', name: 'JavaScript', number: '04', color: 'yellow', notion: notion('446c60f05c4d8190b7b9e2a3af4f853d'), lessons: [
    ['Values, functions and arrays', 'Understand scope, strict equality, functions, closures, map, filter and find. Keep transformations pure and avoid accidental mutation.', 'const open = tickets.filter(ticket => ticket.status === "open");', 'Filter tickets and create two independent closure counters.'],
    ['DOM, storage and modules', 'Use textContent for untrusted text, event delegation for repeated controls and defensive JSON parsing for localStorage. Keep pure logic separate from DOM effects.', 'localStorage.setItem("tickets", JSON.stringify(tickets));', 'Build an add/remove list that persists across refresh without crashing on malformed data.'],
    ['Promises, fetch and races', 'Async functions await promises. fetch does not reject for HTTP errors, so check response.ok and handle loading, empty, error and success states.', 'if (!response.ok) throw new Error(`HTTP ${response.status}`);', 'Simulate a slow request, a 404 and two searches finishing out of order.']
  ] },
  { slug: 'typescript', name: 'TypeScript', number: '05', color: 'blue', notion: notion('446c60f05c4d81398130fd6a116c5f8f'), lessons: [
    ['Unions and narrowing', 'Use discriminated unions for alternative states and unknown for external data. A type assertion does not validate runtime values.', 'type Result = { kind: "ok"; data: Ticket[] } | { kind: "error"; message: string };', 'Model API success and failure and parse an unknown JSON value safely.'],
    ['Generics and runtime validation', 'Generics preserve input-output relationships. Runtime guards are still required at network boundaries.', 'function first<T>(items: T[]): T | undefined { return items[0]; }', 'Write a generic lookup and reject a response with a missing ticket id.']
  ] },
  { slug: 'git', name: 'Git', number: '06', color: 'coral', notion: notion('446c60f05c4d81398130fd6a116c5f8f'), lessons: [
    ['Commits and branches', 'Stage intentional files, inspect diffs, commit focused snapshots and use branches for separate work.', 'git diff --cached', 'Make a small change, inspect the staged diff and create a feature branch.'],
    ['Conflicts and recovery', 'A conflict is a decision about the correct combined result. Resolve, inspect, test and commit.', '<<<<<<< HEAD markers must be gone before a merge is complete.', 'Edit one line on two branches, merge, resolve and run the project.']
  ] },
  { slug: 'react', name: 'React', number: '07', color: 'cyan', notion: notion('446c60f05c4d819bbeb6e489f5e19a82'), lessons: [
    ['Components, JSX and props', 'Components return UI from props. Props are read-only inputs; children compose wrappers and stable keys preserve list identity.', 'function Ticket({ ticket }) { return <article>{ticket.title}</article>; }', 'Extract Ticket, TicketList and Panel from one large component.'],
    ['State, forms and effects', 'Use functional state updates for queued changes. Keep minimal state, derive the rest, and clean up effects that synchronize external systems.', 'setTickets(previous => previous.filter(t => t.id !== id));', 'Build a controlled form and add a timer with cleanup.'],
    ['Fetching and behavior tests', 'Separate loading, empty, error and success. Cancel stale requests and test visible outcomes rather than implementation details.', 'const controller = new AbortController();', 'Load tickets with a slow response and prove an old response cannot replace newer data.']
  ] },
  { slug: 'nextjs', name: 'Next.js', number: '08', color: 'ink', notion: notion('446c60f05c4d819b9724da54a31fd4dc'), lessons: [
    ['App Router and navigation', 'Folders define route segments; page, layout, loading and not-found files shape a route. Dynamic segments represent identifiers.', 'app/tickets/[id]/page.tsx', 'Build a ticket list, dynamic detail page and useful 404.'],
    ['Server/client boundaries', 'App Router defaults to server components. Use client components only for hooks and browser APIs; keep secrets out of browser code.', 'A server page loads data while a small client filter owns input state.', 'Load initial data on the server and filter interactively on the client.'],
    ['Mutations and rendering choices', 'Validate mutations on the server, return deliberate status codes, and compare static, revalidated and request-time rendering.', 'POST /api/tickets returns 201 or 400.', 'Document why a public listing is static and a user dashboard is dynamic.']
  ] },
  { slug: 'dotnet', name: '.NET', number: '09', color: 'purple', notion: notion('446c60f05c4d8125bfe5c56a7e245b7a'), lessons: [
    ['API setup and C# essentials', 'Use typed models, nullability, async tasks and LINQ in service of a web API.', 'var open = tickets.Where(t => t.Status == "open").ToList();', 'Create a Ticket model and a GET endpoint returning two tickets.'],
    ['Routing, DI and validation', 'Middleware is ordered. Routes map methods and paths; dependency injection supplies services; DTOs separate input from persistence.', 'app.MapGet("/tickets/{id:int}", ...);', 'Add list/detail routes and POST validation with a 201/400 contract.']
  ] },
  { slug: 'node', name: 'Node.js', number: '10', color: 'green', notion: notion('446c60f05c4d81358947c83e859136af'), lessons: [
    ['Runtime and event loop', 'Node runs JavaScript outside the browser. I/O can progress without blocking, but CPU-heavy synchronous work still blocks requests.', 'Do not run a huge synchronous transformation on every request.', 'Create a health endpoint and identify work that blocks the event loop.'],
    ['Modules, configuration and shutdown', 'Use explicit module boundaries, environment variables and graceful shutdown so in-flight work can finish.', 'process.env.PORT ?? "3000"', 'Fail clearly when a required database variable is missing and close the pool on SIGTERM.']
  ] },
  { slug: 'express', name: 'Express', number: '11', color: 'orange', notion: notion('446c60f05c4d81358947c83e859136af'), lessons: [
    ['Routes and middleware order', 'Parse JSON before routes, authenticate before protected handlers and register error handling last.', 'app.use(express.json()); app.use("/tickets", ticketRouter);', 'Move middleware deliberately and explain which request stages ran.'],
    ['Validation, SQL and auth', 'Validate untrusted bodies, forward failures to one error handler, use parameterized SQL and check ownership on the server.', 'SELECT * FROM tickets WHERE id = $1', 'Test blank input, injection text and wrong-owner access.']
  ] },
  { slug: 'sql', name: 'SQL', number: '12', color: 'teal', notion: notion('446c60f05c4d810c9a0df89affbc7600'), lessons: [
    ['Tables, keys and constraints', 'Primary keys identify rows; foreign keys connect them. NOT NULL, UNIQUE and CHECK protect data even when the API has a bug.', 'CHECK (status IN (\'open\', \'closed\'))', 'Design users, tickets and comments with safe constraints.'],
    ['Joins, grouping and NULL', 'WHERE filters, JOIN combines, GROUP BY aggregates and LEFT JOIN keeps unmatched left rows. NULL is unknown.', 'LEFT JOIN users u ON u.id = t.owner_id', 'Count tickets per user including users with zero.'],
    ['Transactions, indexes and migrations', 'Transactions keep related writes atomic. Indexes trade write cost for faster reads; migrations version schema changes.', 'BEGIN; UPDATE ...; UPDATE ...; COMMIT;', 'Transfer a ticket owner atomically and add a deterministic pagination index.']
  ] },
  { slug: 'testing', name: 'Testing', number: '13', color: 'rose', notion: notion('446c60f05c4d81e4aeacc7c083355992'), lessons: [
    ['Test levels and boundaries', 'Unit tests isolate rules, integration tests exercise boundaries and end-to-end tests verify user journeys.', 'A price calculator is a unit; an API plus database is integration.', 'Map five ticket risks to the smallest useful test level.'],
    ['Behavior-first UI and API tests', 'Use accessible queries and assert loading, error, success, status codes, authorization and persistence.', 'screen.getByRole("button", { name: "Save" })', 'Test keyboard input, invalid submission, 201, 400, 403 and 404.']
  ] },
  { slug: 'architecture', name: 'Architecture', number: '14', color: 'sand', notion: notion('446c60f05c4d8101b9e8cd1eae1935cf'), lessons: [
    ['Boundaries and contracts', 'UI, API, domain rules, persistence and services have different responsibilities. Stable contracts make change safer.', 'The API keeps one error shape even if the database library changes.', 'Draw the boundaries of a ticket feature and list each contract.'],
    ['Caching, queues and trade-offs', 'Caching creates freshness questions; queues add retries, idempotency and observability requirements.', 'An email job may retry; ticket creation must not duplicate.', 'Choose sync, cached or queued handling for three feature steps.']
  ] },
  { slug: 'debugging', name: 'Debugging', number: '15', color: 'lime', notion: notion('446c60f05c4d8101b9e8cd1eae1935cf'), lessons: [
    ['Debug from evidence', 'Reproduce, form a hypothesis, collect evidence and change one variable. Network, Console, logs and database checks reveal different boundaries.', 'A 200 with [] is not the same as a rejected request.', 'Investigate a stale status with three hypotheses before editing code.'],
    ['Incidents and async state', 'Race conditions, stale closures and missing cleanup cause intermittent bugs. A safe incident loop is detect, contain, communicate, diagnose, repair, verify and prevent.', 'Only apply a response if its request id is still current.', 'Fix an out-of-order search and write a short incident timeline.']
  ] },
  { slug: 'deployment', name: 'Deployment', number: '16', color: 'gold', notion: notion('446c60f05c4d8101b9e8cd1eae1935cf'), lessons: [
    ['Builds and environment parity', 'A deployment turns source into an artifact and runs it with configuration. Inject secrets at runtime.', 'Promote the same build artifact across environments.', 'Write a release checklist for build, migrations, configuration and health checks.'],
    ['Observability and rollback', 'Structured logs, metrics, traces and live/ready health checks make failures visible. Small releases and rollback plans limit impact.', 'Liveness asks whether to restart; readiness asks whether to serve traffic.', 'Add a request id across UI, API and database and define a rollback trigger.']
  ] },
  { slug: 'accessibility', name: 'Accessibility', number: '17', color: 'aqua', notion: notion('446c60f05c4d81f5b0bcc63d1c7a1dce'), lessons: [
    ['Semantic controls and keyboard', 'Native HTML gives buttons, links and fields names, focus and keyboard behavior. Prefer the correct element before ARIA.', 'A div role="button" still needs focus and keyboard activation.', 'Tab through a form without a mouse and fix unreachable actions.'],
    ['Errors, zoom and assistive checks', 'Use persistent labels, inline errors, suitable status regions, useful alt text and layouts that survive 200% zoom.', 'aria-describedby associates a field with its error text.', 'Add an error summary and test 320px width, zoom, focus and reduced motion.']
  ] },
  { slug: 'security', name: 'Security', number: '18', color: 'red', notion: notion('446c60f05c4d8101b9e8cd1eae1935cf'), lessons: [
    ['Trust boundaries and input', 'Client input, headers and network data are untrusted. Validate shape and meaning at the server boundary and encode output for its context.', 'Parameterized SQL keeps input from becoming query syntax.', 'Try HTML, SQL-like text, oversized values and missing fields through the API.'],
    ['Sessions, secrets and authorization', 'Protect runtime secrets, use secure sessions and check permissions on every sensitive action. Authentication is not authorization.', 'A known /tickets/42 still fails when the ticket is not yours.', 'Review a route for IDOR, missing ownership and leaked tokens.']
  ] },
  { slug: 'interviews', name: 'Interview preparation', number: '19', color: 'black', notion: notion('446c60f05c4d818ab07ff6d1bf0d9f74'), lessons: [
    ['Explain concepts clearly', 'Answer with definition, behavior, example and trade-off. Practice event loop, closures, HTTP, accessibility and async failure states.', 'Fetch does not reject on HTTP 404; check response.ok.', 'Give a two-minute answer and write one likely follow-up question.'],
    ['API, SQL and system design drills', 'Discuss status codes, validation, ownership, joins, transactions, indexes, pagination and recovery with small diagrams.', 'A transaction is atomicity; an index is a read/write trade-off.', 'Design a ticket API and a query for users with zero tickets in ten minutes.'],
    ['Truthful project stories', 'Use situation, task, action, result and learning. Describe support experience accurately and do not claim production work you did not do.', 'Strong stories include evidence that changed your decision and how you verified the fix.', 'Present one incident with symptom, evidence, action, team fix and verification.']
  ] }
].filter(section => !['web-introduction', 'git', 'debugging', 'deployment', 'accessibility', 'security'].includes(section.slug))
  .map(section => ({ ...section, lessons: section.lessons.map((item, index) => ({ id: `${section.slug}-${index}`, title: item[0], learn: item[1], example: item[2], practice: item[3], check: `I can demonstrate this result and explain what changed.`, reference: section.notion })) }));

sections.splice(sections.findIndex(section => section.slug === 'interviews'), 0, { slug: 'system-design', name: 'System Design', color: 'aqua', lessons: [] });
sections.splice(sections.findIndex(section => section.slug === 'system-design'), 0, { slug: 'dsa', name: 'Data Structures & Algorithms', color: 'red', lessons: [] });
sections.splice(sections.findIndex(section => section.slug === 'interviews'), 0, { slug: 'ai', name: 'AI & Claude', color: 'mint', lessons: [] });
sections.forEach((section, index) => { section.number = String(index + 1).padStart(2, '0'); });

// Nested pages from the Notion curriculum map. These are kept as local lesson cards so the course remains useful without opening Notion.
const nested = {
  'web-introduction': [
    ['Data models and a complete feature', 'A feature crosses UI, API, validation, persistence and feedback. Model the request and response before writing handlers.', 'Browser form → API validation → SQL insert → 201 JSON → visible confirmation.', 'Describe the data shape, success response and rejected blank-title response for a ticket feature.'],
    ['VS Code and web workspace', 'Use an editor, terminal and browser DevTools as one feedback loop. Start with a small folder, a static page and a repeatable local command.', 'Inspect Elements, Console and Network separately; a 200 response can still hide a JavaScript error.', 'Create a workspace, open the page directly, then diagnose one broken resource path.']
  ],
  html: [
    ['Document syntax and metadata', 'A document starts with doctype, language, head metadata and body content. Set charset, viewport, title and description deliberately.', '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Ticket help</title></head>', 'Create a help page and inspect its head in DevTools.'],
    ['Landmarks and headings', 'Use header, nav, main, article, section, aside and footer when their meaning fits. Headings express hierarchy, not visual size.', '<main><h1>Help center</h1><section><h2>Reset a password</h2></section></main>', 'Turn three unstructured paragraphs into a semantic page and inspect the accessibility tree.'],
    ['Text, lists and quotations', 'Paragraphs express prose; use ul for unordered items, ol for steps, dl for name/value pairs and blockquote for attributed quotations.', '<ol><li>Check email</li><li>Request a reset link</li></ol>', 'Write a troubleshooting procedure, prerequisites list and status-code definition list.'],
    ['Links, paths and navigation', 'Anchors navigate to destinations. Use meaningful link text, relative/root-relative paths and fragments; use buttons for actions.', '<a href="/help#billing">Billing help</a>', 'Test sibling, root and in-page links from a nested URL.'],
    ['Images, audio and video', 'Informative images need useful alt text; decorative images need empty alt. Media needs controls and captions or transcripts when content matters.', '<img src="trend.png" alt="Weekly open ticket trend" width="640" height="360">', 'Test an informative and decorative image with images disabled.'],
    ['Form elements and accessible names', 'Label for must match input id; name is the submission key. Use fieldset/legend for related choices and correct input types.', '<label for="email">Email</label><input id="email" name="email" type="email">', 'Build a ticket form and read its values with FormData.'],
    ['Form submission and validation', 'GET places values in the URL; POST sends a body. Browser constraints improve feedback but never replace server validation.', '<form method="get"><label for="q">Search</label><input id="q" name="q"></form>', 'Compare GET and POST, then test empty, short and valid values.'],
    ['Data tables', 'Tables express row/column relationships. Use caption, th, scope and a zero-row state; do not use tables for layout.', '<table><caption>Ticket counts by team</caption><tr><th scope="col">Team</th></tr></table>', 'Build a three-column ticket report and test narrow overflow.'],
    ['Disclosure, dialog and interaction', 'Use details/summary for simple disclosure. A dialog needs focus movement, Escape handling, focus restoration and a clear close action.', '<details><summary>What counts as complete?</summary>Finish the lab.</details>', 'Wire a dialog and test Tab, Escape and focus restoration.'],
    ['Debugging, SEO and progressive enhancement', 'Inspect DOM, accessibility tree, Network and Console. Keep core content meaningful before JavaScript adds behavior.', '<p>Interactive filtering requires JavaScript; the full list remains available.</p>', 'Break an image path, duplicate an id and omit a label; find and fix each issue.']
  ],
  css: [
    ['Syntax, selectors and combinators', 'A CSS rule is a selector plus declarations. Descendant and child combinators match different relationships.', '.card > p { color: #17365d; }', 'Style only a direct summary paragraph and inspect matched rules.'],
    ['Cascade, specificity and inheritance', 'The cascade resolves origin, layers, specificity and order. Inheritance passes selected properties from ancestors.', '.card { color: #17365d; } .card .error { color: #a00020; }', 'Create competing rules and explain the browser’s winner.'],
    ['Values, units and box model', 'Use lengths, percentages, rem, viewport units and logical properties deliberately. Content, padding, border and margin form the box model.', 'box-sizing: border-box; max-width: 100%;', 'Make a card fit a narrow viewport without hiding content.'],
    ['Typography and color', 'Readable line length, line height, contrast and recognizable links matter more than decorative type choices.', 'body { font-size: 1rem; line-height: 1.6; }', 'Review a page at 200% zoom and fix its type and contrast.'],
    ['Flexbox', 'Flexbox arranges one-dimensional groups. Use gap, alignment and flexible growth before fixed offsets.', '.toolbar { display: flex; gap: 1rem; flex-wrap: wrap; }', 'Build a toolbar that keeps every action reachable at 320px.'],
    ['Grid', 'Grid defines two-dimensional tracks. repeat, fr, minmax and auto-placement make adaptive cards possible.', 'grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));', 'Render seven cards at wide, medium and narrow widths with no overflow.'],
    ['Responsive layout', 'Flexible sizing comes first; media and container queries respond to available space. Test long text and touch targets.', '@media (max-width: 40rem) { .layout { grid-template-columns: 1fr; } }', 'Make a dashboard one column narrow and three columns wide.'],
    ['States and focus', 'Hover, focus, disabled and error states must remain visible without color alone. Preserve the focus ring.', ':focus-visible { outline: 3px solid currentColor; }', 'Keyboard-test every control and fix an invisible focus state.'],
    ['Motion and reduced motion', 'Animation should support orientation, never gate understanding. Respect prefers-reduced-motion.', '@media (prefers-reduced-motion: reduce) { * { transition: none; } }', 'Add a subtle transition and a reduced-motion override.'],
    ['Overflow and browser debugging', 'Use DevTools computed styles, layout overlays and responsive mode to find overflow, unexpected margins and specificity problems.', 'outline: 1px solid red; /* temporary diagnostic */', 'Find the element causing horizontal scrolling and fix the root cause.'],
    ['Responsive dashboard lab', 'A useful dashboard keeps hierarchy, flexible cards, visible states and readable spacing across viewport sizes.', 'grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));', 'Build the responsive dashboard practice and record one design decision.']
  ],
  javascript: [
    ['Objects, prototypes and modules', 'Objects store named properties; modules make dependencies explicit. Keep pure transformations separate from DOM effects.', 'export function formatTicket(ticket) { return `${ticket.id}: ${ticket.title}`; }', 'Split ticket data, formatting and rendering into modules.'],
    ['DOM events and browser storage', 'Use textContent for untrusted text, event delegation for repeated controls and defensive JSON parsing for localStorage.', 'const saved = JSON.parse(localStorage.getItem("tickets") || "[]");', 'Build the ticket list lab and prove angle-bracket input stays text.']
  ],
  react: [
    ['JSX, lists and props', 'JSX describes UI; props are read-only inputs and stable keys preserve identity when lists reorder.', 'tickets.map(ticket => <Ticket key={ticket.id} ticket={ticket} />)', 'Render a ticket list with a loading, empty and error state.'],
    ['Children and data flow', 'children composes wrappers. Keep source data in one owner and pass callbacks when a child requests a change.', 'function Panel({ children }) { return <section>{children}</section>; }', 'Extract a Panel and an action child without mutating props.'],
    ['Pure rendering and derived state', 'Rendering should calculate UI. Store the minimum source state and derive counts, filters and labels.', 'const openCount = tickets.filter(t => t.status === "open").length;', 'Remove duplicated state from a ticket summary.'],
    ['State updates and forms', 'State updates schedule renders. Use functional updates for queued changes and controlled values for forms.', 'setTickets(previous => [...previous, ticket]);', 'Build add, edit and validation flows for a ticket form.'],
    ['Reducers and context', 'Reducers make complex transitions explicit; context shares values across a tree without prop drilling.', 'function reducer(state, action) { switch (action.type) { case "add": return ...; } }', 'Move ticket transitions into a reducer and share the summary value.'],
    ['Refs and effects', 'Refs hold DOM or mutable values without rendering. Effects synchronize external systems and must clean up.', 'useEffect(() => { const id = setInterval(refresh, 5000); return () => clearInterval(id); }, [refresh]);', 'Add a timer with cleanup and verify no duplicate interval after remount.'],
    ['Fetching, search and failure states', 'Treat loading, empty, error and success as explicit UI states. Cancel stale requests when intent changes.', 'const controller = new AbortController(); fetch(url, { signal: controller.signal });', 'Build the searchable ticket board and simulate a failed request.'],
    ['Performance and memoization', 'Profile before memoizing. Stable keys, smaller renders and correct state ownership usually matter more than adding memo everywhere.', 'Use a profiler trace to find an expensive render before changing code.', 'Measure a slow list, then improve one verified bottleneck.'],
    ['Testing React behavior', 'Test roles, labels, visible states and user flows. Avoid coupling tests to private implementation details.', 'screen.getByRole("button", { name: "Save" });', 'Write a behavior test for invalid submission and success.']
  ],
  nextjs: [
    ['App Router files and navigation', 'Folders define segments; page, layout, loading and not-found files shape a route. Link handles internal navigation.', 'app/tickets/[id]/page.tsx', 'Build a list, dynamic detail route and useful not-found page.'],
    ['Fetching, caching and revalidation', 'Choose freshness for public or user-specific data. Revalidate when cached data should be refreshed rather than fetched every request.', 'fetch(url, { next: { revalidate: 60 } });', 'Explain the freshness choice for a public list and private dashboard.'],
    ['Route handlers and metadata', 'Route handlers return deliberate status codes; metadata makes a page understandable to browsers and search systems.', 'export async function POST(request) { return Response.json(data, { status: 201 }); }', 'Add POST 201/400 cases and descriptive metadata.']
  ],
  dotnet: [
    ['HTTP pipeline, routing and DI', 'Middleware runs in order. Routing selects an endpoint and dependency injection supplies services at deliberate lifetimes.', 'app.MapGet("/tickets/{id:int}", (int id, ITicketStore store) => ...);', 'Add list/detail routes and inject an in-memory store.'],
    ['DTOs, validation and errors', 'Separate request DTOs from persistence entities. Validate input and return consistent errors.', 'record CreateTicketRequest(string Title);', 'Return 201 for valid create and 400 for blank title.'],
    ['EF Core and migrations', 'Use a data context, constraints and migrations. Query one row rather than loading a whole table.', 'db.Tickets.SingleOrDefaultAsync(ticket => ticket.Id == id);', 'Create a migration and verify it works against existing rows.']
  ],
  node: [
    ['Middleware, errors and graceful shutdown', 'Await promises, handle rejected work and close servers/pools gracefully. Middleware order affects every request.', 'process.on("SIGTERM", async () => { await server.close(); await pool.end(); });', 'Simulate a dependency failure and a shutdown signal.'],
    ['Express with PostgreSQL lab', 'Use a connection pool, parameterized queries, transactions and ownership checks in an API that persists after restart.', 'SELECT * FROM tickets WHERE id = $1 AND owner_id = $2', 'Run the lab for GET/POST/PATCH, injection text and wrong-owner access.'],
    ['Auth, security and tests', 'Authentication identifies a caller; authorization decides whether they can access a resource. Test the route contract across failure paths.', 'A wrong owner gets 403, not an empty 200 response.', 'Test anonymous, owner and other-owner requests with safe logs.']
  ],
  sql: [
    ['SELECT, filters, joins and aggregates', 'WHERE filters before grouping; JOIN combines tables; GROUP BY aggregates and HAVING filters groups. LEFT JOIN keeps unmatched rows.', 'SELECT u.id, COUNT(t.id) FROM users u LEFT JOIN tickets t ON t.owner_id=u.id GROUP BY u.id;', 'Count tickets per user including users with zero.'],
    ['Writes, transactions and isolation', 'Transactions keep related writes atomic. Isolation affects what concurrent work can observe; rollback must be tested, not assumed.', 'BEGIN; UPDATE tickets SET owner_id=$1 WHERE id=$2; COMMIT;', 'Force a failure during a transfer and prove both writes roll back.']
  ],
  architecture: [
    ['HTTP, DNS and browser flow', 'Trace DNS, TLS, request, response, parsing, layout and paint. A blank screen can be a script or CSS failure after a successful response.', 'Network status, Console error and rendered DOM answer different questions.', 'Trace a stale ticket page and separate cache, API, database and UI hypotheses.']
  ],
  interviews: [
    ['Browser and JavaScript drills', 'Practice arrays, strings, maps, complexity, HTTP, closures, the event loop and failure states with definition, behavior, example and trade-off.', 'A good answer explains why the behavior occurs, not only the preferred API.', 'Solve one timed drill aloud and write the edge cases before coding.']
  ]
};

for (const section of sections) {
  const items = nested[section.slug] || [];
  for (const item of items) section.lessons.push({ id: `${section.slug}-${section.lessons.length}`, title: item[0], learn: item[1], example: item[2], practice: item[3], check: 'I can demonstrate this result and explain what changed.', reference: section.notion });
}

export const lessonCount = sections.reduce((total, section) => total + section.lessons.length, 0);
