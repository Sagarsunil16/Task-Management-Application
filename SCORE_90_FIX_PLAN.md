# Task Management Application - 90+ Score Fix Plan

Use this as the submission-night checklist. Work from **P0 to P2 in order**. Do not spend time polishing bonus features while a required feature, build, or test is broken.

## Current position

- Estimated current score: **60-68/100**
- Realistic score after all P0 and P1 fixes: **82-88/100**
- Target after P2 polish and a verified deployment: **90+/100**

## Definition of done

Before submission, all of these must be true:

- [x] Frontend production build passes with zero TypeScript errors.
- [x] Backend production build passes.
- [x] Frontend and backend unit tests pass.
- [ ] Registration, login, refresh, logout, and protected routes work in production.
- [ ] Every user can access only their own tasks.
- [ ] All required CRUD, filters, sorting, dashboard, and responsive flows work.
- [ ] README contains setup, variables, endpoints, screenshots, deployment links, and AI disclosure.
- [ ] `ARCHITECTURE.md` explains structure, schemas, authentication, decisions, and trade-offs.
- [ ] The deployed frontend and backend work together without CORS or cookie errors.

---

## P0 - Submission blockers

### 1. Make the frontend production build pass

**Files**

- `frontend/src/presentation/router/PublicRoute.tsx`
- `frontend/src/presentation/templates/AppLayout/AppLayout.tsx`

**Work**

- [x] Remove the unused `location` variables and their unused `useLocation` imports, or use them meaningfully.
- [x] Run the frontend production build.

**Acceptance criteria**

- [x] TypeScript reports no errors.
- [x] Vite generates `frontend/dist` successfully.

```powershell
cd frontend
npm run build
```

### 2. Fix the frontend test and accessibility defect

**File**

- `frontend/src/presentation/components/molecule/TaskCard/TaskCard.tsx`

**Work**

- [x] Add `aria-label="Edit task"` to the edit icon button.
- [x] Ensure the delete icon button, if present, has `aria-label="Delete task"`.
- [x] Check other icon-only buttons for accessible names.
- [x] Run all frontend tests.

**Acceptance criteria**

- [x] `TaskCard.test.tsx` passes without weakening its query.
- [x] All frontend tests pass.

```powershell
cd frontend
npm test -- --run
```

### 3. Add the required overdue dashboard count

The assignment explicitly requires an overdue task count. It is currently missing.

**Likely files**

- `backend/src/domain/dtos/task/TaskResponseDto.ts`
- `backend/src/repositories/taskRepository/TaskRepository.ts`
- `frontend/src/infrastructure/repositories/task/dtos/DashboardStatsDto.ts`
- `frontend/src/presentation/components/organisms/DashboardStats/DashboardStats.tsx`

**Work**

- [x] Add `overdue: number` to the backend and frontend dashboard types.
- [x] Count tasks where `dueDate < now` and `status != Done`, scoped to the authenticated user.
- [x] Return the overdue count from `/api/tasks/dashboard`.
- [x] Display an **Overdue** dashboard card with a warning/error colour.
- [x] Remove the comment that acknowledges overdue is missing.
- [x] Add a backend repository test that verifies the overdue ownership/status filter.

**Acceptance criteria**

- [x] The overdue query includes past-due tasks.
- [x] The overdue query excludes Done tasks.
- [x] The overdue query is scoped to the authenticated user's ID.

### 4. Make backend tests reliable and self-contained

Current backend tests time out when MongoDB is unavailable and leave open handles.

**Likely files**

- `backend/src/__tests__/setup.ts`
- `backend/jest.config.js`
- Backend unit and integration test files

**Work**

- [x] Separate pure unit tests from database integration tests.
- [x] Do not connect unit tests to MongoDB globally.
- [ ] For integration tests, use a dedicated test database or `mongodb-memory-server`.
- [x] Set `NODE_ENV=test` and use a separate `MONGO_URI_TEST` when applicable.
- [x] Clean collections between integration tests.
- [x] Close Mongoose connections in teardown.
- [x] Ensure a missing/failed test database connection fails quickly with a useful message.

**Acceptance criteria**

- [ ] Tests pass on a fresh machine without relying on a developer's local `.env`.
- [x] Jest unit tests exit normally and print no open-handle warning.
- [x] Unit tests do not require MongoDB.

```powershell
cd backend
npm test -- --runInBand
```

### 5. Verify production CORS and refresh cookies

**Likely files**

- `backend/src/infrastructure/webServer/server.ts`
- `backend/src/controllers/AuthController.ts`
- `backend/.env.example`
- `frontend/src/infrastructure/core/axios/instance.ts`

**Work**

- [x] Use one documented variable name: `CORS_ORIGIN`.
- [x] Remove the unused `FRONTEND_URL`/`CLIENT_URL` configuration path.
- [x] Allow credentials in backend CORS.
- [x] Keep `withCredentials: true` in frontend Axios.
- [x] In production, set refresh cookie to `httpOnly: true`, `secure: true`, and `sameSite: "none"` when frontend/backend are on different sites.
- [x] Use matching cookie options when clearing the cookie.
- [x] Do not return the refresh token in response JSON if it is exclusively cookie-based.
- [ ] Redeploy after changing variables.

**Acceptance criteria**

- [ ] Production login succeeds.
- [ ] Refresh succeeds after the access token expires.
- [ ] Logout clears both client auth state and refresh cookie.
- [ ] Browser console has no CORS errors.

---

## P1 - Required quality and documentation

### 6. Strengthen database indexes

**File**

- `backend/src/infrastructure/models/TaskModel.ts`

**Work**

- [x] Replace/augment isolated indexes with compound indexes matching real queries.
- [x] Add `{ userId: 1, status: 1, priority: 1, createdAt: -1 }`.
- [x] Add `{ userId: 1, dueDate: 1 }` for sorting and overdue queries.
- [x] Explain the indexes in `ARCHITECTURE.md`.

**Acceptance criteria**

- [x] Every task-list and dashboard query is scoped by `userId`.
- [x] Index decisions match filtering/sorting patterns and are documented.

### 7. Improve security hardening

**Work**

- [ ] Add `helmet` for security headers.
- [x] Add security headers without adding a new runtime dependency.
- [x] Add rate limiting to auth endpoints, especially login and registration.
- [x] Normalize email before duplicate checks and login.
- [x] Use generic invalid-credential responses to avoid user enumeration.
- [x] Never log passwords, JWTs, cookies, or MongoDB credentials.
- [ ] Store only a hash of refresh tokens in the database if time permits.
- [ ] Use strong, different production values for `JWT_SECRET` and `JWT_REFRESH_SECRET`.

**Acceptance criteria**

- [x] Common auth abuse is rate limited.
- [x] Security headers are applied by backend middleware.
- [x] No real secret values are committed or exposed in logs/responses.

### 8. Complete the README deliverable

**File**

- `README.md`

Add these sections:

- [x] Clear project overview and feature list.
- [ ] Add the real backend/API URL (not present in the repository).
- [ ] Demo credentials, only if safe and created specifically for review.
- [x] Complete tech stack.
- [x] Local setup from clone to running app.
- [x] Docker one-command setup and expected ports.
- [x] Environment-variable table for backend and frontend.
- [x] API endpoint table with method, path, auth, request, and response purpose.
- [x] Seed instructions.
- [x] Test and production-build commands.
- [x] Swagger URL format.
- [ ] Add authenticated dashboard and Kanban screenshots (login screenshot added).
- [x] Known limitations/trade-offs.
- [x] AI disclosure.

**Acceptance criteria**

- [ ] A reviewer can run the application without asking a question.
- [ ] All URLs and commands have been tested.
- [ ] No placeholder secrets or fake deployment links appear as real credentials.

### 9. Expand `ARCHITECTURE.md` to the requested 1-2 pages

**File**

- `ARCHITECTURE.md`

Add concise sections for:

- [x] Folder structure rationale for frontend and backend.
- [x] Dependency direction and clean-architecture boundaries.
- [x] User and Task schema design, ownership relationship, and indexes.
- [x] Authentication flow: register, login, access token, refresh rotation, logout.
- [x] Request flow from route to controller/use case/repository/database.
- [x] WebSocket authentication and user-room isolation.
- [x] Frontend state and API error-handling strategy.
- [x] Key trade-offs made within the 72-hour constraint.
- [x] Future improvements.

**Acceptance criteria**

- [ ] The document explains decisions, not merely folder names.
- [ ] You can verbally defend every stated design choice.

### 10. Align Docker and environment documentation

**Files**

- `docker-compose.yml`
- `backend/.env.example`
- `frontend/.env.example`
- `README.md`

**Work**

- [x] Use `CORS_ORIGIN` consistently instead of `CLIENT_URL`.
- [x] Ensure Docker backend port and README/Swagger URLs agree.
- [x] Ensure frontend Docker build receives the correct API base URL.
- [x] Pin the MongoDB image version instead of `latest`.
- [ ] Add health checks if time permits.
- [ ] Confirm `.env.example` contains descriptions or README table entries for every variable.

**Acceptance criteria**

- [x] `docker compose config` validates successfully.
- [ ] Run the stack when Docker Desktop is available and verify frontend/API/WebSocket traffic.

---

## P2 - Push toward 90+

### 11. Add CI

**File**

- `.github/workflows/ci.yml`

**Work**

- [x] Run frontend install, tests, and build in CI.
- [x] Run backend install, tests, and build in CI.
- [x] Use `npm ci` and a supported Node version.
- [x] Add a MongoDB service only for integration tests that genuinely require it.
- [ ] Show the passing workflow badge in the README.

### 12. Improve test coverage around scoring-critical flows

Prioritize meaningful tests rather than chasing a percentage.

- [ ] Registration validation and duplicate email.
- [ ] Login success and invalid credentials.
- [ ] Missing/expired/invalid JWT.
- [ ] User A cannot read, update, or delete User B's task.
- [ ] Task create/update validation.
- [ ] Status/priority filtering and due-date/creation-date sorting.
- [ ] Overdue dashboard count.
- [ ] Delete confirmation behavior.
- [ ] Protected and public route redirects.
- [ ] Kanban status update after drag-and-drop.

### 13. Production UX and accessibility pass

- [ ] Test at 360px, 768px, and desktop widths.
- [ ] Ensure all form fields have labels and useful validation messages.
- [ ] Ensure all icon-only controls have accessible names.
- [ ] Verify keyboard navigation and visible focus states.
- [ ] Add clear empty, loading, error, and retry states.
- [ ] Prevent duplicate submissions while requests are pending.
- [ ] Confirm destructive actions require confirmation.
- [ ] Confirm dark mode retains readable contrast.
- [ ] Remove development comments, dead imports, and starter assets.

### 14. Deployment smoke test

Run this manually against production in a private/incognito window:

- [ ] Open frontend with no existing storage/cookies.
- [ ] Register a new user.
- [ ] Log out and log back in.
- [ ] Create Low, Medium, and High priority tasks.
- [ ] Create tasks in all three statuses.
- [ ] Edit every task field.
- [ ] Filter by status and priority.
- [ ] Sort by due date and creation date in both directions.
- [ ] Confirm dashboard totals and overdue count.
- [ ] Move a task on the Kanban board and refresh the page.
- [ ] Open a second tab and verify real-time updates.
- [ ] Delete a task and cancel/confirm the prompt.
- [ ] Confirm another user cannot access the first user's data.
- [ ] Wait for/force token refresh and confirm the session continues.
- [ ] Log out and verify protected routes redirect to login.
- [ ] Open Swagger and test at least one authenticated task endpoint.
- [ ] Check browser console and network panel for errors.

---

## Suggested scoring target

| Category | Maximum | Target | What earns it |
|---|---:|---:|---|
| Code Quality & Architecture | 15 | 14 | Clean layers, no dead code, consistent types, defendable decisions |
| Backend / API Design | 15 | 14 | RESTful behavior, validation, errors, ownership checks, correct statuses |
| Database Design | 10 | 9 | Good schemas, compound indexes, efficient scoped queries |
| Frontend / UI/UX | 15 | 13 | Responsive, accessible, complete states, polished usability |
| Authentication & Security | 15 | 14 | Robust JWT/refresh flow, bcrypt, cookies, headers, rate limits |
| Functionality & Completeness | 15 | 14 | Every required feature works, including overdue count and edge cases |
| Documentation & DevOps | 10 | 9 | Complete README/architecture, Docker, deployment, passing CI |
| Bonus & Innovation | 5 | 4 | Kanban, sockets, tests, Swagger, Docker, dark mode |
| **Target total** | **100** | **91** | Verified rather than claimed |

## Final commands before submission

Run from a clean checkout if possible:

```powershell
cd backend
npm ci
npm run build
npm test -- --runInBand

cd ../frontend
npm ci
npm run build
npm test -- --run

cd ..
docker compose config
docker compose up --build
```

## Final submission gate

Do not submit until every answer below is **yes**:

- [ ] Does the live URL load and work in incognito mode?
- [ ] Do both builds pass?
- [ ] Do all tests pass and exit normally?
- [ ] Is overdue count implemented correctly?
- [ ] Are production login, refresh, and logout verified?
- [ ] Is data isolated between users?
- [ ] Does the README include live links, screenshots, endpoints, setup, variables, and AI disclosure?
- [ ] Does the architecture document explain schemas, auth flow, decisions, and trade-offs?
- [ ] Is CI green?
- [ ] Can you explain every important line and design decision in the interview?

If all ten answers are yes, the project has a credible path to **90+**. The exact score remains the reviewer's decision, but this removes the major avoidable deductions.
