---
name: API codegen and Zod compatibility
description: OpenAPI integer schemas can generate helpers unsupported by the workspace's current Zod runtime.
---

The current generated validation package is Zod 3-compatible, while the OpenAPI generator may emit Zod 4-style `int()` helpers for `integer` schemas.

**Why:** A contract using integer fields caused the chained library typecheck to fail after code generation.

**How to apply:** When adding count or quantity fields, prefer numeric schemas with explicit minimum/maximum constraints unless the workspace Zod version and generator mapping are upgraded together.