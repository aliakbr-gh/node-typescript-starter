# Node TypeScript SQLite Backend

A production-focused backend starter using Node.js, Express, TypeScript, SQLite, JWT authentication, role-based authorization, request validation, centralized errors, rate limiting, and structured logging.

## Quick Start

```bash
npm install
cp .env.example .env
npm run db:migrate
npm run user:create-admin -- admin@example.com StrongPassword123
npm run dev
```

The API starts on `http://localhost:3000` by default.

## Scripts

- `npm run dev` starts the TypeScript dev server.
- `npm run build` compiles the project to `dist`.
- `npm start` runs the compiled app.
- `npm run db:migrate` creates the SQLite schema.
- `npm run user:create-admin -- <email> <password>` creates an admin account.
- `npm run typecheck` checks TypeScript without emitting files.

## API

### Health

- `GET /health`

### Authentication

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`

### Users

- `GET /api/v1/users` requires `admin`.
- `GET /api/v1/users/:id` requires the same authenticated user or `admin`.

## Roles

New users are created with the `user` role. Admin-only routes use role-based authorization middleware.

## Folder Structure

```txt
.
├── src
│   ├── app.ts
│   ├── server.ts
│   ├── routes.ts
│   ├── config
│   │   ├── env.ts
│   │   └── logger.ts
│   ├── database
│   │   ├── connection.ts
│   │   └── migrate.ts
│   ├── middleware
│   │   ├── authenticate.middleware.ts
│   │   ├── authorize.middleware.ts
│   │   ├── error.middleware.ts
│   │   ├── not-found.middleware.ts
│   │   ├── rate-limit.middleware.ts
│   │   └── validate.middleware.ts
│   ├── modules
│   │   ├── auth
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.routes.ts
│   │   │   ├── auth.schemas.ts
│   │   │   └── auth.service.ts
│   │   └── users
│   │       ├── user.controller.ts
│   │       ├── user.model.ts
│   │       ├── user.repository.ts
│   │       ├── user.routes.ts
│   │       ├── user.schemas.ts
│   │       └── user.service.ts
│   ├── scripts
│   │   └── create-admin.ts
│   ├── shared
│   │   ├── app-error.ts
│   │   ├── async-handler.ts
│   │   └── types.ts
│   └── types
│       └── express.d.ts
├── .env.example
├── package.json
└── tsconfig.json
```

## Module Pattern

Each business feature should live in its own module under `src/modules`. For example, a Todo API should be added as:

```txt
src/modules/todos
├── todo.controller.ts
├── todo.model.ts
├── todo.repository.ts
├── todo.routes.ts
├── todo.schemas.ts
└── todo.service.ts
```

- `model` contains TypeScript types and data mapping.
- `repository` contains SQLite queries only.
- `service` contains business logic.
- `schemas` contains Zod request validation.
- `controller` handles HTTP request and response flow.
- `routes` wires endpoints, middleware, validation, authentication, and authorization.

Register new modules in `src/routes.ts`:

```ts
import { todoRouter } from "./modules/todos/todo.routes";

routes.use("/todos", todoRouter);
```
