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
├── shared/api/      # API validation schemas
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
│   ├── shared/      # API client, UI helpers, and generated hooks
│   └── main.tsx     # Browser entrypoint
├── index.html
└── package.json
```

## Development

```bash
pnpm install
pnpm --dir backend run dev
pnpm --dir frontend run dev
pnpm run typecheck
```

Copy `backend/.env.example` to `backend/.env` and provide `MONGODB_URI` to enable MongoDB persistence. Without it, the API intentionally runs with seeded demo data for preview development.