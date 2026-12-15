# Nuvio

Nuvio is a collaborative company workspace for task management, Kanban boards, schedules, timelines, availability planning, dashboards, analytics, and direct team chat.

Production: https://nuvio-coral.vercel.app/

## Features

- Company workspaces with membership roles: `owner`, `admin`, and `member`
- Google OAuth through Better Auth
- Kanban boards with draggable tasks and real-time board updates
- Dashboard with overview cards, task summaries, recent activity, and analytics charts
- Schedule with two tabs:
  - `Availability`: weekly availability with draggable and resizable time spans
  - `Timeline`: rows and draggable timeline tasks
- Company member management and user search
- Direct conversations and real-time chat messages between company members
- Server-status indicator on the sign-in screen
- Light/dark appearance settings
- Responsive UI with loading, empty, and error states
- Shared UI component library with Storybook stories, accessibility checks, and Vitest integration
- PostgreSQL persistence through Prisma
- Zod request validation and generated OpenAPI documentation
- Socket.IO rooms for boards, schedules, and conversations

## Tech Stack

Client:

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- TanStack Query
- Axios
- Socket.IO client
- dnd-kit
- Better Auth client
- Visx, D3, Framer Motion, Lottie, and React Resizable Panels
- Storybook 11, Vitest, Playwright, and Chromatic tooling

Server:

- Node.js, Express 5, and TypeScript
- Prisma 7 with PostgreSQL
- Better Auth with the Prisma adapter
- Socket.IO
- Zod and `@asteasolutions/zod-to-openapi`
- Swagger UI / OpenAPI
- Docker Compose for PostgreSQL, the backend, and Redis

## Project Structure

```txt
.
|-- client/                 # Next.js frontend
|   |-- .storybook/         # Storybook configuration
|   `-- src/
|       |-- app/            # App Router pages and route groups
|       |-- views/          # Page-level screens
|       |-- widgets/        # Composed reusable page blocks
|       |-- feature/        # User-facing feature modules
|       |-- entity/         # Domain entities, API models and queries
|       `-- shared/         # UI primitives, providers, API and utilities
|
|-- server/                 # Express backend
|   |-- prisma/             # Prisma schema
|   |-- scripts/            # Local data/bootstrap scripts
|   `-- src/
|       |-- controllers/    # HTTP controllers
|       |-- services/       # Business logic
|       |-- routes/         # Express routes
|       |-- validate/       # Zod schemas
|       |-- middleware/     # Auth, validation and error handling
|       |-- sockets/        # Socket.IO handlers
|       |-- docs/           # OpenAPI registry and route definitions
|       `-- lib/            # Prisma, auth and OpenAPI setup
|-- server/compose.yaml     # Local PostgreSQL/backend/Redis stack
`-- README.md
```

The frontend follows a Feature-Sliced style: `views` orchestrate screens, `widgets` compose page blocks, `feature` contains user actions, `entity` owns domain data and UI, and `shared` contains reusable infrastructure and primitives.

## Main Client Routes

```txt
/                                      # Sign-in entry
/auth/error                            # Authentication error
/dashboard                             # Company selection
/dashboard/[companyId]                 # Company dashboard / overview
/dashboard/[companyId]/boards          # Company boards
/dashboard/[companyId]/boards/[boardId]# Board tasks
/dashboard/[companyId]/tasks           # All company tasks
/dashboard/[companyId]/schedule        # Availability and timeline
/dashboard/[companyId]/chat            # Direct team chat
/dashboard/[companyId]/settings/profile
/dashboard/[companyId]/settings/appearance
```

## Getting Started

Install dependencies separately:

```bash
cd server
npm install

cd ../client
npm install
```

Create the environment files described below, then start the services in separate terminals:

```bash
cd server
npm run dev
```

```bash
cd client
npm run dev
```

Default local URLs:

- Client: http://localhost:3000
- Server: http://localhost:8000
- API docs: http://localhost:8000/docs
- OpenAPI JSON: http://localhost:8000/docs-json
- Server health check: http://localhost:8000/api/server/server-status

### Docker Compose

The backend compose file starts PostgreSQL on host port `55432`, Redis on `6379`, and the backend on `8000`:

```bash
cd server
docker compose up --build
```

The compose stack expects `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, and `GOOGLE_CLIENT_SECRET` in `server/.env` or in the shell environment. The backend container uses the internal PostgreSQL and Redis service names.

## Environment Variables

Client `.env.local`:

```env
NEXT_PUBLIC_BASE_URL=http://localhost:8000
NEXT_PUBLIC_WEBSITE_URL=http://localhost:3000
```

`NEXT_PUBLIC_BASE_URL` is used for Next rewrites and Socket.IO. HTTP requests use the local `/api` base URL and are proxied by `client/next.config.ts`.

Server `.env`:

```env
DATABASE_URL=postgresql://<user>:<password>@<host>:5432/<database>?sslmode=require
PORT=8000
WEBSITE_URL=http://localhost:3000
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
REDIS_URL=redis://localhost:6379
```

`REDIS_URL` is provided for the local infrastructure stack. PostgreSQL, auth, and Google OAuth settings are required for a working local application.

## Database

The Prisma schema is in `server/prisma/schema.prisma`.

```bash
cd server
npx prisma generate
npx prisma db push
```

Main domain models:

- `User`, `Session`, `Account`, and `Verification`
- `Company` and `CompanyMember`
- `Board`, `Task`, and `TaskActivity`
- `Timeline`, `TimelineRow`, and `TimelineTask`
- `Availability` and `TimeSpan`
- `Chat`, `ChatConversation`, and `ChatMessage`

## API Overview

All application endpoints are mounted under `/api` and require authentication unless stated otherwise.

Company and members:

- `POST /api/company/join-or-create`
- `GET /api/company/user-companies`
- `GET /api/company/:companyId/memberships`
- `POST /api/company/:companyId/memberships`
- `DELETE /api/company/:companyId/memberships`
- `GET /api/company/:companyId/tasks`
- `GET /api/company/:companyId/tasks-count`
- `GET /api/company/:companyId/timeline`
- `GET /api/company/:companyId/availability`

Boards and tasks:

- `POST /api/board/new-board`
- `GET /api/board/company/:companyId`
- `GET /api/board/:boardId/tasks`
- `GET /api/board/:companyId/boards/:boardId`
- `DELETE /api/board/:boardId`
- `POST /api/task/new-task`
- `PATCH /api/task/:taskId`
- `GET /api/task/company/:companyId/overview`
- `GET /api/task/company/:companyId/dashboard`
- `GET /api/task/company/:companyId/analytics`

Schedule:

- `GET /api/timeline/:timelineId/rows`
- `POST /api/timeline/:timelineId/rows`
- `DELETE /api/timeline/:timelineId/rows`
- `GET /api/timeline/:timelineId/tasks`
- `POST /api/timeline/:timelineId/rows/:rowId/tasks`
- `PATCH /api/timeline/:timelineId/tasks/:taskId`
- `DELETE /api/timeline/:timelineId/tasks`
- `GET /api/availability/:availabilityId/timeSpans`
- `POST /api/availability/:availabilityId/timeSpans`
- `PATCH /api/availability/:availabilityId/timeSpans/:timeSpanId`
- `DELETE /api/availability/:availabilityId/timeSpans/:timeSpanId`

Chat and system:

- `GET /api/chat/:companyId`
- `GET /api/chat/:companyId/conversation/:userId`
- `GET /api/chat/:companyId/:conversationId`
- `POST /api/chat/:companyId/:conversationId`
- `GET /api/server/server-status`
- `/api/auth/*` — Better Auth handlers

For request schemas and response models, use Swagger at `/docs` or the JSON contract at `/docs-json`.

## Real-Time Updates

Socket.IO is initialized in `server/src/server.ts`; handlers are registered from `server/src/sockets/index.ts`.

- Boards: `join-board`, `board-updated`
- Schedule room (`schedule:<companyId>`): `join-schedule`, `leave-schedule`, `timeline-row-updated`, `timeline-task-updated`, `availability-updated`
- Conversations: `join-conversation` (messages are delivered through the conversation room)

The client joins and leaves rooms as views mount or change. Socket events invalidate the relevant TanStack Query keys so the API remains the source of truth for refreshed data.

## Client Data Flow

- API endpoint constants: `client/src/shared/config/server-endpoints.ts`
- Axios client and `/api` proxy: `client/src/shared/api/http.ts` and `client/next.config.ts`
- Socket singleton: `client/src/shared/api/websockets.ts`
- Query client: `client/src/shared/lib/query-client.ts`
- Domain queries and API models: `client/src/entity/*`
- Shared components and stories: `client/src/shared/ui/*`

Typical entity shape:

```txt
entity/<name>/
|-- model/      # API calls and domain transforms
|-- queries/    # TanStack Query hooks
|-- ui/         # Entity UI components
`-- index.ts    # Public exports
```

## Scripts

Client:

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run lint:fix
npm run typecheck
npm run analyze
npm run storybook
npm run build-storybook
```

Server:

```bash
npm run dev
npm run build
npm run start
```

## Development Notes

- Keep page orchestration in `views`; keep reusable domain behavior in `entity` and `feature`.
- Keep shared UI primitives in `shared/ui` and add a Storybook story for reusable components.
- Keep server requests and TanStack Query hooks in the matching entity module.
- Use Socket.IO for room membership and notifications; refresh authoritative data through query invalidation.
- Keep route validation in `server/src/validate` and apply it through `validate(...)` middleware.
- Update the relevant OpenAPI route definition in `server/src/docs/routes` when changing an API contract.
- Enforce company membership and roles on the server with `authMiddleware` and `requireCompanyRole`; client guards are only a UX layer.

## Authentication and Access Control

Better Auth handles sessions and Google OAuth. Protected routes use `authMiddleware`. Company-sensitive operations verify membership and the required role on the server, including board, task, schedule, chat, and member-management operations.
