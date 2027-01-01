export const addedLessons = [
  {
    section: 'web-introduction', id: '448c60f05c4d81b6bc38f38e735552e1', title: 'Intro 04 — data models and a complete feature',
    content: `## Learn

Represent a domain with identifiers and relationships. A ticket has a title, status and owner; a comment references a ticket. Define request data, response data and database constraints. Trace create, list, update and delete across UI, API and database.

## Example

\`\`\`txt
Ticket { id, title, status, ownerId }
Comment { id, ticketId, body }
\`\`\`

## Practice

Write acceptance cases for adding a ticket: valid input, blank title, duplicate action, network failure and wrong owner.

## Check

Each case has a visible UI outcome and an API or database rule.

## Reference

[MDN web getting started](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started)`
  },
  {
    section: 'testing', id: 'testing-unit-integration-e2e', title: 'Testing 01 — choose the right test',
    content: `## Learn

A unit test checks a small rule in isolation. An integration test checks parts working together, such as a route and database. An end-to-end test checks a user journey in a browser. Pick the smallest test that proves the behavior you care about.

## Example

\`\`\`js
function canClose(ticket, user) {
  return ticket.ownerId === user.id && ticket.status === 'open';
}
console.assert(canClose({ ownerId: 2, status: 'open' }, { id: 2 }));
\`\`\`

## Practice

List three ticket risks: incorrect permission, broken database write and unusable form. Choose a test level for each, then include a success and failure case.

## Check

Each test names the behavior, the boundary and the expected observable result. A private ticket is never accessible to a different user.

## Further reading

[Testing Library](https://testing-library.com/docs/) · [Node test runner](https://nodejs.org/api/test.html)`
  },
  {
    section: 'testing', id: 'testing-ui-api-regression', title: 'Testing 02 — UI and API regression checks',
    content: `## Learn

UI tests should interact through labels and roles that a person can use. API tests should assert status, response shape, validation and authorization. Avoid tests that pass only because they inspect private implementation details.

## Example

\`\`\`js
const response = await fetch('/tickets/42');
if (!response.ok) throw new Error('Ticket failed to load');
\`\`\`

## Practice

Test a create form with blank input, valid input and a failed server response. Then test an API's 201, 400, 401, 403 and 404 cases.

## Check

The tests fail when visible behavior or the HTTP contract breaks. Test data is isolated so repeated runs give the same result.

## Further reading

[Testing Library guiding principles](https://testing-library.com/docs/guiding-principles/)`
  },
  {
    section: 'debugging', id: 'debugging-boundaries', title: 'Debugging 01 — locate the failing boundary',
    content: `## Learn

First reproduce the symptom and record the expected result. Inspect browser Console and Network, then API logs and database state. A 200 response proves the server answered; it does not prove the page rendered correctly. Change one hypothesis at a time.

## Example

If a ticket appears stale, inspect the response body before changing UI state. If the body is new, investigate cache or rendering; if old, investigate the API and data store.

## Practice

Simulate a failed request. Write three hypotheses, one piece of evidence for each, and the first reversible fix you would try.

## Check

You can identify the failing layer and explain which observation ruled out the other layers.

## Further reading

[MDN Network monitor](https://developer.mozilla.org/en-US/docs/Tools/Network_Monitor)`
  },
  {
    section: 'debugging', id: 'debugging-races', title: 'Debugging 02 — request races and stale state',
    content: `## Learn

Two requests may finish in a different order from the one in which they started. A stale result must not replace the latest user intent. Abort old requests or compare a request token before applying a response.

## Example

\`\`\`js
let latest = 0;
async function search(query) {
  const request = ++latest;
  const result = await load(query);
  if (request === latest) show(result);
}
\`\`\`

## Practice

Start searches for A and then B, but make A finish last. Demonstrate the wrong result before the fix and the correct result afterward.

## Check

The UI always displays the response for the latest query. Loading and error states also correspond to the latest request.`
  },
  {
    section: 'deployment', id: 'deployment-release', title: 'Deployment 01 — build and release safely',
    content: `## Learn

A release builds source into an artifact, supplies runtime configuration, applies compatible schema changes, starts the service and verifies a user journey. Keep secrets out of source and browser bundles. A rollback plan names a trigger and a tested recovery action.

## Example

Deploy a backward-compatible database column before code that uses it. Verify the new route on staging, then promote the same build artifact.

## Practice

Write a checklist for a ticket API release: build, tests, environment variables, migration, health check, create-ticket smoke test and rollback trigger.

## Check

The checklist can be run by someone else and states what to observe before declaring success.

## Further reading

[The Twelve-Factor App](https://12factor.net/)`
  },
  {
    section: 'deployment', id: 'deployment-observability', title: 'Deployment 02 — health, logs and rollback',
    content: `## Learn

Liveness says a process should keep running. Readiness says it can accept traffic. Structured logs and request IDs help trace failures across UI, API and database. Record useful facts without logging tokens or personal data.

## Example

\`\`\`json
{"requestId":"abc123","route":"POST /tickets","status":400,"reason":"invalid_title"}
\`\`\`

## Practice

Trace one request ID through a failed ticket submission. Define an error-rate threshold that causes the deployment to stop or roll back.

## Check

The failing request can be found without exposing secrets, and the rollback decision is explicit.`
  },
  {
    section: 'accessibility', id: 'accessibility-keyboard', title: 'Accessibility 01 — semantics and keyboard',
    content: `## Learn

Use native buttons for actions, links for navigation and labels for controls. Test the page without a mouse. Focus must be visible and order should follow the reading flow. A custom clickable div does not acquire keyboard behavior simply by adding a click handler.

## Example

\`\`\`html
<label for="title">Ticket title</label>
<input id="title" name="title" required>
<button type="submit">Create ticket</button>
\`\`\`

## Practice

Tab through a form, submit with Enter and test errors at 200% zoom. Replace one clickable span with a semantic control.

## Check

Every action is reachable, focus is visible and the label names the field.

## Further reading

[W3C Web Accessibility Initiative](https://www.w3.org/WAI/fundamentals/accessibility-intro/)`
  },
  {
    section: 'accessibility', id: 'accessibility-errors', title: 'Accessibility 02 — clear errors and feedback',
    content: `## Learn

An error must tell a person what happened and how to fix it. Pair an error summary with inline field feedback when a form has multiple problems. Do not use color as the only signal. Announce asynchronous outcomes in a suitable status region.

## Example

\`\`\`html
<input id="email" aria-describedby="email-error" aria-invalid="true">
<p id="email-error">Enter a valid email address.</p>
\`\`\`

## Practice

Add a blank-title error, a network-failure message and a success confirmation to a ticket form. Test with keyboard and an accessibility inspector.

## Check

Each message is understandable without color and points to a useful next action.`
  },
  {
    section: 'security', id: 'security-input', title: 'Security 01 — treat input as untrusted',
    content: `## Learn

Validate external data at the server boundary. Parameterize SQL, render untrusted text as text, and give each user only the actions their identity permits. Client validation helps feedback but does not enforce security.

## Example

\`\`\`js
await pool.query('SELECT * FROM tickets WHERE id = $1 AND owner_id = $2', [id, user.id]);
\`\`\`

## Practice

Submit HTML-like text, SQL-like text, a blank title, an oversized title and another user's ticket ID. Record the expected response for each.

## Check

Input remains data, invalid requests fail clearly and a wrong owner cannot read a ticket.

## Further reading

[OWASP Top 10](https://owasp.org/www-project-top-ten/)`
  },
  {
    section: 'security', id: 'security-sessions', title: 'Security 02 — sessions and secrets',
    content: `## Learn

Authentication identifies a caller; authorization decides whether that caller may access a particular record. Keep secrets in server runtime configuration. Use secure cookie settings where sessions are cookie based, and never log full credentials or reset tokens.

## Example

Knowing /tickets/42 is not permission to open it. Check owner ID on every read, update and delete.

## Practice

Audit a ticket route for missing ownership checks, leaked environment variables and unsafe logs. Test anonymous, owner and wrong-owner requests.

## Check

The server enforces access to every sensitive operation and no secret is present in the browser bundle or logs.`
  }
];

