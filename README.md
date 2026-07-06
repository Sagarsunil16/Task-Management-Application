# Task Management Application

A full-stack Task Management Application built with React, Node.js, Express, and MongoDB.

## Features

- **Authentication**: JWT-based login and registration.
- **Task Management**: Create, read, update, delete tasks.
- **Kanban Board**: Drag-and-drop task progression (To Do -> In Progress -> Done).
- **Real-time Updates**: WebSockets integration for real-time syncing across clients.
- **Responsive UI**: Material UI components with custom styled-components and animations.

## Tech Stack

### Frontend
- React 19 + Vite
- TypeScript
- Redux Toolkit (State Management)
- React Router DOM
- Material UI & Emotion
- Framer Motion (Animations)
- React Hook Form & Yup (Validation)
- Socket.io-client
- @hello-pangea/dnd (Drag and Drop)
- Vitest & React Testing Library (Testing)

### Backend
- Node.js & Express
- TypeScript
- MongoDB & Mongoose
- JSON Web Tokens (JWT)
- Socket.io
- Winston (Logging)
- Jest & Supertest (Testing)
- Swagger (API Documentation)

## Setup and Installation

### Prerequisites
- Node.js v20+
- MongoDB instance (local or Atlas)
- Docker (optional)

### Local Development

1. **Clone repository**
2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Update .env variables
   npm run dev
   ```
3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   # Update .env variables
   npm run dev
   ```

### Docker Deployment

You can run the entire stack using Docker Compose:
```bash
docker-compose up --build -d
```
This will start MongoDB, Backend (port 5000), and Frontend (port 80).

## Testing

Run tests in respective directories:
```bash
# Backend tests
cd backend && npm run test

# Frontend tests
cd frontend && npm run test
```

## API Documentation

Swagger API documentation is available at `http://localhost:4000/api/docs` when the backend is running.

## Seeding Database

```bash
cd backend
npm run seed
```
