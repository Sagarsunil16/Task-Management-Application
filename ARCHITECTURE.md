# Architecture and Design Decisions

## System overview

TaskFlow is a TypeScript MERN application with a React single-page client, an Express REST and Socket.io server, and MongoDB persistence. It is intentionally structured as a clean-architecture-inspired, production-oriented codebase: HTTP, business logic, persistence, and delivery concerns are separated so the application is easier to test, evolve, and scale. The principal constraint is ownership: every task operation is scoped to the authenticated user. REST handles durable state transitions; Socket.io distributes those transitions to the same user's other connected clients.

## Backend boundaries

The backend follows a layered clean-architecture style:

1. **Domain** defines entities, DTOs, enums, and application errors without Express or Mongoose behavior.
2. **Repositories** expose persistence contracts and Mongoose implementations. Queries enforce ownership with `userId`.
3. **Engines** wrap focused capabilities such as tasks, passwords, tokens, authentication, and socket delivery.
4. **Use cases** validate inputs and orchestrate engines. They hold application rules such as defaults, not-found behavior, and event emission.
5. **Controllers** translate HTTP requests into use-case calls and responses.
6. **Infrastructure** contains Express routes/middleware, Mongoose schemas, logging, Swagger, Socket.io, and the Awilix composition root.

Awilix wires concrete dependencies in one registry. This keeps controllers and use cases testable with mocked interfaces and avoids constructing infrastructure dependencies throughout the codebase. In practice, the backend leans on several SOLID ideas: single responsibility through layer-focused classes, dependency inversion through interface-driven constructor contracts, and separation of policy from implementation by keeping use cases independent from Express and Mongoose details. HTTP status and error formatting remain centralized in the global error handler.

The normal request path is:

`route -> controller -> authentication middleware verification -> use case -> engine -> repository -> MongoDB`

### Backend Architecture Diagram

```mermaid
graph TD
    subgraph Infrastructure Layer
        Router[Express Routes]
        Middleware[Auth Middleware]
        Awilix[Awilix DI Container]
    end
    
    subgraph Interface Layer
        Controller[Controllers]
    end
    
    subgraph Application Layer
        UseCase[Use Cases]
    end
    
    subgraph Domain Layer
        Engine[Domain Engines]
        Entity[Entities & Enums]
    end
    
    subgraph Persistence Layer
        Repository[Repositories]
        MongoDB[(MongoDB)]
    end

    Router --> Middleware
    Middleware --> Controller
    Controller --> UseCase
    UseCase --> Engine
    Engine --> Entity
    Engine --> Repository
    Repository --> MongoDB
    Awilix -.->|Injects Dependencies| Controller
    Awilix -.->|Injects Dependencies| UseCase
    Awilix -.->|Injects Dependencies| Engine
    Awilix -.->|Injects Dependencies| Repository
```

## Frontend boundaries

The frontend separates:

- **Domain**: authentication/task entities and enums.
- **Application**: Redux store and slices for session and task state.
- **Infrastructure**: Axios repositories, retry/refresh handling, and the Socket.io client.
- **Presentation**: router, pages, templates, theme, and Atomic Design components.

Atoms such as badges and buttons are combined into molecules such as `TaskCard` and `TaskForm`; organisms such as lists, boards, statistics, and navigation compose pages. Pages dispatch application actions instead of embedding transport details. Axios attaches access tokens, retries safe GET requests, queues requests during a single refresh attempt, and redirects to login only when refresh fails.

This structure also supports long-term maintainability: feature state stays in Redux slices, transport concerns stay in repositories and interceptors, and presentation components remain replaceable without rewriting domain or application logic.

### Frontend Architecture Diagram

```mermaid
graph TD
    subgraph Presentation Layer
        Router[React Router]
        Pages[Pages]
        Organisms[Organisms]
        Molecules[Molecules]
        Atoms[Atoms]
    end
    
    subgraph Application Layer
        Redux[Redux Store]
        Slices[State Slices]
    end
    
    subgraph Infrastructure Layer
        Axios[Axios with Interceptors]
        SocketIO[Socket.io Client]
        AuthRepo[Auth Repository]
        TaskRepo[Task Repository]
    end

    Router --> Pages
    Pages --> Organisms
    Organisms --> Molecules
    Molecules --> Atoms
    
    Pages --> Redux
    Redux --> Slices
    
    Slices --> AuthRepo
    Slices --> TaskRepo
    
    AuthRepo --> Axios
    TaskRepo --> Axios
    Pages --> SocketIO
```

## Data model and indexes

### User

`User` stores name, normalized unique email, bcrypt password hash, the current refresh token, and timestamps. Email has a unique index. Password and refresh-token values are removed from API responses.

### Task

`Task` stores `userId`, required title, optional description/due date, enum-constrained priority and status, and timestamps. `userId` represents ownership; repositories never fetch, mutate, delete, or aggregate a task without it.

Indexes reflect actual query shapes:

- `{ userId: 1, status: 1, priority: 1, createdAt: -1 }` supports the owned task list, filters, and default creation-date order.
- `{ userId: 1, dueDate: 1 }` supports due-date order and the overdue calculation.

Dashboard aggregates are also scoped by `userId`. A task is overdue only when it has a due date before the current instant and its status is not `Done`.

## Authentication and security flow

1. Registration and login inputs are trimmed, emails are normalized to lowercase, and passwords are validated.
2. Passwords are hashed with bcrypt before persistence.
3. Successful authentication returns a 15-minute JWT access token and sets a seven-day refresh token in an HTTP-only cookie.
4. The SPA sends the access token as a Bearer token. Protected API middleware verifies it and attaches the payload to the request.
5. On an expired access token, one Axios refresh operation runs while concurrent failed requests wait in a queue.
6. The backend verifies the refresh cookie against both its JWT signature and the value stored for that user, rotates it, and issues a new access token.
7. Logout invalidates the stored refresh token and clears the cookie with the same security attributes used when setting it.

### Token Lifecycle Sequence

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend API
    participant MongoDB
    
    User->>Frontend: Enters Credentials
    Frontend->>Backend API: POST /api/auth/login
    Backend API->>MongoDB: Fetch User & Hash
    MongoDB-->>Backend API: Return User
    Backend API->>Backend API: Verify bcrypt hash
    Backend API->>Backend API: Generate Access & Refresh Tokens
    Backend API->>MongoDB: Store Refresh Token
    Backend API-->>Frontend: Return AccessToken (JSON) + RefreshToken (HTTP-Only Cookie)
    
    Note over Frontend,Backend API: 15 Minutes Later (Token Expires)
    
    Frontend->>Backend API: GET /api/tasks (Bearer AccessToken)
    Backend API-->>Frontend: 401 Unauthorized
    Frontend->>Backend API: POST /api/auth/refresh (Sends Cookie)
    Backend API->>MongoDB: Verify Cookie against DB
    Backend API-->>Frontend: Return New AccessToken + Rotate Cookie
    Frontend->>Backend API: Retry GET /api/tasks (New Bearer Token)
    Backend API-->>Frontend: 200 OK
```

Production refresh cookies use `Secure`, `HttpOnly`, and `SameSite=None` because frontend and backend may be deployed on different sites. CORS allows credentials only from `CORS_ORIGIN`. Login/registration are rate limited, API responses receive security headers, and errors avoid exposing passwords, tokens, or database credentials.

Access tokens are currently stored in local storage. That is a pragmatic SPA trade-off; an enhanced production version would keep access tokens in memory to reduce XSS exposure and restore sessions through the refresh cookie.

## Real-time isolation

The Socket.io client supplies its access token in the connection handshake. The server verifies that token through the token engine, stores the authenticated user ID in socket data, and automatically joins the matching private room. Clients cannot select a room ID. Task use cases emit create/update/delete events only to the task owner's room, and Redux applies those events while refreshing dashboard statistics.

## Validation, errors, and observability

Joi validates backend auth, task, and query DTOs before persistence. Mongoose provides a second schema-level constraint layer. React Hook Form and Yup provide immediate client feedback, but server validation remains authoritative. Expected failures use `ApiError` with an HTTP status and stable error code; the terminal error middleware produces the response. Winston records method/path and operational metadata without request bodies or secrets.

## Testing strategy

Pure use-case and repository unit tests do not connect to MongoDB. Route integration tests use a separately configured `MONGO_URI_TEST`, clean collections between tests, and disconnect during teardown. Frontend tests use Vitest and React Testing Library and query controls by accessible roles/names. Builds run TypeScript before producing artifacts, so unused or incompatible code fails delivery early.

## Deployment

Docker Compose starts a pinned MongoDB image, the compiled Express server, and an Nginx-served frontend. Nginx proxies REST and WebSocket paths to keep local browser traffic same-origin. Hosted deployments configure the exact frontend origin, backend API URL, database connection, independent JWT secrets, and production environment mode. While this repository targets take-home assignment scope rather than massive traffic, its boundaries, CI, tests, typed contracts, and deployment setup are intentionally production-oriented and designed to scale further with infrastructure upgrades.

## Trade-offs and future improvements

- The in-memory authentication limiter is intentionally dependency-free but should move to Redis for multiple backend instances.
- A single stored refresh token per user simplifies revocation but does not support independent device sessions; a hashed session collection would improve this.
- MongoDB string ownership IDs are simple and indexed; using `ObjectId` references could strengthen referential semantics.
- The dashboard uses live aggregation for correctness. At much larger scale, cached counters or an aggregation read model may be appropriate.
- Further work would add automated accessibility audits, broader cross-user integration coverage, refresh-cookie end-to-end tests, and deployment monitoring.
