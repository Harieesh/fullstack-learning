export const systemDesignLessons = [
  {
    section: 'system-design', id: 'system-design-01', title: 'System design 01 — requirements and capacity',
    content: `## Learn

Start a design with the user journey. Write functional requirements, quality goals, and explicit limits before naming services. Estimate requests per second, stored records, and peak traffic with stated assumptions. A rough calculation is useful because it shows which parts of a design need more evidence.

## Example

\u0060\u0060\u0060txt
100,000 active users × 4 requests per day = 400,000 requests per day
400,000 / 86,400 ≈ 5 requests per second on average
Plan for a peak several times higher and measure the real traffic.
\u0060\u0060\u0060

## Try it

Design a ticket system for a support team. State who creates tickets, who reads them, the expected volume, the target response time, and what happens during a temporary outage.

## Check your work

Your estimate has units, assumptions, and a peak case. Each requirement can be tested or measured.`
  },
  {
    section: 'system-design', id: 'system-design-02', title: 'System design 02 — APIs and data ownership',
    content: `## Learn

An API contract defines inputs, outputs, errors, and who may call an operation. Data ownership defines which service can change a record. Choose identifiers and database constraints before adding caches or queues. Keep the first design simple enough to explain one request from browser to durable storage.

## Example

\u0060\u0060\u0060sql
CREATE TABLE tickets (
  id bigint PRIMARY KEY,
  owner_id bigint NOT NULL,
  title text NOT NULL,
  status text NOT NULL CHECK (status IN ('open', 'closed'))
);
\u0060\u0060\u0060

## Try it

Specify POST /tickets and GET /tickets/:id. Include a successful response, invalid input, missing ticket, and a caller who does not own the ticket.

## Check your work

The API statuses and database constraints agree. One service owns ticket writes, and every protected read checks the caller.`
  },
  {
    section: 'system-design', id: 'system-design-03', title: 'System design 03 — caching and background work',
    content: `## Learn

A cache can reduce repeated reads, but it creates a freshness decision. A queue can move slow work out of a request, but it introduces retries and duplicate delivery. Add either only after identifying the latency or load problem it solves. Define how data is refreshed, how failed jobs are retried, and how duplicate work is made safe.

## Example

\u0060\u0060\u0060txt
Ticket created → database commit → enqueue notification
Worker receives job → checks idempotency key → sends notification
Ticket updated → invalidate the affected cached ticket view
\u0060\u0060\u0060

## Try it

Add email notifications to the ticket system. Decide whether the API should wait for email delivery, and describe the behavior when the worker runs the same job twice.

## Check your work

The user gets a clear response even if email is delayed. Retries cannot create duplicate user-visible effects.`
  },
  {
    section: 'system-design', id: 'system-design-04', title: 'System design 04 — scaling and failure',
    content: `## Learn

Scale the part that is under pressure, rather than every part at once. Stateless API instances can share load, while a database needs careful indexing, connection limits, and backup plans. Identify single points of failure and decide how the system should degrade when a dependency is unavailable.

## Example

\u0060\u0060\u0060txt
Browser → load balancer → API instances → database
                              ↓
                         notification queue
\u0060\u0060\u0060

## Try it

Assume ticket reads increase tenfold but writes do not. Name the measurement that confirms the bottleneck and the smallest change you would test first.

## Check your work

The design distinguishes read and write load, states a failure response, and includes a recovery path for stored data.`
  },
  {
    section: 'system-design', id: 'system-design-05', title: 'System design 05 — observability and trade-offs',
    content: `## Learn

A design is incomplete until operators can tell whether it works. Use request IDs, logs, metrics, and traces to follow important paths. Record trade-offs: a cache improves speed but can return stale data; a queue improves response time but makes delivery asynchronous. Revisit decisions when measurements change.

## Example

\u0060\u0060\u0060json
{"requestId":"req-42","route":"POST /tickets","status":201,"durationMs":84}
\u0060\u0060\u0060

## Try it

Choose three metrics for the ticket system and one alert. Explain how you would trace a failed ticket creation from browser request to database operation.

## Check your work

Every alert points to an action. The request path is traceable without logging private ticket content.`
  }
];
