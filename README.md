# Kanvas

Kanvas is a real-time collaborative whiteboard — draw shapes, share a room with others, and use an AI assistant to generate or edit shapes on the canvas just by describing what you want.

It's a [Turborepo](https://turborepo.com/) monorepo with three deployable apps (a Next.js frontend, an Express REST API, and a WebSocket server) and a set of shared packages for the database layer, validation schemas, and UI components.

## Features

- **Infinite canvas drawing** — rectangle, ellipse, line, freehand pencil, text, selection/grab, and pan/zoom tools.
- **Real-time collaboration** — shapes drawn by one user are broadcast over WebSockets and persisted, so everyone in a room sees updates live.
- **Rooms** — create public or private rooms, share a room via a unique key, join other people's rooms, star/favorite rooms, and manage them from a dashboard.
- **AI canvas assistant** — describe what you want ("make two circles touching each other") and a Gemini-powered agent inspects the current viewport, existing shapes, and chat history, then returns shape insert/update/delete actions that get applied to the canvas.
- **Auth** — email/password signup and login (JWT in an httpOnly cookie) plus Google OAuth.
- **Bring your own Gemini key** — users can store their own encrypted Gemini API key to power the AI assistant.
- **Image uploads** — room cover images via Cloudinary.

## Tech stack

| Layer | Stack |
|---|---|
| Frontend (`apps/web`) | Next.js 14, React 19, TypeScript, Tailwind CSS 4, Radix UI, `@ai-sdk/react`, HTML5 Canvas |
| REST API (`apps/http-server`) | Express 5, Prisma, Passport + Google OAuth, LangChain + LangGraph, Google Gemini, Cloudinary, JWT/bcrypt |
| Realtime (`apps/ws-server`) | Node.js `ws`, JWT-authenticated WebSocket connections |
| Database (`packages/db`) | PostgreSQL via Prisma |
| Shared validation (`packages/common`) | Zod schemas used across frontend and backend |
| Tooling | pnpm workspaces, Turborepo, ESLint, Prettier, TypeScript, CI/CD |

## Monorepo layout

```
apps/
  web/            Next.js frontend — landing page, auth, dashboard, canvas editor
  http-server/    Express REST API — auth, rooms, chat/shapes, AI agent, uploads
  ws-server/      WebSocket server — realtime shape sync between room members
packages/
  db/                  Prisma schema and client (User, Room, Event, StarredRoom)
  common/              Shared Zod schemas (auth, room creation, etc.)
  backend-common/      Shared backend config/secrets helpers
  ui/                  Shared React components (button, card, code, ...)
  eslint-config/       Shared ESLint config
  typescript-config/   Shared tsconfig presets
```

## Getting started

### Prerequisites

- Node.js >= 18
- pnpm 9 (`packageManager` is pinned in the root `package.json`)
- A PostgreSQL database

### Install

```sh
pnpm install
```

### Environment variables

Each app reads its own `.env` file. None are committed — create them yourself:

**`apps/web/.env.local`**
```
NEXT_PUBLIC_WS_BASE_URL=ws://localhost:8080
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

**`apps/http-server/.env`**
```
DATABASE_URL=postgresql://...
JWT_SECRET=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
API_BASE_URL=http://localhost:3001
FRONTEND_BASE_URL=http://localhost:3000
```

**`apps/ws-server/.env`**
```
JWT_SECRET=...
```

**`packages/db/.env`**
```
DATABASE_URL=postgresql://...
```

`JWT_SECRET` must match between `http-server` and `ws-server` since the WebSocket server verifies the same JWT issued at login.

### Generate the Prisma client and run migrations

```sh
pnpm db:generate   # or: turbo run db:generate
pnpm exec turbo run db:migrate
```

### Run everything in dev mode

```sh
pnpm dev
```

This runs `web` (port 3000), `http-server` (port 3001), and `ws-server` (port 8080) in parallel via Turborepo.

To run a single app, use a filter:

```sh
pnpm exec turbo run dev --filter=web
pnpm exec turbo run dev --filter=http-server
pnpm exec turbo run dev --filter=ws-server
```

### Build

```sh
pnpm build
```

## How it works

1. A user signs up/logs in (`apps/http-server`) and receives a JWT stored in a secure cookie.
2. They create or join a room — rooms are public (joinable via a share key) or private (admin-only).
3. Opening a room (`/canvas/[roomId]` in `apps/web`) opens a WebSocket connection to `apps/ws-server`, authenticated with the JWT.
4. Drawing a shape sends a `chat_insert`/`chat_update`/`chat_delete` message over the socket; the server validates/sanitizes it, persists it as an `Event` row, and broadcasts it to everyone else in the room.
5. Invoking the AI assistant sends the current viewport, existing shapes, and chat history to `POST /api/ai`, where a LangChain agent backed by Gemini returns a structured list of shape actions, which the frontend then applies to the canvas and syncs like any other edit.

## Scripts (root)

| Script | Description |
|---|---|
| `pnpm dev` | Run all apps in dev mode |
| `pnpm build` | Build all apps/packages |
| `pnpm lint` | Lint all apps/packages |
| `pnpm check-types` | Type-check all apps/packages |
| `pnpm format` | Format the repo with Prettier |
