# TaskFlow - Full-Stack Task Management Application

TaskFlow is a production-oriented MERN task manager built for the Mayfair Worktops full-stack take-home assignment. Users can register, authenticate, manage private tasks, filter and sort their workload, monitor dashboard statistics, and move tasks through a real-time Kanban workflow.

## Live application

- Frontend: https://task-management-application-brown-chi.vercel.app
- Source: https://github.com/Sagarsunil16/Task-Management-Application
- API documentation: `<BACKEND_URL>/api/docs`
- Health check: `<BACKEND_URL>/api/health`

Replace `<BACKEND_URL>` with the deployed backend URL before submission. No shared demo credentials are committed; reviewers can create an account from the registration page.

## Features

- JWT authentication with a 15-minute access token and rotating, HTTP-only refresh cookie
- Registration, login, automatic session refresh, logout, and protected frontend/API routes
- User-scoped task creation, listing, editing, and deletion
- Status and priority filters, due-date/creation-date sorting, and pagination
- Dashboard totals grouped by status and priority, including unfinished overdue tasks
- Priority badges, due-date warnings, loading/empty states, and confirmation before deletion
- Drag-and-drop Kanban board
- Authenticated Socket.io rooms for real-time task updates
- Responsive Material UI interface and persistent light/dark theme
- Joi and Yup validation, structured API errors, request logging, rate limiting, and security headers
- Swagger/OpenAPI documentation, Docker Compose, seed data, and automated tests

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite, Redux Toolkit, React Router, Material UI, Emotion |
| Forms/UI | React Hook Form, Yup, Day.js, React Hot Toast, Hello Pangea DnD |
| Backend | Node.js, Express 5, TypeScript, Awilix, Joi, Winston |
| Auth | JSON Web Tokens, bcrypt, HTTP-only cookies |
| Data | MongoDB, Mongoose |
| Real time | Socket.io and socket.io-client |
| Tests | Jest, Supertest, Vitest, React Testing Library |
| Delivery | Docker, Docker Compose, Nginx, Vercel-compatible frontend |

## Architecture

The backend uses explicit domain, engine, use-case, controller, repository, and infrastructure layers. The frontend uses domain, application, infrastructure, and presentation layers; presentation components follow Atomic Design. See [ARCHITECTURE.md](ARCHITECTURE.md) for design rationale, data modelling, authentication flow, indexes, and trade-offs.

## Local setup

### Prerequisites

- Node.js 20 or later
- npm 10 or later
- MongoDB 8 locally/through Atlas, or Docker Desktop

### Backend

```bash
cd backend
npm ci
cp .env.example .env
npm run dev
```

The backend runs at `http://localhost:4000`; Swagger is available at `http://localhost:4000/api/docs`.

### Frontend

Open a second terminal:

```bash
cd frontend
npm ci
cp .env.example .env
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Environment variables

### Backend (`backend/.env`)

| Variable | Required | Example | Purpose |
|---|---|---|---|
| `PORT` | No | `4000` | Express listening port |
| `MONGO_URI` | Yes | `mongodb://127.0.0.1:27017/task_management` | Application database connection |
| `MONGO_URI_TEST` | Integration tests | `mongodb://127.0.0.1:27017/task_management_test` | Isolated test database; never use production |
| `JWT_SECRET` | Yes | long random value | Signs short-lived access tokens |
| `JWT_REFRESH_SECRET` | Yes | different long random value | Signs refresh tokens |
| `CORS_ORIGIN` | Yes | `http://localhost:5173` | Exact allowed frontend origin, without trailing slash |
| `NODE_ENV` | Yes | `development` | Enables production cookie security when set to `production` |

### Frontend (`frontend/.env`)

| Variable | Required | Example | Purpose |
|---|---|---|---|
| `VITE_API_BASE_URL` | Yes | `http://localhost:4000/api` | Backend REST base URL |
| `VITE_API_TIMEOUT` | No | `10000` | Request timeout in milliseconds |

Never commit real secrets. Production access and refresh secrets must be long, random, and different.

## API overview

All task endpoints require `Authorization: Bearer <access-token>`. Refresh tokens are sent only as HTTP-only cookies.

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| `GET` | `/api/health` | No | Service health check |
| `POST` | `/api/auth/register` | No | Register and establish a session |
| `POST` | `/api/auth/login` | No | Authenticate and establish a session |
| `POST` | `/api/auth/refresh` | Refresh cookie | Rotate refresh token and issue access token |
| `POST` | `/api/auth/logout` | Refresh cookie | Revoke the stored refresh token and clear cookie |
| `GET` | `/api/tasks` | Bearer | List user tasks with filters, sorting, and pagination |
| `POST` | `/api/tasks` | Bearer | Create a task |
| `PUT` | `/api/tasks/:id` | Bearer | Update an owned task |
| `DELETE` | `/api/tasks/:id` | Bearer | Delete an owned task |
| `GET` | `/api/tasks/dashboard` | Bearer | Return totals, grouped counts, and overdue count |

`GET /api/tasks` accepts `status`, `priority`, `sortBy` (`dueDate` or `createdAt`), `order` (`asc` or `desc`), `page`, and `limit`. Full schemas and response details are available in Swagger.

## Seed data

After configuring `backend/.env`:

```bash
cd backend
npm run seed
```

The seed script creates development-only initial data. Do not run it against production unless the target database has been verified.

## Testing and builds

```bash
cd backend
npm run build
npm test -- --runInBand

# Requires MONGO_URI_TEST pointing to an isolated database
npm run test:integration

cd ../frontend
npm run build
npm test -- --run
```

Unit tests are database-independent. Integration tests are deliberately separated and refuse to run without `MONGO_URI_TEST`, preventing accidental use of development or production data.

## Docker Compose

```bash
docker compose up --build
```

This starts MongoDB on `27017`, the backend on `5000`, and Nginx/frontend on `http://localhost`. Nginx proxies `/api` and `/socket.io` to the backend, so browser requests remain same-origin.

## Screenshots

### Login

![TaskFlow login page](docs/screenshots/login.png)

Add two authenticated production screenshots before submission:

1. Dashboard showing totals and overdue count
2. Kanban board in dark mode

Store them under `docs/screenshots/` and embed them here. Screenshots must match the final deployed build.

## Security notes

- Passwords are hashed with bcrypt and never returned by the API.
- Every task query includes the authenticated user ID.
- Access tokens are short-lived; refresh tokens rotate and are held in secure HTTP-only cookies in production.
- Socket.io verifies the access token during its handshake and joins only the verified user's room.
- Authentication endpoints are rate limited, and API responses receive defensive security headers.
- CORS accepts only the configured frontend origin and credentials.

## Trade-offs and known limitations

- The access token is stored in browser local storage for SPA simplicity. A stricter production design could keep it only in memory and restore sessions through the refresh cookie.
- The rate limiter is in-memory and suitable for a single instance; a horizontally scaled deployment should use Redis.
- One active refresh token is stored per user, so signing in on another device replaces the previous refresh session.
- Integration tests require an explicitly configured test database to prevent destructive mistakes.

## AI assistance disclosure

OpenAI Codex was used for planning, code review, debugging, testing strategy, and documentation. All generated changes were reviewed, tested, and understood by the author, who remains responsible for the implementation and can explain its design in the follow-up interview.

## License

This repository was created as a take-home assignment and is provided for evaluation purposes.
