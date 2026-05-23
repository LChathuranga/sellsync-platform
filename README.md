# sellsync-platform

Multi-tenant SaaS POS platform with microservices backend, micro-frontends, SSO authentication, and offline-first PWA support.

## Overview

SellSync Platform is a cloud-native POS system designed for multiple businesses (tenants) on a shared platform with strict tenant isolation.

Core product goals:

- Multi-tenant SaaS architecture
- Offline-capable POS operations
- Scalable microservices backend
- Extensible micro-frontend experience
- Secure authentication and RBAC authorization

## MVP Scope

Included:

- Authentication and authorization
- Tenant, branch, and user management
- Product and inventory management
- POS billing and receipt generation
- Customer management
- Reporting dashboard
- Barcode support
- Offline-first PWA support

Excluded (post-MVP):

- Accounting integrations
- AI analytics
- Marketplace integrations
- Native mobile apps
- Loyalty programs
- E-commerce integration

## Proposed Tech Direction

Frontend:

- Next.js + React + TypeScript
- PWA (service worker + installable app)
- IndexedDB for local/offline data

Backend:

- Microservices architecture
- REST for frontend-to-backend communication
- gRPC for internal service-to-service communication
- JWT + refresh token auth model

Data:

- MongoDB
- Shared database with tenant ID segregation strategy

## Monorepo Structure

Current top-level structure:

```text
.
|-- apps/
|   |-- backend/
|   `-- frontend/
|-- packages/
|-- infra/
|-- tools/
|-- docs/
`-- README.md
```

Recommended usage:

- `apps/backend`: deployable backend services (auth, tenant, user, product, inventory, billing, reporting)
- `apps/frontend`: deployable frontend apps and micro-frontend shells/remotes
- `packages`: shared libraries (types, API contracts, auth helpers, UI components, config packages)
- `infra`: IaC, deployment manifests, monitoring/logging setup
- `tools`: scripts, codegen, repo automation, local developer tooling
- `docs`: architecture, ADRs, API specs, onboarding guides

## Do We Need Nx?

Short answer: not required on day one, but likely useful as the repo grows.

Use plain workspaces first if:

- Team is small and moving fast on MVP
- CI is still fast
- Dependency boundaries are still simple

Adopt Nx when:

- CI becomes slow and you need affected-only runs
- Many apps/services share libraries and changes create wide blast radius
- You need stronger dependency boundaries across domains
- You want task caching and standardized generators at scale

Pragmatic plan:

1. Start with monorepo workspaces and clear package boundaries.
2. Add lint/test/build standards across all apps/packages.
3. Introduce Nx when build/test times or coordination pain increases.

## Non-Functional Targets (from requirements)

- POS checkout response under 2 seconds
- Horizontal scalability
- Secure tenant isolation
- Audit logging for critical actions
- High availability and backup strategy
- Maintainable modular architecture

## Key Risks to Address Early

- Offline sync conflict resolution
- Inventory consistency across branches
- Distributed transaction complexity in microservices
- Observability gaps without centralized logging and tracing

## Documentation

- Full requirements: `docs/requirements_specification_v_1.md`

## Status

This repository is in initial setup phase. The structure is ready for incremental implementation of backend services, frontend modules, and shared packages.
