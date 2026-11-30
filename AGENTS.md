# MoveEasy Memory Tags

QR codes on gifts, moving boxes and keepsakes that open a page with a
message, photos, video and voice. React frontend, Node backend, SQLite
through Prisma. See `_docs/plan.md` for the specification.

## Layout

- `shared/` - pure TypeScript used by both sides: Zod schemas, tag codes,
  the visitor access rules, box numbering and contents search. No DOM, no
  Node APIs
- `frontend/` - React + Vite app. `src/api/` is the services layer: the
  interface in `types.ts`, the mock in `mock/`, the HTTP client in `http/`
- `frontend-modern/` - the same app with the modern look (#109), a copy of
  `frontend/` kept beside it for comparison; `npm run dev:modern`. This is
  what `npm start` and the Docker image serve. Its look
  is in `_docs/design-system-modern.md`. A fix to a page goes into both
- `backend/` - Express API. `src/store/` holds the `Store` interface and
  its two implementations (memory, Prisma). Routes never touch Prisma
  directly. `DATABASE_URL` picks SQLite (`file:`) or Postgres
  (`postgresql://`); a schema change goes into both
  `prisma/schema.prisma` and `prisma/postgres/schema.prisma`, with a
  migration for each
- `e2e/` - Playwright tests against the running app; `e2e/tests/features/`
  has one spec per feature, each with its own `e2e-test` issue; `e2e/stack/`
  holds the integration tests for the Docker Compose stack
- `observability/` - local OpenTelemetry Collector, Prometheus, Loki, Tempo and
  Grafana; the MoveEasy dashboard and alert rules; `provision.mjs` puts them
  into Grafana Cloud. `backend/src/telemetry/` is the app side (#103-#105)
- `on-call-engineer/` - the AI on-call agent's prompt and the local alert
  poller; `.github/workflows/on-call.yml` is the hosted one (#106).
  `_docs/devops.md` explains dev/prod, promotion, telemetry and alerts
- `deploy/` - production Compose override, Caddyfile, AWS CloudFormation
  template and the deploy script (`deploy/aws/README.md`); Render steps in
  `deploy/render/README.md` for the root `render.yaml`
- `openapi.yaml` - the API contract. The backend and the HTTP client must
  match it. Each `operationId` is the name of an `Api` method in
  `frontend/src/api/types.ts`; `backend/test/openapi.test.ts` fails if a
  method and an operation do not pair up, so change both together
- `_docs/` - how we work and what we build

## Documents

Read only what the task needs:

- `_docs/process.md` - issues, iterations, roles, lifecycle
- `_docs/task-template.md`, `_docs/bug-template.md` - shape of an issue
- `_docs/team/pm.md`, `_docs/team/software-engineer.md`,
  `_docs/team/qa-engineer.md` - the three roles
- `_docs/design-system.md` - read before touching any screen
  (`_docs/design-system-modern.md` for `frontend-modern/`)
- `_docs/testing-guidelines.md` - read before writing tests
- `_docs/plan.md` - the spec; `_docs/stack.md` - why this stack

## Commands

- `npm install` - install every workspace
- `npm run dev` - backend on :8787 and frontend on :5173 together
- `npm run dev:mock` - frontend only, with the mock service
- `npm run dev:modern`, `npm run dev:modern:mock` - the same for `frontend-modern/` on :5174
- `npm test` - every unit and API test in every workspace, once
- `npm test -w backend` - one workspace; `npx vitest run path/to/file`
  inside a workspace - one file
- `npm run build` - type-check and build everything
- `npm run e2e` - Playwright end-to-end tests (builds and starts the app
  on :8788 with its own database). `E2E_BASE_URL=...` runs them against an
  app that is already running instead
- `npm run test:postgres -w backend` - the backend tests on Postgres at
  `TEST_POSTGRES_URL` (default `postgresql://moveeasy:moveeasy@localhost:5432/moveeasy`)
- `docker compose up --build` - the app with Postgres on :8100
- `npm run test:stack` - build the Compose stack, run `e2e/stack` and the
  Playwright suite against it, remove it
- `npm run build && npm start` - the built app and the API on one port
  (:8787), like production
- `docker compose -f observability/docker-compose.yaml up -d` - the local
  observability stack (Grafana on :3000); `OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318 npm start`
  sends the app's telemetry to it
- `node on-call-engineer/on-call.mjs` - the local on-call agent (polls Grafana's alerts)
- `npm run db:migrate -w backend`, `npm run db:seed -w backend` - Prisma

## Rules

- Dependencies are pinned exactly. Do not add one without saying why in
  the issue comment
- Validation rules live in `shared/src/schemas.ts` and nowhere else. The
  frontend, the mock and the backend all import them
- The frontend talks to data only through `src/api/` (the services
  interface). Components never call `fetch`
- The backend talks to data only through the `Store` interface. Only
  `backend/src/store/prisma-store.ts` imports Prisma
- Privacy is enforced on the server. The public endpoint never sends a
  message or media the visitor may not see, whatever the client asks
- User text goes into the page as React text, never through
  `dangerouslySetInnerHTML`
- Times are ISO strings in UTC in the API; the UI shows local time
- A rule both the mock and the backend apply (privacy, PIN lockout, scan
  counting, ending unlocks) is a function in `shared/src/access.ts`, called
  from both. Never write it twice
- Every page or panel that loads data catches the error and shows
  `ui/LoadError.tsx` (message, and Retry for no connection or 5xx). Never
  turn a failed load into an empty list
- A new user action or failure mode gets a metric in
  `backend/src/telemetry/metrics.ts` (with `environment` and `version`), and
  the dashboard JSON if people should see it
- Every change keeps `npm test` and `npm run build` green
- Commit after every meaningful step; messages reference the issue:
  `Add the PIN form (#15)`
- When a correction is made during a session, update the document it
  belongs to (this file, the design system or the testing guidelines)
