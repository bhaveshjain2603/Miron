# MORVO ERP

Admin-only ERP dashboard for a 3D-printing manufacturing company.

## Project structure

```text
backend/
├── config/          # MongoDB and runtime configuration
├── controllers/     # Request handlers grouped by domain
├── middleware/      # Express middleware and error handling
├── models/          # Mongoose schemas and model registry
├── routes/          # HTTP route registration
├── utils/           # Logging and server utilities
├── app.ts           # Express app composition
├── server.ts        # Node process entrypoint
└── package.json

frontend/
├── public/          # Static browser assets
├── src/
│   ├── app/         # React bootstrap and routing
│   ├── components/  # Reusable UI components
│   ├── features/    # MORVO domain screens
│   ├── hooks/       # Shared React hooks
│   ├── pages/       # Route-level fallback pages
│   ├── shared/      # Shared API and UI helpers
│   └── main.tsx     # Browser entrypoint
├── index.html
└── package.json

lib/
├── api-spec/        # OpenAPI source contract
├── api-client-react/ # Generated React Query client
└── api-zod/         # Generated server validation schemas
```

The `artifacts/` directories contain only Replit-managed preview adapters. They delegate to the root `backend/` and `frontend/` packages so there is one application source tree.

## Development

```bash
pnpm install
pnpm --filter @workspace/backend run dev
pnpm --filter @workspace/frontend run dev
pnpm run typecheck
```

Copy `backend/.env.example` to `backend/.env` and provide `MONGODB_URI` to enable MongoDB persistence. Without it, the API intentionally runs with seeded demo data for preview development.