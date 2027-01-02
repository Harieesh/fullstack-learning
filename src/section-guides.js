// Original section introductions. Detailed lessons are loaded from the course archive.
export const sectionGuides = {
  'web-introduction': {
    theory: 'A fullstack application has a browser, a server, and usually a database. The browser presents the interface and sends HTTP requests. The server checks identity and input, applies business rules, and reads or writes persistent data. A response carries a status code and often JSON; the browser uses it to update the screen. Trace one user action across every boundary to understand where a failure can happen.',
    ideas: ['A URL identifies a resource; an HTTP method describes the intended action.', 'A 2xx response means success, while 4xx and 5xx responses describe different failures.', 'Client checks help usability, but the server must validate every request.'],
    flow: [['Browser', 'User submits a form'], ['HTTP request', 'Method, URL, headers, body'], ['Server', 'Validate and apply rules'], ['Database', 'Persist or read records'], ['Response', 'Status and data return to UI']],
    caption: 'Follow a form submission from the browser to stored data and back.'
  },
  html: {
    theory: 'HTML describes the meaning and structure of a page. Headings create an outline; landmarks identify major regions; links navigate; buttons perform actions. Browsers and assistive technology understand these native elements before CSS or JavaScript runs. Forms connect labels to controls and give the browser useful input types and validation hints. Start with a readable document, then add appearance and behavior.',
    ideas: ['Use one meaningful page heading and nest later headings in a logical order.', 'Choose a link for navigation and a button for an action.', 'Pair every form control with a visible label and clear error text.'],
    flow: [['Document', 'HTML page'], ['Landmarks', 'Header, main, footer'], ['Content', 'Headings, articles, lists'], ['Interaction', 'Links, buttons, forms']],
    caption: 'Semantic structure makes the same page understandable to people and software.'
  },
  css: {
    theory: 'CSS turns document structure into a layout. The cascade decides which declaration wins through origin, importance, specificity, and order. Every element also has a box made of content, padding, border, and margin. Normal flow is a strong starting point; Flexbox aligns items along one axis, while Grid places items in rows and columns. Responsive design lets content adapt to available space and text size.',
    ideas: ['Use flexible widths and minmax values instead of hard-coded screen assumptions.', 'Check the computed style when a rule appears not to work.', 'Test narrow screens, long text, zoom, and keyboard focus.'],
    flow: [['HTML element', 'Meaning and content'], ['Cascade', 'Winning declarations'], ['Box model', 'Size and spacing'], ['Layout', 'Flow, Flexbox, Grid'], ['Viewport', 'Responsive result']],
    caption: 'CSS resolves rules, sizes boxes, and lays them out within the viewport.'
  },
  javascript: {
    theory: 'JavaScript adds behavior to a web page. Values and functions express rules; arrays and objects model collections; the DOM represents the document in memory. Event listeners react to user actions. Asynchronous operations such as fetch return promises, so the interface must handle loading, success, empty, and error states. Keep pure data transformations separate from browser side effects so each is easier to test.',
    ideas: ['Use const for stable bindings and strict equality for comparisons.', 'Update untrusted text with textContent rather than HTML injection.', 'Check response.ok after fetch and guard against stale requests.'],
    flow: [['User event', 'Click or input'], ['Handler', 'Read current state'], ['Logic', 'Transform data'], ['Async work', 'Fetch or storage'], ['DOM update', 'Show a clear result']],
    caption: 'An event starts a state change; the visible page reflects the outcome.'
  },
  typescript: {
    theory: 'TypeScript checks JavaScript programs before they run. Types document expected shapes and catch mismatches while editing or building. Unions model alternative states; narrowing proves which branch is active. Generics connect input and output types without losing detail. Types disappear at runtime, so data from a network request, form, or storage still needs validation before the application trusts it.',
    ideas: ['Represent loading, success, and error as a discriminated union.', 'Use unknown for external data until a runtime check narrows it.', 'Prefer a clear type over an assertion that hides uncertainty.'],
    flow: [['External JSON', 'Unknown at runtime'], ['Validator', 'Check fields and values'], ['Typed model', 'Safe to use in code'], ['Compiler', 'Catch incompatible uses']],
    caption: 'Runtime validation establishes trust; static types preserve it through the codebase.'
  },
  git: {
    theory: 'Git records a sequence of snapshots of a project. The working tree holds edits, the staging area selects the next snapshot, and a commit records it with a message. Branches point to different lines of work. A merge combines histories and may require a human decision when both branches changed the same area. Inspect diffs before committing and run the project after resolving a conflict.',
    ideas: ['Stage only the files intended for one focused change.', 'Use git diff and git status to understand what will be committed.', 'Resolve conflicts by choosing the correct combined behavior, then test it.'],
    flow: [['Working tree', 'Edit files'], ['Stage', 'Select changes'], ['Commit', 'Record snapshot'], ['Branch', 'Share or merge work']],
    caption: 'A small, reviewable change moves from edits to a commit and then a branch.'
  },
  react: {
    theory: 'React describes the interface as a tree of components. Props pass data down; state stores values that change over time. Rendering derives visible UI from current props and state. Events request state changes, which trigger a new render. Effects are for synchronizing with systems outside React, such as a network subscription, and need cleanup when that synchronization ends.',
    ideas: ['Keep one source of truth for each piece of state.', 'Derive filtered or counted values during render when possible.', 'Use stable keys so list items keep the right identity.'],
    flow: [['Props + state', 'Current inputs'], ['Component', 'Return UI description'], ['Rendered UI', 'Visible page'], ['Event', 'Update state'], ['Re-render', 'Show new result']],
    caption: 'React repeats the render step whenever relevant state changes.'
  },
  nextjs: {
    theory: 'Next.js builds on React with routing and server rendering. In the App Router, folders define URL segments and page files render route content. Server components can read server-side data without shipping that code to the browser. Client components handle browser state and event handlers. Keep secrets and authorization checks on the server, and choose static, revalidated, or request-time rendering according to how fresh the data must be.',
    ideas: ['Use layouts for shared structure and dynamic segments for resource IDs.', 'Move only interactive parts across the client boundary.', 'Validate mutations and permissions on the server.'],
    flow: [['URL', 'Match route segment'], ['Server component', 'Load trusted data'], ['HTML', 'Initial page'], ['Client component', 'Handle interaction']],
    caption: 'A route starts on the server and can add client interaction where needed.'
  },
  dotnet: {
    theory: '.NET web APIs run C# code on the server. A request passes through middleware before a route handler receives it. The handler can use dependency injection to call services that own business rules and repositories that access data. Typed request and response models make contracts explicit. Async operations let the server wait for I/O without holding a thread for the whole wait.',
    ideas: ['Place authentication and error middleware in a deliberate order.', 'Use DTOs to separate public API input from database entities.', 'Return clear status codes for created, invalid, missing, and forbidden results.'],
    flow: [['HTTP request', 'Route and method'], ['Middleware', 'Cross-cutting checks'], ['Endpoint', 'Bind and validate input'], ['Service', 'Business rules'], ['Storage', 'Read or write data']],
    caption: 'Each server layer has a specific responsibility in the request path.'
  },
  node: {
    theory: 'Node.js runs JavaScript outside the browser. It is well suited to I/O-heavy servers because waiting for network or file operations does not block all other work. Synchronous CPU-heavy loops still block the event loop. Modules organize code, environment variables provide deployment configuration, and graceful shutdown lets the process finish in-flight work before exiting.',
    ideas: ['Use asynchronous APIs for I/O and avoid expensive synchronous request work.', 'Fail clearly if required configuration is missing.', 'Close servers and database pools when the process receives a shutdown signal.'],
    flow: [['Incoming request', 'Handler starts'], ['Async I/O', 'Work waits externally'], ['Event loop', 'Serve other work'], ['Completion', 'Continue handler'], ['Response', 'Send result']],
    caption: 'The event loop keeps processing while asynchronous I/O is pending.'
  },
  express: {
    theory: 'Express is a small Node.js framework for HTTP routes and middleware. Middleware runs in registration order, so JSON parsing, logging, authentication, routes, and error handling must be placed deliberately. A route should validate input, call a service, and return a consistent response. Database queries must be parameterized, and ownership checks belong on the server.',
    ideas: ['Put JSON parsing before handlers that read the body.', 'Put protected routes behind authentication and authorization checks.', 'Forward failures to one error handler with a consistent error shape.'],
    flow: [['Request', 'Method and path'], ['Middleware', 'Parse and authenticate'], ['Route', 'Validate input'], ['Service', 'Apply rules'], ['Error handler', 'Format failures']],
    caption: 'Express processes a request in the order middleware and routes are registered.'
  },
  sql: {
    theory: 'A relational database stores records in tables and links them with keys. Constraints keep invalid data out even when an application has a bug. SQL queries filter rows, join related tables, and aggregate results. Transactions make a group of writes succeed or fail together. Indexes speed selected reads but add storage and write cost, so they should follow actual query needs.',
    ideas: ['Use primary and foreign keys to express relationships.', 'Use parameterized queries instead of joining user input into SQL text.', 'Use transactions for changes that must stay consistent together.'],
    flow: [['Tables', 'Rows and columns'], ['Keys', 'Relationships'], ['Query', 'Filter and join'], ['Transaction', 'Atomic changes'], ['Index', 'Faster lookup']],
    caption: 'Schema rules protect data while queries and transactions read and change it.'
  },
  testing: {
    theory: 'Tests provide evidence that important behavior works. Unit tests check isolated rules quickly. Integration tests verify boundaries such as an API and database. End-to-end tests follow a user journey through the running system. Choose the smallest test that can prove the risk you care about, and assert observable results rather than private implementation details.',
    ideas: ['Cover success, invalid input, missing data, and permission failures.', 'Use accessible names when finding controls in UI tests.', 'Keep tests deterministic by controlling time, data, and network responses.'],
    flow: [['Unit', 'Pure rule'], ['Integration', 'Multiple components'], ['End to end', 'User journey'], ['Confidence', 'Evidence across boundaries']],
    caption: 'Different test levels answer different questions about the same feature.'
  },
  architecture: {
    theory: 'Architecture is the set of boundaries and decisions that shape a system. The UI owns presentation, an API owns public contracts, domain code owns rules, and persistence owns storage. Separating those responsibilities helps one part change without rewriting everything else. Caches and queues can improve performance or reliability, but they introduce freshness, retries, and observability problems that must be designed deliberately.',
    ideas: ['Draw the data flow and assign each rule to one owner.', 'Keep request and error contracts stable across internal changes.', 'Add a cache or queue only after naming the problem it solves and its failure mode.'],
    flow: [['UI', 'Display and interaction'], ['API', 'Contract and access'], ['Domain', 'Business rules'], ['Persistence', 'Durable records'], ['Operations', 'Logs and metrics']],
    caption: 'Clear ownership makes changes easier to reason about and operate.'
  },
  debugging: {
    theory: 'Debugging is a process of reducing uncertainty. Reproduce the problem, state what should happen, and locate the first point where reality differs. Browser Network and Console panels show client behavior; server logs show request handling; database queries show stored state. Form a testable hypothesis, change one variable, and verify the result before making a permanent fix.',
    ideas: ['Record the exact steps, input, and observed output.', 'Trace a request ID or timestamp across browser and server boundaries.', 'Add a regression test for a bug that is likely to return.'],
    flow: [['Reproduce', 'Stable steps'], ['Observe', 'Collect evidence'], ['Hypothesize', 'Predict cause'], ['Test', 'Change one variable'], ['Verify', 'Confirm full path']],
    caption: 'Each step narrows the possible causes before code changes.'
  },
  deployment: {
    theory: 'Deployment turns a working codebase into a running service for users. A build packages code, configuration supplies environment-specific values, and a release moves the artifact to a host. Database migrations and secrets need special care because a release can affect live data. Health checks, logs, metrics, and rollback plans show whether the service is actually working after release.',
    ideas: ['Keep secrets outside source control and expose only public configuration to browsers.', 'Run build and tests before release, then verify a real user path.', 'Plan how to reverse a bad release and how migrations interact with older code.'],
    flow: [['Source', 'Reviewed change'], ['Build', 'Create artifact'], ['Release', 'Deploy with config'], ['Observe', 'Health and logs'], ['Rollback', 'Recover if needed']],
    caption: 'A release is complete only after the running system is verified.'
  },
  accessibility: {
    theory: 'Accessibility means people can perceive, operate, and understand the interface with different devices and abilities. Semantic HTML gives controls names and roles. Keyboard support, visible focus, sufficient contrast, readable text, and clear errors make workflows usable. Test with keyboard and screen reader behavior as well as visual inspection; automated checks cannot judge every interaction.',
    ideas: ['Ensure every action works without a mouse.', 'Give controls visible labels and connect error text to the relevant input.', 'Check text at narrow widths and high zoom without losing content.'],
    flow: [['Structure', 'Semantic HTML'], ['Interaction', 'Keyboard and focus'], ['Presentation', 'Contrast and resize'], ['Feedback', 'Errors and status'], ['Test', 'Human and automated checks']],
    caption: 'Accessibility depends on structure, interaction, presentation, and feedback together.'
  },
  security: {
    theory: 'Security protects data and operations at each trust boundary. Authentication identifies a user; authorization decides what that user may do. Validate input on the server, encode output to reduce injection risk, and use parameterized SQL. Protect secrets and sessions, use HTTPS, and log useful security events without exposing sensitive values. The browser is never a trusted authority for permission decisions.',
    ideas: ['Check ownership on every protected read and write.', 'Treat request bodies, query strings, and external data as untrusted.', 'Use secure cookie settings and avoid storing secrets in client code.'],
    flow: [['Untrusted input', 'Browser request'], ['Authenticate', 'Establish identity'], ['Authorize', 'Check permission'], ['Validate', 'Check data shape'], ['Execute', 'Safe query and response']],
    caption: 'Every request crosses a trust boundary before it reaches protected data.'
  },
  dsa: {
    theory: 'Data structures organise data so the operations you need are cheap; algorithms are step-by-step procedures that transform input into output. Choose a structure by the operations it must support (lookup, insert, ordering, priority) and measure the choice with Big-O time and space. Most problems reduce to a handful of patterns: two pointers, sliding windows, hashing, stacks, binary search, tree and graph traversal, heaps, greedy choices, backtracking, and dynamic programming.',
    ideas: ['State the complexity of a brute-force solution before optimising it.', 'Pick the data structure from the operations you need most often.', 'Test empty, single-item, duplicate, and very large inputs.'],
    flow: [['Understand', 'Inputs, limits, examples'], ['Brute force', 'Correct first, then measure'], ['Pattern', 'Pick structure and technique'], ['Implement', 'Small, traced steps'], ['Verify', 'Edge cases and Big-O']],
    caption: 'Understand the problem, find the pattern, then prove it with tests and complexity.'
  },
  'system-design': {
    theory: 'System design starts with the user action, expected traffic, and the data that must remain correct. Draw the request path and decide which component owns each change. Estimate peak load before adding caches or queues. Explain failures, retries, recovery, and the measurements that show whether the design meets its goals.',
    ideas: ['State measurable requirements and peak traffic assumptions.', 'Keep data ownership and API contracts explicit.', 'Add caches and queues only with freshness and retry rules.'],
    flow: [['Requirements', 'Users, scale, latency'], ['Contract', 'API and data model'], ['Request path', 'Services and storage'], ['Failure plan', 'Timeouts and recovery'], ['Measure', 'Metrics and alerts']],
    caption: 'Start from requirements, then trace data and failure paths.'
  },
  ai: {
    theory: 'Building with Claude and modern AI combines clear prompting, structured tool use, reusable Skills (SKILL.md), and the Model Context Protocol (MCP). Start with the simplest reliable workflow—chaining, routing, or parallel calls—and introduce an agent loop only when the task needs open-ended exploration. Protect users and systems with server-side API keys, strict tool schemas, evals, and least-privilege permissions.',
    ideas: ['Keep API keys on the server and validate every tool input before executing it.', 'Package repeatable workflows as Skills (SKILL.md) and project rules in CLAUDE.md.', 'Use MCP to connect tools cleanly and write evals before shipping prompt or model changes.'],
    flow: [['Prompt + Context', 'System rules, CLAUDE.md, RAG'], ['Model', 'Claude reasons and plans'], ['Tools & MCP', 'Execute schemas and skills'], ['Agent Loop', 'Observe results, iterate safely'], ['Evals & Safety', 'Verify quality and guardrails']],
    caption: 'Start with clear context, connect tools or skills safely, and verify outputs with evals.'
  },
  interviews: {
    theory: 'Technical interviews test how clearly you reason, build, and explain. Prepare a few projects you can describe from user problem to design, trade-offs, tests, and deployment. Practice small coding tasks with explicit assumptions and edge cases. For system questions, start with requirements and data flow before proposing technology. After an answer, explain what you would verify in a real project.',
    ideas: ['Use a short problem, action, result structure for project stories.', 'Clarify input, output, constraints, and failure cases before coding.', 'Explain trade-offs and tests instead of naming tools without context.'],
    flow: [['Clarify', 'Requirements'], ['Model', 'Data and boundaries'], ['Build', 'Small working solution'], ['Test', 'Normal and edge cases'], ['Explain', 'Trade-offs and next steps']],
    caption: 'A clear process makes your reasoning visible throughout the interview.'
  }
};
