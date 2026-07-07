# TaskFlow - Precision Task Management

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.x-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?logo=express&logoColor=white)](https://expressjs.com/)

TaskFlow is a production-oriented MERN task manager built for the Mayfair Worktops full-stack take-home assignment. It is designed with clean architecture principles, SOLID-leaning separation of concerns, and deployment-ready workflows so the codebase remains maintainable, testable, and ready to scale further. Users can register, authenticate, manage private tasks, filter and sort their workload, monitor dashboard statistics, and move tasks through a real-time Kanban workflow.

## Live application

- Frontend: [task-management-application-brown-chi.vercel.app](https://task-management-application-brown-chi.vercel.app/)
- Backend: [task-management-application-soqr.onrender.com](https://task-management-application-soqr.onrender.com)
- API documentation: [task-management-application-soqr.onrender.com/api/docs](https://task-management-application-soqr.onrender.com/api/docs)
- Health check: [task-management-application-soqr.onrender.com/api/health](https://task-management-application-soqr.onrender.com/api/health)
- Source: [GitHub repository](https://github.com/Sagarsunil16/Task-Management-Application)

Reviewers can create a fresh account from the live registration page. No shared demo credentials are committed to the repository.

## Features

- JWT authentication with a 15-minute access token and rotating, HTTP-only refresh cookie
- Registration and login, automatic session refresh, logout, and protected frontend/API routes
- User-scoped task creation, listing, editing, and deletion
- Status and priority filters, due-date and creation-date sorting, and pagination
- Dashboard totals grouped by status and priority, including overdue unfinished tasks
- Weekly activity chart backed by live aggregated data
- Drag-and-drop Kanban board
- Authenticated Socket.io rooms for real-time task updates
- Responsive Material UI interface with persistent light and dark themes
- Clean architecture layering with dependency injection and interface-driven boundaries
- Joi and Yup validation, structured API errors, request logging, rate limiting, and security headers
- Swagger/OpenAPI documentation, Docker Compose, seed data, CI, automated tests, and production-oriented delivery support

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite, Redux Toolkit, React Router, Material UI, Emotion |
| Forms and UI | React Hook Form, Yup, Day.js, React Hot Toast, Hello Pangea DnD |
| Backend | Node.js, Express 5, TypeScript, Awilix, Joi, Winston |
| Authentication | JSON Web Tokens, bcrypt, HTTP-only cookies |
| Data | MongoDB, Mongoose |
| Real time | Socket.io and socket.io-client |
| Tests | Jest, Supertest, Vitest, React Testing Library |
| Delivery | Docker, Docker Compose, Nginx, Render, Vercel, GitHub Actions |

## Architecture

The backend follows explicit domain, engine, use-case, controller, repository, and infrastructure boundaries. The frontend separates domain, application, infrastructure, and presentation layers, and presentation components follow the repo's strict `Component.tsx` / `ComponentProps.tsx` / `Component.styled.tsx` structure. Together, these choices apply clean architecture ideas and support SOLID-style dependency inversion through interfaces and Awilix-driven dependency injection.

### High-Level Data Flow

```mermaid
graph TD
    Client["React Frontend"]
    API["Express Backend API"]
    WSS["Socket.IO Server"]
    DB[("MongoDB")]

    Client <-->|"REST / JSON"| API
    Client <-->|"WebSockets / Real-time"| WSS
    API -->|"Mongoose"| DB
    WSS -->|"Mongoose"| DB

    subgraph "Backend Architecture"
        API --> Controllers
        Controllers --> UseCases
        UseCases --> Engines["Domain Engines"]
        Engines --> Repositories
        Repositories --> DB
    end
```

See [ARCHITECTURE.md](ARCHITECTURE.md) for the folder rationale, schema and index decisions, authentication flow, request flow, trade-offs, and future improvements.

## Local setup

### Prerequisites

- Node.js 20 or later
- npm 10 or later
- MongoDB 8 locally, through Atlas, or via Docker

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
| `MONGO_URI_TEST` | Integration tests | `mongodb://127.0.0.1:27017/task_management_test` | Isolated test database |
| `JWT_SECRET` | Yes | long random value | Signs short-lived access tokens |
| `JWT_REFRESH_SECRET` | Yes | different long random value | Signs refresh tokens |
| `CORS_ORIGIN` | Yes | `http://localhost:5173` | Exact allowed frontend origin |
| `NODE_ENV` | Yes | `development` | Enables production cookie security when set to `production` |

### Frontend (`frontend/.env`)

| Variable | Required | Example | Purpose |
|---|---|---|---|
| `VITE_API_BASE_URL` | Yes | `http://localhost:4000/api` | Backend REST base URL |
| `VITE_API_TIMEOUT` | No | `10000` | Request timeout in milliseconds |

## API overview

All task endpoints require `Authorization: Bearer <access-token>`. Refresh tokens are sent only as HTTP-only cookies.

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| `GET` | `/api/health` | No | Service health check |
| `POST` | `/api/auth/register` | No | Register and establish a session |
| `POST` | `/api/auth/login` | No | Authenticate and establish a session |
| `POST` | `/api/auth/refresh` | Refresh cookie | Rotate refresh token and issue a new access token |
| `POST` | `/api/auth/logout` | Refresh cookie | Revoke the stored refresh token and clear the cookie |
| `POST` | `/api/auth/change-password` | Bearer | Change the authenticated user's password |
| `PUT` | `/api/auth/profile` | Bearer | Update the authenticated user's profile |
| `DELETE` | `/api/auth/profile` | Bearer | Delete the authenticated user's account |
| `GET` | `/api/tasks` | Bearer | List user tasks with filters, sorting, and pagination |
| `POST` | `/api/tasks` | Bearer | Create a task |
| `PUT` | `/api/tasks/:id` | Bearer | Update an owned task |
| `DELETE` | `/api/tasks/:id` | Bearer | Delete an owned task |
| `GET` | `/api/tasks/dashboard` | Bearer | Return totals, grouped counts, overdue count, and recent activity |

## Seed data

After configuring `backend/.env`:

```bash
cd backend
npm run seed
```

## Testing and builds

```bash
cd backend
npm run build
npm test -- --runInBand
npm run test:integration

cd ../frontend
npm run build
npm test -- --run
```

Integration tests require `MONGO_URI_TEST` and inject safe test-only JWT defaults automatically when those secrets are not already present in the environment.

## Docker Compose

```bash
docker compose up --build
```

This starts MongoDB on `27017`, the backend on `5000`, and the Nginx/frontend container on `http://localhost`.

## Screenshots

### Login

![TaskFlow login page](docs/screenshots/login.png)

### Dashboard

![TaskFlow dashboard](docs/screenshots/dashboard.png)

### Kanban

![TaskFlow kanban board](docs/screenshots/kanban.png)

### Additional screens

- Register: `docs/screenshots/register.png`
- Tasks: `docs/screenshots/tasks.png`
- Settings: `docs/screenshots/settings.png`

## Security notes

- Passwords are hashed with bcrypt and never returned by the API
- Every task query includes the authenticated user ID
- Access tokens are short-lived; refresh tokens rotate and are held in secure HTTP-only cookies in production
- Socket.io verifies the access token during its handshake and joins only the verified user's room
- Authentication endpoints are rate limited, and API responses receive defensive security headers
- CORS accepts only the configured frontend origin and credentials

## AI assistance disclosure

OpenAI Codex was used for planning, code review, debugging, testing strategy, and documentation. All generated changes were reviewed, tested, and understood by the author, who remains responsible for the implementation and can explain its design in a follow-up interview.
