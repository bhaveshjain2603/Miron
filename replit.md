# MORVO ERP

MORVO ERP is an admin-only operations dashboard for a 3D printing manufacturing company, covering plant overview, orders, customers, materials, production, dispatch, invoices, reports, and business settings.

## Run & Operate

- `pnpm --filter @workspace/backend run dev` — run the API server
- `pnpm --filter @workspace/frontend run dev` — run the React/Vite frontend
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/api-server run typecheck` — check the Express/Mongoose API
- Required env for persistence: `MONGODB_URI`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: MongoDB + Mongoose
- Validation: Zod schemas generated from the OpenAPI contract
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `frontend/src/app/` — application bootstrap and routing
- `frontend/src/features/morvo/` — MORVO dashboard and module screens
- `frontend/src/shared/ui/` — MORVO shell and reusable UI primitives
- `frontend/src/components/ui/` — shared generated UI primitives
- `frontend/src/index.css` — light/dark theme tokens, typography, motion, and print rules
- `backend/config/` — runtime configuration and MongoDB connection
- `backend/controllers/` — MORVO request handlers
- `backend/models/` — Mongoose model registry
- `backend/routes/` — HTTP route registration
- `backend/middleware/` — API error and not-found handlers
- `backend/utils/` — server infrastructure utilities
- `README.md` — root project map and local development commands
- `lib/api-spec/openapi.yaml` — source-of-truth API contract
- `lib/api-client-react` and `lib/api-zod` — generated client hooks and validation schemas

## Architecture decisions

- The API contract is OpenAPI-first; generated React Query hooks and Zod schemas are the only shared API surface.
- The first build uses explicit seeded demo-mode API data because MongoDB, JWT, and SMTP credentials were not provided; it does not pretend that persistence is enabled.
- Product visibility is demand-derived from live orders until product CRUD endpoints are added; no image or STL workflows are included.
- The UI uses an operations-focused custom theme with a warm light mode, graphite dark mode, responsive navigation, and print-friendly reports.

## Product

MORVO ERP gives an operations lead a fast read on orders, cash, material pressure, print queue health, dispatch handoffs, invoice status, and business performance. Core order, customer, material, production, and settings flows are interactive against the API.

## User preferences

- Keep the product admin-only; do not add customer login or customer-facing screens.
- Do not add image uploads, STL libraries, printer cameras, slicers, G-code viewers, or design management.
- Prefer modern, clean, minimal, responsive layouts with whitespace, rounded cards, restrained shadows, smooth motion, and light/dark themes.

## Gotchas

- Run `pnpm --filter @workspace/api-spec run codegen` after every OpenAPI change.
- The current workspace Zod runtime is v3; OpenAPI `integer` fields generate incompatible `zod.int()` calls, so count fields in the contract use numeric validation until the runtime is upgraded.
- The demo API state is process-local and resets when the API workflow restarts. Add MongoDB persistence and admin JWT/refresh-token/OTP flows only after secure configuration is available.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
