# Architecture

## Overview

The application follows a clean architecture pattern on both the frontend and backend to separate concerns and ensure maintainability.

## Backend Architecture

The backend is organized into distinct layers:
1. **Domain**: Contains business entities and core interfaces.
2. **Use Cases**: Contains the application business rules. It depends only on the Domain layer.
3. **Controllers**: Adapters that convert web requests to use case inputs and format use case outputs.
4. **Infrastructure**: Framework-specific implementations, database models, repositories, and routes.
   - **webServer**: Express app configuration.
   - **database**: Mongoose models and connection logic.
   - **repositories**: Concrete implementations of domain interfaces.
   - **ioc**: Inversion of Control container (awilix).

## Frontend Architecture

The frontend is also layered:
1. **Domain**: Defines TypeScript entities and interfaces representing the business model.
2. **Application**: Contains state management logic (Redux Toolkit slices) and hooks.
3. **Infrastructure**: Handles external API communication (Axios instances, Service modules) and WebSocket integration.
4. **Presentation**: React UI components using Atomic Design principles.
   - **Atoms**: Basic components (Buttons, Inputs, Badges).
   - **Molecules**: Compound components (TaskCards, Forms).
   - **Organisms**: Complex sections (Boards, Lists).
   - **Templates**: Page layouts.
   - **Pages**: Routable page components.

## Communication

- **REST API**: Standard HTTP communication for CRUD operations.
- **WebSockets**: Real-time events for Task creation, updates, and deletions (`socket.io`).
